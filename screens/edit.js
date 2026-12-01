import React from 'react';
import { View, Text, Button, Alert, StyleSheet } from 'react-native';
import TransactionForm from '../components/TransactionForm';
import { saveData } from '../utils/storage';
import { writeIcsFile, deleteIcsFile, shareIcsFile } from '../utils/calendar';

const styles = StyleSheet.create({
    screen: { flex: 1, paddingTop: 60, paddingHorizontal: 16 },
    title: { fontSize: 22, fontWeight: 'bold', margin: 4 },
    buttonBox: { margin: 4 },
});

const Edit = ({ navigation, route }) => {
    const items = JSON.parse(route.params.datastring);
    const item = items.filter(i => i.id === route.params.id)[0];

    const save = async (values) => {
        const updated = items.map(i => {
            if (i.id === item.id) {
                return { ...i, ...values };
            }
            return i;
        });
        await saveData(JSON.stringify(updated));
        await writeIcsFile({ ...item, ...values });
        navigation.navigate('Home');
    };

    function confirmDelete() {
        Alert.alert('Are you sure?', '', [
            { text: 'No', style: 'cancel' },
            {
                text: 'Yes',
                onPress: async () => {
                    const remaining = items.filter(i => i.id !== item.id);
                    await saveData(JSON.stringify(remaining));
                    deleteIcsFile(item);
                    navigation.navigate('Home');
                },
            },
        ]);
    }

    const addToCalendar = async () => {
        const shared = await shareIcsFile(item);
        if (!shared) {
            Alert.alert('Not available', 'Could not share the calendar file on this device.');
        }
    };

    return (
        <View style={styles.screen}>
            <Text style={styles.title}>Edit payment</Text>
            <TransactionForm
                initial={item}
                submitLabel="Save changes"
                showRecovered={true}
                onSubmit={save}
            />
            <View style={styles.buttonBox}>
                <Button title="Add to calendar" onPress={addToCalendar} />
            </View>
            <View style={styles.buttonBox}>
                <Button title="Delete" onPress={confirmDelete} />
            </View>
            <View style={styles.buttonBox}>
                <Button title="Cancel" onPress={() => navigation.goBack()} />
            </View>
        </View>
    );
};

export default Edit;
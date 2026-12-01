import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import TransactionForm from '../components/TransactionForm';
import { saveData } from '../utils/storage';
import { todayString } from '../utils/helpers';
import { writeIcsFile } from '../utils/calendar';

const styles = StyleSheet.create({
    screen: { flex: 1, paddingTop: 60, paddingHorizontal: 16 },
    title: { fontSize: 22, fontWeight: 'bold', margin: 4 },
    buttonBox: { margin: 4 },
});

const blank = { name: '', amount: '', type: 'Trip', recoverBy: '', recovered: false };

const Add = ({ navigation, route }) => {
    const handleSubmit = async (values) => {
        let items = JSON.parse(route.params.datastring);
        let newItem = {
            id: Date.now().toString(),
            date: todayString(),
            name: values.name,
            amount: values.amount,
            type: values.type,
            recoverBy: values.recoverBy,
            recovered: false,
        };
        items.push(newItem);
        await saveData(JSON.stringify(items));
        await writeIcsFile(newItem);
        navigation.navigate('Home');
    };

    return (
        <View style={styles.screen}>
            <Text style={styles.title}>Add payment</Text>
            <TransactionForm
                initial={blank}
                submitLabel="Save"
                showRecovered={false}
                onSubmit={handleSubmit}
            />
            <View style={styles.buttonBox}>
                <Button title="Cancel" onPress={() => navigation.goBack()} />
            </View>
        </View>
    );
};

export default Add;
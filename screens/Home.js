import React, { useState, useEffect } from 'react';
import {
    View, Text, Button, SectionList, TouchableOpacity, StyleSheet, Alert,
} from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { startData } from '../data/Data';

const styles = StyleSheet.create({
    screen: { flex: 1, paddingTop: 60, paddingHorizontal: 12 },
    title: { fontSize: 26, fontWeight: 'bold', marginBottom: 8 },
    buttonRow: { flexDirection: 'row' },
    buttonWrap: { flex: 1, margin: 4 },
    headerText: {
        fontSize: 18, fontWeight: 'bold', textAlign: 'center', padding: 8, marginTop: 8,
    },
    row: {
        flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
        borderWidth: 1, borderColor: '#ccc', padding: 12,
    },
    rowName: { fontSize: 16, fontWeight: '600' },
    rowSub: { fontSize: 13, color: '#555' },
    rowAmount: { fontSize: 16 },
});

const Home = ({ navigation }) => {
    const [mydata, setMydata] = useState({ members: [], sections: [] });
    const isFocused = useIsFocused();

    const getData = async () => {
        try {
            const datastr = await AsyncStorage.getItem('groupsplitdata');
            if (datastr !== null) {
                setMydata(JSON.parse(datastr));
            } else {
                setMydata(startData);
            }
        } catch (error) {
            setMydata(startData);
        }
    };

    useEffect(() => {
        if (isFocused) {
            getData();
        }
    }, [isFocused]);

    const renderItem = ({ item, index, section }) => (
        <TouchableOpacity
            style={styles.row}
            onPress={() => navigation.navigate('Edit', {
                datastring: JSON.stringify(mydata),
                type: section.title,
                index,
            })}
        >
            <View>
                <Text style={styles.rowName}>{item.name}</Text>
                <Text style={styles.rowSub}>Paid by {item.paidBy}</Text>
            </View>
            <Text style={styles.rowAmount}>${item.amount.toFixed(2)}</Text>
        </TouchableOpacity>
    );

    const renderSectionHeader = ({ section: { title, bgcolor } }) => (
        <Text style={[styles.headerText, { backgroundColor: bgcolor }]}>{title}</Text>
    );

    return (
        <View style={styles.screen}>
            <Text style={styles.title}>GroupSplit</Text>
            <View style={styles.buttonRow}>
                <View style={styles.buttonWrap}>
                    <Button
                        title="Add"
                        onPress={() => navigation.navigate('Add', { datastring: JSON.stringify(mydata) })}
                    />
                </View>
                <View style={styles.buttonWrap}>
                    <Button title="Settle Up" onPress={() => Alert.alert('Settle Up', 'Coming in a later step')} />
                </View>
            </View>
            <SectionList
                sections={mydata.sections}
                renderItem={renderItem}
                renderSectionHeader={renderSectionHeader}
            />
        </View>
    );
};

export default Home;
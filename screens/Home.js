import React, { useState, useEffect } from 'react';
import { View, Text, Button, SectionList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { startData, TYPE_COLORS } from '../data/Data';
import { KEY } from '../utils/storage';
import { getStats, formatStats } from '../utils/stats';
import { todayString } from '../utils/helpers';

const styles = StyleSheet.create({
    screen: { flex: 1, paddingTop: 60, paddingHorizontal: 12 },
    title: { fontSize: 26, fontWeight: 'bold', margin: 4 },
    buttonRow: { flexDirection: 'row' },
    buttonWrap: { margin: 4, flex: 1 },
    headerText: { fontSize: 18, fontWeight: 'bold', textAlign: 'center', padding: 8, margin: 4 },
    row: { flexDirection: 'row', borderWidth: 1, padding: 10 },
    rowLeft: { flex: 3 },
    rowName: { fontSize: 16, fontWeight: 'bold' },
    rowSub: { fontSize: 13 },
    rowAmount: { flex: 1, fontSize: 16, textAlign: 'right' },
    recoveredStyle: { fontStyle: 'italic' },
    overdueStyle: { backgroundColor: 'pink' },
});

const Home = ({ navigation }) => {
    const [items, setItems] = useState([]);
    const isFocused = useIsFocused();

    // Reload data every time this screen comes into focus
    useEffect(() => {
        const load = async () => {
            const datastr = await AsyncStorage.getItem(KEY);
            setItems(datastr != null ? JSON.parse(datastr) : startData);
        };
        if (isFocused) load();
    }, [isFocused]);

    const types = [...new Set(items.map(item => item.type))];
    const sections = types.map(type => ({
        title: type,
        bgcolor: TYPE_COLORS[type],
        data: items.filter(item => item.type === type),
    }));

    const today = todayString();

    const renderItem = ({ item }) => {
        let subText = 'Recover by ' + item.recoverBy;
        let nameStyle = styles.rowName;
        let rowStyle = styles.row;
        if (item.recovered) {
            subText = 'Recovered';
            nameStyle = [styles.rowName, styles.recoveredStyle];
        } else if (item.recoverBy < today) {
            subText = 'Overdue: was due ' + item.recoverBy;
            rowStyle = [styles.row, styles.overdueStyle];
        }
        return (
            <TouchableOpacity
                style={rowStyle}
                onPress={() => navigation.navigate('Edit', {
                    datastring: JSON.stringify(items),
                    id: item.id,
                })}
            >
                <View style={styles.rowLeft}>
                    <Text style={nameStyle}>{item.name}</Text>
                    <Text style={styles.rowSub}>{subText}</Text>
                </View>
                <Text style={styles.rowAmount}>${item.amount.toFixed(2)}</Text>
            </TouchableOpacity>
        );
    };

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
                        onPress={() => navigation.navigate('Add', { datastring: JSON.stringify(items) })}
                    />
                </View>
                <View style={styles.buttonWrap}>
                    <Button
                        title="Summary"
                        onPress={() => Alert.alert('Summary', formatStats(getStats(items)))}
                    />
                </View>
            </View>
            <SectionList
                sections={sections}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                renderSectionHeader={renderSectionHeader}
            />
        </View>
    );
};

export default Home;
import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { validateForm } from '../utils/helpers';

const styles = StyleSheet.create({
    label: { fontSize: 14, fontWeight: 'bold', margin: 4 },
    input: { borderWidth: 1, padding: 8, margin: 4 },
    pickerBox: { borderWidth: 1, margin: 4 },
    buttonBox: { margin: 4 },
});

const TransactionForm = ({ initial, submitLabel, showRecovered, onSubmit }) => {
    const [name, setName] = useState(initial.name);
    const [amountText, setAmountText] = useState(initial.amount.toString());
    const [type, setType] = useState(initial.type);
    const [recoverBy, setRecoverBy] = useState(initial.recoverBy);
    const [recovered, setRecovered] = useState(initial.recovered);

    const handleSubmit = () => {
        const error = validateForm(name, amountText, recoverBy);
        if (error != '') {
            Alert.alert('Check your input', error);
            return;
        }
        onSubmit({
            name: name,
            amount: parseFloat(amountText),
            type: type,
            recoverBy: recoverBy,
            recovered: recovered,
        });
    };

    let recoveredBox = null;
    if (showRecovered) {
        let statusText = 'Not recovered yet';
        let buttonTitle = 'Mark as recovered';
        if (recovered) {
            statusText = 'Recovered';
            buttonTitle = 'Mark as not recovered';
        }
        recoveredBox = (
            <View style={styles.buttonBox}>
                <Text style={styles.label}>Status: {statusText}</Text>
                <Button title={buttonTitle} onPress={() => setRecovered(!recovered)} />
            </View>
        );
    }

    return (
        <View>
            <Text style={styles.label}>What was it for?</Text>
            <TextInput style={styles.input} value={name} onChangeText={setName} />

            <Text style={styles.label}>Amount ($)</Text>
            <TextInput
                style={styles.input}
                value={amountText}
                onChangeText={setAmountText}
                keyboardType="decimal-pad"
            />

            <Text style={styles.label}>Type</Text>
            <View style={styles.pickerBox}>
                <Picker selectedValue={type} onValueChange={setType}>
                    <Picker.Item label="Trip" value="Trip" />
                    <Picker.Item label="Subscription" value="Subscription" />
                    <Picker.Item label="Meal" value="Meal" />
                    <Picker.Item label="Other" value="Other" />
                </Picker>
            </View>

            <Text style={styles.label}>Recover by (YYYY-MM-DD)</Text>
            <TextInput
                style={styles.input}
                value={recoverBy}
                maxLength={10}
                onChangeText={setRecoverBy}
            />

            {recoveredBox}

            <View style={styles.buttonBox}>
                <Button title={submitLabel} onPress={handleSubmit} />
            </View>
        </View>
    );
};

export default TransactionForm;
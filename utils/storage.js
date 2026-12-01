import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'transactions';

const saveData = async (value) => {
    await AsyncStorage.setItem(KEY, value);
};

export { KEY, saveData };
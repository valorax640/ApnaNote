import AsyncStorage from '@react-native-async-storage/async-storage';

const NOTES_KEY = '@offline_notes_storage';

export const saveNotes = async (notes) => {
  try {
    await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(notes));
    return true;
  } catch (error) {
    console.error('Error saving notes:', error);
    return false;
  }
};

export const loadNotes = async () => {
  try {
    const notesJson = await AsyncStorage.getItem(NOTES_KEY);
    return notesJson ? JSON.parse(notesJson) : [];
  } catch (error) {
    console.error('Error loading notes:', error);
    return [];
  }
};

export const generateId = () => {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
};

export const clearAllNotes = async () => {
  try {
    await AsyncStorage.removeItem(NOTES_KEY);
    return true;
  } catch (error) {
    console.error('Error clearing notes:', error);
    return false;
  }
};
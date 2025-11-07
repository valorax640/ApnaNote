import React, {useState, useEffect, useLayoutEffect} from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Alert,
} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import ColorPicker from '../components/ColorPicker';
import {APP_COLORS, NOTE_COLORS} from '../constants/colors';
import {generateId, saveNotes, loadNotes} from '../utils/storage';

const NoteEditorScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const editNote = route.params?.note;

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedColor, setSelectedColor] = useState(NOTE_COLORS[0]);
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    if (editNote) {
      setTitle(editNote.title || '');
      setContent(editNote.content || '');
      setSelectedColor(editNote.color || NOTE_COLORS[0]);
    }
  }, [editNote]);

  useEffect(() => {
    if (editNote) {
      const changed =
        title !== (editNote.title || '') ||
        content !== (editNote.content || '') ||
        selectedColor !== editNote.color;
      setHasChanges(changed);
    } else {
      setHasChanges(title.trim() !== '' || content.trim() !== '');
    }
  }, [title, content, selectedColor, editNote]);

  const handleSave = async () => {
    if (!title.trim() && !content.trim()) {
      Alert.alert('Empty Note', 'Please add some content before saving.');
      return;
    }

    try {
      const notes = await loadNotes();
      const now = Date.now();

      if (editNote) {
        const updatedNotes = notes.map(note =>
          note.id === editNote.id
            ? {
                ...note,
                title: title.trim(),
                content: content.trim(),
                color: selectedColor,
                updatedAt: now,
              }
            : note,
        );
        await saveNotes(updatedNotes);
      } else {
        const newNote = {
          id: generateId(),
          title: title.trim(),
          content: content.trim(),
          color: selectedColor,
          createdAt: now,
          updatedAt: now,
          timestamp: now,
        };
        const updatedNotes = [newNote, ...notes];
        await saveNotes(updatedNotes);
      }

      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to save note. Please try again.');
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Note',
      'Are you sure you want to delete this note?',
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              const notes = await loadNotes();
              const updatedNotes = notes.filter(n => n.id !== editNote.id);
              await saveNotes(updatedNotes);
              navigation.goBack();
            } catch (error) {
              Alert.alert('Error', 'Failed to delete note.');
            }
          },
        },
      ],
    );
  };

  const handleBack = () => {
    if (hasChanges) {
      Alert.alert(
        'Unsaved Changes',
        'You have unsaved changes. Do you want to save before leaving?',
        [
          {text: 'Discard', style: 'destructive', onPress: () => navigation.goBack()},
          {text: 'Cancel', style: 'cancel'},
          {text: 'Save', onPress: handleSave},
        ],
      );
    } else {
      navigation.goBack();
    }
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      headerLeft: () => (
        <TouchableOpacity onPress={handleBack} style={styles.headerButton}>
          <Icon name="arrow-back" size={24} color={APP_COLORS.primary} />
        </TouchableOpacity>
      ),
      headerRight: () => (
        <View style={styles.headerRight}>
          {editNote && (
            <TouchableOpacity onPress={handleDelete} style={styles.headerButton}>
              <Icon name="trash-outline" size={22} color={APP_COLORS.delete} />
            </TouchableOpacity>
          )}
          <TouchableOpacity
            onPress={handleSave}
            style={[styles.saveButton, !hasChanges && styles.saveButtonDisabled]}
            disabled={!hasChanges}>
            <Icon
              name="checkmark"
              size={24}
              color={hasChanges ? '#fff' : APP_COLORS.textLight}
            />
          </TouchableOpacity>
        </View>
      ),
      title: editNote ? 'Edit Note' : 'New Note',
    });
  }, [navigation, hasChanges, editNote, title, content, selectedColor]);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
        keyboardShouldPersistTaps="handled">
        <TextInput
          style={styles.titleInput}
          placeholder="Title"
          placeholderTextColor={APP_COLORS.textLight}
          value={title}
          onChangeText={setTitle}
          maxLength={100}
          autoFocus={!editNote}
        />

        <TextInput
          style={styles.contentInput}
          placeholder="Start typing your note..."
          placeholderTextColor={APP_COLORS.textLight}
          value={content}
          onChangeText={setContent}
          multiline
          textAlignVertical="top"
        />

        <ColorPicker
          selectedColor={selectedColor}
          onSelectColor={setSelectedColor}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: APP_COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
  },
  headerButton: {
    padding: 8,
    marginHorizontal: 8,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  saveButton: {
    backgroundColor: APP_COLORS.primary,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    marginLeft: 8,
    marginRight: 8,
  },
  saveButtonDisabled: {
    backgroundColor: APP_COLORS.border,
  },
  titleInput: {
    fontSize: 24,
    fontWeight: '700',
    color: APP_COLORS.text,
    marginBottom: 16,
    paddingVertical: 8,
  },
  contentInput: {
    fontSize: 16,
    color: APP_COLORS.textSecondary,
    lineHeight: 24,
    minHeight: 300,
    paddingVertical: 8,
  },
});

export default NoteEditorScreen;
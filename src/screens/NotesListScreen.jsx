import React, {useState, useEffect, useCallback} from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from 'react-native';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import NoteCard from '../components/NoteCard';
import SearchBar from '../components/SearchBar';
import EmptyState from '../components/EmptyState';
import {APP_COLORS} from '../constants/colors';
import {loadNotes, saveNotes} from '../utils/storage';

const NotesListScreen = () => {
  const navigation = useNavigation();
  const [notes, setNotes] = useState([]);
  const [filteredNotes, setFilteredNotes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  useFocusEffect(
    useCallback(() => {
      loadNotesFromStorage();
    }, []),
  );

  useEffect(() => {
    filterNotes();
  }, [notes, searchQuery]);

  const loadNotesFromStorage = async () => {
    const loadedNotes = await loadNotes();
    loadedNotes.sort((a, b) => b.updatedAt - a.updatedAt);
    setNotes(loadedNotes);
  };

  const filterNotes = () => {
    if (!searchQuery.trim()) {
      setFilteredNotes(notes);
    } else {
      const query = searchQuery.toLowerCase();
      const filtered = notes.filter(
        note =>
          note.title?.toLowerCase().includes(query) ||
          note.content?.toLowerCase().includes(query),
      );
      setFilteredNotes(filtered);
    }
  };

  const handleAddNote = () => {
    navigation.navigate('NoteEditor');
  };

  const handleEditNote = note => {
    navigation.navigate('NoteEditor', {note});
  };

  const handleDeleteNote = async id => {
    try {
      const updatedNotes = notes.filter(note => note.id !== id);
      setNotes(updatedNotes);
      await saveNotes(updatedNotes);
    } catch (error) {
      Alert.alert('Error', 'Failed to delete note.');
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadNotesFromStorage();
    setRefreshing(false);
  };

  const handleClearSearch = () => {
    setSearchQuery('');
  };

  return (
    <View style={styles.container}>
      <SearchBar
        value={searchQuery}
        onChangeText={setSearchQuery}
        onClear={handleClearSearch}
      />

      {filteredNotes.length === 0 && searchQuery === '' ? (
        <EmptyState />
      ) : (
        <FlatList
          data={filteredNotes}
          keyExtractor={item => item.id}
          renderItem={({item}) => (
            <NoteCard
              note={item}
              onEdit={handleEditNote}
              onDelete={handleDeleteNote}
            />
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              tintColor={APP_COLORS.primary}
              colors={[APP_COLORS.primary]}
            />
          }
          ListEmptyComponent={
            searchQuery !== '' ? (
              <View style={styles.emptySearch}>
                <Icon
                  name="search-outline"
                  size={60}
                  color={APP_COLORS.textLight}
                />
              </View>
            ) : null
          }
        />
      )}

      <TouchableOpacity style={styles.fab} onPress={handleAddNote}>
        <Icon name="add" size={32} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: APP_COLORS.background,
  },
  listContent: {
    paddingTop: 8,
    paddingBottom: 100,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: APP_COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: APP_COLORS.primary,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  emptySearch: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
});

export default NotesListScreen;
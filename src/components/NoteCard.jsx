import React, {useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Animated,
  PanResponder,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {APP_COLORS} from '../constants/colors';

const {width} = Dimensions.get('window');
const CARD_WIDTH = width - 32;
const DELETE_THRESHOLD = -100;

const NoteCard = ({note, onEdit, onDelete}) => {
  const translateX = useRef(new Animated.Value(0)).current;

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, gestureState) => {
        return Math.abs(gestureState.dx) > 5;
      },
      onPanResponderMove: (_, gestureState) => {
        if (gestureState.dx < 0) {
          translateX.setValue(gestureState.dx);
        }
      },
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dx < DELETE_THRESHOLD) {
          Animated.timing(translateX, {
            toValue: -CARD_WIDTH,
            duration: 200,
            useNativeDriver: true,
          }).start(() => {
            onDelete(note.id);
          });
        } else {
          Animated.spring(translateX, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
        }
      },
    }),
  ).current;

  const formatDate = timestamp => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
    });
  };

  const animatedStyle = {
    transform: [{translateX}],
  };

  const deleteOpacity = translateX.interpolate({
    inputRange: [-100, -20, 0],
    outputRange: [1, 0.5, 0],
    extrapolate: 'clamp',
  });

  return (
    <View style={styles.cardContainer}>
      <Animated.View
        style={[styles.deleteButton, {opacity: deleteOpacity}]}>
        <Icon name="trash-outline" size={24} color="#fff" />
        <Text style={styles.deleteText}>Delete</Text>
      </Animated.View>

      <Animated.View
        style={[styles.card, {backgroundColor: note.color}, animatedStyle]}
        {...panResponder.panHandlers}>
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => onEdit(note)}
          style={styles.cardContent}>
          <View style={styles.header}>
            <Text style={styles.title} numberOfLines={2}>
              {note.title || 'Untitled Note'}
            </Text>
            <Icon name="create-outline" size={18} color={APP_COLORS.textSecondary} />
          </View>
          
          <Text style={styles.content} numberOfLines={5}>
            {note.content}
          </Text>
          
          <View style={styles.footer}>
            <Text style={styles.timestamp}>{formatDate(note.updatedAt)}</Text>
            <Text style={styles.wordCount}>
              {note.content.trim().split(/\s+/).filter(Boolean).length} words
            </Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    marginBottom: 12,
    marginHorizontal: 16,
  },
  card: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  cardContent: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  title: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
    color: APP_COLORS.text,
    marginRight: 8,
  },
  content: {
    fontSize: 14,
    color: APP_COLORS.textSecondary,
    lineHeight: 20,
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timestamp: {
    fontSize: 12,
    color: APP_COLORS.textLight,
  },
  wordCount: {
    fontSize: 12,
    color: APP_COLORS.textLight,
  },
  deleteButton: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: APP_COLORS.delete,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    borderRadius: 16,
    width: 80,
  },
  deleteText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 12,
    marginTop: 4,
  },
});

export default NoteCard;
import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {APP_COLORS} from '../constants/colors';

const EmptyState = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>📝</Text>
      <Text style={styles.title}>No Notes Yet</Text>
      <Text style={styles.subtitle}>
        Tap the + button below to create your first note
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emoji: {
    fontSize: 80,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: APP_COLORS.text,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: APP_COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
});

export default EmptyState;
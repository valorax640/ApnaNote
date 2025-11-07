import React from 'react';
import {View, TouchableOpacity, StyleSheet, Text} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {NOTE_COLORS, APP_COLORS} from '../constants/colors';

const ColorPicker = ({selectedColor, onSelectColor}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Note Color</Text>
      <View style={styles.colorGrid}>
        {NOTE_COLORS.map(color => (
          <TouchableOpacity
            key={color}
            style={[
              styles.colorOption,
              {backgroundColor: color},
              selectedColor === color && styles.selectedColor,
            ]}
            onPress={() => onSelectColor(color)}
            activeOpacity={0.7}>
            {selectedColor === color && (
              <Icon name="checkmark" size={24} color={APP_COLORS.primary} />
            )}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: APP_COLORS.text,
    marginBottom: 12,
  },
  colorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  colorOption: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedColor: {
    borderColor: APP_COLORS.primary,
    borderWidth: 3,
  },
});

export default ColorPicker;
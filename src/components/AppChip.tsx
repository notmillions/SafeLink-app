import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Radius, Spacing } from '../theme';

interface AppChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  color?: string;
  small?: boolean;
}

export const AppChip: React.FC<AppChipProps> = ({
  label,
  selected = false,
  onPress,
  color = Colors.electricViolet,
  small = false,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={[
        styles.chip,
        small && styles.small,
        selected && { backgroundColor: color + '20', borderColor: color },
        !selected && styles.unselected,
      ]}
    >
      <Text style={[Typography.bodyMd, { color: selected ? color : Colors.textSecondary, fontWeight: selected ? '600' : '400' }]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};

export const AddChip: React.FC<{ onPress?: () => void }> = ({ onPress }) => (
  <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={[styles.chip, styles.add]}>
    <Ionicons name="add" size={14} color={Colors.primary} />
    <Text style={[Typography.bodyMd, { color: Colors.primary, fontWeight: '600' }]}>Ajouter</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 2,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  small: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
  },
  unselected: {
    backgroundColor: Colors.surfaceSoft,
  },
  add: {
    backgroundColor: Colors.primaryLight,
    borderColor: Colors.primaryLight,
  },
});

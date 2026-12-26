import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing } from '../theme';

interface InfoRowProps {
  label: string;
  value: string;
  iconName?: string;
  valueColor?: string;
}

export const InfoRow: React.FC<InfoRowProps> = ({ label, value, iconName, valueColor = Colors.textPrimary }) => (
  <View style={styles.row}>
    {iconName && <Ionicons name={iconName as any} size={16} color={Colors.textMuted} style={styles.icon} />}
    <Text style={[Typography.bodyMd, styles.label]}>{label}</Text>
    <Text style={[Typography.h4, { color: valueColor }]}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    gap: Spacing.sm,
  },
  icon: { width: 20 },
  label: {
    flex: 1,
    color: Colors.textSecondary,
  },
});

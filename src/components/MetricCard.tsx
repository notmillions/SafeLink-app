import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing } from '../theme';

interface MetricCardProps {
  label: string;
  value: string | number;
  unit?: string;
  trend?: string;
  trendPositive?: boolean;
  iconName?: string;
  iconColor?: string;
  style?: ViewStyle;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  label,
  value,
  unit,
  trend,
  trendPositive,
  iconName,
  iconColor = Colors.primary,
  style,
}) => (
  <View style={[styles.container, style]}>
    <Text style={[Typography.label, styles.label]}>{label}</Text>
    <View style={styles.valueRow}>
      <Text style={Typography.dataBold}>{value}</Text>
      {unit && <Text style={[Typography.bodyMd, styles.unit]}>{unit}</Text>}
      {trend && (
        <View style={[styles.trendBadge, { backgroundColor: trendPositive ? '#DCFCE7' : '#FEE2E2' }]}>
          <Text style={[Typography.caption, { color: trendPositive ? Colors.success : Colors.error, fontWeight: '600' }]}>
            {trend}
          </Text>
        </View>
      )}
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.base,
    backgroundColor: Colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  label: { marginBottom: Spacing.xs },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
    flexWrap: 'wrap',
  },
  unit: {
    color: Colors.textMuted,
  },
  trendBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 999,
  },
});

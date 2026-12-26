import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Radius, Spacing, Shadows } from '../theme';
import type { Treatment } from '../types';

interface MedicalInfoCardProps {
  treatment: Treatment;
  style?: ViewStyle;
}

export const MedicalInfoCard: React.FC<MedicalInfoCardProps> = ({ treatment, style }) => {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.header}>
        <View style={styles.iconWrap}>
          <Ionicons name="medkit" size={18} color={Colors.electricViolet} />
        </View>
        <View style={styles.info}>
          <Text style={Typography.h4}>{treatment.name}</Text>
          <Text style={[Typography.bodyMd, styles.type]}>{treatment.type}</Text>
        </View>
        {treatment.isActive && (
          <View style={styles.activeBadge}>
            <Text style={styles.activeText}>ACTIF</Text>
          </View>
        )}
      </View>
      <Text style={[Typography.dataBold, styles.dosage]}>{treatment.dosage}</Text>
      <Text style={[Typography.bodyMd, styles.frequency]}>{treatment.frequency}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    padding: Spacing.base,
    ...Shadows.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: Radius.md,
    backgroundColor: '#F3F0FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: { flex: 1 },
  type: { color: Colors.textMuted },
  activeBadge: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.full,
  },
  activeText: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.success,
    letterSpacing: 0.8,
  },
  dosage: {
    color: Colors.primary,
    marginTop: Spacing.xs,
  },
  frequency: {
    color: Colors.textMuted,
    marginTop: 2,
  },
});

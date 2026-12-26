import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Radius, Spacing, Shadows } from '../theme';
import type { Allergy } from '../types';

interface EmergencyInfoCardProps {
  bloodType: string;
  allergies: Allergy[];
}

export const EmergencyInfoCard: React.FC<EmergencyInfoCardProps> = ({ bloodType, allergies }) => {
  return (
    <View style={styles.container}>
      {/* Blood type */}
      <View style={styles.bloodTypeSection}>
        <Text style={[Typography.label, styles.label]}>GROUPE SANGUIN</Text>
        <Text style={[Typography.dataLg, styles.bloodType]}>{bloodType}</Text>
      </View>

      {/* Allergies */}
      <View style={styles.allergiesSection}>
        <Text style={[Typography.label, styles.labelRed]}>ALLERGIES CRITIQUES</Text>
        <View style={styles.chips}>
          {allergies.filter((a) => a.severity === 'critical').map((allergy) => (
            <View key={allergy.id} style={styles.allergyChip}>
              <Ionicons name="warning" size={12} color={Colors.white} />
              <Text style={[Typography.buttonSm, styles.allergyText]}>{allergy.name}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    ...Shadows.md,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: Spacing.lg,
  },
  bloodTypeSection: {
    alignItems: 'center',
    paddingBottom: Spacing.base,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  label: {
    marginBottom: Spacing.xs,
  },
  labelRed: {
    color: Colors.error,
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: Spacing.sm,
  },
  bloodType: {
    color: Colors.error,
  },
  allergiesSection: {},
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  allergyChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#B91C1C',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.full,
  },
  allergyText: {
    color: Colors.white,
  },
});

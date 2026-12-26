import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Typography, Radius, Spacing } from '../theme';

type BadgeVariant = 'success' | 'warning' | 'error' | 'info' | 'primary' | 'muted' | 'emergency' | 'pro' | 'active';

interface StatusBadgeProps {
  label: string;
  variant?: BadgeVariant;
}

const variantStyles: Record<BadgeVariant, { bg: string; text: string }> = {
  success: { bg: '#DCFCE7', text: Colors.success },
  warning: { bg: '#FEF9C3', text: Colors.warning },
  error: { bg: '#FEE2E2', text: Colors.error },
  info: { bg: '#E0F2FE', text: Colors.info },
  primary: { bg: Colors.primaryLight, text: Colors.primary },
  muted: { bg: Colors.surfaceSoft, text: Colors.textMuted },
  emergency: { bg: '#FEE2E2', text: Colors.error },
  pro: { bg: Colors.primaryLight, text: Colors.primaryDark },
  active: { bg: '#DCFCE7', text: Colors.success },
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({ label, variant = 'primary' }) => {
  const { bg, text } = variantStyles[variant];
  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <Text style={[Typography.label, { color: text }]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: Radius.full,
    alignSelf: 'flex-start',
  },
});

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { AccessLogItem, AccessType } from '../types';
import { Colors, Typography, Radius, Spacing } from '../theme';

interface AccessLogItemProps {
  item: AccessLogItem;
}

const typeConfig: Record<AccessType, { label: string; color: string; bg: string; icon: string }> = {
  EMERGENCY: { label: 'EMERG', color: Colors.error, bg: '#FEE2E2', icon: 'warning' },
  PROFESSIONAL: { label: 'PRO A.', color: Colors.primary, bg: Colors.primaryLight, icon: 'shield-checkmark' },
  USER: { label: 'USER', color: Colors.textMuted, bg: Colors.surfaceSoft, icon: 'person' },
};

export const AccessLogItemCard: React.FC<AccessLogItemProps> = ({ item }) => {
  const config = typeConfig[item.type];
  return (
    <View style={styles.container}>
      <View style={styles.dateCol}>
        <Text style={[Typography.caption, styles.date]}>{item.date}</Text>
        <Text style={[Typography.caption, styles.time]}>{item.time}</Text>
      </View>
      <View style={styles.divider} />
      <View style={styles.iconWrap}>
        <Ionicons name={config.icon as any} size={14} color={config.color} />
      </View>
      <View style={styles.originCol}>
        <Text style={[Typography.bodyMd, styles.origin]}>{item.origin}</Text>
      </View>
      <View style={[styles.badge, { backgroundColor: config.bg }]}>
        <Text style={[Typography.label, { color: config.color, fontSize: 9 }]}>{config.label}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    gap: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  dateCol: { width: 60 },
  date: { color: Colors.textSecondary, fontWeight: '500' },
  time: { color: Colors.textMuted },
  divider: { width: 1, height: 28, backgroundColor: Colors.border },
  iconWrap: {
    width: 24,
    height: 24,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  originCol: { flex: 1 },
  origin: { color: Colors.textPrimary, fontWeight: '500' },
  badge: {
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: Radius.full,
  },
});

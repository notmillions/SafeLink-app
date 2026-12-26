import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Radius, Spacing, Shadows } from '../theme';
import type { AIRecommendation } from '../types';

interface AIInsightCardProps {
  recommendation: AIRecommendation;
  onAction?: () => void;
  style?: ViewStyle;
  compact?: boolean;
}

export const AIInsightCard: React.FC<AIInsightCardProps> = ({ recommendation, onAction, style, compact }) => {
  return (
    <View style={[styles.container, style]}>
      <View style={[styles.iconWrap, { backgroundColor: recommendation.accentColor + '30' }]}>
        <Ionicons name={recommendation.iconName as any} size={compact ? 16 : 22} color={recommendation.accentColor !== '#F8FAFC' ? recommendation.accentColor : Colors.primary} />
      </View>
      <Text style={[compact ? Typography.h4 : Typography.h3, styles.title]}>{recommendation.title}</Text>
      <Text style={[Typography.bodyMd, styles.desc]}>{recommendation.description}</Text>
      {recommendation.actionLabel && onAction && (
        <TouchableOpacity onPress={onAction} activeOpacity={0.7}>
          <Text style={styles.action}>{recommendation.actionLabel}</Text>
        </TouchableOpacity>
      )}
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
    gap: Spacing.xs,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xs,
  },
  title: {},
  desc: {},
  action: {
    color: Colors.primary,
    fontWeight: '700',
    fontSize: 13,
    letterSpacing: 0.5,
    marginTop: Spacing.sm,
  },
});

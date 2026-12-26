import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing } from '../theme';

interface AppHeaderProps {
  title?: string;
  subtitle?: string;
  showLogo?: boolean;
  showNotification?: boolean;
  showBack?: boolean;
  onBack?: () => void;
  onNotification?: () => void;
  rightElement?: React.ReactNode;
  avatarElement?: React.ReactNode;
  style?: ViewStyle;
  dark?: boolean;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  title = 'Safe-Link',
  subtitle,
  showLogo = false,
  showNotification = true,
  showBack = false,
  onBack,
  onNotification,
  rightElement,
  avatarElement,
  style,
  dark = false,
}) => {
  const textColor = dark ? Colors.white : Colors.textPrimary;
  const iconColor = dark ? Colors.white : Colors.textPrimary;

  return (
    <View style={[styles.container, style]}>
      <View style={styles.left}>
        {showBack && (
          <TouchableOpacity onPress={onBack} style={styles.backBtn} activeOpacity={0.7}>
            <Ionicons name="chevron-back" size={24} color={iconColor} />
          </TouchableOpacity>
        )}
        {avatarElement && !showBack && avatarElement}
        <View>
          <Text style={[Typography.h4, styles.title, { color: textColor }]}>{title}</Text>
          {subtitle && (
            <Text style={[Typography.caption, { color: dark ? Colors.aiLavender : Colors.textMuted }]}>
              {subtitle}
            </Text>
          )}
        </View>
      </View>
      <View style={styles.right}>
        {rightElement}
        {showNotification && (
          <TouchableOpacity onPress={onNotification} activeOpacity={0.7} style={styles.notifBtn}>
            <Ionicons name="notifications-outline" size={24} color={iconColor} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  title: {
    letterSpacing: -0.3,
  },
  backBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 4,
  },
  notifBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

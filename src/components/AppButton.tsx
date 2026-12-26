import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
} from 'react-native';
import { Colors, Radius, Shadows, Typography } from '../theme';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'dark';
type ButtonSize = 'sm' | 'md' | 'lg';

interface AppButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
}

export const AppButton: React.FC<AppButtonProps> = ({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  style,
  textStyle,
  fullWidth = true,
  leftIcon,
}) => {
  const containerStyle: ViewStyle[] = [
    styles.base,
    styles[size],
    styles[`variant_${variant}` as keyof typeof styles] as ViewStyle,
    fullWidth && styles.fullWidth,
    disabled && styles.disabled,
    style,
  ].filter(Boolean) as ViewStyle[];

  const labelStyle: TextStyle[] = [
    Typography.buttonText,
    styles[`label_${variant}` as keyof typeof styles] as TextStyle,
    size === 'sm' && (Typography.buttonSm as TextStyle),
    disabled && styles.labelDisabled,
    textStyle,
  ].filter(Boolean) as TextStyle[];

  return (
    <TouchableOpacity
      style={containerStyle}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'primary' || variant === 'dark' ? Colors.white : Colors.primary} size="small" />
      ) : (
        <>
          {leftIcon}
          <Text style={labelStyle}>{label}</Text>
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: Radius.full,
  },
  fullWidth: { width: '100%' },
  sm: { paddingHorizontal: 16, paddingVertical: 10 },
  md: { paddingHorizontal: 24, paddingVertical: 16 },
  lg: { paddingHorizontal: 32, paddingVertical: 18 },

  variant_primary: { backgroundColor: Colors.primary, ...Shadows.blue },
  variant_secondary: { backgroundColor: Colors.primaryLight },
  variant_outline: { backgroundColor: Colors.transparent, borderWidth: 1.5, borderColor: Colors.border },
  variant_ghost: { backgroundColor: Colors.transparent },
  variant_destructive: { backgroundColor: Colors.error, ...Shadows.red },
  variant_dark: { backgroundColor: Colors.cardDark, ...Shadows.md },

  label_primary: { color: Colors.white },
  label_secondary: { color: Colors.primary },
  label_outline: { color: Colors.textPrimary },
  label_ghost: { color: Colors.primary },
  label_destructive: { color: Colors.white },
  label_dark: { color: Colors.white },

  disabled: { opacity: 0.45 },
  labelDisabled: {},
});

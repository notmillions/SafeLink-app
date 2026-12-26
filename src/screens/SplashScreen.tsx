import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList } from '../navigation/types';
import { Colors, Typography, Spacing, Radius } from '../theme';
import { useAppStore } from '../store';

type Nav = StackNavigationProp<RootStackParamList, 'Splash'>;

export const SplashScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const isOnboarded = useAppStore((s) => s.isOnboarded);

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace(isOnboarded ? 'MainTabs' : 'Onboarding');
    }, 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <LinearGradient
      colors={[Colors.primaryDark, Colors.primary, '#4F8EF7']}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.logoWrap}>
        <View style={styles.iconCircle}>
          <Ionicons name="shield-checkmark" size={40} color={Colors.white} />
        </View>
        <Text style={styles.brand}>Safe-Link</Text>
        <Text style={styles.tagline}>Bracelet NFC passif</Text>
      </View>
      <Text style={styles.footer}>La sécurité médicale réinventée</Text>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoWrap: {
    alignItems: 'center',
    gap: Spacing.base,
  },
  iconCircle: {
    width: 88,
    height: 88,
    borderRadius: Radius.full,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  brand: {
    ...Typography.h1,
    color: Colors.white,
    fontSize: 40,
    letterSpacing: -1,
  },
  tagline: {
    ...Typography.label,
    color: 'rgba(255,255,255,0.7)',
    letterSpacing: 2,
  },
  footer: {
    ...Typography.caption,
    color: 'rgba(255,255,255,0.5)',
    position: 'absolute',
    bottom: 48,
    letterSpacing: 0.5,
  },
});

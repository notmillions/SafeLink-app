import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import type { RootStackParamList } from '../navigation/types';
import { AppScreen, AppButton, AppCard } from '../components';
import { Colors, Typography, Spacing, Radius, Shadows } from '../theme';
import { useAppStore } from '../store';

type Nav = StackNavigationProp<RootStackParamList, 'Onboarding'>;

const slides = [
  {
    icon: 'shield-checkmark',
    iconBg: Colors.primaryLight,
    iconColor: Colors.primary,
    title: 'Bracelet NFC passif',
    description: 'Une technologie sans batterie qui fonctionne partout, tout le temps. Scannez simplement pour accéder aux informations vitales en cas de besoin.',
    hasImage: true,
  },
  {
    icon: 'warning',
    iconBg: '#FEE2E2',
    iconColor: Colors.error,
    title: 'Urgence médicale',
    description: 'Regroupez vos allergies, traitements et antécédents. En une seconde, les secours disposent des données critiques pour vous sauver.',
    hasImage: false,
    badge: '● DONNÉES EN TEMPS RÉEL',
  },
  {
    icon: 'lock-closed',
    iconBg: Colors.cardDark,
    iconColor: Colors.white,
    isDark: true,
    title: 'Sécurité & Protection',
    description: 'Vos données de santé sont chiffrées de bout en bout. Vous gardez le contrôle total sur ce qui est partagé et avec qui.',
    badge: '🔒 Confidentialité totale',
  },
];

export const OnboardingScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const completeOnboarding = useAppStore((s) => s.completeOnboarding);

  const handleStart = () => {
    completeOnboarding();
    navigation.replace('MainTabs');
  };

  return (
    <AppScreen>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* Logo */}
        <View style={styles.logoWrap}>
          <View style={styles.logoIcon}>
            <Ionicons name="shield-checkmark" size={28} color={Colors.white} />
          </View>
        </View>

        <Text style={[Typography.h1, styles.headline]}>Safe-Link</Text>
        <Text style={[Typography.body, styles.sub]}>
          La sécurité médicale réinventée à travers un écosystème passif, intelligent et protecteur.
        </Text>

        <View style={styles.cards}>
          {slides.map((slide, i) => (
            <AppCard key={i} variant={slide.isDark ? 'dark' : 'default'} style={styles.card}>
              {slide.badge && (
                <View style={styles.badgeRow}>
                  <View style={[styles.badge, slide.isDark && styles.badgeDark]}>
                    <Ionicons name="shield-checkmark" size={12} color={slide.isDark ? Colors.aiMint : Colors.textMuted} />
                    <Text style={[styles.badgeText, slide.isDark && styles.badgeTextDark]}>{slide.badge.replace('🔒 ', '')}</Text>
                  </View>
                </View>
              )}
              <View style={[styles.iconWrap, { backgroundColor: slide.iconBg }]}>
                <Ionicons name={slide.icon as any} size={22} color={slide.iconColor} />
              </View>
              <Text style={[Typography.h3, slide.isDark && styles.darkTitle]}>{slide.title}</Text>
              <Text style={[Typography.body, slide.isDark && styles.darkBody, styles.slideDesc]}>
                {slide.description}
              </Text>
              {slide.isDark && (
                <View style={styles.lockCircle}>
                  <Ionicons name="lock-closed" size={36} color={Colors.white} />
                </View>
              )}
            </AppCard>
          ))}
        </View>

        <AppButton
          label="Commencer →"
          onPress={handleStart}
          style={styles.cta}
        />
        <Text style={[Typography.caption, styles.compliance]}>CONFORME AUX NORMES RGPD & SANTÉ</Text>
      </ScrollView>
    </AppScreen>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: Spacing.base,
    paddingBottom: Spacing.xxl,
    alignItems: 'center',
  },
  logoWrap: {
    marginTop: Spacing.xl,
    marginBottom: Spacing.base,
  },
  logoIcon: {
    width: 64,
    height: 64,
    borderRadius: Radius.full,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.blue,
  },
  headline: {
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  sub: {
    textAlign: 'center',
    marginBottom: Spacing.xl,
    paddingHorizontal: Spacing.base,
  },
  cards: {
    width: '100%',
    gap: Spacing.base,
    marginBottom: Spacing.xl,
  },
  card: { width: '100%' },
  badgeRow: { marginBottom: Spacing.sm },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
    backgroundColor: Colors.surfaceSoft,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: Radius.full,
  },
  badgeDark: { backgroundColor: 'rgba(255,255,255,0.1)' },
  badgeText: { fontSize: 10, fontWeight: '600', color: Colors.textMuted, letterSpacing: 0.5 },
  badgeTextDark: { color: Colors.aiMint },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  darkTitle: { color: Colors.white },
  darkBody: { color: Colors.textMuted },
  slideDesc: { marginTop: Spacing.xs },
  lockCircle: {
    width: 72,
    height: 72,
    borderRadius: Radius.full,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: Spacing.base,
    ...Shadows.blue,
  },
  cta: { width: '100%', marginBottom: Spacing.base },
  compliance: { color: Colors.textMuted, letterSpacing: 1 },
});

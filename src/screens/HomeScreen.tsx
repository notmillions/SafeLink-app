import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList } from '../navigation/types';
import { AppScreen, AppHeader, AppCard, AppButton, BottomTabBar, MetricCard, StatusBadge } from '../components';
import { Colors, Typography, Spacing, Radius, Shadows } from '../theme';
import { useAppStore } from '../store';

type Nav = StackNavigationProp<RootStackParamList, 'MainTabs'>;

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const user = useAppStore((s) => s.user);

  return (
    <AppScreen>
      <AppHeader
        title="Safe-Link"
        showNotification
        avatarElement={
          <View style={styles.avatar}>
            <Ionicons name="person" size={16} color={Colors.primary} />
          </View>
        }
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Greeting */}
        <View style={styles.greeting}>
          <Text style={Typography.h1}>Bonjour, {user.firstName}</Text>
          <Text style={[Typography.body, styles.greetingSub]}>
            Votre statut clinique est stable. 2 synchronisations aujourd'hui.
          </Text>
        </View>

        {/* Emergency Card CTA */}
        <TouchableOpacity onPress={() => navigation.navigate('EmergencyCard')} activeOpacity={0.92}>
          <LinearGradient
            colors={[Colors.primary, Colors.electricBlue, '#6366F1']}
            style={styles.emergencyCard}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.emergencyTop}>
              <StatusBadge label="URGENT ACCESS" variant="muted" />
              <View style={styles.emergencyIcon}>
                <Ionicons name="briefcase-outline" size={20} color={Colors.white} />
              </View>
            </View>
            <Text style={styles.emergencyTitle}>Fiche{'\n'}d'Urgence{'\n'}Médicale{'\n'}Directe</Text>

            <View style={styles.emergencyInfoRow}>
              <View style={styles.emergencyInfoBox}>
                <Text style={styles.emergencyInfoLabel}>GROUPE{'\n'}SANGUIN</Text>
                <Text style={styles.emergencyInfoValue}>A{'\n'}Positive</Text>
              </View>
              <View style={[styles.emergencyInfoBox, styles.emergencyInfoBoxRight]}>
                <Text style={styles.emergencyInfoLabel}>ALLERGIES</Text>
                <Text style={[styles.emergencyInfoValue, { fontSize: 20 }]}>Pénicilline</Text>
              </View>
            </View>

            <AppButton label="Afficher le QR Code" onPress={() => {}} variant="secondary" style={styles.qrBtn} textStyle={{ color: Colors.primary }} />
            <AppButton label="Partager le Dossier" onPress={() => {}} variant="outline" style={styles.shareBtn} textStyle={{ color: Colors.white }} />
          </LinearGradient>
        </TouchableOpacity>

        {/* Personal Space Card */}
        <AppCard style={styles.spaceCard}>
          <View style={styles.spaceTitleRow}>
            <View style={styles.spaceIconWrap}>
              <Ionicons name="bookmark" size={18} color={Colors.electricViolet} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={Typography.h4}>Espace Personnel</Text>
              <Text style={[Typography.bodyMd, { color: Colors.textMuted }]}>Notes quotidiennes sur vos symptômes et vitalité.</Text>
            </View>
            <Ionicons name="ellipsis-vertical" size={18} color={Colors.textMuted} />
          </View>
          <View style={styles.spaceChips}>
            <View style={styles.chip}><Text style={styles.chipText}>12</Text></View>
            <View style={styles.chip}><Text style={styles.chipText}>M</Text></View>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('PersonalSpace')} />
        </AppCard>

        {/* Medical Protected */}
        <TouchableOpacity onPress={() => navigation.navigate('ProLogin')} activeOpacity={0.9}>
          <AppCard variant="dark" style={styles.medCard}>
            <View style={styles.medHeader}>
              <View style={styles.medLock}>
                <Ionicons name="shield-checkmark" size={18} color={Colors.aiLavender} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[Typography.h4, { color: Colors.white }]}>Espace Médical Protégé</Text>
                <Text style={[Typography.bodyMd, { color: Colors.textMuted }]}>Accès restreint par authentification biométrique.</Text>
              </View>
              <Ionicons name="lock-closed" size={22} color={Colors.textMuted} />
            </View>
            <AppButton label="Déverrouiller" onPress={() => navigation.navigate('ProLogin')} style={styles.unlockBtn} />
          </AppCard>
        </TouchableOpacity>

        {/* Coach IA */}
        <AppCard style={styles.coachCard}>
          <View style={styles.coachHeader}>
            <View>
              <Text style={Typography.h4}>Coach{'\n'}Santé IA</Text>
            </View>
            <StatusBadge label="AI ACTIVE" variant="primary" />
          </View>
          <View style={styles.coachDot} />
          <Text style={[Typography.body, styles.coachText]}>
            "Votre rythme cardiaque au repos a diminué de 4% cette semaine. Continuez vos exercices de respiration quotidiennes."
          </Text>
          <View style={styles.coachActions}>
            <AppButton label="Consulter l'analyse" onPress={() => navigation.navigate('AICoachDashboard')} variant="dark" size="sm" style={styles.coachBtn} />
            <TouchableOpacity onPress={() => navigation.navigate('AIChat')} style={styles.chatIcon}>
              <Ionicons name="chatbubble-outline" size={20} color={Colors.textMuted} />
            </TouchableOpacity>
          </View>
        </AppCard>

        {/* Heart Rate Metric */}
        <MetricCard label="FRÉQUENCE CARDIAQUE" value={72} unit="BPM" trend="-2%" trendPositive />

        {/* Emergency Trigger */}
        <AppCard variant="soft" style={styles.triggerCard}>
          <View style={styles.triggerRow}>
            <View style={styles.triggerDot}>
              <Ionicons name="radio-button-on" size={16} color={Colors.error} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={Typography.h4}>Déclencheur d'urgence</Text>
              <Text style={[Typography.bodyMd, { color: Colors.textMuted }]}>Activé via bracelet ou app</Text>
            </View>
          </View>
          <View style={styles.triggerStats}>
            <View style={styles.triggerStat}>
              <Text style={[Typography.dataBold, styles.triggerVal]}>05</Text>
              <Text style={[Typography.caption, styles.triggerLabel]}>SECONDES DE LAI</Text>
            </View>
            <View style={styles.triggerStat}>
              <View style={styles.gpsDot}>
                <Ionicons name="location" size={14} color={Colors.success} />
              </View>
              <Text style={[Typography.caption, styles.triggerLabel]}>GPS ACTIF</Text>
            </View>
          </View>
        </AppCard>
      </ScrollView>

      <View style={styles.fabWrap}>
        <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('ScanBracelet')} activeOpacity={0.8}>
          <Ionicons name="sparkles" size={24} color={Colors.white} />
        </TouchableOpacity>
      </View>

      <BottomTabBar activeTab="home" />
    </AppScreen>
  );
};

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  content: { padding: Spacing.base, paddingBottom: 100, gap: Spacing.base },
  avatar: {
    width: 36, height: 36, borderRadius: Radius.full,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center', justifyContent: 'center',
  },
  greeting: { gap: 4 },
  greetingSub: { color: Colors.textMuted },

  // Emergency
  emergencyCard: {
    borderRadius: Radius.xxl,
    padding: Spacing.base,
    gap: Spacing.sm,
    ...Shadows.blue,
  },
  emergencyTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  emergencyIcon: {
    width: 40, height: 40, borderRadius: Radius.full,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center', justifyContent: 'center',
  },
  emergencyTitle: {
    fontSize: 28, fontWeight: '800', color: Colors.white,
    lineHeight: 34, letterSpacing: -0.5,
    marginVertical: Spacing.sm,
  },
  emergencyInfoRow: { flexDirection: 'row', gap: Spacing.sm, marginBottom: Spacing.sm },
  emergencyInfoBox: {
    flex: 1, backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: Radius.lg, padding: Spacing.sm,
  },
  emergencyInfoBoxRight: { flex: 2 },
  emergencyInfoLabel: {
    fontSize: 10, fontWeight: '600', color: 'rgba(255,255,255,0.7)',
    letterSpacing: 0.5, marginBottom: 4,
  },
  emergencyInfoValue: {
    fontSize: 16, fontWeight: '800', color: Colors.white,
  },
  qrBtn: {
    backgroundColor: Colors.white,
    marginBottom: 4,
  },
  shareBtn: {
    borderColor: 'rgba(255,255,255,0.4)',
    backgroundColor: 'transparent',
  },

  // Personal Space
  spaceCard: { gap: Spacing.sm },
  spaceTitleRow: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.sm },
  spaceIconWrap: {
    width: 36, height: 36, borderRadius: Radius.md,
    backgroundColor: '#F3F0FF', alignItems: 'center', justifyContent: 'center',
  },
  spaceChips: { flexDirection: 'row', gap: Spacing.xs },
  chip: {
    width: 28, height: 28, borderRadius: Radius.full,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center', justifyContent: 'center',
  },
  chipText: { fontSize: 11, fontWeight: '700', color: Colors.primary },

  // Medical
  medCard: { gap: Spacing.base },
  medHeader: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.sm },
  medLock: {
    width: 36, height: 36, borderRadius: Radius.md,
    backgroundColor: 'rgba(196,181,253,0.15)',
    alignItems: 'center', justifyContent: 'center',
  },
  unlockBtn: { backgroundColor: Colors.primary },

  // Coach
  coachCard: { gap: Spacing.sm },
  coachHeader: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  coachDot: {
    width: 8, height: 8, borderRadius: 4,
    backgroundColor: Colors.success,
  },
  coachText: { color: Colors.textSecondary, fontStyle: 'italic' },
  coachActions: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, marginTop: 4 },
  coachBtn: { flex: 1 },
  chatIcon: {
    width: 40, height: 40, borderRadius: Radius.full,
    backgroundColor: Colors.surfaceSoft,
    alignItems: 'center', justifyContent: 'center',
  },

  // Trigger
  triggerCard: { gap: Spacing.base },
  triggerRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  triggerDot: {},
  triggerStats: { flexDirection: 'row', gap: Spacing.xl },
  triggerStat: { alignItems: 'center' },
  triggerVal: { color: Colors.textPrimary },
  triggerLabel: { color: Colors.textMuted, marginTop: 2 },
  gpsDot: {
    width: 24, height: 24, borderRadius: 12,
    backgroundColor: '#DCFCE7',
    alignItems: 'center', justifyContent: 'center',
  },

  fabWrap: { position: 'absolute', bottom: 72, right: Spacing.base },
  fab: {
    width: 56, height: 56, borderRadius: Radius.full,
    backgroundColor: Colors.primary,
    alignItems: 'center', justifyContent: 'center',
    ...Shadows.blue,
  },
});

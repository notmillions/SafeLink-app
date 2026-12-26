import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList } from '../navigation/types';
import {
  AppScreen, AppHeader, AppCard, SectionTitle,
  AppChip, AddChip, AppButton, BottomTabBar, MetricCard,
} from '../components';
import { Colors, Typography, Spacing, Radius, Shadows } from '../theme';
import { useAppStore } from '../store';
import {
  mockUser, mockPersonalSymptoms, mockDailyTracking, mockHeartRate,
} from '../data';

type Nav = StackNavigationProp<RootStackParamList, 'PersonalSpace'>;

const SYMPTOMS = ['fatigue', 'stress', 'maux de tête', 'essoufflement', 'palpitations', 'douleurs'];

export const PersonalSpaceScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { selectedSymptoms, toggleSymptom, personalNote, setPersonalNote } = useAppStore();
  const [noteText, setNoteText] = useState(personalNote ?? '');

  return (
    <AppScreen>
      <AppHeader
        title="Mon Espace"
        showBack
        onBack={() => navigation.goBack()}
        rightElement={
          <View style={styles.avatar}>
            <Ionicons name="person" size={16} color={Colors.textMuted} />
          </View>
        }
      />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Profile card */}
        <AppCard variant="default" style={styles.profileCard}>
          <View style={styles.profileRow}>
            <View style={styles.avatarLg}>
              <Ionicons name="person" size={32} color={Colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={Typography.h3}>{mockUser.firstName} {mockUser.lastName}</Text>
              <Text style={[Typography.body, { color: Colors.textMuted }]}>{mockUser.age} ans • Groupe {mockUser.bloodType}</Text>
              <View style={styles.braceletRow}>
                <Ionicons name="wifi" size={14} color={Colors.success} />
                <Text style={[Typography.caption, { color: Colors.success }]}>Bracelet {mockUser.braceletId}</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.editBtn}>
              <Ionicons name="pencil-outline" size={18} color={Colors.primary} />
            </TouchableOpacity>
          </View>
        </AppCard>

        {/* Vitals row */}
        <View style={styles.vitalsRow}>
          <MetricCard
            label="Fréquence cardiaque"
            value={mockHeartRate.value}
            unit={mockHeartRate.unit}
            trend={mockHeartRate.trend}
            iconName="heart-outline"
            style={{ flex: 1 }}
          />
          <MetricCard
            label="Hydratation"
            value={mockDailyTracking.hydration}
            unit="L"
            iconName="water-outline"
            style={{ flex: 1 }}
          />
        </View>

        {/* Symptoms */}
        <SectionTitle title="Symptômes du jour" />
        <AppCard variant="soft" style={styles.symptomsCard}>
          <View style={styles.chips}>
            {SYMPTOMS.map((s) => (
              <AppChip
                key={s}
                label={s}
                selected={selectedSymptoms.includes(s)}
                onPress={() => toggleSymptom(s)}
              />
            ))}
            <AddChip onPress={() => {}} />
          </View>
        </AppCard>

        {/* Daily steps */}
        <AppCard variant="default">
          <View style={styles.row}>
            <View style={styles.stepIconBox}>
              <Ionicons name="footsteps-outline" size={24} color={Colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[Typography.caption, { color: Colors.textMuted }]}>PAS AUJOURD'HUI</Text>
              <Text style={Typography.dataBold}>{mockDailyTracking.steps.toLocaleString('fr-FR')}</Text>
            </View>
            <View style={styles.progressWrap}>
              <View style={styles.progressBg}>
                <View style={[styles.progressFill, { width: `${Math.min((mockDailyTracking.steps / 10000) * 100, 100)}%` }]} />
              </View>
              <Text style={[Typography.caption, { color: Colors.textMuted }]}>Objectif : 10 000</Text>
            </View>
          </View>
        </AppCard>

        {/* Personal note */}
        <SectionTitle title="Note personnelle" />
        <AppCard variant="soft">
          <TouchableOpacity style={styles.noteArea} onPress={() => {}}>
            <Text style={[Typography.body, noteText ? { color: Colors.textPrimary } : { color: Colors.textMuted }]}>
              {noteText || 'Ajouter une note pour votre médecin…'}
            </Text>
            <Ionicons name="pencil-outline" size={16} color={Colors.textMuted} />
          </TouchableOpacity>
        </AppCard>

        {/* Access history shortcut */}
        <TouchableOpacity
          style={styles.accessRow}
          onPress={() => navigation.navigate('AccessHistory')}
        >
          <Ionicons name="time-outline" size={20} color={Colors.primary} />
          <Text style={[Typography.body, { flex: 1, color: Colors.primary, fontWeight: '600' }]}>
            Historique des accès
          </Text>
          <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
        </TouchableOpacity>

        {/* Privacy */}
        <TouchableOpacity
          style={styles.accessRow}
          onPress={() => navigation.navigate('PrivacySettings')}
        >
          <Ionicons name="shield-checkmark-outline" size={20} color={Colors.primary} />
          <Text style={[Typography.body, { flex: 1, color: Colors.primary, fontWeight: '600' }]}>
            Paramètres de confidentialité
          </Text>
          <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
        </TouchableOpacity>

        <View style={{ height: 100 }} />
      </ScrollView>
      <BottomTabBar activeTab="space" />
    </AppScreen>
  );
};

const styles = StyleSheet.create({
  scroll: { padding: Spacing.base, gap: Spacing.base },
  avatar: {
    width: 36, height: 36, borderRadius: Radius.full,
    backgroundColor: Colors.surfaceSoft, alignItems: 'center', justifyContent: 'center',
  },
  avatarLg: {
    width: 60, height: 60, borderRadius: Radius.full,
    backgroundColor: '#EFF6FF', alignItems: 'center', justifyContent: 'center',
  },
  profileCard: { gap: 0 },
  profileRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  braceletRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 },
  editBtn: { padding: Spacing.xs },
  vitalsRow: { flexDirection: 'row', gap: Spacing.sm },
  symptomsCard: {},
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.xs },
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  stepIconBox: {
    width: 48, height: 48, borderRadius: Radius.md,
    backgroundColor: '#EFF6FF', alignItems: 'center', justifyContent: 'center',
  },
  progressWrap: { alignItems: 'flex-end', gap: 4 },
  progressBg: {
    width: 80, height: 6, borderRadius: Radius.full,
    backgroundColor: Colors.border, overflow: 'hidden',
  },
  progressFill: { height: '100%', backgroundColor: Colors.primary, borderRadius: Radius.full },
  noteArea: {
    flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: Spacing.sm,
    minHeight: 60,
  },
  accessRow: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.sm,
    backgroundColor: Colors.surface, borderRadius: Radius.lg, padding: Spacing.base,
    ...Shadows.sm,
  },
});

import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList } from '../navigation/types';
import { AppScreen, AppCard, SectionTitle, StatusBadge } from '../components';
import { Colors, Typography, Spacing, Radius, Shadows } from '../theme';
import {
  mockEmergencyCard, mockTreatments, mockMedicalHistory, mockMedicalObservations,
  mockLastConsultation,
} from '../data';

type Nav = StackNavigationProp<RootStackParamList, 'MedicalProtected'>;

export const MedicalProtectedScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();

  return (
    <AppScreen>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Pro header */}
        <LinearGradient
          colors={[Colors.deepBlack, Colors.cardDark, '#1a2744']}
          style={styles.proHeader}
        >
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={22} color={Colors.white} />
          </TouchableOpacity>
          <View style={styles.proBadge}>
            <Ionicons name="shield-checkmark" size={14} color={Colors.electricBlue} />
            <Text style={styles.proBadgeText}>ACCÈS PROFESSIONNEL</Text>
          </View>
          <Text style={styles.proTitle}>Dossier Médical Complet</Text>
          <Text style={[Typography.body, { color: 'rgba(255,255,255,0.6)', textAlign: 'center' }]}>
            {mockEmergencyCard.user.firstName} {mockEmergencyCard.user.lastName} ·{' '}
            {mockEmergencyCard.user.age} ans
          </Text>
          <View style={styles.lastAccessRow}>
            <Ionicons name="time-outline" size={14} color={Colors.textMuted} />
            <Text style={[Typography.caption, { color: Colors.textMuted }]}>
              Dernière consultation : {mockLastConsultation.date} par {mockLastConsultation.origin}
            </Text>
          </View>
        </LinearGradient>

        {/* Identity summary */}
        <AppCard variant="default">
          <View style={styles.rowBetween}>
            <View style={{ gap: 4 }}>
              <Text style={[Typography.caption, { color: Colors.textMuted }]}>GROUPE SANGUIN</Text>
              <Text style={[Typography.dataBold, { color: Colors.error }]}>
                {mockEmergencyCard.bloodType}
              </Text>
            </View>
            <View style={{ gap: 4 }}>
              <Text style={[Typography.caption, { color: Colors.textMuted }]}>DONNEUR</Text>
              <Text style={[Typography.h3, { color: mockEmergencyCard.organDonor ? Colors.success : Colors.textMuted }]}>
                {mockEmergencyCard.organDonor ? 'Oui' : 'Non'}
              </Text>
            </View>
            <View style={{ gap: 4 }}>
              <Text style={[Typography.caption, { color: Colors.textMuted }]}>BRACELET ID</Text>
              <Text style={[Typography.bodyMd, { fontWeight: '700' }]}>
                #{mockEmergencyCard.user.braceletUid}
              </Text>
            </View>
          </View>
        </AppCard>

        {/* Allergies */}
        <SectionTitle title="Allergies" />
        <AppCard variant="soft">
          <View style={styles.chips}>
            {mockEmergencyCard.allergies.map(a => (
              <View
                key={a.id}
                style={[
                  styles.chip,
                  a.severity === 'critical' ? styles.chipCritical : styles.chipMild,
                ]}
              >
                <Text style={[
                  Typography.bodyMd,
                  { fontWeight: '700', color: a.severity === 'critical' ? Colors.error : Colors.warning },
                ]}>
                  {a.name}
                </Text>
                <Text style={[Typography.caption, { color: Colors.textMuted }]}>
                  {a.severity === 'critical' ? 'Critique' : 'Modérée'}
                </Text>
              </View>
            ))}
          </View>
        </AppCard>

        {/* Treatments */}
        <SectionTitle title="Traitements actifs" />
        <View style={{ gap: Spacing.sm }}>
          {mockTreatments.filter(t => t.isActive).map(t => (
            <AppCard key={t.id} variant="default">
              <View style={styles.treatmentRow}>
                <View style={styles.treatmentIcon}>
                  <Ionicons name={t.iconName as any} size={22} color={Colors.primary} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={Typography.h4}>{t.name}</Text>
                  <Text style={[Typography.bodyMd, { color: Colors.textMuted }]}>{t.dosage} · {t.frequency}</Text>
                </View>
                <StatusBadge variant="success" label="Actif" />
              </View>
            </AppCard>
          ))}
        </View>

        {/* Observations */}
        <SectionTitle title="Observations médicales" />
        <View style={{ gap: Spacing.sm }}>
          {mockMedicalObservations.map(obs => (
            <AppCard key={obs.id} variant={obs.isBlurred ? 'soft' : 'default'}>
              {obs.isBlurred ? (
                <View style={styles.blurredObs}>
                  <Ionicons name="lock-closed" size={20} color={Colors.textMuted} />
                  <Text style={[Typography.body, { color: Colors.textMuted }]}>
                    Contenu protégé — accès restreint
                  </Text>
                </View>
              ) : (
                <View style={{ gap: Spacing.xs }}>
                  <View style={styles.rowBetween}>
                    <Text style={[Typography.caption, { color: Colors.textMuted }]}>{obs.author}</Text>
                    <Text style={[Typography.caption, { color: Colors.textMuted }]}>{obs.date}</Text>
                  </View>
                  <Text style={Typography.body}>{obs.content}</Text>
                  {obs.isValidated && (
                    <View style={styles.validatedRow}>
                      <Ionicons name="checkmark-circle" size={14} color={Colors.success} />
                      <Text style={[Typography.caption, { color: Colors.success }]}>Validé</Text>
                    </View>
                  )}
                </View>
              )}
            </AppCard>
          ))}
        </View>

        {/* Medical history */}
        <SectionTitle title="Antécédents médicaux" />
        <AppCard variant="soft">
          {mockMedicalHistory.map((h, i) => (
            <View key={h.id}>
              <View style={styles.historyRow}>
                <View style={styles.historyDot} />
                <View style={{ flex: 1 }}>
                  <Text style={Typography.h4}>{h.title}</Text>
                  <Text style={[Typography.caption, { color: Colors.textMuted }]}>{h.date} · {h.location}</Text>
                </View>
                <StatusBadge variant="muted" label={h.category} />
              </View>
              {i < mockMedicalHistory.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
        </AppCard>

        <View style={{ height: 40 }} />
      </ScrollView>
    </AppScreen>
  );
};

const styles = StyleSheet.create({
  scroll: { gap: Spacing.base, paddingBottom: Spacing.xl },
  proHeader: {
    alignItems: 'center', gap: Spacing.sm,
    paddingVertical: Spacing.xl, paddingHorizontal: Spacing.base,
    borderBottomLeftRadius: Radius.xl, borderBottomRightRadius: Radius.xl,
  },
  backBtn: { position: 'absolute', top: Spacing.base, left: Spacing.base, padding: Spacing.xs },
  proBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: 'rgba(59,130,246,0.2)', paddingHorizontal: Spacing.sm,
    paddingVertical: 4, borderRadius: Radius.full,
  },
  proBadgeText: { color: Colors.electricBlue, fontSize: 11, fontWeight: '700', letterSpacing: 1 },
  proTitle: { color: Colors.white, fontSize: 22, fontWeight: '800' },
  lastAccessRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  chip: {
    paddingHorizontal: Spacing.sm, paddingVertical: Spacing.xs,
    borderRadius: Radius.md, gap: 2,
  },
  chipCritical: { backgroundColor: '#FEE2E2' },
  chipMild: { backgroundColor: '#FEF9C3' },
  treatmentRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  treatmentIcon: {
    width: 44, height: 44, borderRadius: Radius.md,
    backgroundColor: '#EFF6FF', alignItems: 'center', justifyContent: 'center',
  },
  blurredObs: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.sm,
    justifyContent: 'center', paddingVertical: Spacing.sm,
  },
  validatedRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  historyRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, paddingVertical: Spacing.sm },
  historyDot: {
    width: 8, height: 8, borderRadius: Radius.full, backgroundColor: Colors.primary,
  },
  divider: { height: 1, backgroundColor: Colors.divider },
});

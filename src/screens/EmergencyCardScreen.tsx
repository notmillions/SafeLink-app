import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList } from '../navigation/types';
import { AppScreen, AppButton, BottomTabBar, StatusBadge } from '../components';
import { Colors, Typography, Spacing, Radius, Shadows } from '../theme';
import { mockEmergencyCard } from '../data';

type Nav = StackNavigationProp<RootStackParamList, 'EmergencyCard'>;

export const EmergencyCardScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const card = mockEmergencyCard;

  const handleCall = (phone: string) => {
    Linking.openURL(`tel:${phone}`);
  };

  return (
    <AppScreen style={{ backgroundColor: Colors.background }}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.iconCircle}>
            <Ionicons name="medkit" size={28} color={Colors.error} />
          </View>
          <Text style={[Typography.h1, { textAlign: 'center' }]}>Fiche d'Urgence</Text>
          <Text style={[Typography.body, { color: Colors.textMuted, textAlign: 'center' }]}>
            Informations médicales prioritaires
          </Text>
        </View>

        {/* IDENTITY */}
        <View style={styles.identityCard}>
          <View style={styles.identityBorder} />
          <View style={styles.identityContent}>
            <Text style={Typography.h2}>
              {card.user.firstName} {card.user.lastName}
            </Text>
            <Text style={[Typography.body, { color: Colors.textMuted }]}>
              {card.user.age} ans
            </Text>
            {card.organDonor && (
              <View style={styles.donorBadge}>
                <Ionicons name="heart" size={12} color={Colors.white} />
                <Text style={styles.donorBadgeText}>Donneur d'organes</Text>
              </View>
            )}
          </View>
          <View style={styles.bloodTypeBox}>
            <Text style={styles.bloodTypeText}>{card.bloodType}</Text>
            <Text style={[Typography.caption, { color: Colors.error }]}>Groupe sanguin</Text>
          </View>
        </View>

        {/* ALLERGIES */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="warning" size={18} color={Colors.error} />
            <Text style={[Typography.h3, { color: Colors.error }]}>Allergies critiques</Text>
          </View>
          <View style={styles.chipsRow}>
            {card.allergies.filter(a => a.severity === 'critical').map((a) => (
              <View key={a.id} style={[styles.allergyChip, { backgroundColor: '#FEE2E2' }]}>
                <Ionicons name="close-circle" size={14} color={Colors.error} />
                <Text style={[Typography.bodyMd, { color: Colors.error, fontWeight: '700' }]}>{a.name}</Text>
              </View>
            ))}
            {card.allergies.filter(a => a.severity !== 'critical').map((a) => (
              <View key={a.id} style={[styles.allergyChip, { backgroundColor: '#FEF9C3' }]}>
                <Ionicons name="alert-circle" size={14} color={Colors.warning} />
                <Text style={[Typography.bodyMd, { color: Colors.warning, fontWeight: '600' }]}>{a.name}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* TREATMENTS */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="flask-outline" size={18} color={Colors.primary} />
            <Text style={Typography.h3}>Traitements en cours</Text>
          </View>
          <View style={styles.chipsRow}>
            {card.treatments.map((t) => (
              <View key={t.id} style={styles.treatmentChip}>
                <Text style={[Typography.bodyMd, { color: Colors.primary, fontWeight: '600' }]}>{t.name}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* MEDICAL NOTES */}
        {card.medicalNotes ? (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="document-text-outline" size={18} color={Colors.textMuted} />
              <Text style={Typography.h3}>Notes médicales</Text>
            </View>
            <View style={styles.notesBox}>
              <Text style={[Typography.body, { color: Colors.textSecondary }]}>{card.medicalNotes}</Text>
            </View>
          </View>
        ) : null}

        {/* EMERGENCY CONTACT */}
        <View style={styles.contactCard}>
          <View>
            <Text style={[Typography.caption, { color: Colors.textMuted }]}>CONTACT D'URGENCE</Text>
            <Text style={[Typography.h3, { marginTop: 2 }]}>{card.emergencyContact.name}</Text>
            <Text style={[Typography.body, { color: Colors.textMuted }]}>{card.emergencyContact.relation}</Text>
          </View>
          <TouchableOpacity
            style={styles.callBtn}
            onPress={() => handleCall(card.emergencyContact.phone)}
          >
            <Ionicons name="call" size={20} color={Colors.white} />
            <Text style={[Typography.buttonText, { color: Colors.white }]}>Appeler</Text>
          </TouchableOpacity>
        </View>

        {/* EMERGENCY CTA */}
        <View style={styles.emergencyCTA}>
          <TouchableOpacity style={styles.emergencyButton} onPress={() => handleCall('15')}>
            <Ionicons name="call" size={22} color={Colors.white} />
            <Text style={styles.emergencyButtonText}>APPEL D'URGENCE — 15</Text>
          </TouchableOpacity>
          <Text style={[Typography.caption, { color: Colors.textMuted, textAlign: 'center', marginTop: Spacing.xs }]}>
            Déclenche un appel immédiat au SAMU
          </Text>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      <BottomTabBar activeTab="emergency" />
    </AppScreen>
  );
};

const styles = StyleSheet.create({
  scroll: {
    padding: Spacing.base,
    gap: Spacing.base,
  },
  header: {
    alignItems: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.lg,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: Radius.full,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.sm,
  },
  identityCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: Spacing.base,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    ...Shadows.sm,
  },
  identityBorder: {
    width: 4,
    height: '100%',
    backgroundColor: Colors.error,
    borderRadius: Radius.full,
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
  },
  identityContent: {
    flex: 1,
    paddingLeft: Spacing.sm,
  },
  donorBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#EC4899',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: Radius.full,
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  donorBadgeText: {
    color: Colors.white,
    fontSize: 11,
    fontWeight: '700',
  },
  bloodTypeBox: {
    alignItems: 'center',
    backgroundColor: '#FEE2E2',
    borderRadius: Radius.md,
    padding: Spacing.sm,
    minWidth: 60,
  },
  bloodTypeText: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.error,
  },
  section: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: Spacing.base,
    gap: Spacing.sm,
    ...Shadows.sm,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
  },
  allergyChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.full,
  },
  treatmentChip: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.full,
    backgroundColor: '#EFF6FF',
  },
  notesBox: {
    backgroundColor: Colors.surfaceSoft,
    borderRadius: Radius.md,
    padding: Spacing.sm,
  },
  contactCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: Spacing.base,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    ...Shadows.sm,
  },
  callBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    backgroundColor: Colors.success,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.full,
  },
  emergencyCTA: {
    marginTop: Spacing.sm,
  },
  emergencyButton: {
    backgroundColor: Colors.error,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.md,
    borderRadius: Radius.lg,
    ...Shadows.red,
  },
  emergencyButtonText: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 1,
  },
});

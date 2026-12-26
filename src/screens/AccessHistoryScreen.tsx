import React from 'react';
import { View, Text, StyleSheet, ScrollView, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList } from '../navigation/types';
import { AppScreen, AppHeader, AppCard, SectionTitle, AccessLogItemCard } from '../components';
import { Colors, Typography, Spacing, Radius } from '../theme';
import { mockAccessLogs, mockAccessStats, mockLastConsultation } from '../data';

type Nav = StackNavigationProp<RootStackParamList, 'AccessHistory'>;

export const AccessHistoryScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();

  return (
    <AppScreen>
      <AppHeader
        title="Historique des accès"
        showBack
        onBack={() => navigation.goBack()}
      />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Stats row */}
        <View style={styles.statsRow}>
          <AppCard variant="default" style={styles.statCard}>
            <Text style={[Typography.dataBold, { color: Colors.textPrimary }]}>
              {mockAccessStats.totalConsultations}
            </Text>
            <Text style={[Typography.caption, { color: Colors.textMuted }]}>Total consultations</Text>
          </AppCard>
          <AppCard variant="default" style={{ ...styles.statCard, borderTopColor: Colors.error, borderTopWidth: 3 }}>
            <Text style={[Typography.dataBold, { color: Colors.error }]}>
              {mockAccessStats.emergencyAccess}
            </Text>
            <Text style={[Typography.caption, { color: Colors.textMuted }]}>Accès urgences</Text>
          </AppCard>
          <AppCard variant="default" style={{ ...styles.statCard, borderTopColor: Colors.primary, borderTopWidth: 3 }}>
            <Text style={[Typography.dataBold, { color: Colors.primary }]}>
              {mockAccessStats.professionalAccess}
            </Text>
            <Text style={[Typography.caption, { color: Colors.textMuted }]}>Accès pros</Text>
          </AppCard>
        </View>

        {/* Last consultation highlight */}
        <AppCard variant="soft">
          <View style={styles.lastConsultRow}>
            <View style={styles.lastIcon}>
              <Ionicons name="time" size={22} color={Colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[Typography.caption, { color: Colors.textMuted }]}>
                DERNIÈRE CONSULTATION
              </Text>
              <Text style={Typography.h4}>{mockLastConsultation.origin}</Text>
              <Text style={[Typography.bodyMd, { color: Colors.textMuted }]}>
                {mockLastConsultation.date} · {mockLastConsultation.time}
              </Text>
            </View>
          </View>
        </AppCard>

        {/* Info notice */}
        <View style={styles.infoBox}>
          <Ionicons name="information-circle-outline" size={16} color={Colors.info} />
          <Text style={[Typography.caption, { color: Colors.info, flex: 1 }]}>
            Chaque accès NFC est horodaté et chiffré. Vous pouvez contester un accès non reconnu.
          </Text>
        </View>

        {/* Access log list */}
        <SectionTitle title="Tous les accès" />
        <View style={{ gap: Spacing.xs }}>
          {mockAccessLogs.map((item) => (
            <AccessLogItemCard key={item.id} item={item} />
          ))}
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </AppScreen>
  );
};

const styles = StyleSheet.create({
  scroll: { padding: Spacing.base, gap: Spacing.base },
  statsRow: { flexDirection: 'row', gap: Spacing.sm },
  statCard: { flex: 1, alignItems: 'center', gap: 2 },
  lastConsultRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  lastIcon: {
    width: 48, height: 48, borderRadius: Radius.md,
    backgroundColor: '#EFF6FF', alignItems: 'center', justifyContent: 'center',
  },
  infoBox: {
    flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.xs,
    backgroundColor: '#E0F2FE', borderRadius: Radius.md, padding: Spacing.sm,
  },
});

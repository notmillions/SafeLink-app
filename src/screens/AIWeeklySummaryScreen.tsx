import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList } from '../navigation/types';
import { AppScreen, AppHeader, AppCard, SectionTitle, MetricCard } from '../components';
import { Colors, Typography, Spacing, Radius } from '../theme';
import { mockWeeklySummary } from '../data';

type Nav = StackNavigationProp<RootStackParamList, 'AIWeeklySummary'>;

const BAR_MAX_HEIGHT = 60;

export const AIWeeklySummaryScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const s = mockWeeklySummary;

  return (
    <AppScreen>
      <AppHeader
        title="Bilan hebdomadaire"
        showBack
        onBack={() => navigation.goBack()}
      />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Hero */}
        <LinearGradient
          colors={['#1E1B4B', '#4338CA', '#6366F1']}
          style={styles.hero}
        >
          <Text style={[Typography.caption, { color: 'rgba(255,255,255,0.6)' }]}>
            {s.weekLabel}
          </Text>
          <View style={styles.heroScore}>
            <Text style={styles.heroScoreText}>{s.vitalityScore}</Text>
            <Text style={styles.heroScoreUnit}>/100</Text>
          </View>
          <Text style={[Typography.h3, { color: Colors.white }]}>Score de vitalité</Text>
          <View style={styles.trendBadge}>
            <Ionicons name="trending-up" size={14} color={s.trendColor} />
            <Text style={[Typography.caption, { color: s.trendColor, fontWeight: '700' }]}>{s.trend}</Text>
          </View>
          {/* AI analysis */}
          <View style={styles.analysisBox}>
            <Ionicons name="sparkles" size={14} color={Colors.aiYellow as string} />
            <Text style={[Typography.bodyMd, { color: 'rgba(255,255,255,0.85)', flex: 1, lineHeight: 20 }]}>
              {s.aiAnalysis}
            </Text>
          </View>
        </LinearGradient>

        {/* Sleep chart */}
        <SectionTitle title="Sommeil cette semaine" />
        <AppCard variant="default">
          <View style={styles.chart}>
            {s.sleepData.map((entry, i) => (
              <View key={i} style={styles.barCol}>
                <View
                  style={[
                    styles.bar,
                    {
                      height: (entry.value / entry.maxValue) * BAR_MAX_HEIGHT,
                      backgroundColor:
                        entry.value >= 8 ? Colors.success :
                        entry.value >= 7 ? Colors.primary : Colors.warning,
                    },
                  ]}
                />
                <Text style={[Typography.caption, { color: Colors.textMuted }]}>
                  {entry.day.slice(0, 1)}
                </Text>
              </View>
            ))}
          </View>
        </AppCard>

        {/* Metrics row */}
        <View style={styles.metricsRow}>
          <MetricCard label="Fréq. cardiaque" value={s.heartRate} unit="BPM" iconName="heart-outline" style={{ flex: 1 }} />
          <MetricCard label="Pas/jour" value={s.dailySteps} unit="pas" iconName="footsteps-outline" style={{ flex: 1 }} />
        </View>
        <View style={styles.metricsRow}>
          <MetricCard label="Température" value={s.temperature} unit="°C" iconName="thermometer-outline" style={{ flex: 1 }} />
          <MetricCard label="Hydratation" value={s.hydration} unit="L" iconName="water-outline" style={{ flex: 1 }} />
        </View>

        {/* Emotional balance */}
        <SectionTitle title="Équilibre émotionnel" />
        <AppCard variant="soft">
          <View style={{ gap: Spacing.sm }}>
            {s.emotionalBalance.map((entry, i) => (
              <View key={i} style={styles.balanceRow}>
                <Text style={[Typography.bodyMd, { width: 90, fontSize: 11, color: Colors.textMuted }]}>
                  {entry.period}
                </Text>
                <View style={[styles.balancePill, { backgroundColor: entry.color + '22', borderColor: entry.color + '44', borderWidth: 1 }]}>
                  <Text style={[Typography.caption, { color: entry.color, fontWeight: '700' }]}>
                    {entry.label}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </AppCard>

        {/* AI quote */}
        <AppCard variant="dark" style={styles.quoteCard}>
          <Ionicons name="sparkles" size={18} color={Colors.aiYellow as string} />
          <Text style={[Typography.body, { color: Colors.white, fontStyle: 'italic', lineHeight: 22 }]}>
            "{s.aiQuote}"
          </Text>
        </AppCard>

        <View style={{ height: 40 }} />
      </ScrollView>
    </AppScreen>
  );
};

const styles = StyleSheet.create({
  scroll: { gap: Spacing.base },
  hero: {
    alignItems: 'center', gap: Spacing.sm,
    paddingVertical: Spacing.xl, paddingHorizontal: Spacing.base,
    borderBottomLeftRadius: Radius.xl, borderBottomRightRadius: Radius.xl,
  },
  heroScore: { flexDirection: 'row', alignItems: 'baseline', gap: 4 },
  heroScoreText: { fontSize: 72, fontWeight: '800', color: Colors.white },
  heroScoreUnit: { fontSize: 22, color: 'rgba(255,255,255,0.5)' },
  trendBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: 'rgba(255,255,255,0.12)', paddingHorizontal: Spacing.sm,
    paddingVertical: 4, borderRadius: Radius.full,
  },
  analysisBox: {
    flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.xs,
    backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: Radius.md,
    padding: Spacing.sm, width: '100%',
  },
  chart: {
    flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between',
    paddingHorizontal: Spacing.sm, height: BAR_MAX_HEIGHT + 24,
  },
  barCol: { alignItems: 'center', gap: 4, flex: 1 },
  bar: { width: '60%', borderRadius: Radius.sm, minHeight: 4 },
  metricsRow: { flexDirection: 'row', gap: Spacing.sm, paddingHorizontal: Spacing.base },
  balanceRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  balancePill: {
    paddingHorizontal: Spacing.sm, paddingVertical: 4, borderRadius: Radius.full,
  },
  quoteCard: { marginHorizontal: Spacing.base, gap: Spacing.sm },
});

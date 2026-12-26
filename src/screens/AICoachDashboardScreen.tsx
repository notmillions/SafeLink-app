import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList } from '../navigation/types';
import {
  AppScreen, AppCard, SectionTitle, AIInsightCard, BottomTabBar,
} from '../components';
import { Colors, Typography, Spacing, Radius, Shadows } from '../theme';
import { useAppStore } from '../store';
import { mockReminders, mockRecommendations, mockWeeklySummary, mockChatSuggestions } from '../data';

type Nav = StackNavigationProp<RootStackParamList, 'AICoachDashboard'>;

export const AICoachDashboardScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { vitalityScore } = useAppStore();

  return (
    <AppScreen>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Header gradient */}
        <LinearGradient
          colors={['#1E1B4B', '#312E81', '#4338CA']}
          style={styles.headerGradient}
        >
          <View style={styles.headerRow}>
            <View>
              <Text style={[Typography.caption, { color: 'rgba(255,255,255,0.6)' }]}>MON COACH IA</Text>
              <Text style={[Typography.h2, { color: Colors.white }]}>Bonjour, Marc 👋</Text>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('AIChat')}>
              <View style={styles.chatFab}>
                <Ionicons name="chatbubble-ellipses" size={22} color={Colors.aiLavender as string} />
              </View>
            </TouchableOpacity>
          </View>

          {/* Vitality score */}
          <View style={styles.vitalityCard}>
            <View style={{ flex: 1 }}>
              <Text style={[Typography.caption, { color: 'rgba(255,255,255,0.6)' }]}>Score de vitalité</Text>
              <View style={styles.scoreRow}>
                <Text style={styles.scoreText}>{vitalityScore ?? mockWeeklySummary.vitalityScore}</Text>
                <Text style={styles.scoreMax}>/100</Text>
              </View>
              <Text style={[Typography.caption, { color: Colors.aiMint as string }]}>
                {mockWeeklySummary.trend}
              </Text>
            </View>
            <View style={styles.scoreCircle}>
              <Text style={styles.scoreCircleText}>{vitalityScore ?? mockWeeklySummary.vitalityScore}</Text>
            </View>
          </View>

          {/* AI quote */}
          <View style={styles.quoteBox}>
            <Ionicons name="sparkles" size={14} color={Colors.aiYellow as string} />
            <Text style={[Typography.bodyMd, { color: 'rgba(255,255,255,0.85)', flex: 1, fontStyle: 'italic' }]}>
              "{mockWeeklySummary.aiQuote}"
            </Text>
          </View>
        </LinearGradient>

        {/* Quick actions */}
        <View style={styles.quickRow}>
          {[
            { icon: 'happy-outline', label: 'Check-in', color: Colors.aiMint as string, screen: 'AICheckIn' as const },
            { icon: 'stats-chart-outline', label: 'Semaine', color: Colors.aiLavender as string, screen: 'AIWeeklySummary' as const },
            { icon: 'bulb-outline', label: 'Conseils', color: Colors.aiPeach as string, screen: 'AIRecommendations' as const },
            { icon: 'chatbubbles-outline', label: 'Chat IA', color: Colors.aiYellow as string, screen: 'AIChat' as const },
          ].map((a) => (
            <TouchableOpacity
              key={a.label}
              style={styles.quickItem}
              onPress={() => navigation.navigate(a.screen)}
            >
              <View style={[styles.quickIcon, { backgroundColor: a.color + '30' }]}>
                <Ionicons name={a.icon as any} size={22} color={a.color} />
              </View>
              <Text style={[Typography.caption, { fontWeight: '600', textAlign: 'center' }]}>{a.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Today's reminders */}
        <SectionTitle title="Rappels du jour" />
        <AppCard variant="soft">
          {mockReminders.map((r, i) => (
            <View key={r.id}>
              <View style={styles.reminderRow}>
                <View style={[styles.reminderIcon, { backgroundColor: Colors.primary + '1A' }]}>
                  <Ionicons name={r.iconName as any} size={18} color={Colors.primary} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={Typography.h4}>{r.label}</Text>
                  <Text style={[Typography.caption, { color: Colors.textMuted }]}>{r.sublabel}</Text>
                </View>
                <Text style={[Typography.bodyMd, { color: Colors.textMuted, fontWeight: '600' }]}>{r.time}</Text>
              </View>
              {i < mockReminders.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
        </AppCard>

        {/* AI Recommendations */}
        <SectionTitle
          title="Recommandations IA"
          actionLabel="Tout voir"
          onAction={() => navigation.navigate('AIRecommendations')}
        />
        <View style={{ gap: Spacing.sm }}>
          {mockRecommendations.slice(0, 2).map((r) => (
            <AIInsightCard key={r.id} recommendation={r} />
          ))}
        </View>

        {/* Chat suggestions */}
        <SectionTitle title="Continuer la conversation" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.suggestionsRow}>
          {mockChatSuggestions.map((s, i) => (
            <TouchableOpacity
              key={i}
              style={styles.suggestionChip}
              onPress={() => navigation.navigate('AIChat')}
            >
              <Text style={[Typography.bodyMd, { color: Colors.primary, fontWeight: '600' }]}>{s}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={{ height: 100 }} />
      </ScrollView>
      <BottomTabBar activeTab="coach" />
    </AppScreen>
  );
};

const styles = StyleSheet.create({
  scroll: { gap: Spacing.base },
  headerGradient: {
    padding: Spacing.base, paddingTop: Spacing.lg, gap: Spacing.base,
    borderBottomLeftRadius: Radius.xl, borderBottomRightRadius: Radius.xl,
  },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  chatFab: {
    width: 48, height: 48, borderRadius: Radius.full,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center', justifyContent: 'center',
  },
  vitalityCard: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.base,
    backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: Radius.lg, padding: Spacing.base,
  },
  scoreRow: { flexDirection: 'row', alignItems: 'baseline', gap: 4 },
  scoreText: { fontSize: 42, fontWeight: '800', color: Colors.white },
  scoreMax: { fontSize: 16, color: 'rgba(255,255,255,0.5)' },
  scoreCircle: {
    width: 72, height: 72, borderRadius: Radius.full,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderWidth: 3, borderColor: Colors.aiMint as string,
    alignItems: 'center', justifyContent: 'center',
  },
  scoreCircleText: { fontSize: 24, fontWeight: '800', color: Colors.white },
  quoteBox: {
    flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.xs,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: Radius.md, padding: Spacing.sm,
  },
  quickRow: {
    flexDirection: 'row', justifyContent: 'space-around',
    paddingHorizontal: Spacing.base,
  },
  quickItem: { alignItems: 'center', gap: Spacing.xs, flex: 1 },
  quickIcon: {
    width: 52, height: 52, borderRadius: Radius.lg,
    alignItems: 'center', justifyContent: 'center',
  },
  reminderRow: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, paddingVertical: Spacing.xs,
  },
  reminderIcon: {
    width: 40, height: 40, borderRadius: Radius.md, alignItems: 'center', justifyContent: 'center',
  },
  divider: { height: 1, backgroundColor: Colors.divider },
  suggestionsRow: { paddingHorizontal: Spacing.base },
  suggestionChip: {
    backgroundColor: '#EFF6FF', paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm, borderRadius: Radius.full, marginRight: Spacing.sm,
  },
});

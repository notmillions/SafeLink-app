import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList } from '../navigation/types';
import { AppScreen, AppHeader, AIInsightCard, AppCard } from '../components';
import { Colors, Typography, Spacing, Radius } from '../theme';
import { mockRecommendations, mockAITips } from '../data';

type Nav = StackNavigationProp<RootStackParamList, 'AIRecommendations'>;

export const AIRecommendationsScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();

  return (
    <AppScreen>
      <AppHeader
        title="Recommandations IA"
        showBack
        onBack={() => navigation.goBack()}
      />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Header info */}
        <AppCard variant="soft">
          <View style={styles.infoRow}>
            <View style={styles.infoIcon}>
              <Ionicons name="sparkles" size={22} color={Colors.aiLavender as string} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={Typography.h4}>Basé sur votre profil</Text>
              <Text style={[Typography.caption, { color: Colors.textMuted }]}>
                3 recommandations mises à jour aujourd'hui
              </Text>
            </View>
          </View>
        </AppCard>

        {/* All recommendations */}
        <Text style={Typography.h3}>Recommandations personnalisées</Text>
        <View style={{ gap: Spacing.sm }}>
          {mockRecommendations.map(r => (
            <AIInsightCard key={r.id} recommendation={r} />
          ))}
        </View>

        {/* Tips */}
        <Text style={[Typography.h3, { marginTop: Spacing.sm }]}>Conseils rapides</Text>
        <View style={{ gap: Spacing.sm }}>
          {mockAITips.map((tip, i) => (
            <AppCard key={i} variant="default">
              <View style={styles.tipRow}>
                <View style={[styles.tipIcon, { backgroundColor: (tip.accentColor ?? Colors.primary) + '1A' }]}>
                  <Ionicons name={tip.iconName as any} size={20} color={tip.accentColor ?? Colors.primary} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={Typography.h4}>{tip.title}</Text>
                  <Text style={[Typography.bodyMd, { color: Colors.textMuted }]}>{tip.description}</Text>
                </View>
              </View>
            </AppCard>
          ))}
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </AppScreen>
  );
};

const styles = StyleSheet.create({
  scroll: { padding: Spacing.base, gap: Spacing.base },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  infoIcon: {
    width: 48, height: 48, borderRadius: Radius.md,
    backgroundColor: '#1E1B4B', alignItems: 'center', justifyContent: 'center',
  },
  tipRow: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.sm },
  tipIcon: {
    width: 44, height: 44, borderRadius: Radius.md, alignItems: 'center', justifyContent: 'center',
  },
});

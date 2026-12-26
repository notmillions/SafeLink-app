import React from 'react';
import { View, Text, StyleSheet, ScrollView, Switch, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList } from '../navigation/types';
import { AppScreen, AppHeader, AppCard, SectionTitle } from '../components';
import { Colors, Typography, Spacing, Radius, Shadows } from '../theme';
import { useAppStore } from '../store';
import { mockPrivacyDevices } from '../data';

type Nav = StackNavigationProp<RootStackParamList, 'PrivacySettings'>;

const SettingRow: React.FC<{
  icon: string;
  iconColor?: string;
  title: string;
  subtitle: string;
  value: boolean;
  onToggle: () => void;
}> = ({ icon, iconColor = Colors.primary, title, subtitle, value, onToggle }) => (
  <View style={styles.settingRow}>
    <View style={[styles.settingIcon, { backgroundColor: iconColor + '1A' }]}>
      <Ionicons name={icon as any} size={20} color={iconColor} />
    </View>
    <View style={{ flex: 1 }}>
      <Text style={Typography.h4}>{title}</Text>
      <Text style={[Typography.caption, { color: Colors.textMuted }]}>{subtitle}</Text>
    </View>
    <Switch
      value={value}
      onValueChange={onToggle}
      trackColor={{ false: Colors.border, true: Colors.primary }}
      thumbColor={Colors.white}
    />
  </View>
);

export const PrivacySettingsScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const {
    healthAnalyticsEnabled, toggleHealthAnalytics,
    aiDataSharingEnabled, toggleAIDataSharing,
  } = useAppStore();

  return (
    <AppScreen>
      <AppHeader
        title="Confidentialité"
        showBack
        onBack={() => navigation.goBack()}
      />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Compliance badges */}
        <View style={styles.badgesRow}>
          {['RGPD', 'HDS', 'ISO 27001'].map((b) => (
            <View key={b} style={styles.badge}>
              <Ionicons name="checkmark-circle" size={14} color={Colors.success} />
              <Text style={[Typography.caption, { color: Colors.success, fontWeight: '700' }]}>{b}</Text>
            </View>
          ))}
        </View>

        {/* Data toggles */}
        <SectionTitle title="Données partagées" />
        <AppCard variant="default">
          <View style={{ gap: Spacing.sm }}>
            <SettingRow
              icon="analytics-outline"
              title="Analyses de santé"
              subtitle="Améliorer la précision des recommandations IA"
              value={healthAnalyticsEnabled}
              onToggle={toggleHealthAnalytics}
            />
            <View style={styles.divider} />
            <SettingRow
              icon="sparkles-outline"
              iconColor={Colors.aiLavender as string}
              title="Données Coach IA"
              subtitle="Partager l'historique avec l'assistant IA"
              value={aiDataSharingEnabled}
              onToggle={toggleAIDataSharing}
            />
          </View>
        </AppCard>

        {/* Who can access */}
        <SectionTitle title="Contrôle des accès" />
        <AppCard variant="soft">
          {[
            { icon: 'person-outline', label: 'Moi-même', sublabel: 'Toujours autorisé', color: Colors.primary },
            { icon: 'medkit-outline', label: "Équipes d'urgence", sublabel: 'Autorisé via NFC', color: Colors.error },
            { icon: 'briefcase-outline', label: 'Professionnels de santé', sublabel: 'Sur authentification RPPS', color: Colors.info },
          ].map((item, i) => (
            <View key={i}>
              <View style={styles.accessRow}>
                <View style={[styles.settingIcon, { backgroundColor: item.color + '1A' }]}>
                  <Ionicons name={item.icon as any} size={18} color={item.color} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={Typography.h4}>{item.label}</Text>
                  <Text style={[Typography.caption, { color: Colors.textMuted }]}>{item.sublabel}</Text>
                </View>
                <Ionicons name="checkmark-circle" size={20} color={Colors.success} />
              </View>
              {i < 2 && <View style={styles.divider} />}
            </View>
          ))}
        </AppCard>

        {/* Trusted devices */}
        <SectionTitle title="Appareils de confiance" />
        <AppCard variant="default">
          {mockPrivacyDevices.map((d, i) => (
            <View key={d.id}>
              <View style={styles.deviceRow}>
                <Ionicons name={d.icon as any} size={24} color={Colors.textPrimary} />
                <View style={{ flex: 1 }}>
                  <Text style={Typography.h4}>{d.name}</Text>
                  <Text style={[Typography.caption, { color: Colors.textMuted }]}>{d.lastSeen}</Text>
                </View>
                {d.isCurrent && (
                  <View style={styles.currentBadge}>
                    <Text style={styles.currentBadgeText}>Actuel</Text>
                  </View>
                )}
              </View>
              {i < mockPrivacyDevices.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
        </AppCard>

        {/* Danger zone */}
        <SectionTitle title="Zone de gestion" />
        <AppCard variant="soft">
          <TouchableOpacity style={styles.dangerRow}>
            <Ionicons name="download-outline" size={20} color={Colors.primary} />
            <Text style={[Typography.body, { flex: 1, color: Colors.primary }]}>Exporter mes données</Text>
            <Ionicons name="chevron-forward" size={16} color={Colors.textMuted} />
          </TouchableOpacity>
          <View style={styles.divider} />
          <TouchableOpacity style={styles.dangerRow}>
            <Ionicons name="trash-outline" size={20} color={Colors.error} />
            <Text style={[Typography.body, { flex: 1, color: Colors.error }]}>Supprimer mes données</Text>
            <Ionicons name="chevron-forward" size={16} color={Colors.textMuted} />
          </TouchableOpacity>
        </AppCard>

        <View style={{ height: 40 }} />
      </ScrollView>
    </AppScreen>
  );
};

const styles = StyleSheet.create({
  scroll: { padding: Spacing.base, gap: Spacing.base },
  badgesRow: { flexDirection: 'row', gap: Spacing.sm },
  badge: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: '#DCFCE7', paddingHorizontal: Spacing.sm,
    paddingVertical: 4, borderRadius: Radius.full,
  },
  settingRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  settingIcon: {
    width: 40, height: 40, borderRadius: Radius.md,
    alignItems: 'center', justifyContent: 'center',
  },
  divider: { height: 1, backgroundColor: Colors.divider },
  accessRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, paddingVertical: Spacing.xs },
  deviceRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, paddingVertical: Spacing.xs },
  currentBadge: {
    backgroundColor: Colors.primary, paddingHorizontal: Spacing.sm,
    paddingVertical: 2, borderRadius: Radius.full,
  },
  currentBadgeText: { color: Colors.white, fontSize: 11, fontWeight: '700' },
  dangerRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, paddingVertical: Spacing.xs },
});

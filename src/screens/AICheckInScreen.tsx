import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList } from '../navigation/types';
import { AppScreen, AppHeader, AppButton, AppCard } from '../components';
import { Colors, Typography, Spacing, Radius } from '../theme';
import { useAppStore } from '../store';
import type { MoodLevel, CheckInData } from '../types';

type Nav = StackNavigationProp<RootStackParamList, 'AICheckIn'>;

const MOODS: { level: MoodLevel; emoji: string; label: string }[] = [
  { level: 'low', emoji: '😔', label: 'Difficile' },
  { level: 'neutral', emoji: '😐', label: 'Neutre' },
  { level: 'good', emoji: '🙂', label: 'Bien' },
  { level: 'great', emoji: '😄', label: 'Excellent' },
];

type SliderRowProps = {
  label: string;
  value: number;
  onChange: (v: number) => void;
  color: string;
};

const SliderRow: React.FC<SliderRowProps> = ({ label, value, onChange, color }) => (
  <View style={{ gap: Spacing.xs }}>
    <View style={styles.sliderHeader}>
      <Text style={Typography.h4}>{label}</Text>
      <Text style={[Typography.bodyMd, { color, fontWeight: '700' }]}>{value}%</Text>
    </View>
    <View style={styles.sliderTrack}>
      {[0, 25, 50, 75, 100].map((step) => (
        <TouchableOpacity
          key={step}
          style={[
            styles.sliderStep,
            value >= step ? { backgroundColor: color } : { backgroundColor: Colors.border },
          ]}
          onPress={() => onChange(step)}
        />
      ))}
      <View style={[styles.sliderFill, { width: `${value}%`, backgroundColor: color }]} />
    </View>
  </View>
);

export const AICheckInScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { saveCheckIn } = useAppStore();
  const [mood, setMood] = useState<MoodLevel>('good');
  const [sleep, setSleep] = useState(75);
  const [stress, setStress] = useState(30);
  const [energy, setEnergy] = useState(65);

  const handleSave = () => {
    const data: CheckInData = {
      date: new Date().toISOString(),
      mood,
      sleepQuality: sleep,
      stressLevel: stress,
      energyLevel: energy,
    };
    saveCheckIn(data);
    navigation.goBack();
  };

  return (
    <AppScreen>
      <AppHeader
        title="Check-in quotidien"
        showBack
        onBack={() => navigation.goBack()}
      />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Gradient banner */}
        <LinearGradient
          colors={['#1E1B4B', '#4338CA']}
          style={styles.banner}
        >
          <Ionicons name="happy-outline" size={40} color={Colors.aiMint as string} />
          <Text style={[Typography.h2, { color: Colors.white }]}>Comment allez-vous ?</Text>
          <Text style={[Typography.body, { color: 'rgba(255,255,255,0.7)', textAlign: 'center' }]}>
            Ce check-in aide votre Coach IA à personnaliser vos recommandations
          </Text>
        </LinearGradient>

        {/* Mood selector */}
        <AppCard variant="default">
          <Text style={[Typography.h3, { marginBottom: Spacing.sm }]}>Humeur générale</Text>
          <View style={styles.moodRow}>
            {MOODS.map((m) => (
              <TouchableOpacity
                key={m.level}
                onPress={() => setMood(m.level)}
                style={[styles.moodBtn, mood === m.level && styles.moodBtnActive]}
              >
                <Text style={{ fontSize: 28 }}>{m.emoji}</Text>
                <Text style={[
                  Typography.caption,
                  { fontWeight: '600', color: mood === m.level ? Colors.primary : Colors.textMuted },
                ]}>
                  {m.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </AppCard>

        {/* Sliders */}
        <AppCard variant="default" style={{ gap: Spacing.md }}>
          <SliderRow
            label="Qualité du sommeil"
            value={sleep}
            onChange={setSleep}
            color={Colors.primary}
          />
          <View style={styles.divider} />
          <SliderRow
            label="Niveau de stress"
            value={stress}
            onChange={setStress}
            color={Colors.warning}
          />
          <View style={styles.divider} />
          <SliderRow
            label="Énergie ressentie"
            value={energy}
            onChange={setEnergy}
            color={Colors.success}
          />
        </AppCard>

        {/* Summary preview */}
        <AppCard variant="soft">
          <View style={styles.summaryRow}>
            {[
              { label: 'Sommeil', val: sleep + '%', color: Colors.primary },
              { label: 'Stress', val: stress + '%', color: Colors.warning },
              { label: 'Énergie', val: energy + '%', color: Colors.success },
            ].map((item) => (
              <View key={item.label} style={styles.summaryItem}>
                <Text style={[Typography.dataBold, { color: item.color, fontSize: 22 }]}>{item.val}</Text>
                <Text style={[Typography.caption, { color: Colors.textMuted }]}>{item.label}</Text>
              </View>
            ))}
          </View>
        </AppCard>

        <AppButton
          label="Valider mon check-in"
          onPress={handleSave}
          leftIcon={<Ionicons name="checkmark-circle-outline" size={18} color={Colors.white} />}
        />

        <View style={{ height: 40 }} />
      </ScrollView>
    </AppScreen>
  );
};

const styles = StyleSheet.create({
  scroll: { gap: Spacing.base, padding: Spacing.base },
  banner: {
    alignItems: 'center', gap: Spacing.sm, padding: Spacing.xl,
    borderRadius: Radius.xl,
  },
  moodRow: { flexDirection: 'row', justifyContent: 'space-between', gap: Spacing.xs },
  moodBtn: {
    flex: 1, alignItems: 'center', gap: 4, paddingVertical: Spacing.sm,
    borderRadius: Radius.lg, borderWidth: 2, borderColor: 'transparent',
  },
  moodBtnActive: { borderColor: Colors.primary, backgroundColor: '#EFF6FF' },
  sliderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sliderTrack: {
    height: 8, backgroundColor: Colors.border, borderRadius: Radius.full,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 0, overflow: 'hidden', position: 'relative',
  },
  sliderStep: { width: 16, height: 16, borderRadius: 8, zIndex: 1 },
  sliderFill: { position: 'absolute', left: 0, top: 0, height: 8, borderRadius: Radius.full },
  divider: { height: 1, backgroundColor: Colors.divider },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-around' },
  summaryItem: { alignItems: 'center', gap: 4 },
});

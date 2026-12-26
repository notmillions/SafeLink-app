import React, { useState } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList } from '../navigation/types';
import { AppScreen, AppHeader, AppButton, AppCard } from '../components';
import { Colors, Typography, Spacing, Radius, Shadows } from '../theme';
import { useAppStore } from '../store';

type Nav = StackNavigationProp<RootStackParamList, 'ScanBracelet'>;

export const ScanBraceletScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { setBraceletDetected, braceletDetected } = useAppStore();
  const [scanning, setScanning] = useState(false);

  const handleScan = () => {
    setScanning(true);
    setTimeout(() => {
      setBraceletDetected(true);
      setScanning(false);
    }, 1800);
  };

  return (
    <AppScreen>
      <AppHeader
        title="Safe-Link"
        showBack
        onBack={() => navigation.goBack()}
        showNotification
        rightElement={
          <View style={styles.avatarSmall}>
            <Ionicons name="person" size={14} color={Colors.textMuted} />
          </View>
        }
      />

      {/* Dark NFC Zone */}
      <View style={styles.nfcZone}>
        <LinearGradient
          colors={[Colors.deepBlack, '#0D1B3E', Colors.anthracite]}
          style={styles.nfcGradient}
        >
          {braceletDetected && (
            <View style={styles.activeBadge}>
              <Text style={styles.activeBadgeText}>ACTIVE</Text>
            </View>
          )}

          {/* Rings */}
          <View style={styles.rings}>
            <View style={[styles.ring, styles.ring3]} />
            <View style={[styles.ring, styles.ring2]} />
            <View style={[styles.ring, styles.ring1]} />
            <View style={styles.braceletBox}>
              <Ionicons name="watch-outline" size={40} color={Colors.white} />
            </View>
          </View>

          <Text style={styles.nfcTitle}>Approchez votre{'\n'}smartphone du bracelet</Text>

          {braceletDetected && (
            <View style={styles.deviceInfo}>
              <View style={styles.deviceDot}>
                <Ionicons name="radio-button-on" size={16} color={Colors.success} />
              </View>
              <View>
                <Text style={[Typography.caption, { color: Colors.textMuted }]}>DISPOSITIF IDENTIFIÉ</Text>
                <Text style={[Typography.h4, { color: Colors.white }]}>Bracelet Safe-Link v2.4</Text>
              </View>
              <Text style={[Typography.caption, { color: Colors.textMuted, marginLeft: 'auto' }]}>
                UID:{'\n'}#C0C7D1
              </Text>
            </View>
          )}
        </LinearGradient>
      </View>

      {/* Bottom section */}
      <View style={styles.bottom}>
        {braceletDetected ? (
          <AppButton
            label="Ouvrir la fiche d'urgence"
            onPress={() => navigation.navigate('EmergencyCard')}
            leftIcon={<Ionicons name="briefcase-outline" size={18} color={Colors.white} />}
          />
        ) : (
          <AppButton
            label={scanning ? 'Recherche en cours...' : 'Lancer le scan NFC'}
            onPress={handleScan}
            loading={scanning}
          />
        )}

        <AppCard variant="soft" style={styles.howCard}>
          <Text style={Typography.h4}>Comment ça marche ?</Text>
          <Text style={[Typography.body, { marginTop: Spacing.xs }]}>
            Placez le haut de votre iPhone ou le centre de votre Android contre le cadran du bracelet. La technologie NFC transmettra instantanément les données médicales sécurisées.
          </Text>
        </AppCard>

        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Ionicons name="lock-closed" size={24} color={Colors.primary} />
            <Text style={[Typography.h4, { marginTop: 4 }]}>Chiffré</Text>
            <Text style={[Typography.caption, { color: Colors.textMuted }]}>Données AES-256</Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="help-circle-outline" size={24} color={Colors.textMuted} />
            <Text style={[Typography.h4, { marginTop: 4 }]}>Aide</Text>
            <Text style={[Typography.caption, { color: Colors.textMuted }]}>Guide de scan</Text>
          </View>
        </View>
      </View>
    </AppScreen>
  );
};

const styles = StyleSheet.create({
  nfcZone: { height: 360 },
  nfcGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.base,
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.lg,
  },
  activeBadge: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.full,
    position: 'absolute',
    top: Spacing.base,
  },
  activeBadgeText: {
    color: Colors.white,
    fontWeight: '700',
    fontSize: 12,
    letterSpacing: 1,
  },
  rings: {
    width: 200,
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  ring: {
    position: 'absolute',
    borderRadius: Radius.full,
    borderWidth: 1.5,
    borderColor: 'rgba(59,130,246,0.3)',
  },
  ring1: { width: 120, height: 120 },
  ring2: { width: 160, height: 160 },
  ring3: { width: 200, height: 200 },
  braceletBox: {
    width: 80, height: 80,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: Radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nfcTitle: {
    color: Colors.white,
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
    lineHeight: 28,
  },
  deviceInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: Radius.lg,
    padding: Spacing.sm,
    width: '100%',
  },
  deviceDot: {},
  bottom: {
    flex: 1,
    padding: Spacing.base,
    gap: Spacing.base,
  },
  howCard: {},
  infoRow: {
    flexDirection: 'row',
    gap: Spacing.base,
    justifyContent: 'flex-start',
  },
  infoItem: { alignItems: 'flex-start', gap: 2 },
  avatarSmall: {
    width: 32, height: 32, borderRadius: Radius.full,
    backgroundColor: Colors.surfaceSoft,
    alignItems: 'center', justifyContent: 'center',
  },
});

import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList } from '../navigation/types';
import { AppScreen, AppInput, AppButton } from '../components';
import { Colors, Typography, Spacing, Radius, Shadows } from '../theme';
import { useAppStore } from '../store';

type Nav = StackNavigationProp<RootStackParamList, 'ProLogin'>;

export const ProLoginScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { setProAuthenticated } = useAppStore();
  const [rpps, setRpps] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = () => {
    if (!rpps.trim() || !password.trim()) {
      setError('Veuillez remplir tous les champs.');
      return;
    }
    setError('');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setProAuthenticated(true);
      navigation.replace('MedicalProtected');
    }, 1200);
  };

  return (
    <AppScreen style={{ backgroundColor: Colors.background }}>
      {/* Top gradient strip */}
      <LinearGradient
        colors={[Colors.deepBlack, Colors.cardDark]}
        style={styles.topStrip}
      >
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={22} color={Colors.white} />
        </TouchableOpacity>
        <View style={styles.shieldCircle}>
          <Ionicons name="shield" size={36} color={Colors.electricBlue} />
        </View>
        <Text style={styles.topTitle}>Espace Professionnel</Text>
        <Text style={styles.topSubtitle}>
          Accès réservé aux professionnels de santé habilités
        </Text>
      </LinearGradient>

      <View style={styles.form}>
        <Text style={Typography.h2}>Connexion sécurisée</Text>
        <Text style={[Typography.body, { color: Colors.textMuted, marginTop: 4 }]}>
          Utilisez vos identifiants RPPS/ADELI
        </Text>

        <View style={{ gap: Spacing.sm, marginTop: Spacing.lg }}>
          <AppInput
            label="N° RPPS / ADELI"
            value={rpps}
            onChangeText={setRpps}
            placeholder="ex : 10003948765"
            leftIcon={<Ionicons name="id-card-outline" size={18} color={Colors.textMuted} />}
            keyboardType="numeric"
          />
          <AppInput
            label="Mot de passe"
            value={password}
            onChangeText={setPassword}
            placeholder="••••••••"
            secureTextEntry
            leftIcon={<Ionicons name="lock-closed-outline" size={18} color={Colors.textMuted} />}
          />
        </View>

        {!!error && (
          <View style={styles.errorBox}>
            <Ionicons name="alert-circle" size={16} color={Colors.error} />
            <Text style={[Typography.bodyMd, { color: Colors.error, flex: 1 }]}>{error}</Text>
          </View>
        )}

        <AppButton
          label="Se connecter"
          onPress={handleLogin}
          loading={loading}
          style={{ marginTop: Spacing.base }}
          leftIcon={<Ionicons name="log-in-outline" size={18} color={Colors.white} />}
        />

        <TouchableOpacity style={styles.forgotBtn}>
          <Text style={[Typography.bodyMd, { color: Colors.primary }]}>Mot de passe oublié ?</Text>
        </TouchableOpacity>
      </View>

      {/* Security notice */}
      <View style={styles.securityNotice}>
        <Ionicons name="lock-closed" size={14} color={Colors.textMuted} />
        <Text style={[Typography.caption, { color: Colors.textMuted, flex: 1 }]}>
          Connexion chiffrée · Conforme RGPD · HDS certifié
        </Text>
      </View>
    </AppScreen>
  );
};

const styles = StyleSheet.create({
  topStrip: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
    paddingHorizontal: Spacing.base,
    gap: Spacing.sm,
    borderBottomLeftRadius: Radius.xl,
    borderBottomRightRadius: Radius.xl,
  },
  backBtn: {
    position: 'absolute',
    top: Spacing.base,
    left: Spacing.base,
    padding: Spacing.xs,
  },
  shieldCircle: {
    width: 80, height: 80, borderRadius: Radius.full,
    backgroundColor: 'rgba(59,130,246,0.15)',
    alignItems: 'center', justifyContent: 'center',
  },
  topTitle: {
    color: Colors.white, fontSize: 22, fontWeight: '800',
  },
  topSubtitle: {
    color: 'rgba(255,255,255,0.6)', fontSize: 13, textAlign: 'center', lineHeight: 18,
  },
  form: {
    flex: 1, padding: Spacing.base, paddingTop: Spacing.xl,
  },
  errorBox: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.xs,
    backgroundColor: '#FEE2E2', borderRadius: Radius.md,
    padding: Spacing.sm, marginTop: Spacing.sm,
  },
  forgotBtn: {
    alignSelf: 'center', marginTop: Spacing.base,
  },
  securityNotice: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.xs,
    paddingHorizontal: Spacing.base, paddingBottom: Spacing.lg,
  },
});

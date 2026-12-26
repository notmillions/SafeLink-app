export const Colors = {
  // Primary
  primary: '#2563EB',
  primaryDark: '#1D4ED8',
  primaryLight: '#DBEAFE',

  // Backgrounds
  background: '#F8FAFC',
  surface: '#FFFFFF',
  surfaceSoft: '#F1F5F9',

  // Text
  textPrimary: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#94A3B8',

  // Borders
  border: '#E2E8F0',
  divider: '#CBD5E1',

  // Premium Dark
  deepBlack: '#0B0F19',
  anthracite: '#111827',
  cardDark: '#1E293B',
  electricBlue: '#3B82F6',
  neonGreen: '#22C55E',
  electricViolet: '#8B5CF6',

  // Coach IA
  aiLavender: '#C4B5FD',
  aiMint: '#99F6E4',
  aiPeach: '#FED7AA',
  aiYellow: '#FEF08A',

  // States
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#0EA5E9',

  // Transparent helpers
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',

  overlay: 'rgba(0,0,0,0.4)',
  glassBg: 'rgba(255,255,255,0.12)',
  glassBorder: 'rgba(255,255,255,0.2)',
} as const;

export type ColorKey = keyof typeof Colors;

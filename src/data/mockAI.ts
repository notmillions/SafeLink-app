import type { CheckInData, AIRecommendation, DailyReminder, WeeklySummary, ChatMessage, InlineCard } from '../types';

export const mockCheckIn: CheckInData = {
  date: new Date().toISOString(),
  mood: 'good',
  sleepQuality: 85,
  stressLevel: 25,
  energyLevel: 70,
};

export const mockRecommendations: AIRecommendation[] = [
  {
    id: 'rec-1',
    category: 'hydration',
    title: 'Hydratation',
    description: 'Vous avez atteint 65% de votre objectif. Un verre d\'eau maintenant améliorerait votre concentration.',
    actionLabel: 'Enregistrer +250ml',
    iconName: 'water',
    accentColor: '#3B82F6',
  },
  {
    id: 'rec-2',
    category: 'breathing',
    title: 'Respiration',
    description: 'Session de 3 min recommandée pour abaisser votre cortisol.',
    actionLabel: 'LANCER LA SESSION',
    iconName: 'leaf',
    accentColor: '#99F6E4',
  },
  {
    id: 'rec-3',
    category: 'sleep',
    title: 'Sommeil',
    description: 'Qualité optimale hier soir.',
    actionLabel: undefined,
    iconName: 'moon',
    accentColor: '#C4B5FD',
  },
];

export const mockAITips: AIRecommendation[] = [
  {
    id: 'tip-1',
    category: 'breathing',
    title: 'Prendre 5 min pour respirer',
    description: 'Réduction du stress cortisol',
    iconName: 'leaf',
    accentColor: '#F8FAFC',
  },
  {
    id: 'tip-2',
    category: 'hydration',
    title: 'Hydratation active',
    description: 'Objectif : 250ml maintenant',
    iconName: 'water',
    accentColor: '#F8FAFC',
  },
];

export const mockReminders: DailyReminder[] = [
  {
    id: 'rem-1',
    time: '08:30',
    label: 'Vitamines D3',
    sublabel: '1 capsule • Routine',
    period: 'morning',
    iconName: 'medkit',
  },
  {
    id: 'rem-2',
    time: '18:15',
    label: 'Étirements doux',
    sublabel: '15 min • Détente',
    period: 'evening',
    iconName: 'fitness',
  },
];

export const mockWeeklySummary: WeeklySummary = {
  weekLabel: 'Oct 23 - Oct 29',
  trend: 'Énergie stable',
  trendColor: '#22C55E',
  vitalityScore: 84,
  aiAnalysis:
    'Vous avez bien géré votre repos cette semaine. Malgré des pics d\'activité le mercredi, votre rythme circadien est resté cohérent. Votre score de récupération global a augmenté de 12% par rapport à la semaine dernière. Continuez ainsi pour stabiliser votre humeur matinale.',
  aiQuote: '"Priorisez le sommeil profond ce weekend."',
  sleepData: [
    { day: 'LUN', value: 6.5, maxValue: 9 },
    { day: 'MAR', value: 7.2, maxValue: 9 },
    { day: 'MER', value: 8.0, maxValue: 9 },
    { day: 'JEU', value: 7.5, maxValue: 9 },
    { day: 'VEN', value: 6.8, maxValue: 9 },
    { day: 'SAM', value: 7.9, maxValue: 9 },
    { day: 'DIM', value: 8.2, maxValue: 9 },
  ],
  emotionalBalance: [
    { period: 'MATIN', label: 'EXCELLENT', color: '#10B981' },
    { period: 'APRÈS-MIDI', label: 'PRODUCTIF', color: '#3B82F6' },
    { period: 'SOIRÉE', label: 'CALME', color: '#8B5CF6' },
    { period: 'REPOS', label: 'PROFOND', color: '#C4B5FD' },
  ],
  heartRate: 62,
  dailySteps: 9430,
  temperature: 36.6,
  hydration: 2.4,
};

export const mockChatMessages: ChatMessage[] = [
  {
    id: 'msg-1',
    role: 'coach',
    content: 'Hello. I noticed your heart rate was slightly elevated during your walk today. How are you feeling right now?',
    timestamp: '09:41 AM',
  },
  {
    id: 'msg-2',
    role: 'user',
    content: 'I\'m feeling a bit anxious about the meeting later, but otherwise okay. Just a bit winded.',
    timestamp: '09:42 AM',
    isRead: true,
  },
  {
    id: 'msg-3',
    role: 'coach',
    content: 'That\'s understandable. It\'s perfectly normal to feel some physical tension before an important event. Take a deep breath with me. I\'m here if you need to talk through your presentation or just need to decompress.',
    timestamp: '09:43 AM',
  },
];

export const mockInlineCard: InlineCard = {
  id: 'ic-1',
  title: 'Vitals Check-In',
  description: 'Your breathing pattern suggests moderate stress. Would you like to try a 2-minute calming exercise?',
  actionLabel: 'Start Now',
  iconName: 'pulse',
  accentColor: '#99F6E4',
};

export const mockChatSuggestions = [
  'Calming Exercise',
  'Check Vitals',
  'Emergency Contact',
];

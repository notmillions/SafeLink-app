export type MoodLevel = 'low' | 'neutral' | 'good' | 'great';

export interface CheckInData {
  date: string;
  mood: MoodLevel;
  sleepQuality: number; // 0-100
  stressLevel: number; // 0-100
  energyLevel: number; // 0-100
}

export interface AIRecommendation {
  id: string;
  category: 'breathing' | 'hydration' | 'sleep' | 'movement' | 'nutrition' | 'mindfulness';
  title: string;
  description: string;
  actionLabel?: string;
  iconName: string;
  accentColor: string;
}

export interface DailyReminder {
  id: string;
  time: string;
  label: string;
  sublabel: string;
  period: 'morning' | 'evening';
  iconName: string;
}

export interface WeeklyMetric {
  day: string;
  value: number;
  maxValue: number;
}

export interface WeeklySummary {
  weekLabel: string;
  trend: string;
  trendColor: string;
  vitalityScore: number;
  aiAnalysis: string;
  aiQuote: string;
  sleepData: WeeklyMetric[];
  emotionalBalance: { period: string; label: string; color: string }[];
  heartRate: number;
  dailySteps: number;
  temperature: number;
  hydration: number;
}

export interface ChatMessage {
  id: string;
  role: 'coach' | 'user';
  content: string;
  timestamp: string;
  isRead?: boolean;
}

export interface InlineCard {
  id: string;
  title: string;
  description: string;
  actionLabel: string;
  iconName: string;
  accentColor: string;
}

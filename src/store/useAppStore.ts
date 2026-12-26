import { create } from 'zustand';
import type { UserProfile, CheckInData, MoodLevel } from '../types';
import { mockUser } from '../data';

interface AppState {
  // Auth / Role
  isOnboarded: boolean;
  userRole: 'user' | 'emergency' | 'professional';
  isProAuthenticated: boolean;

  // User
  user: UserProfile;

  // NFC / Scan
  isScanActive: boolean;
  braceletDetected: boolean;

  // Check-in
  latestCheckIn: CheckInData | null;
  vitalityScore: number;

  // Personal space
  personalNote: string;
  selectedSymptoms: string[];

  // Privacy
  healthAnalyticsEnabled: boolean;
  aiDataSharingEnabled: boolean;

  // Actions
  completeOnboarding: () => void;
  setProAuthenticated: (v: boolean) => void;
  setBraceletDetected: (v: boolean) => void;
  setScanActive: (v: boolean) => void;
  setPersonalNote: (note: string) => void;
  toggleSymptom: (symptom: string) => void;
  saveCheckIn: (data: Partial<CheckInData>) => void;
  toggleHealthAnalytics: () => void;
  toggleAIDataSharing: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  isOnboarded: false,
  userRole: 'user',
  isProAuthenticated: false,
  user: mockUser,
  isScanActive: false,
  braceletDetected: false,
  latestCheckIn: null,
  vitalityScore: 94,
  personalNote: '',
  selectedSymptoms: ['fatigue', 'stress'],
  healthAnalyticsEnabled: true,
  aiDataSharingEnabled: false,

  completeOnboarding: () => set({ isOnboarded: true }),

  setProAuthenticated: (v) => set({ isProAuthenticated: v, userRole: v ? 'professional' : 'user' }),

  setBraceletDetected: (v) => set({ braceletDetected: v }),

  setScanActive: (v) => set({ isScanActive: v }),

  setPersonalNote: (note) => set({ personalNote: note }),

  toggleSymptom: (symptom) =>
    set((state) => ({
      selectedSymptoms: state.selectedSymptoms.includes(symptom)
        ? state.selectedSymptoms.filter((s) => s !== symptom)
        : [...state.selectedSymptoms, symptom],
    })),

  saveCheckIn: (data) =>
    set((state) => ({
      latestCheckIn: {
        date: new Date().toISOString(),
        mood: 'good' as MoodLevel,
        sleepQuality: 85,
        stressLevel: 25,
        energyLevel: 70,
        ...state.latestCheckIn,
        ...data,
      },
    })),

  toggleHealthAnalytics: () => set((state) => ({ healthAnalyticsEnabled: !state.healthAnalyticsEnabled })),

  toggleAIDataSharing: () => set((state) => ({ aiDataSharingEnabled: !state.aiDataSharingEnabled })),
}));

export { mockUser, mockEmergencyCard, mockTreatments, mockMedicalHistory, mockMedicalObservations } from './mockMedical';
export { mockAccessLogs, mockAccessStats, mockLastConsultation } from './mockAccess';
export { mockCheckIn, mockRecommendations, mockAITips, mockReminders, mockWeeklySummary, mockChatMessages, mockInlineCard, mockChatSuggestions } from './mockAI';

// Personal space mock data
export const mockPersonalSymptoms = [
  'fatigue',
  'stress',
  'insomnie',
  'anxiété',
  'maux de tête',
  'douleurs musculaires',
];

export const mockDailyTracking = {
  hydration: 1.8,
  steps: 8432,
  date: 'AUJOURD\'HUI',
};

export const mockHeartRate = {
  value: 72,
  unit: 'BPM',
  trend: '-2%',
};

export const mockPrivacyDevices = [
  { id: 'dev-1', name: 'iPhone 15 Pro', icon: 'phone-portrait-outline', location: 'Paris, FR', isActive: true, lastSeen: 'Actif maintenant', isCurrent: true },
  { id: 'dev-2', name: 'MacBook Pro', icon: 'laptop-outline', location: 'Lyon, FR', isActive: false, lastSeen: 'Il y a 2 jours', isCurrent: false },
];

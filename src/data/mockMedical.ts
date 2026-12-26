import type { UserProfile, EmergencyCard, MedicalHistory, MedicalObservation, Treatment } from '../types';

export const mockUser: UserProfile = {
  id: 'usr-001',
  firstName: 'Marc',
  lastName: 'Dupont',
  age: 42,
  bloodType: 'O+',
  braceletId: 'SL-v2.4',
  braceletUid: '#C0C7D1',
  isLinked: true,
};

export const mockEmergencyCard: EmergencyCard = {
  user: mockUser,
  bloodType: 'O+',
  allergies: [
    { id: 'alg-1', name: 'Pénicilline', severity: 'critical' },
    { id: 'alg-2', name: 'Arachides', severity: 'critical' },
  ],
  treatments: [
    {
      id: 'trt-1',
      name: 'Insuline',
      dosage: '',
      frequency: '',
      isActive: true,
      type: 'injection',
      iconName: 'medical',
    },
  ],
  emergencyContact: {
    id: 'ec-1',
    name: 'Marie Dupont',
    relation: 'Épouse',
    phone: '+33 6 12 34 56 78',
  },
  organDonor: true,
  medicalNotes: 'Diabète de type 1, utilisation d\'insuline quotidienne.',
};

export const mockTreatments: Treatment[] = [
  {
    id: 'trt-med-1',
    name: 'Ramipril',
    dosage: '5mg',
    frequency: '1 comprimé / jour',
    isActive: true,
    type: 'Inhibiteur de l\'enzyme de conversion',
    iconName: 'medkit',
  },
  {
    id: 'trt-med-2',
    name: 'Metformine',
    dosage: '850mg',
    frequency: '2 comprimés / jour',
    isActive: true,
    type: 'Régulateur de glycémie',
    iconName: 'medkit',
  },
];

export const mockMedicalHistory: MedicalHistory[] = [
  { id: 'mh-1', date: '24 NOV 2023', title: 'Consultation Spécialisée', location: 'Cardiologie - Hôpital Civil', category: 'consultation' },
  { id: 'mh-2', date: '08 OCT 2023', title: 'Bilan Biologique', location: 'Laboratoire Bio-Link', category: 'biology' },
  { id: 'mh-3', date: '12 SEP 2023', title: 'Radiologie Pulmonaire', location: 'Imagerie Médicale Paris', category: 'radiology' },
  { id: 'mh-4', date: '05 JAN 2023', title: 'Vaccination Rappel', location: 'Infirmier à domicile', category: 'vaccination' },
];

export const mockMedicalObservations: MedicalObservation[] = [
  {
    id: 'obs-1',
    author: 'DR. ARIS V.',
    date: '12 OCT 2023',
    content: 'Stabilité cardio-vasculaire confirmée suite au dernier test d\'effort. Les paramètres vitaux montrent une excellente réponse au traitement actuel. Continuer le protocole sans modification.',
    isValidated: true,
    isBlurred: false,
  },
  {
    id: 'obs-2',
    author: 'CENTRE DE SANTÉ',
    date: '15 SEP 2023',
    content: 'Résultats biologiques complets disponibles.',
    isValidated: true,
    isBlurred: true,
  },
];

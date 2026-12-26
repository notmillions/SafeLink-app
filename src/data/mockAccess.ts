import type { AccessLogItem, AccessStats } from '../types';

export const mockAccessLogs: AccessLogItem[] = [
  {
    id: 'acc-1',
    date: '12/03/26',
    time: '14:20:05',
    origin: 'SAMU - Unité 75',
    type: 'EMERGENCY',
    location: 'Paris 08',
    professionalId: 'SAMU75',
  },
  {
    id: 'acc-2',
    date: '08/03/26',
    time: '09:15:22',
    origin: 'Dr. Lefebvre (Cardio)',
    type: 'PROFESSIONAL',
    location: 'Paris 15',
    professionalId: 'RPPS123456',
  },
  {
    id: 'acc-3',
    date: '28/02/26',
    time: '16:45:10',
    origin: 'Pharmacie Centrale',
    type: 'PROFESSIONAL',
    location: 'Paris 03',
  },
  {
    id: 'acc-4',
    date: '15/02/26',
    time: '11:30:44',
    origin: 'Urgences Hôpital Nord',
    type: 'EMERGENCY',
    location: 'Paris 18',
  },
];

export const mockAccessStats: AccessStats = {
  totalConsultations: 24,
  emergencyAccess: 3,
  professionalAccess: 21,
};

export const mockLastConsultation = {
  origin: 'SAMU',
  date: '12/03/26',
  time: '14:20',
  description: 'Accès d\'urgence complet via QR-Link sécurisé.',
};

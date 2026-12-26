export type AccessType = 'EMERGENCY' | 'PROFESSIONAL' | 'USER';

export interface AccessLogItem {
  id: string;
  date: string;
  time: string;
  origin: string;
  type: AccessType;
  location?: string;
  professionalId?: string;
}

export interface AccessStats {
  totalConsultations: number;
  emergencyAccess: number;
  professionalAccess: number;
}

export type UserRole = 'user' | 'emergency' | 'professional';

export interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
  age: number;
  avatarUrl?: string;
  bloodType: string;
  braceletId: string;
  braceletUid: string;
  isLinked: boolean;
}

export interface EmergencyContact {
  id: string;
  name: string;
  relation: string;
  phone: string;
}

export interface Allergy {
  id: string;
  name: string;
  severity: 'critical' | 'moderate' | 'mild';
}

export interface Treatment {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  isActive: boolean;
  type: string;
  iconName?: string;
}

export interface MedicalHistory {
  id: string;
  date: string;
  title: string;
  location: string;
  category: string;
}

export interface MedicalObservation {
  id: string;
  author: string;
  date: string;
  content: string;
  isValidated: boolean;
  isBlurred?: boolean;
}

export interface EmergencyCard {
  user: UserProfile;
  bloodType: string;
  allergies: Allergy[];
  treatments: Treatment[];
  emergencyContact: EmergencyContact;
  organDonor: boolean;
  medicalNotes?: string;
}

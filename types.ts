
export type PatientStatus = 'Ongoing' | 'New' | 'Recovered' | 'Critical';

export interface Visit {
  id: string;
  date: string;
  complaint: string;
  diagnosis: string;
  notes: string;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  contact: string;
  status: PatientStatus;
  firstVisit: string;
  lastVisit: string;
  nextFollowUp?: string;
  visits: Visit[];
}

export interface DashboardStats {
  appointmentsToday: number;
  followUpsDue: number;
  missedFollowUps: number;
  newPatientsThisMonth: number;
}

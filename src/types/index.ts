export type CyclePhase = 'menstrual' | 'follicular' | 'ovulation' | 'luteal';
export type ProfileMode = 'period' | 'pregnancy';
export type SymptomTag =
  | 'cramps'
  | 'mood_low'
  | 'bloating'
  | 'headache'
  | 'fatigue'
  | 'irritable'
  | 'tender'
  | 'spotting';
export type RecordType = 'period_start' | 'period_end' | 'symptom';

export interface CycleRecord {
  id: string;
  type: RecordType;
  date: string;
  tags?: SymptomTag[];
}

export interface Profile {
  id: string;
  name: string;
  mode: ProfileMode;
  lastPeriodStart?: string;
  avgCycleLength: number;
  avgPeriodLength: number;
  dueDate?: string;
  records: CycleRecord[];
  createdAt: string;
}

export interface AppSettings {
  selectedProfileId: string | null;
  reminderDaysBefore: number;
  notificationsEnabled: boolean;
  myStressHigh: boolean;
}

export type Page =
  | 'dashboard'
  | 'profiles'
  | 'profile-form'
  | 'records'
  | 'settings';

export interface CycleInfo {
  phase: CyclePhase;
  dayOfCycle: number;
  cycleLength: number;
  daysUntilNextPeriod: number;
  daysUntilOvulation: number | null;
  nextPeriodDate: Date;
  isPMS: boolean;
  ovulationDate: Date;
}

export interface PregnancyInfo {
  week: number;
  dayInWeek: number;
  trimester: 1 | 2 | 3;
  daysUntilDueDate: number;
  dueDate: Date;
}

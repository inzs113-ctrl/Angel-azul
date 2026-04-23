import { Profile, AppSettings } from '../types';

const PROFILES_KEY = 'angel_azul_profiles';
const SETTINGS_KEY = 'angel_azul_settings';

export function getProfiles(): Profile[] {
  try {
    const stored = localStorage.getItem(PROFILES_KEY);
    return stored ? (JSON.parse(stored) as Profile[]) : [];
  } catch {
    return [];
  }
}

export function saveProfiles(profiles: Profile[]): void {
  localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
}

const defaultSettings: AppSettings = {
  selectedProfileId: null,
  reminderDaysBefore: 2,
  notificationsEnabled: false,
  myStressHigh: false,
};

export function getSettings(): AppSettings {
  try {
    const stored = localStorage.getItem(SETTINGS_KEY);
    return stored ? { ...defaultSettings, ...(JSON.parse(stored) as AppSettings) } : defaultSettings;
  } catch {
    return defaultSettings;
  }
}

export function saveSettings(settings: AppSettings): void {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

import { useEffect, useState } from 'react';

export interface SettingsData {
  schoolName: string;
  schoolAddress: string;
  contactEmail: string;
  contactPhone: string;
  academicYear: string;
  profilePhoto?: string;
  adminFirstName: string;
  adminLastName: string;
  adminDesignation: string;
}

export const defaultSettings: SettingsData = {
  schoolName: 'Tharlam Manjushree School',
  schoolAddress: 'Kathmandu, Nepal',
  contactEmail: 'admin@tharlammj.edu.np',
  contactPhone: '+977-1-4XXXXXX',
  academicYear: '2024-2025',
  profilePhoto: '',
  adminFirstName: 'TM',
  adminLastName: 'School',
  adminDesignation: 'tharlam manjushree school',
};

const SETTINGS_KEY = 'tms_settings';
const SETTINGS_EVENT = 'tms:settings-changed';

export function getSettings(): SettingsData {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...defaultSettings };
    const parsed = JSON.parse(raw) as Partial<SettingsData>;
    return { ...defaultSettings, ...parsed };
  } catch {
    return { ...defaultSettings };
  }
}

export function saveSettings(settings: SettingsData): SettingsData {
  const next = { ...defaultSettings, ...settings };
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
  } catch (error) {
    console.error('Failed to save settings:', error);
    throw new Error('Unable to save settings. Please check your browser storage settings.');
  }
  window.dispatchEvent(new Event(SETTINGS_EVENT));
  return next;
}

export function useSettings(): SettingsData {
  const [settings, setSettings] = useState<SettingsData>(getSettings);

  useEffect(() => {
    const refresh = () => setSettings(getSettings());
    window.addEventListener(SETTINGS_EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(SETTINGS_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  return settings;
}

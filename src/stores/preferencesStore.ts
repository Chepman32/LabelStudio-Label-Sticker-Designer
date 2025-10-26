// Zustand Store - User Preferences

import { create } from 'zustand';
import { UserPreferences } from '../types';

interface PreferencesState extends UserPreferences {
  // Actions
  updatePreferences: (updates: Partial<UserPreferences>) => void;
  resetToDefaults: () => void;
}

const defaultPreferences: UserPreferences = {
  theme: 'system',
  units: 'mm',
  gridEnabled: true,
  gridSize: 10,
  snapToGrid: true,
  autoSave: true,
  exportQuality: 'high',
  hapticFeedback: true,
};

export const usePreferencesStore = create<PreferencesState>((set) => ({
  ...defaultPreferences,

  updatePreferences: (updates) => {
    set((state) => ({
      ...state,
      ...updates,
    }));
  },

  resetToDefaults: () => {
    set(defaultPreferences);
  },
}));

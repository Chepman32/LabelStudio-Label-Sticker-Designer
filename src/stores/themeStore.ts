// Zustand Store - Theme State

import { create } from 'zustand';
import { lightTheme, darkTheme, Theme } from '../theme';
import { Appearance } from 'react-native';

interface ThemeState {
  theme: Theme;
  isDark: boolean;
  themeMode: 'light' | 'dark' | 'system';

  setTheme: (mode: 'light' | 'dark' | 'system') => void;
  toggleTheme: () => void;
}

const getSystemTheme = (): Theme => {
  const colorScheme = Appearance.getColorScheme();
  return colorScheme === 'dark' ? darkTheme : lightTheme;
};

export const useThemeStore = create<ThemeState>((set, get) => ({
  theme: lightTheme,
  isDark: false,
  themeMode: 'system',

  setTheme: (mode) => {
    let newTheme: Theme;

    if (mode === 'system') {
      newTheme = getSystemTheme();
    } else {
      newTheme = mode === 'dark' ? darkTheme : lightTheme;
    }

    set({
      themeMode: mode,
      theme: newTheme,
      isDark: newTheme.isDark,
    });
  },

  toggleTheme: () => {
    const { isDark } = get();
    const newMode = isDark ? 'light' : 'dark';
    const newTheme = isDark ? lightTheme : darkTheme;

    set({
      themeMode: newMode,
      theme: newTheme,
      isDark: !isDark,
    });
  },
}));

// Listen to system theme changes
Appearance.addChangeListener(() => {
  const state = useThemeStore.getState();
  if (state.themeMode === 'system') {
    state.setTheme('system');
  }
});

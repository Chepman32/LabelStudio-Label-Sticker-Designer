// Design System - Color Tokens
// Accessible palette with light/dark variants and semantic colors

export const colors = {
  // Primary palette
  primary: {
    50: '#E3F2FD',
    100: '#BBDEFB',
    200: '#90CAF9',
    300: '#64B5F6',
    400: '#42A5F5',
    500: '#2196F3',
    600: '#1E88E5',
    700: '#1976D2',
    800: '#1565C0',
    900: '#0D47A1',
  },

  // Secondary palette
  secondary: {
    50: '#FCE4EC',
    100: '#F8BBD0',
    200: '#F48FB1',
    300: '#F06292',
    400: '#EC407A',
    500: '#E91E63',
    600: '#D81B60',
    700: '#C2185B',
    800: '#AD1457',
    900: '#880E4F',
  },

  // Neutral/Gray palette
  neutral: {
    0: '#FFFFFF',
    50: '#FAFAFA',
    100: '#F5F5F5',
    200: '#EEEEEE',
    300: '#E0E0E0',
    400: '#BDBDBD',
    500: '#9E9E9E',
    600: '#757575',
    700: '#616161',
    800: '#424242',
    900: '#212121',
    1000: '#000000',
  },

  // Semantic colors
  success: {
    light: '#4CAF50',
    main: '#2E7D32',
    dark: '#1B5E20',
    bg: '#E8F5E9',
  },
  warning: {
    light: '#FF9800',
    main: '#F57C00',
    dark: '#E65100',
    bg: '#FFF3E0',
  },
  error: {
    light: '#F44336',
    main: '#D32F2F',
    dark: '#B71C1C',
    bg: '#FFEBEE',
  },
  info: {
    light: '#03A9F4',
    main: '#0288D1',
    dark: '#01579B',
    bg: '#E1F5FE',
  },

  // Light theme
  light: {
    background: '#FFFFFF',
    surface: '#F5F5F5',
    surfaceElevated: '#FFFFFF',
    text: '#212121',
    textSecondary: '#757575',
    textTertiary: '#9E9E9E',
    border: '#E0E0E0',
    divider: '#EEEEEE',
    shadow: 'rgba(0, 0, 0, 0.1)',
    overlay: 'rgba(0, 0, 0, 0.5)',
    primary: '#2196F3',
    secondary: '#E91E63',
  },

  // Dark theme
  dark: {
    background: '#121212',
    surface: '#1E1E1E',
    surfaceElevated: '#2C2C2C',
    text: '#FFFFFF',
    textSecondary: '#B0B0B0',
    textTertiary: '#808080',
    border: '#3A3A3A',
    divider: '#2C2C2C',
    shadow: 'rgba(0, 0, 0, 0.4)',
    overlay: 'rgba(0, 0, 0, 0.7)',
    primary: '#64B5F6',
    secondary: '#F48FB1',
  },
} as const;

export type Colors = typeof colors;
export type ThemeColors = typeof colors.light | typeof colors.dark;

// Design System - Main Theme Export

import { colors } from './colors';
import { typography } from './typography';
import { spacing, borderRadius, shadows } from './spacing';

export const lightTheme = {
  colors: colors.light,
  palette: colors,
  typography,
  spacing,
  borderRadius,
  shadows,
  isDark: false,
} as const;

export const darkTheme = {
  colors: colors.dark,
  palette: colors,
  typography,
  spacing,
  borderRadius,
  shadows,
  isDark: true,
} as const;

export type Theme = typeof lightTheme | typeof darkTheme;

export { colors, typography, spacing, borderRadius, shadows };

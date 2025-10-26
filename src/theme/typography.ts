// Design System - Typography
// SF Pro Text/Display with dynamic type scaling

export const typography = {
  // Font families
  fonts: {
    regular: 'SF Pro Text',
    medium: 'SF Pro Text Medium',
    semibold: 'SF Pro Text Semibold',
    bold: 'SF Pro Text Bold',
    display: 'SF Pro Display',
  },

  // Font sizes
  sizes: {
    xs: 11,
    sm: 13,
    base: 15,
    lg: 17,
    xl: 20,
    '2xl': 24,
    '3xl': 28,
    '4xl': 34,
    '5xl': 41,
    '6xl': 48,
  },

  // Line heights
  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
    loose: 2,
  },

  // Letter spacing
  letterSpacing: {
    tighter: -0.5,
    tight: -0.25,
    normal: 0,
    wide: 0.25,
    wider: 0.5,
  },

  // Text styles (pre-configured combinations)
  styles: {
    h1: {
      fontFamily: 'SF Pro Display',
      fontSize: 34,
      lineHeight: 41,
      fontWeight: '700' as const,
      letterSpacing: -0.5,
    },
    h2: {
      fontFamily: 'SF Pro Display',
      fontSize: 28,
      lineHeight: 34,
      fontWeight: '700' as const,
      letterSpacing: -0.25,
    },
    h3: {
      fontFamily: 'SF Pro Display',
      fontSize: 24,
      lineHeight: 29,
      fontWeight: '600' as const,
      letterSpacing: 0,
    },
    h4: {
      fontFamily: 'SF Pro Text',
      fontSize: 20,
      lineHeight: 25,
      fontWeight: '600' as const,
      letterSpacing: 0,
    },
    h5: {
      fontFamily: 'SF Pro Text',
      fontSize: 17,
      lineHeight: 22,
      fontWeight: '600' as const,
      letterSpacing: 0,
    },
    body: {
      fontFamily: 'SF Pro Text',
      fontSize: 17,
      lineHeight: 22,
      fontWeight: '400' as const,
      letterSpacing: 0,
    },
    bodySmall: {
      fontFamily: 'SF Pro Text',
      fontSize: 15,
      lineHeight: 20,
      fontWeight: '400' as const,
      letterSpacing: 0,
    },
    caption: {
      fontFamily: 'SF Pro Text',
      fontSize: 13,
      lineHeight: 18,
      fontWeight: '400' as const,
      letterSpacing: 0,
    },
    button: {
      fontFamily: 'SF Pro Text Semibold',
      fontSize: 17,
      lineHeight: 22,
      fontWeight: '600' as const,
      letterSpacing: 0,
    },
    label: {
      fontFamily: 'SF Pro Text Medium',
      fontSize: 13,
      lineHeight: 18,
      fontWeight: '500' as const,
      letterSpacing: 0.25,
    },
  },
} as const;

export type Typography = typeof typography;

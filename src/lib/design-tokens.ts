/**
 * Techlingo Design Tokens
 *
 * Source of truth for the design system.
 * CSS variables in index.css mirror these values.
 * Use Tailwind classes in components — import this file only when
 * you need programmatic access (e.g., charts, canvas, animations).
 */

export const colors = {
  primary: {
    DEFAULT: '#0CCEAD',
    hover: '#0AA88C',
    surface: '#E6FBF6',
  },
  success: {
    DEFAULT: '#78D64B',
    surface: '#EEFBE5',
  },
  danger: {
    DEFAULT: '#FF5A5F',
    surface: '#FFF0F0',
  },
  warning: {
    DEFAULT: '#FFB020',
    surface: '#FFF8E6',
  },
  info: {
    DEFAULT: '#1CB0F6',
    surface: '#E8F7FE',
  },
  xp: {
    DEFAULT: '#FFC940',
    surface: '#FFFBEB',
  },
  neutral: {
    50: '#F7F8FA',
    100: '#EEF0F4',
    200: '#DDE1E8',
    300: '#C4CAD4',
    400: '#9BA5B3',
    500: '#6B7A8D',
    600: '#4E5D6E',
    700: '#374252',
    800: '#1A2333',
    900: '#0F1620',
  },
  white: '#FFFFFF',
} as const;

export const typography = {
  fontFamily: {
    display: "'Sora', sans-serif",
    body: "'Plus Jakarta Sans', sans-serif",
  },
} as const;

export const radius = {
  card: '16px',
  button: '12px',
  input: '12px',
  pill: '9999px',
} as const;

export const spacing = {
  touchMin: '44px',
  bottomNav: '64px',
  appMax: '390px',
} as const;

export type Colors = typeof colors;
export type ColorRole = keyof Colors;

// ─── A2Z Motors – Spacing, Radius & Shadow Tokens ────────────────────────

import { Platform } from 'react-native';

// ── Spacing (4pt grid) ────────────────────────────────────────────────────
export const Spacing = {
  xxs:  2,
  xs:   4,
  sm:   8,
  md:  12,
  lg:  16,
  xl:  20,
  xxl: 24,
  '3xl': 32,
  '4xl': 40,
  '5xl': 48,
  '6xl': 64,
} as const;

// ── Border Radius ─────────────────────────────────────────────────────────
export const Radius = {
  xs:   4,
  sm:   8,
  md:  12,
  lg:  16,
  xl:  24,
  full: 9999,
} as const;

// ── Elevation / Shadow ────────────────────────────────────────────────────
export const Shadow = {
  none: {},
  sm: Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.06,
      shadowRadius: 4,
    },
    android: { elevation: 2 },
  }),
  md: Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.10,
      shadowRadius: 8,
    },
    android: { elevation: 4 },
  }),
  lg: Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.14,
      shadowRadius: 16,
    },
    android: { elevation: 8 },
  }),
} as const;

// ── Z-index stack ─────────────────────────────────────────────────────────
export const ZIndex = {
  base:    0,
  card:   10,
  header: 20,
  modal:  30,
  toast:  40,
} as const;
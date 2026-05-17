// ─── A2Z Motors – useTheme Hook ───────────────────────────────────────────
// Usage: const { colors, spacing, radius, typography, shadow } = useTheme();
// Never import Colors/Spacing directly in components — always go through this hook.

import { useColorScheme } from 'react-native';
import { Colors } from './colors';
import { FontFamily, FontSize, FontWeight, LineHeight } from './typography';
import { Spacing, Radius, Shadow, ZIndex } from './spacing';

// ── Light theme ───────────────────────────────────────────────────────────
const lightTheme = {
  colors: {
    // Brand
    primary:        Colors.primary,
    primaryLight:   Colors.red2,
    charcoal:       Colors.charcoal,

    // Semantic
    error:          Colors.error,
    success:        Colors.success,
    warning:        Colors.warning,

    // Backgrounds
    background:     Colors.white,
    backgroundSoft: Colors.grey1,
    surface:        Colors.grey2,
    surfaceAlt:     Colors.grey3,
    border:         Colors.grey4,
    divider:        Colors.grey3,

    // Text
    textPrimary:    Colors.textColor1,
    textSecondary:  Colors.textColor3,
    textMuted:      Colors.textColor5,
    textOnPrimary:  Colors.white,
    textPlaceholder:Colors.grey5,

    // Bottom nav / header
    navBackground:  Colors.white,
    navActive:      Colors.primary,
    navInactive:    Colors.grey6,

    // Card
    card:           Colors.white,
    cardBorder:     Colors.grey4,

    // Input
    inputBackground:Colors.grey1,
    inputBorder:    Colors.grey4,
    inputFocused:   Colors.primary,

    // Misc
    overlay:        'rgba(0,0,0,0.5)',
    white:          Colors.white,
    black:          Colors.black,
    transparent:    Colors.transparent,
  },
  dark: false,
};

// ── Dark theme ────────────────────────────────────────────────────────────
const darkTheme = {
  colors: {
    primary:        Colors.primary,
    primaryLight:   Colors.red10,
    charcoal:       Colors.charcoal,

    error:          Colors.error,
    success:        Colors.success,
    warning:        Colors.warning,

    background:     '#121212',
    backgroundSoft: '#1A1A1A',
    surface:        '#222222',
    surfaceAlt:     '#2C2C2C',
    border:         '#333333',
    divider:        '#2C2C2C',

    textPrimary:    '#F5F5F5',
    textSecondary:  '#AAAAAA',
    textMuted:      '#777777',
    textOnPrimary:  Colors.white,
    textPlaceholder:'#666666',

    navBackground:  '#1A1A1A',
    navActive:      Colors.primary,
    navInactive:    '#666666',

    card:           '#1E1E1E',
    cardBorder:     '#333333',

    inputBackground:'#1E1E1E',
    inputBorder:    '#333333',
    inputFocused:   Colors.primary,

    overlay:        'rgba(0,0,0,0.7)',
    white:          Colors.white,
    black:          Colors.black,
    transparent:    Colors.transparent,
  },
  dark: true,
};

// ── The hook ──────────────────────────────────────────────────────────────
export const useTheme = () => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const theme = isDark ? darkTheme : lightTheme;

  return {
    ...theme,
    spacing:    Spacing,
    radius:     Radius,
    shadow:     Shadow,
    zIndex:     ZIndex,
    typography: {
      fontFamily:  FontFamily,
      fontSize:    FontSize,
      fontWeight:  FontWeight,
      lineHeight:  LineHeight,
    },
  };
};

// ── Type export (use for StyleSheet typing) ───────────────────────────────
export type Theme = ReturnType<typeof useTheme>;
export type ThemeColors = Theme['colors'];
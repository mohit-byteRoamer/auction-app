// ─── A2Z Motors – Typography Tokens ──────────────────────────────────────

import { Platform } from 'react-native';

export const FontFamily = {
  // Set your actual font names here after adding them to /assets/fonts/
  regular:  Platform.select({ ios: 'Inter-Regular',   android: 'Inter-Regular' })!,
  medium:   Platform.select({ ios: 'Inter-Medium',    android: 'Inter-Medium' })!,
  semibold: Platform.select({ ios: 'Inter-SemiBold',  android: 'Inter-SemiBold' })!,
  bold:     Platform.select({ ios: 'Inter-Bold',      android: 'Inter-Bold' })!,
};

export const FontSize = {
  xs:   10,
  sm:   12,
  md:   14,
  base: 16,
  lg:   18,
  xl:   20,
  xxl:  24,
  xxxl: 28,
  h2:   32,
  h1:   36,
} as const;

export const LineHeight = {
  tight:  1.2,
  normal: 1.5,
  loose:  1.8,
} as const;

export const FontWeight = {
  regular:  '400' as const,
  medium:   '500' as const,
  semibold: '600' as const,
  bold:     '700' as const,
};
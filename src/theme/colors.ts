// ─── A2Z Motors – Color Tokens (from Figma) ───────────────────────────────
// Single source of truth. Never hardcode hex values in components.

export const Colors = {
  // ── Main Brand Colors ──────────────────────────────────────────────────
  primary:     '#FC6660', // Red – primary CTA, active states
  charcoal:    '#4C4C32', // Charcoal Grey – dark surfaces, nav bg
  greyColor:   '#000000', // Grey Color (Figma main)

  // ── Red Scale (Figma "Red Colors") ────────────────────────────────────
  red1:  '#FFF0F0',
  red2:  '#FFDED0',
  red3:  '#FFCCC1',
  red4:  '#FFB8B5',
  red5:  '#FF9085',
  red6:  '#FF7236',
  red7:  '#FF2636',
  red8:  '#F81600',
  red9:  '#F50505',
  red10: '#F00C00',
  red11: '#900205',

  // ── Grey Scale (Figma "Grey") ─────────────────────────────────────────
  grey1: '#FCFCFC',
  grey2: '#F9FAF8',
  grey3: '#F4F4F7',
  grey4: '#E4E7EC',
  grey5: '#98A2B3',
  grey6: '#667085',
  grey7: '#717777',

  // ── Text Scale (Figma "Text") ─────────────────────────────────────────
  textColor1: '#3F3F3F',
  textColor2: '#4C4C4C',
  textColor3: '#757578',
  textColor4: '#808A85',
  textColor5: '#8B8B85',
  textWhite:  '#FFFFFF',

  // ── Accent / Semantic Colors ───────────────────────────────────────────
  error:   '#FF044B', // Error Red
  success: '#00AD48', // Success Green
  warning: '#FFD000', // Warning Yellow

  // ── Neutrals ──────────────────────────────────────────────────────────
  white:       '#FFFFFF',
  black:       '#000000',
  transparent: 'transparent',
} as const;

export type ColorKeys = keyof typeof Colors;
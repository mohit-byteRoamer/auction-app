// ─── A2Z Motors – Placeholder Screens ────────────────────────────────────
// Temporary screens so navigation works immediately.
// Replace each one with the real screen as you build them.

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../theme/usetheme';
import type { Theme } from '../theme/usetheme';

// ── Generic placeholder factory ───────────────────────────────────────────
const makePlaceholder = (label: string) => () => {
  const theme = useTheme();
  const s = makeStyles(theme);
  return (
    <View style={s.root}>
      <Text style={s.emoji}>🚗</Text>
      <Text style={s.label}>{label}</Text>
      <Text style={s.sub}>Screen coming soon</Text>
    </View>
  );
};

const makeStyles = (theme: Theme) =>
  StyleSheet.create({
    root:  { flex:1, alignItems:'center', justifyContent:'center', backgroundColor: theme.colors.background },
    emoji: { fontSize:48, marginBottom:16 },
    label: { fontSize: theme.typography.fontSize.xl, fontWeight: theme.typography.fontWeight.bold, color: theme.colors.textPrimary, marginBottom:6 },
    sub:   { fontSize: theme.typography.fontSize.sm, color: theme.colors.textMuted },
  });

// ── Auth screens ──────────────────────────────────────────────────────────
export const LoginScreen         = makePlaceholder('Login');
export const RegisterScreen      = makePlaceholder('Register');
export const ForgotPasswordScreen= makePlaceholder('Forgot Password');

// ── Home stack ────────────────────────────────────────────────────────────
export const HomeScreen          = makePlaceholder('Home');
export const CarDetailScreen     = makePlaceholder('Car Detail');
export const AuctionDetailScreen = makePlaceholder('Auction Detail');
export const BookInspectionScreen= makePlaceholder('Book Inspection');
export const InspectionReportScreen = makePlaceholder('Inspection Report');

// ── Search stack ──────────────────────────────────────────────────────────
export const SearchScreen        = makePlaceholder('Search');
export const FiltersScreen       = makePlaceholder('Filters');

// ── Messages stack ────────────────────────────────────────────────────────
export const MessagesListScreen  = makePlaceholder('Messages');
export const ChatScreen          = makePlaceholder('Chat');

// ── Favorites stack ───────────────────────────────────────────────────────
export const FavoritesScreen     = makePlaceholder('Favorites');

// ── Dealer stack ──────────────────────────────────────────────────────────
export const DealerPanelScreen   = makePlaceholder('Dealer Panel');
export const AddCarScreen        = makePlaceholder('Add Car');
export const DealerProfileScreen = makePlaceholder('Dealer Profile');
export const MyListingsScreen    = makePlaceholder('My Listings');
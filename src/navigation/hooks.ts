// ─── A2Z Motors – Typed Navigation Hooks ─────────────────────────────────
// Import these in your screens instead of useNavigation() directly.
// You get full TypeScript autocomplete for screen names + params.

import {
  useNavigation,
  CompositeNavigationProp,
  NavigationProp,
} from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { BottomTabNavigationProp }   from '@react-navigation/bottom-tabs';

import type {
  RootStackParamList,
  MainTabParamList,
  HomeStackParamList,
  SearchStackParamList,
  MessagesStackParamList,
  FavoriteStackParamList,
  DealerStackParamList,
  AuthStackParamList,
} from './types';

// ── Auth screens ──────────────────────────────────────────────────────────
export const useAuthNavigation = () =>
  useNavigation<NativeStackNavigationProp<AuthStackParamList>>();

// ── Home stack ────────────────────────────────────────────────────────────
export const useHomeNavigation = () =>
  useNavigation<NativeStackNavigationProp<HomeStackParamList>>();

// ── Search stack ──────────────────────────────────────────────────────────
export const useSearchNavigation = () =>
  useNavigation<NativeStackNavigationProp<SearchStackParamList>>();

// ── Messages stack ────────────────────────────────────────────────────────
export const useMessagesNavigation = () =>
  useNavigation<NativeStackNavigationProp<MessagesStackParamList>>();

// ── Favorites stack ───────────────────────────────────────────────────────
export const useFavoriteNavigation = () =>
  useNavigation<NativeStackNavigationProp<FavoriteStackParamList>>();

// ── Dealer stack ──────────────────────────────────────────────────────────
export const useDealerNavigation = () =>
  useNavigation<NativeStackNavigationProp<DealerStackParamList>>();

// ── Root (for cross-tab navigation) ──────────────────────────────────────
export const useRootNavigation = () =>
  useNavigation<NativeStackNavigationProp<RootStackParamList>>();


// ─────────────────────────────────────────────────────────────────────────
// HOW TO USE IN SCREENS
// ─────────────────────────────────────────────────────────────────────────
//
// ✅ Navigate forward:
//   const nav = useHomeNavigation();
//   nav.navigate('CarDetail', { carId: '123' });
//
// ✅ Go back:
//   nav.goBack();
//
// ✅ Replace current screen (e.g. after login):
//   nav.replace('Main');  // from root
//
// ✅ Navigate to a tab from inside a stack:
//   const nav = useNavigation();
//   nav.navigate('Main', { screen: 'SearchTab' });
//
// ✅ Open Filters modal from Search:
//   const nav = useSearchNavigation();
//   nav.navigate('Filters');
//
// ✅ Navigate to Chat with params:
//   const nav = useMessagesNavigation();
//   nav.navigate('Chat', { chatId: 'abc', dealerName: 'Elite Motors' });
//
// ✅ Read params in the destination screen:
//   import { useRoute } from '@react-navigation/native';
//   import type { RouteProp } from '@react-navigation/native';
//   import type { HomeStackParamList } from '@navigation/types';
//
//   type CarDetailRoute = RouteProp<HomeStackParamList, 'CarDetail'>;
//   const route = useRoute<CarDetailRoute>();
//   const { carId } = route.params;  // fully typed!
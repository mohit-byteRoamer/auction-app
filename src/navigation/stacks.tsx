// ─── A2Z Motors – Stack Navigators ───────────────────────────────────────
// One stack per tab. Each manages its own screen history independently.

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTheme } from '../theme/usetheme';

import type {
  HomeStackParamList,
  SearchStackParamList,
  MessagesStackParamList,
  FavoriteStackParamList,
  DealerStackParamList,
} from './types';

import {
  HomeScreen, CarDetailScreen, AuctionDetailScreen,
  BookInspectionScreen, InspectionReportScreen,
  SearchScreen, FiltersScreen,
  MessagesListScreen, ChatScreen,
  FavoritesScreen,
  DealerPanelScreen, AddCarScreen, DealerProfileScreen, MyListingsScreen,
} from './placeholders';

// ─────────────────────────────────────────────────────────────────────────
// 1. HOME STACK
// Home → CarDetail → AuctionDetail → BookInspection → InspectionReport
// ─────────────────────────────────────────────────────────────────────────
const HomeStack = createNativeStackNavigator<HomeStackParamList>();

export const HomeNavigator = () => {
  const theme = useTheme();
  return (
    <HomeStack.Navigator
      screenOptions={{
        headerStyle:      { backgroundColor: theme.colors.background },
        headerTintColor:  theme.colors.primary,
        headerTitleStyle: {
          color:      theme.colors.textPrimary,
          fontSize:   theme.typography.fontSize.lg,
          fontWeight: theme.typography.fontWeight.semibold,
        },
        headerShadowVisible: false,
        animation: 'slide_from_right',
      }}
    >
      <HomeStack.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerShown: false }} // Home has its own custom header
      />
      <HomeStack.Screen
        name="CarDetail"
        component={CarDetailScreen}
        options={{ title: 'Car Detail' }}
      />
      <HomeStack.Screen
        name="AuctionDetail"
        component={AuctionDetailScreen}
        options={{ title: 'Auction' }}
      />
      <HomeStack.Screen
        name="BookInspection"
        component={BookInspectionScreen}
        options={{ title: 'Book Inspection' }}
      />
      <HomeStack.Screen
        name="InspectionReport"
        component={InspectionReportScreen}
        options={{ title: 'Inspection Report' }}
      />
    </HomeStack.Navigator>
  );
};

// ─────────────────────────────────────────────────────────────────────────
// 2. SEARCH STACK
// Search → Filters → CarDetail
// ─────────────────────────────────────────────────────────────────────────
const SearchStack = createNativeStackNavigator<SearchStackParamList>();

export const SearchNavigator = () => {
  const theme = useTheme();
  return (
    <SearchStack.Navigator
      screenOptions={{
        headerStyle:         { backgroundColor: theme.colors.background },
        headerTintColor:     theme.colors.primary,
        headerShadowVisible: false,
        animation:           'slide_from_right',
      }}
    >
      <SearchStack.Screen
        name="Search"
        component={SearchScreen}
        options={{ headerShown: false }}
      />
      <SearchStack.Screen
        name="Filters"
        component={FiltersScreen}
        options={{
          title:              'Filters',
          presentation:       'modal',    // slides up from bottom like Figma
          animation:          'slide_from_bottom',
        }}
      />
      <SearchStack.Screen
        name="CarDetail"
        component={CarDetailScreen}
        options={{ title: 'Car Detail' }}
      />
    </SearchStack.Navigator>
  );
};

// ─────────────────────────────────────────────────────────────────────────
// 3. MESSAGES STACK
// MessagesList → Chat
// ─────────────────────────────────────────────────────────────────────────
const MessagesStack = createNativeStackNavigator<MessagesStackParamList>();

export const MessagesNavigator = () => {
  const theme = useTheme();
  return (
    <MessagesStack.Navigator
      screenOptions={{
        headerStyle:         { backgroundColor: theme.colors.background },
        headerTintColor:     theme.colors.primary,
        headerShadowVisible: false,
        animation:           'slide_from_right',
      }}
    >
      <MessagesStack.Screen
        name="MessagesList"
        component={MessagesListScreen}
        options={{ title: 'Messages' }}
      />
      <MessagesStack.Screen
        name="Chat"
        component={ChatScreen}
        options={({ route }) => ({ title: route.params.dealerName })}
      />
    </MessagesStack.Navigator>
  );
};

// ─────────────────────────────────────────────────────────────────────────
// 4. FAVORITES STACK
// Favorites → CarDetail
// ─────────────────────────────────────────────────────────────────────────
const FavoriteStack = createNativeStackNavigator<FavoriteStackParamList>();

export const FavoriteNavigator = () => {
  const theme = useTheme();
  return (
    <FavoriteStack.Navigator
      screenOptions={{
        headerStyle:         { backgroundColor: theme.colors.background },
        headerTintColor:     theme.colors.primary,
        headerShadowVisible: false,
        animation:           'slide_from_right',
      }}
    >
      <FavoriteStack.Screen
        name="Favorites"
        component={FavoritesScreen}
        options={{ headerShown: false }}
      />
      <FavoriteStack.Screen
        name="CarDetail"
        component={CarDetailScreen}
        options={{ title: 'Car Detail' }}
      />
    </FavoriteStack.Navigator>
  );
};

// ─────────────────────────────────────────────────────────────────────────
// 5. DEALER PANEL STACK
// DealerPanel → AddCar | DealerProfile | MyListings
// ─────────────────────────────────────────────────────────────────────────
const DealerStack = createNativeStackNavigator<DealerStackParamList>();

export const DealerNavigator = () => {
  const theme = useTheme();
  return (
    <DealerStack.Navigator
      screenOptions={{
        headerStyle:         { backgroundColor: theme.colors.background },
        headerTintColor:     theme.colors.primary,
        headerShadowVisible: false,
        animation:           'slide_from_right',
      }}
    >
      <DealerStack.Screen
        name="DealerPanel"
        component={DealerPanelScreen}
        options={{ headerShown: false }}
      />
      <DealerStack.Screen
        name="AddCar"
        component={AddCarScreen}
        options={{ title: 'Add Car' }}
      />
      <DealerStack.Screen
        name="DealerProfile"
        component={DealerProfileScreen}
        options={{ title: 'Dealer Profile' }}
      />
      <DealerStack.Screen
        name="MyListings"
        component={MyListingsScreen}
        options={{ title: 'My Listings' }}
      />
    </DealerStack.Navigator>
  );
};
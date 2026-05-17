// ─── A2Z Motors – App.tsx (Entry Point) ──────────────────────────────────
// Delete everything in your current App.tsx and paste this.
// This is the ONLY file React Native boots from.

import React, { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Your screens
import SplashScreen     from './src/features/splash/SplashScreen';
import AuthNavigator    from './src/navigation/AuthNavigator';
import MainTabNavigator from './src/navigation/MainTabNavigator';
import { NavigationContainer } from '@react-navigation/native';

// Auth store (zustand) — swap with your real store later
// import { useAuthStore } from './src/store/auth.store';
const useAuthStore = () => ({ token: null as string | null });

export default function App() {
  const [splashDone, setSplashDone] = useState(false);
  const { token }   = useAuthStore();

  // ── 1. Show Splash first ───────────────────────────────────────────────
  // SplashScreen runs its animation, then calls onFinish()
  // onFinish flips splashDone → true → NavigationContainer mounts
  if (!splashDone) {
    return (
      <SafeAreaProvider>
        <SplashScreen onFinish={() => setSplashDone(true)} />
      </SafeAreaProvider>
    );
  }

  // ── 2. After splash: show Auth or Main tabs ────────────────────────────
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        {token ? <MainTabNavigator /> : <AuthNavigator />}
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
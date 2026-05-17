// ─── A2Z Motors – Root Navigator ─────────────────────────────────────────
// Entry point of all navigation.
// Flow: Splash → check token → Auth or Main tabs

import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import type { RootStackParamList } from './types';
import SplashScreen      from '../features/splash/SplashScreen';
import AuthNavigator     from './AuthNavigator';
import MainTabNavigator  from './MainTabNavigator';

// Simulated auth store — replace with your real zustand store
// import { useAuthStore } from '../store/auth.store';
const useAuthStore = () => ({ token: null as string | null });

const Root = createNativeStackNavigator<RootStackParamList>();

const RootNavigator = () => {
  const [splashDone, setSplashDone] = useState(false);
  const { token } = useAuthStore();

  // ── Splash renders outside NavigationContainer (no flash) ────────────
  if (!splashDone) {
    return <SplashScreen onFinish={() => setSplashDone(true)} />;
  }

  return (
    <NavigationContainer>
      <Root.Navigator screenOptions={{ headerShown: false, animation: 'fade' }}>
        {token ? (
          <Root.Screen name="Main" component={MainTabNavigator} />
        ) : (
          <Root.Screen name="Auth" component={AuthNavigator} />
        )}
      </Root.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;
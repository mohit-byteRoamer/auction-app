// ─── A2Z Motors – Main Tab Navigator ─────────────────────────────────────
// 5 tabs from Figma: Home | Search | Messages | Favorite | Dealer Panel

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import type { MainTabParamList } from './types';
import { CustomTabBar }   from './CustomTabBar';
import { HomeNavigator }  from './stacks';
import { SearchNavigator } from './stacks';
import { MessagesNavigator } from './stacks';
import { FavoriteNavigator } from './stacks';
import { DealerNavigator }  from './stacks';

const Tab = createBottomTabNavigator<MainTabParamList>();

const MainTabNavigator = () => {
  return (
    <Tab.Navigator
      // Plug in our fully custom tab bar (matches Figma design)
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="HomeTab"        component={HomeNavigator}     />
      <Tab.Screen name="SearchTab"      component={SearchNavigator}   />
      <Tab.Screen name="MessagesTab"    component={MessagesNavigator} />
      <Tab.Screen name="FavoriteTab"    component={FavoriteNavigator} />
      <Tab.Screen name="DealerPanelTab" component={DealerNavigator}   />
    </Tab.Navigator>
  );
};

export default MainTabNavigator;
// ─── A2Z Motors – Custom Bottom Tab Bar ──────────────────────────────────
// Matches Figma: Home | Search | Messages | Favorite (elevated) | Dealer Panel
// Favorite tab has the raised red circle treatment from Figma.

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Dimensions,
} from 'react-native';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useTheme } from '../theme/usetheme';
import type { Theme } from '../theme/usetheme';
const { width } = Dimensions.get('window');

// ── Tab config ────────────────────────────────────────────────────────────
// Using unicode symbols as stand-in icons.
// Replace with react-native-vector-icons or SVG icons from your Figma assets.
const TAB_CONFIG = [
  { key: 'HomeTab',        label: 'Home',         icon: '⌂',  activeIcon: '⌂'  },
  { key: 'SearchTab',      label: 'Search',       icon: '⌕',  activeIcon: '⌕'  },
  { key: 'MessagesTab',    label: 'Messages',     icon: '✉',  activeIcon: '✉'  },
  { key: 'FavoriteTab',    label: 'Favorite',     icon: '♡',  activeIcon: '♥',  elevated: true },
  { key: 'DealerPanelTab', label: 'Dealer Panel', icon: '◈',  activeIcon: '◈'  },
];

// ── Component ─────────────────────────────────────────────────────────────
export const CustomTabBar: React.FC<BottomTabBarProps> = ({
  state,
  descriptors,
  navigation,
}) => {
  const theme = useTheme();
  const s = makeStyles(theme);

  return (
    <View style={s.wrapper}>
      <View style={s.container}>
        {state.routes.map((route, index) => {
          const config    = TAB_CONFIG[index];
          const isFocused = state.index === index;
          const isElevated= config.elevated;

          const onPress = () => {
            const event = navigation.emit({
              type:   'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          // ── Elevated center tab (Favorite) ───────────────────────────
          if (isElevated) {
            return (
              <TouchableOpacity
                key={route.key}
                onPress={onPress}
                style={s.elevatedWrapper}
                activeOpacity={0.85}
              >
                <View style={[
                  s.elevatedCircle,
                  isFocused && s.elevatedCircleActive,
                ]}>
                  <Text style={s.elevatedIcon}>
                    {isFocused ? config.activeIcon : config.icon}
                  </Text>
                </View>
                <Text style={[
                  s.elevatedLabel,
                  isFocused && { color: theme.colors.primary },
                ]}>
                  {config.label}
                </Text>
              </TouchableOpacity>
            );
          }

          // ── Regular tab ───────────────────────────────────────────────
          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              style={s.tab}
              activeOpacity={0.7}
            >
              <Text style={[
                s.icon,
                isFocused && { color: theme.colors.primary },
              ]}>
                {isFocused ? config.activeIcon : config.icon}
              </Text>
              <Text style={[
                s.label,
                isFocused && { color: theme.colors.primary },
              ]}>
                {config.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

// ── Styles ────────────────────────────────────────────────────────────────
const makeStyles = (theme: Theme) =>
  StyleSheet.create({
    wrapper: {
      backgroundColor: theme.colors.navBackground,
      borderTopWidth:  1,
      borderTopColor:  theme.colors.border,
      paddingBottom:   Platform.OS === 'ios' ? 24 : 8,
      // iOS shadow
      ...Platform.select({
        ios: {
          shadowColor:   '#000',
          shadowOffset:  { width: 0, height: -2 },
          shadowOpacity: 0.06,
          shadowRadius:  8,
        },
        android: { elevation: 12 },
      }),
    },
    container: {
      flexDirection:  'row',
      height:          60,
      alignItems:     'flex-end',
      paddingBottom:   4,
    },

    // Regular tabs
    tab: {
      flex:           1,
      alignItems:     'center',
      justifyContent: 'center',
      paddingTop:      8,
      gap:             2,
    },
    icon: {
      fontSize:    22,
      color:       theme.colors.navInactive,
    },
    label: {
      fontSize:   theme.typography.fontSize.xs,
      fontWeight: theme.typography.fontWeight.medium,
      color:      theme.colors.navInactive,
    },

    // Elevated Favorite tab (raised red circle from Figma)
    elevatedWrapper: {
      flex:           1,
      alignItems:     'center',
      justifyContent: 'flex-end',
      paddingBottom:   4,
    },
    elevatedCircle: {
      width:           56,
      height:          56,
      borderRadius:    28,
      backgroundColor: theme.colors.grey4,
      alignItems:      'center',
      justifyContent:  'center',
      marginBottom:    2,
      // lifted above the bar
      marginTop:      -28,
      borderWidth:     3,
      borderColor:     theme.colors.navBackground,
      ...Platform.select({
        ios: {
          shadowColor:   theme.colors.primary,
          shadowOffset:  { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius:  8,
        },
        android: { elevation: 6 },
      }),
    },
    elevatedCircleActive: {
      backgroundColor: theme.colors.primary,
    },
    elevatedIcon: {
      fontSize: 22,
      color:    theme.colors.white,
    },
    elevatedLabel: {
      fontSize:   theme.typography.fontSize.xs,
      fontWeight: theme.typography.fontWeight.medium,
      color:      theme.colors.navInactive,
    },
  });
// ─── A2Z Motors – Splash Screen (Zero Libraries) ─────────────────────────
// Pure React Native: Animated API only.
// Flow: mount → fade+scale logo in → hold 1.5s → fade out → navigate

import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  StatusBar,
  Dimensions,
  Image,
} from 'react-native';
import { useTheme } from '../../theme/usetheme';
import type { Theme } from '../../theme/usetheme';
import CenterImage from '../../assets/images/splashcenter.svg'
const { width, height } = Dimensions.get('window');

// ── Props ─────────────────────────────────────────────────────────────────
interface SplashScreenProps {
  onFinish: () => void; // call this to navigate away
}

// ── Component ─────────────────────────────────────────────────────────────
const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const theme = useTheme();
  const styles = makeStyles(theme);

  // Animated values
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const logoScale = useRef(new Animated.Value(0.75)).current;
  const taglineOpacity = useRef(new Animated.Value(0)).current;
  const screenOpacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // ── Step 1: Logo fades + scales in ──────────────────────────────────
    Animated.parallel([
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.spring(logoScale, {
        toValue: 1,
        friction: 6,      // bounciness control
        tension: 80,
        useNativeDriver: true,
      }),
    ]).start(() => {

      // ── Step 2: Tagline fades in after logo settles ──────────────────
      Animated.timing(taglineOpacity, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }).start(() => {

        // ── Step 3: Hold for 1.5s, then fade whole screen out ──────────
        setTimeout(() => {
          Animated.timing(screenOpacity, {
            toValue: 0,
            duration: 500,
            useNativeDriver: true,
          }).start(() => {
            onFinish(); // ← tell the navigator to switch
          });
        }, 1500);

      });
    });
  }, []);

  return (
    <Animated.View style={[styles.root, { opacity: screenOpacity }]}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={theme.colors.background}
        translucent={false}
      />

      {/* Logo block */}
      <Animated.View
        style={[
          styles.logoWrapper,
          {
            opacity: logoOpacity,
            transform: [{ scale: logoScale }],
          },
        ]}
      >

        {/* ── Replace this View+Text block with your actual <Image> ───────── */}
        {/* <Image
            source={require('../../assets/images/splashcenter.svg')}
            style={styles.logoIconMark}
            // style={{}}
            resizeMode="contain"
          /> */}
        ─────────────────────────────────────────────────────────────────


        {/* ── Text-based logo (matches your Figma A2Z MOTORS mark) ───── */}
        <View style={styles.logoTextRow}>
          <Text style={styles.logoA2Z}>A2Z</Text>
          <View style={styles.logoIconMark}>
            {/* The chevron/swoosh shape from your Figma logo */}
            <View style={styles.swooshOuter}>
              <View style={styles.swooshInner} />
            </View>
          </View>
          <Text style={styles.logoMotors}>MOTORS</Text>
        </View>
      </Animated.View>

      {/* Tagline */}
      <Animated.Text style={[styles.tagline, { opacity: taglineOpacity }]}>
        Drive Your Dream
      </Animated.Text>

      {/* Bottom branding */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Auction · Buy · Sell · Rent</Text>
      </View>
    </Animated.View>
  );
};

// ── Styles ────────────────────────────────────────────────────────────────
const makeStyles = (theme: Theme) =>
  StyleSheet.create({
    root: {
      flex: 1,
      backgroundColor: theme.colors.background,
      alignItems: 'center',
      justifyContent: 'center',
    },

    // Logo
    logoWrapper: {
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: theme.spacing.md,
    },
    logoTextRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    },
    logoA2Z: {
      fontSize: 42,
      fontFamily: theme.typography.fontFamily.bold,
      fontWeight: theme.typography.fontWeight.bold,
      color: theme.colors.primary,    // #FC6660 red
      letterSpacing: 1.5,
    },
    logoIconMark: {
      width: 36,
      height: 36,
      alignItems: 'center',
      justifyContent: 'center',
      marginHorizontal: 4,
    },
    swooshOuter: {
      width: 32,
      height: 32,
      borderRadius: 16,
      borderWidth: 3,
      borderColor: theme.colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
      transform: [{ rotate: '-20deg' }],
    },
    swooshInner: {
      width: 14,
      height: 14,
      borderRadius: 7,
      backgroundColor: theme.colors.primary,
    },
    logoMotors: {
      fontSize: 42,
      fontFamily: theme.typography.fontFamily.bold,
      fontWeight: theme.typography.fontWeight.bold,
      color: theme.colors.charcoal,   // #4C4C32
      letterSpacing: 1.5,
    },

    // Tagline
    tagline: {
      fontSize: theme.typography.fontSize.base,
      fontFamily: theme.typography.fontFamily.regular,
      color: theme.colors.textSecondary,
      letterSpacing: 3,
      textTransform: 'uppercase',
      marginTop: theme.spacing.sm,
    },

    // Footer
    footer: {
      position: 'absolute',
      bottom: theme.spacing['3xl'],
      alignItems: 'center',
    },
    footerText: {
      fontSize: theme.typography.fontSize.xs,
      fontFamily: theme.typography.fontFamily.regular,
      color: theme.colors.textMuted,
      letterSpacing: 1.5,
    },
  });

export default SplashScreen;
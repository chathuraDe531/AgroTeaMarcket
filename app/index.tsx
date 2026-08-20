import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Platform,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { Image } from 'expo-image';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

import { useColorScheme } from '@/hooks/use-color-scheme';

const { width } = Dimensions.get('window');

export default function WelcomeScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const isDark = colorScheme === 'dark';

  // Entry animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;
  // Pulsing tap hint
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 900,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 900,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 0.3,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const handlePress = () => {
    router.replace('/login');
  };

  return (
    <SafeAreaView
      style={[
        styles.safeArea,
        { backgroundColor: isDark ? '#121212' : '#F0FFF4' },
      ]}
    >
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <TouchableOpacity
        activeOpacity={1}
        style={styles.touchable}
        onPress={handlePress}
      >
        <LinearGradient
          colors={
            isDark
              ? ['#121212', '#1B3C23', '#081108']
              : ['#F0FFF4', '#C6F6D5', '#9AE6B4']
          }
          style={styles.gradient}
        >
          <Animated.View
            style={[
              styles.content,
              { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
            ]}
          >
            {/* Logo — same image used in login.tsx */}
            <View style={styles.logoWrapper}>
              <Image
                source={require('../assets/images/agro-tea-market-logo.png')}
                style={[styles.logo, { width: width * 0.72, height: width * 0.72 }]}
                contentFit="contain"
                priority="high"
              />
            </View>

            {/* Pulsing tap hint */}
            <Animated.Text
              style={[
                styles.tapHint,
                {
                  opacity: pulseAnim,
                  color: isDark ? '#A5D6A7' : '#006400',
                },
              ]}
            >
              Tap anywhere to continue
            </Animated.Text>
          </Animated.View>

          {/* Footer */}
          <Text
            style={[
              styles.footer,
              { color: isDark ? '#A5D6A7' : '#555' },
            ]}
          >
            Powered by{' '}
            <Text style={[styles.footerBold, { color: isDark ? '#A5D6A7' : '#1E5128' }]}>
              C LTC
            </Text>
          </Text>
        </LinearGradient>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  touchable: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoWrapper: {
    marginBottom: 36,
  },
  logo: {
  },
  tapHint: {
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  footer: {
    position: 'absolute',
    bottom: Platform.OS === 'android' ? 24 : 16,
    fontSize: 13,
    fontWeight: '500',
  },
  footerBold: {
    fontWeight: '700',
  },
});

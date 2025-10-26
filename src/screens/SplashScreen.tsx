// Splash Screen with Skia particle animation

import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Canvas, Circle, Group, mix } from '@shopify/react-native-skia';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  withSequence,
  Easing,
  runOnJS,
} from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import { useThemeStore } from '../stores/themeStore';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const PARTICLE_COUNT = 30;

export const SplashScreen = () => {
  const navigation = useNavigation();
  const theme = useThemeStore((state) => state.theme);

  const logoScale = useSharedValue(0);
  const logoOpacity = useSharedValue(0);
  const particlesProgress = useSharedValue(0);

  useEffect(() => {
    // Animate logo entrance
    logoScale.value = withSpring(1, { stiffness: 180, damping: 14 });
    logoOpacity.value = withTiming(1, { duration: 400 });

    // Particle explosion
    setTimeout(() => {
      particlesProgress.value = withTiming(
        1,
        {
          duration: 1200,
          easing: Easing.out(Easing.cubic),
        },
        (finished) => {
          if (finished) {
            runOnJS(navigateNext)();
          }
        }
      );
    }, 800);
  }, []);

  const navigateNext = () => {
    // Check if first launch, navigate to Onboarding or Main
    // For now, go to Main
    setTimeout(() => {
      navigation.reset({
        index: 0,
        routes: [{ name: 'Main' as never }],
      });
    }, 300);
  };

  const logoStyle = useAnimatedStyle(() => ({
    transform: [{ scale: logoScale.value }],
    opacity: logoOpacity.value,
  }));

  // Generate particles
  const particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => {
    const angle = (i / PARTICLE_COUNT) * Math.PI * 2;
    const distance = 150;
    return {
      cx: SCREEN_WIDTH / 2 + Math.cos(angle) * distance,
      cy: SCREEN_HEIGHT / 2 + Math.sin(angle) * distance,
      r: Math.random() * 8 + 4,
      color: i % 2 === 0 ? theme.colors.primary : theme.colors.secondary,
    };
  });

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Particle animation */}
      <Canvas style={styles.canvas}>
        <Group>
          {particles.map((particle, index) => (
            <Circle
              key={index}
              cx={mix(particlesProgress, SCREEN_WIDTH / 2, particle.cx)}
              cy={mix(particlesProgress, SCREEN_HEIGHT / 2, particle.cy)}
              r={particle.r}
              color={particle.color}
              opacity={mix(particlesProgress, 1, 0)}
            />
          ))}
        </Group>
      </Canvas>

      {/* Logo */}
      <Animated.View style={[styles.logoContainer, logoStyle]}>
        <View
          style={[
            styles.logo,
            {
              backgroundColor: theme.colors.primary,
              borderRadius: theme.borderRadius.xl,
            },
          ]}
        />
        <Animated.Text
          style={[
            styles.title,
            {
              color: theme.colors.text,
              fontFamily: theme.typography.fonts.bold,
            },
          ]}>
          LabelStudio
        </Animated.Text>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  canvas: {
    position: 'absolute',
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  },
  logoContainer: {
    alignItems: 'center',
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 24,
  },
  title: {
    fontSize: 34,
    letterSpacing: -0.5,
  },
});

export default SplashScreen;

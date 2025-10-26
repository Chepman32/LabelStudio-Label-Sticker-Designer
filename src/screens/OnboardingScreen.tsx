// Onboarding Screen

import React, { useState } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedScrollHandler,
  interpolate,
} from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import { useThemeStore } from '../stores/themeStore';
import { Button } from '../components/base/Button';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const ONBOARDING_PAGES = [
  {
    title: 'Design Labels & Stickers',
    description: 'Create professional labels and stickers with powerful design tools',
    emoji: '🏷️',
  },
  {
    title: 'Work Offline',
    description: 'All your designs are stored locally and work without internet',
    emoji: '📴',
  },
  {
    title: 'Export & Print',
    description: 'Export high-resolution files ready for printing or sharing',
    emoji: '🖨️',
  },
];

export const OnboardingScreen = () => {
  const navigation = useNavigation();
  const theme = useThemeStore((state) => state.theme);
  const scrollX = useSharedValue(0);
  const [currentPage, setCurrentPage] = useState(0);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollX.value = event.contentOffset.x;
    },
  });

  const handleGetStarted = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Main' as never }],
    });
  };

  const renderPage = (page: typeof ONBOARDING_PAGES[0], index: number) => {
    return (
      <View key={index} style={[styles.page, { width: SCREEN_WIDTH }]}>
        <Text style={styles.emoji}>{page.emoji}</Text>
        <Text
          style={[
            styles.title,
            {
              color: theme.colors.text,
              fontFamily: theme.typography.fonts.bold,
            },
          ]}>
          {page.title}
        </Text>
        <Text
          style={[
            styles.description,
            {
              color: theme.colors.textSecondary,
              fontFamily: theme.typography.fonts.regular,
            },
          ]}>
          {page.description}
        </Text>
      </View>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Animated.ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        onMomentumScrollEnd={(e) => {
          const page = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
          setCurrentPage(page);
        }}>
        {ONBOARDING_PAGES.map((page, index) => renderPage(page, index))}
      </Animated.ScrollView>

      <View style={styles.footer}>
        <View style={styles.pagination}>
          {ONBOARDING_PAGES.map((_, index) => {
            const dotStyle = useAnimatedStyle(() => {
              const inputRange = [
                (index - 1) * SCREEN_WIDTH,
                index * SCREEN_WIDTH,
                (index + 1) * SCREEN_WIDTH,
              ];
              const scale = interpolate(scrollX.value, inputRange, [1, 1.5, 1]);
              const opacity = interpolate(scrollX.value, inputRange, [0.3, 1, 0.3]);

              return {
                transform: [{ scale }],
                opacity,
              };
            });

            return (
              <Animated.View
                key={index}
                style={[
                  styles.dot,
                  {
                    backgroundColor: theme.colors.primary,
                  },
                  dotStyle,
                ]}
              />
            );
          })}
        </View>

        <Button
          title={currentPage === ONBOARDING_PAGES.length - 1 ? 'Get Started' : 'Skip'}
          onPress={handleGetStarted}
          variant="primary"
          size="lg"
          fullWidth
          style={styles.button}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  page: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emoji: {
    fontSize: 80,
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    textAlign: 'center',
    marginBottom: 16,
  },
  description: {
    fontSize: 17,
    textAlign: 'center',
    lineHeight: 24,
  },
  footer: {
    paddingHorizontal: 32,
    paddingBottom: 48,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  button: {
    marginTop: 16,
  },
});

export default OnboardingScreen;

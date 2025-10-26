// Base Component - Animated Card with press gesture

import React from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  interpolate,
  runOnJS,
} from 'react-native-reanimated';
import { useThemeStore } from '../../stores/themeStore';

interface CardProps {
  children: React.ReactNode;
  onPress?: () => void;
  onLongPress?: () => void;
  elevation?: 'none' | 'sm' | 'base' | 'md' | 'lg';
  style?: ViewStyle;
  animated?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  onPress,
  onLongPress,
  elevation = 'base',
  style,
  animated = true,
}) => {
  const theme = useThemeStore((state) => state.theme);
  const scale = useSharedValue(1);
  const pressed = useSharedValue(0);

  const handlePress = () => {
    if (onPress) {
      onPress();
    }
  };

  const handleLongPress = () => {
    if (onLongPress) {
      onLongPress();
    }
  };

  const tapGesture = Gesture.Tap()
    .onBegin(() => {
      if (animated && onPress) {
        scale.value = withSpring(0.98, { stiffness: 240, damping: 18 });
        pressed.value = withTiming(1, { duration: 100 });
      }
    })
    .onFinalize(() => {
      scale.value = withSpring(1, { stiffness: 240, damping: 18 });
      pressed.value = withTiming(0, { duration: 150 });
      if (onPress) {
        runOnJS(handlePress)();
      }
    });

  const longPressGesture = Gesture.LongPress()
    .minDuration(500)
    .onStart(() => {
      if (onLongPress) {
        runOnJS(handleLongPress)();
      }
    });

  const combinedGesture = Gesture.Exclusive(longPressGesture, tapGesture);

  const animatedStyle = useAnimatedStyle(() => {
    const shadowOpacity = interpolate(pressed.value, [0, 1], [0.1, 0.05]);

    return {
      transform: [{ scale: scale.value }],
      shadowOpacity,
    };
  });

  return (
    <GestureDetector gesture={combinedGesture}>
      <Animated.View
        style={[
          styles.card,
          {
            backgroundColor: theme.colors.surfaceElevated,
            borderRadius: theme.borderRadius.lg,
          },
          theme.shadows[elevation],
          style,
          animated && animatedStyle,
        ]}>
        {children}
      </Animated.View>
    </GestureDetector>
  );
};

const styles = StyleSheet.create({
  card: {
    overflow: 'hidden',
  },
});

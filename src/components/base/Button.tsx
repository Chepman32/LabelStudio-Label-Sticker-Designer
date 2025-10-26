// Base Component - Animated Button with gestures

import React from 'react';
import { Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import { useThemeStore } from '../../stores/themeStore';
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
  haptic?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  style,
  textStyle,
  haptic = true,
}) => {
  const theme = useThemeStore((state) => state.theme);
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const triggerHaptic = () => {
    if (haptic && !disabled) {
      ReactNativeHapticFeedback.trigger('impactLight', {
        enableVibrateFallback: true,
        ignoreAndroidSystemSettings: false,
      });
    }
  };

  const handlePress = () => {
    if (!disabled) {
      triggerHaptic();
      onPress();
    }
  };

  const tapGesture = Gesture.Tap()
    .onBegin(() => {
      if (!disabled) {
        scale.value = withSpring(0.96, { stiffness: 240, damping: 18 });
        opacity.value = withTiming(0.75, { duration: 100 });
      }
    })
    .onFinalize(() => {
      scale.value = withSpring(1, { stiffness: 240, damping: 18 });
      opacity.value = withTiming(1, { duration: 150 });
      runOnJS(handlePress)();
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: disabled ? 0.5 : opacity.value,
  }));

  // Variant styles
  const getVariantStyle = (): ViewStyle => {
    switch (variant) {
      case 'primary':
        return {
          backgroundColor: theme.colors.primary,
        };
      case 'secondary':
        return {
          backgroundColor: theme.colors.secondary,
        };
      case 'outline':
        return {
          backgroundColor: 'transparent',
          borderWidth: 1.5,
          borderColor: theme.colors.primary,
        };
      case 'ghost':
        return {
          backgroundColor: 'transparent',
        };
    }
  };

  const getTextColor = (): string => {
    if (variant === 'primary' || variant === 'secondary') {
      return '#FFFFFF';
    }
    return theme.colors.primary;
  };

  // Size styles
  const getSizeStyle = (): ViewStyle => {
    switch (size) {
      case 'sm':
        return {
          paddingHorizontal: theme.spacing[3],
          paddingVertical: theme.spacing[2],
          borderRadius: theme.borderRadius.base,
        };
      case 'md':
        return {
          paddingHorizontal: theme.spacing[4],
          paddingVertical: theme.spacing[3],
          borderRadius: theme.borderRadius.md,
        };
      case 'lg':
        return {
          paddingHorizontal: theme.spacing[6],
          paddingVertical: theme.spacing[4],
          borderRadius: theme.borderRadius.lg,
        };
    }
  };

  const getFontSize = (): number => {
    switch (size) {
      case 'sm':
        return theme.typography.sizes.sm;
      case 'md':
        return theme.typography.sizes.base;
      case 'lg':
        return theme.typography.sizes.lg;
    }
  };

  return (
    <GestureDetector gesture={tapGesture}>
      <Animated.View
        style={[
          styles.button,
          getVariantStyle(),
          getSizeStyle(),
          fullWidth && styles.fullWidth,
          style,
          animatedStyle,
        ]}>
        {leftIcon && <>{leftIcon}</>}
        <Text
          style={[
            styles.text,
            {
              color: getTextColor(),
              fontSize: getFontSize(),
              fontFamily: theme.typography.fonts.semibold,
            },
            textStyle,
          ]}>
          {title}
        </Text>
        {rightIcon && <>{rightIcon}</>}
      </Animated.View>
    </GestureDetector>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  fullWidth: {
    width: '100%',
  },
  text: {
    textAlign: 'center',
  },
});

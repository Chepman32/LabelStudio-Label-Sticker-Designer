// Base Component - Input Field with animations

import React, { useState } from 'react';
import { TextInput, View, Text, StyleSheet, TextInputProps } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
} from 'react-native-reanimated';
import { useThemeStore } from '../../stores/themeStore';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  leftIcon,
  rightIcon,
  onFocus,
  onBlur,
  ...props
}) => {
  const theme = useThemeStore((state) => state.theme);
  const [isFocused, setIsFocused] = useState(false);
  const focusAnim = useSharedValue(0);

  const handleFocus = (e: any) => {
    setIsFocused(true);
    focusAnim.value = withSpring(1, { stiffness: 240, damping: 18 });
    onFocus?.(e);
  };

  const handleBlur = (e: any) => {
    setIsFocused(false);
    focusAnim.value = withTiming(0, { duration: 200 });
    onBlur?.(e);
  };

  const animatedBorderStyle = useAnimatedStyle(() => ({
    borderColor: error
      ? theme.colors.border
      : isFocused
      ? theme.colors.primary
      : theme.colors.border,
    borderWidth: withSpring(isFocused ? 2 : 1, { stiffness: 240, damping: 18 }),
  }));

  const animatedLabelStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: withSpring(focusAnim.value * -8, { stiffness: 240, damping: 18 }),
      },
      {
        scale: withSpring(1 - focusAnim.value * 0.1, { stiffness: 240, damping: 18 }),
      },
    ],
    color: error
      ? theme.palette.error.main
      : isFocused
      ? theme.colors.primary
      : theme.colors.textSecondary,
  }));

  return (
    <View style={styles.container}>
      {label && (
        <Animated.Text
          style={[
            styles.label,
            {
              fontFamily: theme.typography.fonts.medium,
              fontSize: theme.typography.sizes.sm,
            },
            animatedLabelStyle,
          ]}>
          {label}
        </Animated.Text>
      )}
      <Animated.View
        style={[
          styles.inputContainer,
          {
            backgroundColor: theme.colors.surface,
            borderRadius: theme.borderRadius.md,
          },
          animatedBorderStyle,
        ]}>
        {leftIcon && <View style={styles.iconLeft}>{leftIcon}</View>}
        <TextInput
          {...props}
          onFocus={handleFocus}
          onBlur={handleBlur}
          style={[
            styles.input,
            {
              color: theme.colors.text,
              fontFamily: theme.typography.fonts.regular,
              fontSize: theme.typography.sizes.base,
            },
          ]}
          placeholderTextColor={theme.colors.textTertiary}
        />
        {rightIcon && <View style={styles.iconRight}>{rightIcon}</View>}
      </Animated.View>
      {error && (
        <Text
          style={[
            styles.error,
            {
              color: theme.palette.error.main,
              fontFamily: theme.typography.fonts.regular,
              fontSize: theme.typography.sizes.sm,
            },
          ]}>
          {error}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    minHeight: 48,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
  },
  iconLeft: {
    marginRight: 8,
  },
  iconRight: {
    marginLeft: 8,
  },
  error: {
    marginTop: 4,
  },
});

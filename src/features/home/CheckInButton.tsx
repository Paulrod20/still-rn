import { useState } from 'react';
import { Animated, Pressable, StyleSheet, Text } from 'react-native';

import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useTheme } from '@/theme/ThemeProvider';
import { spacing } from '@/theme/spacing';

type CheckInButtonProps = {
  label: string;
  onPress: () => void;
};

export function CheckInButton({ label, onPress }: CheckInButtonProps) {
  const { theme: { colors } } = useTheme();
  const reduceMotion = useReducedMotion();
  const [offset] = useState(() => new Animated.Value(0));

  function moveButton(toValue: number, duration: number) {
    if (reduceMotion) {
      offset.setValue(0);
      return;
    }
    Animated.timing(offset, { toValue, duration, useNativeDriver: true }).start();
  }

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      onPressIn={() => moveButton(-2, 75)}
      onPressOut={() => moveButton(0, 115)}>
      <Animated.View
        style={[
          styles.button,
          {
            backgroundColor: colors.onPrimary,
            transform: [{ translateY: reduceMotion ? 0 : offset }],
          },
        ]}>
        <Text style={[styles.label, { color: colors.primary }]}>{label}</Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 16,
    minHeight: 52,
    justifyContent: 'center',
    padding: spacing.md,
  },
  label: { fontSize: 18, fontWeight: '600', textAlign: 'center' },
});

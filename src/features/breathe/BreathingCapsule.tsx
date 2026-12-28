import { useEffect, useState } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';

import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useTheme } from '@/theme/ThemeProvider';

import { getBreathFrame } from './breathingTimeline';

const capsuleHeight = 216;
const capsuleWidth = 164;

type BreathingCapsuleProps = {
  elapsedMs: number;
  running: boolean;
  readElapsed: () => number;
};

export function BreathingCapsule({ elapsedMs, running, readElapsed }: BreathingCapsuleProps) {
  const { theme: { colors } } = useTheme();
  const reduceMotion = useReducedMotion();
  const [progress] = useState(() => new Animated.Value(0));

  useEffect(() => {
    if (reduceMotion) {
      progress.setValue(0);
      return;
    }

    const frame = getBreathFrame(running ? Math.max(elapsedMs, readElapsed()) : elapsedMs);
    progress.setValue(frame?.progress ?? 0);
    if (!running || !frame) return;

    const animation = Animated.timing(progress, {
      toValue: frame.target,
      duration: frame.remainingMs,
      easing: Easing.linear,
      useNativeDriver: true,
    });
    animation.start();
    return () => animation.stop();
  }, [elapsedMs, progress, readElapsed, reduceMotion, running]);

  const translateY = progress.interpolate({ inputRange: [0, 1], outputRange: [capsuleHeight, 0] });

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[styles.track, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <Animated.View
        style={[
          StyleSheet.absoluteFill,
          { backgroundColor: colors.border, transform: [{ translateY }] },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: capsuleWidth,
    height: capsuleHeight,
    alignSelf: 'center',
    borderRadius: capsuleWidth / 2,
    borderWidth: 1,
    overflow: 'hidden',
  },
});

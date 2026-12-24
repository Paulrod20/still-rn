import { BlurView } from 'expo-blur';
import type { ComponentProps } from 'react';
import { Platform, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { glassColors } from '@/theme/colors';

export type BlurTarget = NonNullable<ComponentProps<typeof BlurView>['blurTarget']>;

type GlassSurfaceProps = {
  blurTarget?: BlurTarget;
  intensity: number;
  style?: StyleProp<ViewStyle>;
};

export function GlassSurface({ blurTarget, intensity, style }: GlassSurfaceProps) {
  const canBlur =
    Platform.OS === 'ios' ||
    (Platform.OS === 'android' && Platform.Version >= 31 && blurTarget !== undefined);

  return (
    <View
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[styles.surface, style]}>
      {canBlur && (
        <BlurView
          style={StyleSheet.absoluteFill}
          intensity={intensity}
          tint="light"
          blurTarget={blurTarget}
          blurMethod="dimezisBlurViewSdk31Plus"
        />
      )}
      <View style={[StyleSheet.absoluteFill, canBlur ? styles.tint : styles.fallback]} />
    </View>
  );
}

const styles = StyleSheet.create({
  surface: { ...StyleSheet.absoluteFill, overflow: 'hidden' },
  tint: { backgroundColor: glassColors.tint },
  fallback: { backgroundColor: glassColors.fallback },
});

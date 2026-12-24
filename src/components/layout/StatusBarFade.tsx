import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

import { useTheme } from '@/theme/ThemeProvider';
import { spacing } from '@/theme/spacing';

export function StatusBarFade({ inset }: { inset: number }) {
  const { theme: { colors } } = useTheme();
  const [width, setWidth] = useState(0);
  const height = inset + spacing.lg;
  if (inset <= 0) return null;

  return (
    <View
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
      style={[styles.overlay, { height }]}>
      {width > 0 && (
        <Svg key={`${width}x${height}`} width={width} height={height}>
          <Defs>
            <LinearGradient
              id="status-bar-fade"
              gradientUnits="userSpaceOnUse"
              x1={0}
              y1={0}
              x2={0}
              y2={height}>
              <Stop offset={0} stopColor={colors.background} stopOpacity={0.98} />
              <Stop offset={0.3} stopColor={colors.background} stopOpacity={0.85} />
              <Stop offset={0.55} stopColor={colors.background} stopOpacity={0.55} />
              <Stop offset={0.8} stopColor={colors.background} stopOpacity={0.15} />
              <Stop offset={0.93} stopColor={colors.background} stopOpacity={0.03} />
              <Stop offset={1} stopColor={colors.background} stopOpacity={0} />
            </LinearGradient>
          </Defs>
          <Rect width={width} height={height} fill="url(#status-bar-fade)" />
        </Svg>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: { position: 'absolute', top: 0, left: 0, right: 0, zIndex: 1 },
});

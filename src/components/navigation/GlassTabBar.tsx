import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { useEffect, useState } from 'react';
import { AccessibilityInfo, Animated, I18nManager, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { tabBarLayout, useTabBarLayout } from '@/components/layout/TabBarLayout';
import { GlassSurface } from '@/components/ui/GlassSurface';
import { OutlineIcon, type OutlineIconName } from '@/components/ui/OutlineIcon';
import { useTheme } from '@/theme/ThemeProvider';
import { spacing } from '@/theme/spacing';

const tabIcons: Readonly<Partial<Record<string, OutlineIconName>>> = {
  index: 'home',
  abide: 'scripture',
  breathe: 'breathe',
  reflect: 'journal',
};

const compactWidth = 208;
const maxPillWidth = 500;
const sideMargin = spacing.xl;
const iconSize = 20;
const labelLineHeight = 16;

export function GlassTabBar({ state, descriptors, emitter, navigateToTab, insets }: BottomTabBarProps) {
  const { theme: { colors, glass } } = useTheme();
  const { blurTarget, collapsed, setHeight } = useTabBarLayout();
  const { width, fontScale } = useWindowDimensions();
  const [reduceMotion, setReduceMotion] = useState(true);
  const [position] = useState(() => new Animated.Value(state.index));
  const [expansion] = useState(() => new Animated.Value(1));

  const availableWidth = Math.max(0, width - insets.left - insets.right);
  const minimumWidth = tabBarLayout.minItemHeight * state.routes.length + tabBarLayout.innerPadding * 2;
  const expandedWidth = Math.min(maxPillWidth, availableWidth, Math.max(minimumWidth, availableWidth - sideMargin * 2));
  const canCollapse = expandedWidth > compactWidth && fontScale < 1.4;
  const isCompact = canCollapse && collapsed;
  const labelHeight = Math.ceil(labelLineHeight * fontScale);
  const expandedItemHeight = Math.max(tabBarLayout.expandedItemHeight, iconSize + spacing.xs * 2 + labelHeight);

  // Shelved's spring overshoots the width, while label opacity and height stay bounded.
  const overshoot = (expandedWidth - compactWidth) * 0.15;
  const pillWidth = canCollapse
    ? expansion.interpolate({
        inputRange: [-0.15, 0, 1, 1.15],
        outputRange: [
          Math.max(minimumWidth, compactWidth - overshoot),
          compactWidth,
          expandedWidth,
          Math.min(availableWidth, expandedWidth + overshoot),
        ],
        extrapolate: 'clamp',
      })
    : expandedWidth;
  const labelFraction = expansion.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });
  const itemWidth = Animated.divide(
    Animated.subtract(pillWidth, tabBarLayout.innerPadding * 2),
    state.routes.length,
  );
  const indicatorOffset = Animated.multiply(
    Animated.multiply(itemWidth, position),
    I18nManager.isRTL ? -1 : 1,
  );

  useEffect(() => {
    if (canCollapse) setHeight?.(expandedItemHeight + tabBarLayout.innerPadding * 2);
  }, [canCollapse, expandedItemHeight, setHeight]);

  useEffect(() => {
    const target = isCompact ? 0 : 1;
    if (reduceMotion || !canCollapse) {
      expansion.setValue(target);
      return;
    }

    const animation = Animated.spring(expansion, {
      toValue: target,
      stiffness: 400,
      damping: 24,
      mass: 1,
      useNativeDriver: false,
    });
    animation.start();
    return () => animation.stop();
  }, [canCollapse, expansion, isCompact, reduceMotion]);

  useEffect(() => {
    let active = true;
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion);
    AccessibilityInfo.isReduceMotionEnabled()
      .then((enabled) => {
        if (active) setReduceMotion(enabled);
      })
      .catch(() => {
        // Keep the reduced-motion default if the preference is unavailable.
      });

    return () => {
      active = false;
      subscription.remove();
    };
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      position.setValue(state.index);
      return;
    }

    const animation = Animated.timing(position, {
      toValue: state.index,
      duration: 200,
      useNativeDriver: false,
    });
    animation.start();
    return () => animation.stop();
  }, [position, reduceMotion, state.index]);

  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.position,
        {
          bottom: insets.bottom + tabBarLayout.bottomGap,
          left: insets.left,
          right: insets.right,
        },
      ]}>
      <Animated.View
        style={[styles.pill, { width: pillWidth, boxShadow: `0 4px 14px ${glass.shadow}` }]}
        onLayout={canCollapse ? undefined : (event) => setHeight?.(event.nativeEvent.layout.height)}>
        <GlassSurface blurTarget={blurTarget} intensity={65} style={[styles.glass, { borderColor: glass.highlight }]} />
        <Animated.View
          accessibilityRole="tablist"
          style={[
            styles.track,
            canCollapse && {
              minHeight: labelFraction.interpolate({
                inputRange: [0, 1],
                outputRange: [tabBarLayout.minItemHeight, expandedItemHeight],
              }),
            },
          ]}>
          <Animated.View
            pointerEvents="none"
            style={[styles.selection, { width: itemWidth, backgroundColor: glass.selection, transform: [{ translateX: indicatorOffset }] }]}
          />
          {state.routes.map((route, index) => {
            const selected = state.index === index;
            const label = descriptors[route.key].options.title ?? route.name;
            const icon = tabIcons[route.name];

            return (
              <Pressable
                key={route.key}
                accessibilityRole="tab"
                accessibilityLabel={label}
                accessibilityState={{ selected }}
                onPress={() => {
                  const event = emitter.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
                  if (!selected && !event.defaultPrevented) navigateToTab(route.key);
                }}
                onLongPress={() => emitter.emit({ type: 'tabLongPress', target: route.key })}
                style={({ pressed }) => [styles.tab, pressed && styles.pressed]}>
                {icon && <OutlineIcon name={icon} size={iconSize} />}
                {canCollapse ? (
                  <Animated.View
                    style={[
                      styles.labelClip,
                      { opacity: labelFraction, height: Animated.multiply(labelFraction, labelHeight) },
                    ]}>
                    <Text numberOfLines={1} style={[styles.label, { color: colors.text }]}>{label}</Text>
                  </Animated.View>
                ) : (
                  <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
                )}
              </Pressable>
            );
          })}
        </Animated.View>
      </Animated.View>
    </View>
  );
}

const pillRadius = 999;

const styles = StyleSheet.create({
  position: { position: 'absolute', alignItems: 'center', zIndex: 1 },
  pill: {
    padding: tabBarLayout.innerPadding,
    borderRadius: pillRadius,
  },
  glass: {
    borderRadius: pillRadius,
    borderWidth: 1,
  },
  track: { flexDirection: 'row' },
  selection: {
    position: 'absolute',
    start: 0,
    top: 0,
    bottom: 0,
    borderRadius: pillRadius,
  },
  tab: {
    flex: 1,
    minWidth: 0,
    minHeight: tabBarLayout.minItemHeight,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xs,
    gap: spacing.xs,
  },
  labelClip: { overflow: 'hidden', alignSelf: 'stretch' },
  label: {
    fontSize: 12,
    lineHeight: labelLineHeight,
    fontWeight: '600',
    textAlign: 'center',
  },
  pressed: { opacity: 0.7 },
});

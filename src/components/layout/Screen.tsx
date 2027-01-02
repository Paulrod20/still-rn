import { BlurTargetView } from 'expo-blur';
import { useFocusEffect } from 'expo-router';
import { useCallback, useRef, useState, type ComponentRef, type PropsWithChildren } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTabBarScroll } from '@/hooks/useTabBarScroll';
import { useTheme } from '@/theme/ThemeProvider';
import { spacing } from '@/theme/spacing';

import { StatusBarFade } from './StatusBarFade';
import { tabBarLayout, useTabBarLayout } from './TabBarLayout';

type ScreenProps = PropsWithChildren<{ minScrollDistance?: number; keyboardAware?: boolean }>;

export function Screen({ children, minScrollDistance = 0, keyboardAware = false }: ScreenProps) {
  const { theme: { colors } } = useTheme();
  const insets = useSafeAreaInsets();
  const [viewportHeight, setViewportHeight] = useState(0);
  const { height, setBlurTarget, setCollapsed } = useTabBarLayout();
  const onScroll = useTabBarScroll(setCollapsed);
  const target = useRef<ComponentRef<typeof View>>(null);
  const canSampleScreen = Platform.OS === 'android' && Platform.Version >= 31 && !!setBlurTarget;

  useFocusEffect(
    useCallback(() => {
      if (!canSampleScreen || !setBlurTarget) return;
      setBlurTarget(() => target);
      return () => {
        setBlurTarget((previous) => (previous === target ? undefined : previous));
      };
    }, [canSampleScreen, setBlurTarget]),
  );

  const Backdrop = canSampleScreen ? BlurTargetView : View;
  const paddingBottom = insets.bottom + (height ? height + tabBarLayout.bottomGap * 2 : spacing.lg);
  const minContentHeight = viewportHeight > 0 && minScrollDistance > 0
    ? viewportHeight + minScrollDistance
    : undefined;

  const scrollView = (
    <ScrollView
      contentInsetAdjustmentBehavior="never"
      automaticallyAdjustsScrollIndicatorInsets={false}
      keyboardShouldPersistTaps={keyboardAware ? 'handled' : undefined}
      onLayout={minScrollDistance > 0 ? (event) => setViewportHeight(event.nativeEvent.layout.height) : undefined}
      onScroll={setCollapsed ? onScroll : undefined}
      scrollEventThrottle={16}
      contentContainerStyle={{
        minHeight: minContentHeight,
        paddingTop: insets.top + spacing.lg,
        paddingBottom,
        paddingLeft: insets.left + spacing.xl,
        paddingRight: insets.right + spacing.xl,
      }}
      scrollIndicatorInsets={{
        top: insets.top,
        bottom: paddingBottom,
        left: insets.left,
        right: insets.right,
      }}>
      {children}
    </ScrollView>
  );

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <Backdrop ref={target} style={styles.screen}>
        {keyboardAware ? (
          <KeyboardAvoidingView
            style={styles.screen}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            {scrollView}
          </KeyboardAvoidingView>
        ) : (
          scrollView
        )}
      </Backdrop>
      <StatusBarFade inset={insets.top} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
});

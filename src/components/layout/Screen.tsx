import { BlurTargetView } from 'expo-blur';
import { useFocusEffect } from 'expo-router';
import { useCallback, useRef, type ComponentRef, type PropsWithChildren } from 'react';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTabBarScroll } from '@/hooks/useTabBarScroll';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

import { tabBarLayout, useTabBarLayout } from './TabBarLayout';

export function Screen({ children }: PropsWithChildren) {
  const { bottom } = useSafeAreaInsets();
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
  const paddingBottom = bottom + (height ? height + tabBarLayout.bottomGap * 2 : spacing.lg);

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
      <Backdrop ref={target} style={styles.screen}>
        <ScrollView
          contentInsetAdjustmentBehavior="never"
          onScroll={setCollapsed ? onScroll : undefined}
          scrollEventThrottle={16}
          contentContainerStyle={[styles.content, { paddingBottom }]}
          scrollIndicatorInsets={{ bottom: paddingBottom }}>
          {children}
        </ScrollView>
      </Backdrop>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: spacing.xl, paddingTop: spacing.lg },
});

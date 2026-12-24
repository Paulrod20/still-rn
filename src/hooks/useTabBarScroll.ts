import { useFocusEffect } from 'expo-router';
import { useCallback, useRef } from 'react';
import type { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';

const collapseThreshold = 24;

export function useTabBarScroll(setCollapsed?: (collapsed: boolean) => void) {
  const scroll = useRef({ focused: false, offset: 0, travel: 0 });

  useFocusEffect(
    useCallback(() => {
      const current = scroll.current;
      current.focused = true;
      current.travel = 0;
      setCollapsed?.(false);

      return () => {
        current.focused = false;
      };
    }, [setCollapsed]),
  );

  return useCallback(({ nativeEvent }: NativeSyntheticEvent<NativeScrollEvent>) => {
    const current = scroll.current;
    if (!setCollapsed || !current.focused) return;

    const { contentOffset, contentSize, layoutMeasurement } = nativeEvent;
    const maxOffset = Math.max(0, contentSize.height - layoutMeasurement.height);
    // Ignore movement from overscroll at either end.
    const offset = Math.min(maxOffset, Math.max(0, contentOffset.y));
    const delta = offset - current.offset;
    current.offset = offset;
    if (delta === 0) return;

    if (offset === 0) {
      current.travel = 0;
      setCollapsed(false);
      return;
    }

    // Require continuous travel in the new direction after a reversal.
    if (Math.sign(delta) !== Math.sign(current.travel)) current.travel = 0;
    current.travel += delta;
    if (Math.abs(current.travel) >= collapseThreshold) {
      setCollapsed(current.travel > 0);
      current.travel = 0;
    }
  }, [setCollapsed]);
}

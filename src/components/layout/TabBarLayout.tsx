import { createContext, useContext, useState, type PropsWithChildren } from 'react';

import type { BlurTarget } from '@/components/ui/GlassSurface';
import { spacing } from '@/theme/spacing';

export const tabBarLayout = {
  minItemHeight: 48,
  expandedItemHeight: 52,
  innerPadding: spacing.xs,
  bottomGap: spacing.md,
} as const;

type TabBarLayout = {
  height: number;
  collapsed: boolean;
  setCollapsed?: (collapsed: boolean) => void;
  blurTarget?: BlurTarget;
  setHeight?: (height: number) => void;
  setBlurTarget?: (update: (previous?: BlurTarget) => BlurTarget | undefined) => void;
};

const TabBarContext = createContext<TabBarLayout>({ height: 0, collapsed: false });

export function TabBarLayoutProvider({ children }: PropsWithChildren) {
  const [height, setHeight] = useState(tabBarLayout.expandedItemHeight + tabBarLayout.innerPadding * 2);
  const [collapsed, setCollapsed] = useState(false);
  const [blurTarget, setBlurTarget] = useState<BlurTarget>();

  return (
    <TabBarContext.Provider value={{ height, setHeight, collapsed, setCollapsed, blurTarget, setBlurTarget }}>
      {children}
    </TabBarContext.Provider>
  );
}

export function useTabBarLayout() {
  return useContext(TabBarContext);
}

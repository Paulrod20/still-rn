import { Tabs } from 'expo-router';

import { TabBarLayoutProvider } from '@/components/layout/TabBarLayout';
import { GlassTabBar } from '@/components/navigation/GlassTabBar';
import { useTheme } from '@/theme/ThemeProvider';

export default function TabLayout() {
  const { theme: { colors } } = useTheme();

  return (
    <TabBarLayoutProvider>
      <Tabs
        backBehavior="initialRoute"
        screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: colors.background } }}
        tabBar={(props) => <GlassTabBar {...props} />}>
        <Tabs.Screen name="index" options={{ title: 'Home' }} />
        <Tabs.Screen name="scripture" options={{ title: 'Scripture' }} />
        <Tabs.Screen name="breathe" options={{ title: 'Breathe' }} />
        <Tabs.Screen name="reflect" options={{ title: 'Reflect' }} />
      </Tabs>
    </TabBarLayoutProvider>
  );
}

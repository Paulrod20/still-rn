import { Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { TabBarLayoutProvider } from '@/components/layout/TabBarLayout';
import { GlassTabBar } from '@/components/navigation/GlassTabBar';
import { colors } from '@/theme/colors';

export default function RootLayout() {
  return (
    <TabBarLayoutProvider>
      <StatusBar style="dark" />
      <Tabs
        backBehavior="initialRoute"
        screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: colors.background } }}
        tabBar={(props) => <GlassTabBar {...props} />}>
        <Tabs.Screen name="index" options={{ title: 'Home' }} />
        <Tabs.Screen name="abide" options={{ title: 'Abide' }} />
        <Tabs.Screen name="breathe" options={{ title: 'Breathe' }} />
        <Tabs.Screen name="reflect" options={{ title: 'Reflect' }} />
      </Tabs>
    </TabBarLayoutProvider>
  );
}

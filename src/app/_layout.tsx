import { DarkTheme, DefaultTheme, Tabs, ThemeProvider as NavigationThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { TabBarLayoutProvider } from '@/components/layout/TabBarLayout';
import { GlassTabBar } from '@/components/navigation/GlassTabBar';
import { ThemeProvider, useTheme } from '@/theme/ThemeProvider';

function AppTabs() {
  const { mode, theme: { colors } } = useTheme();
  const baseTheme = mode === 'dark' ? DarkTheme : DefaultTheme;
  const navigationTheme = {
    ...baseTheme,
    colors: {
      ...baseTheme.colors,
      background: colors.background,
      card: colors.surface,
      text: colors.text,
      border: colors.border,
      primary: colors.text,
    },
  };

  return (
    <NavigationThemeProvider value={navigationTheme}>
      <TabBarLayoutProvider>
        <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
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
    </NavigationThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <AppTabs />
    </ThemeProvider>
  );
}

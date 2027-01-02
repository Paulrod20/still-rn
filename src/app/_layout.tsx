import { DarkTheme, DefaultTheme, Stack, ThemeProvider as NavigationThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { TodayCheckInProvider } from '@/features/check-in/TodayCheckInProvider';
import { ThemeProvider, useTheme } from '@/theme/ThemeProvider';

function AppNavigator() {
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
      <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="check-in/index" />
        <Stack.Screen name="check-in/[mood]" />
        <Stack.Screen name="check-in/breathe" />
        <Stack.Screen name="reflect/history" />
        <Stack.Screen name="reflect/entry" />
        <Stack.Screen name="scripture/[reading]" />
      </Stack>
    </NavigationThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <TodayCheckInProvider>
        <AppNavigator />
      </TodayCheckInProvider>
    </ThemeProvider>
  );
}

import { useRouter } from 'expo-router';
import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/layout/Screen';
import { OutlineIcon } from '@/components/ui/OutlineIcon';
import { checkInCopy } from '@/content/checkIn';
import { homeCopy } from '@/content/home';
import { scriptureCopy } from '@/content/scripture';
import { checkInResponseForDay } from '@/features/check-in/responseForDay';
import { useTodayCheckIn } from '@/features/check-in/TodayCheckInProvider';
import { DevotionalCard } from '@/features/scripture/DevotionalCard';
import { devotionalForDay } from '@/features/scripture/devotionalForDay';
import type { ThemeColors } from '@/theme/colors';
import { useTheme } from '@/theme/ThemeProvider';
import { spacing } from '@/theme/spacing';

import { CheckInButton } from './CheckInButton';
import { Landscape } from './Landscape';
import { useTimeOfDay } from './useTimeOfDay';

const previewScrollDistance = 128;

export function HomeScreen() {
  const router = useRouter();
  const { mode, theme: { colors }, toggleMode } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { day, savedChoice } = useTodayCheckIn();
  const timeOfDay = useTimeOfDay();
  const greeting = homeCopy.greetings[timeOfDay];
  const todayDevotional = devotionalForDay(day);
  const { checkIn, savedCheckIn } = homeCopy;
  const savedMood = checkInCopy.choices.find(({ id }) => id === savedChoice);
  const savedSummary = savedMood
    ? `${savedMood.label} · ${checkInResponseForDay(savedMood.id, day).verse.reference}`
    : checkIn.supporting;

  return (
    <Screen minScrollDistance={__DEV__ ? previewScrollDistance : undefined}>
      <View style={styles.home}>
        <View style={styles.header}>
          <Text style={styles.wordmark}>{homeCopy.wordmark}</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            onPress={toggleMode}
            style={({ pressed }) => [styles.themeToggle, pressed && styles.pressed]}>
            <OutlineIcon name={mode === 'dark' ? 'moon' : 'sun'} />
          </Pressable>
        </View>

        <Landscape />

        <View style={styles.intro}>
          <Text style={styles.greeting}>{greeting.label}</Text>
          <Text accessibilityRole="header" style={styles.headline}>
            {homeCopy.headline}
          </Text>
          <Text style={styles.supporting}>{greeting.supporting}</Text>
        </View>

        <View style={styles.checkIn}>
          <Text accessibilityRole="header" style={styles.checkInTitle}>
            {savedMood ? savedCheckIn.title : checkIn.title}
          </Text>
          <Text style={styles.checkInSupporting}>
            {savedSummary}
          </Text>
          <CheckInButton
            label={savedMood ? savedCheckIn.action : checkIn.action}
            onPress={() => router.navigate(
              savedChoice ? { pathname: '/check-in/[mood]', params: { mood: savedChoice } } : '/check-in',
            )}
          />
        </View>

        <DevotionalCard
          devotional={todayDevotional}
          label={scriptureCopy.preview}
          onPress={() => router.navigate({ pathname: '/scripture/[reading]', params: { reading: todayDevotional.id } })}
        />
      </View>
    </Screen>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  home: { width: '100%', maxWidth: 560, alignSelf: 'center', gap: spacing.lg },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.lg,
    marginBottom: spacing.md,
  },
  themeToggle: { minWidth: 48, minHeight: 48, alignItems: 'flex-end', justifyContent: 'center' },
  wordmark: { fontSize: 34, fontWeight: '700', color: colors.text, flexShrink: 1 },
  intro: { gap: spacing.sm },
  greeting: { fontSize: 14, fontWeight: '600', color: colors.textMuted },
  headline: { fontSize: 30, fontWeight: '600', color: colors.text },
  supporting: { fontSize: 17, color: colors.textMuted },
  checkIn: {
    backgroundColor: colors.primary,
    borderRadius: 20,
    padding: spacing.lg,
    gap: spacing.md,
  },
  checkInTitle: { fontSize: 21, fontWeight: '600', color: colors.onPrimary },
  checkInSupporting: { fontSize: 17, color: colors.onPrimaryMuted },
  pressed: { opacity: 0.72 },
});

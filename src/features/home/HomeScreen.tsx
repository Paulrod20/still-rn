import { Link, useRouter } from 'expo-router';
import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/layout/Screen';
import { OutlineIcon } from '@/components/ui/OutlineIcon';
import { checkInCopy, overwhelmedCopy } from '@/content/checkIn';
import { homeCopy } from '@/content/home';
import { useTodayCheckIn } from '@/features/check-in/TodayCheckInProvider';
import type { ThemeColors } from '@/theme/colors';
import { useTheme } from '@/theme/ThemeProvider';
import { spacing } from '@/theme/spacing';

import { CheckInButton } from './CheckInButton';
import { Landscape } from './Landscape';

const previewScrollDistance = 128;

export function HomeScreen() {
  const router = useRouter();
  const { mode, theme: { colors }, toggleMode } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { savedChoice } = useTodayCheckIn();
  const { checkIn, savedCheckIn, devotional } = homeCopy;
  const savedMood = checkInCopy.choices.find(({ id }) => id === savedChoice);
  const verseReference = savedChoice === 'overwhelmed' ? overwhelmedCopy.verse.reference : undefined;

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
          <Text accessibilityRole="header" style={styles.headline}>
            {homeCopy.headline}
          </Text>
          <Text style={styles.supporting}>{homeCopy.supporting}</Text>
        </View>

        <View style={styles.checkIn}>
          <Text accessibilityRole="header" style={styles.checkInTitle}>
            {savedMood ? savedCheckIn.title : checkIn.title}
          </Text>
          <Text style={styles.checkInSupporting}>
            {savedMood ? [savedMood.label, verseReference].filter(Boolean).join(' · ') : checkIn.supporting}
          </Text>
          <CheckInButton
            label={savedMood ? savedCheckIn.action : checkIn.action}
            onPress={() => router.navigate(
              savedChoice === 'overwhelmed' ? '/check-in/overwhelmed' : '/check-in',
            )}
          />
        </View>

        <Link href="/abide" asChild>
          <Pressable
            accessibilityRole="link"
            accessibilityHint={devotional.accessibilityHint}
            style={({ pressed }) => [styles.devotional, pressed && styles.pressed]}>
            <View style={styles.devotionalHeader}>
              <OutlineIcon name="scripture" size={20} />
              <Text style={styles.devotionalLabel}>{devotional.label}</Text>
              <OutlineIcon name="chevron" size={16} />
            </View>
            <Text style={styles.devotionalTitle}>{devotional.title}</Text>
            <Text style={styles.devotionalSummary}>{devotional.summary}</Text>
          </Pressable>
        </Link>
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
  intro: { gap: spacing.md },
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
  devotional: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  devotionalHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  devotionalLabel: { fontSize: 14, fontWeight: '600', color: colors.textMuted, flex: 1 },
  devotionalTitle: { fontSize: 20, fontWeight: '600', color: colors.text },
  devotionalSummary: { fontSize: 16, color: colors.textMuted },
  pressed: { opacity: 0.72 },
});

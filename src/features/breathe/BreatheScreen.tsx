import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { I18nManager, Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/layout/Screen';
import { OutlineIcon } from '@/components/ui/OutlineIcon';
import { ScreenBackButton } from '@/components/ui/ScreenBackButton';
import { breatheCopy as copy } from '@/content/breathe';
import { useTodayCheckIn } from '@/features/check-in/TodayCheckInProvider';
import { useTheme } from '@/theme/ThemeProvider';
import { spacing } from '@/theme/spacing';

import { BreathingCapsule } from './BreathingCapsule';
import { getBreathFrame } from './breathingTimeline';
import { prayerForDay } from './prayerForDay';
import { useBreathingSession } from './useBreathingSession';

export function BreatheScreen({ onReturnToCheckIn }: { onReturnToCheckIn?: () => void }) {
  const { theme: { colors } } = useTheme();
  const { day } = useTodayCheckIn();
  const [showPrayer, setShowPrayer] = useState(false);
  const { status, elapsedMs, begin, pause, stop, readElapsed } = useBreathingSession();
  const running = status === 'running';
  const inSession = running || status === 'paused';
  const frame = getBreathFrame(elapsedMs);
  const cue = running && frame ? copy[frame.cue] : copy[status === 'running' ? 'complete' : status];
  const primaryLabel = running ? copy.pause
    : status === 'paused' ? copy.resume
    : status === 'complete' ? copy.restart
    : copy.start;

  useFocusEffect(useCallback(() => {
    if (status === 'complete') onReturnToCheckIn?.();
  }, [onReturnToCheckIn, status]));

  function stopSession() {
    stop();
    onReturnToCheckIn?.();
  }

  return (
    <Screen>
      <View style={styles.content}>
        {onReturnToCheckIn && <ScreenBackButton label={copy.backToCheckIn} onPress={stopSession} />}
        <View style={styles.intro}>
          <Text accessibilityRole="header" style={[styles.title, { color: colors.text }]}>{copy.title}</Text>
          <Text style={[styles.instruction, { color: colors.textMuted }]}>{copy.instruction}</Text>
        </View>

        <View style={styles.guide}>
          <BreathingCapsule elapsedMs={elapsedMs} running={running} readElapsed={readElapsed} />
          <Text accessibilityLiveRegion="polite" style={[styles.cue, { color: colors.text }]}>{cue}</Text>
        </View>

        <View style={styles.controls}>
          <Pressable
            accessibilityRole="button"
            onPress={running ? pause : begin}
            style={({ pressed }) => [
              styles.button,
              { backgroundColor: colors.primary },
              pressed && styles.pressed,
            ]}>
            <Text style={[styles.buttonLabel, { color: colors.onPrimary }]}>{primaryLabel}</Text>
          </Pressable>
          {inSession && (
            <Pressable
              accessibilityRole="button"
              onPress={stopSession}
              style={({ pressed }) => [
                styles.button,
                styles.stop,
                { borderColor: colors.border },
                pressed && styles.pressed,
              ]}>
              <Text style={[styles.buttonLabel, { color: colors.text }]}>{copy.stop}</Text>
            </Pressable>
          )}
        </View>

        <View style={[styles.prayerCard, { backgroundColor: colors.surface }]}>
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ expanded: showPrayer }}
            onPress={() => setShowPrayer((visible) => !visible)}
            style={({ pressed }) => [styles.prayerToggle, pressed && styles.pressed]}>
            <Text style={[styles.prayerTitle, { color: colors.text }]}>{copy.prayerTitle}</Text>
            <View style={showPrayer ? styles.expandedChevron : I18nManager.isRTL && styles.reversedChevron}>
              <OutlineIcon name="chevron" size={16} />
            </View>
          </Pressable>
          {showPrayer && (
            <Text accessibilityLiveRegion="polite" style={[styles.prayerText, { color: colors.textMuted }]}>
              {prayerForDay(day)}
            </Text>
          )}
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { width: '100%', maxWidth: 420, alignSelf: 'center', gap: spacing.xxl },
  intro: { gap: spacing.sm },
  title: { fontSize: 34, fontWeight: '600' },
  instruction: { fontSize: 17 },
  guide: { gap: spacing.lg },
  cue: { fontSize: 24, fontWeight: '600', textAlign: 'center' },
  controls: { flexDirection: 'row', gap: spacing.md },
  button: { flex: 1, minHeight: 52, justifyContent: 'center', padding: spacing.md, borderRadius: 16 },
  stop: { borderWidth: 1 },
  buttonLabel: { fontSize: 16, fontWeight: '600', textAlign: 'center' },
  prayerCard: { borderRadius: 16 },
  prayerToggle: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.lg,
  },
  prayerTitle: { flex: 1, fontSize: 16, fontWeight: '600' },
  prayerText: { fontSize: 17, paddingHorizontal: spacing.lg, paddingBottom: spacing.lg },
  expandedChevron: { transform: [{ rotate: '90deg' }] },
  reversedChevron: { transform: [{ rotate: '180deg' }] },
  pressed: { opacity: 0.72 },
});

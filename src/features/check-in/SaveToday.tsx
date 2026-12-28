import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { saveTodayCopy, type CheckInChoice } from '@/content/checkIn';
import { useTheme } from '@/theme/ThemeProvider';
import { spacing } from '@/theme/spacing';

import { useTodayCheckIn } from './TodayCheckInProvider';

export function SaveToday({ choice, onHome }: { choice: CheckInChoice; onHome: () => void }) {
  const { theme: { colors } } = useTheme();
  const { savedChoice, canSave, saving, saveToday } = useTodayCheckIn();
  const [failed, setFailed] = useState(false);
  const isSaved = savedChoice === choice;
  const disabled = !isSaved && !canSave;
  const label = isSaved ? saveTodayCopy.home : saving ? saveTodayCopy.saving : saveTodayCopy.action;

  async function save() {
    setFailed(false);
    setFailed(!(await saveToday(choice)));
  }

  return (
    <View style={styles.actions}>
      {isSaved && (
        <Text accessibilityLiveRegion="polite" style={[styles.status, { color: colors.textMuted }]}>
          {saveTodayCopy.saved}
        </Text>
      )}
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled, busy: !isSaved && saving }}
        disabled={disabled}
        onPress={isSaved ? onHome : save}
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: colors.primary },
          (disabled || pressed) && styles.inactive,
        ]}>
        <Text style={[styles.label, { color: colors.onPrimary }]}>{label}</Text>
      </Pressable>
      {failed && !isSaved && (
        <Text accessibilityRole="alert" style={[styles.status, { color: colors.textMuted }]}>
          {saveTodayCopy.error}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  actions: { gap: spacing.sm },
  button: { minHeight: 52, borderRadius: 16, padding: spacing.md, justifyContent: 'center' },
  label: { fontSize: 16, fontWeight: '600', textAlign: 'center' },
  status: { fontSize: 15 },
  inactive: { opacity: 0.72 },
});

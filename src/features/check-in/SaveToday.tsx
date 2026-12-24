import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { saveTodayCopy, type CheckInChoice } from '@/content/checkIn';
import { useTheme } from '@/theme/ThemeProvider';
import { spacing } from '@/theme/spacing';

import { useTodayCheckIn } from './TodayCheckInProvider';

export function SaveToday({ choice }: { choice: CheckInChoice }) {
  const { theme: { colors } } = useTheme();
  const { savedChoice, canSave, saving, saveToday } = useTodayCheckIn();
  const [failed, setFailed] = useState(false);

  async function save() {
    setFailed(false);
    setFailed(!(await saveToday(choice)));
  }

  if (savedChoice === choice) {
    return (
      <Text accessibilityLiveRegion="polite" style={[styles.status, { color: colors.textMuted }]}>
        {saveTodayCopy.saved}
      </Text>
    );
  }

  return (
    <View style={styles.actions}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: !canSave, busy: saving }}
        disabled={!canSave}
        onPress={save}
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: colors.primary },
          (!canSave || pressed) && styles.inactive,
        ]}>
        <Text style={[styles.label, { color: colors.onPrimary }]}>
          {saving ? saveTodayCopy.saving : saveTodayCopy.action}
        </Text>
      </Pressable>
      {failed && (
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

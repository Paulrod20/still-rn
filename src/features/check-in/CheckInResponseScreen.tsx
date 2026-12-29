import { useState } from 'react';
import { I18nManager, Pressable, StyleSheet, Text, View } from 'react-native';

import { OutlineIcon } from '@/components/ui/OutlineIcon';
import { checkInResponses, responseCopy, saveTodayCopy, type CheckInChoice } from '@/content/checkIn';
import { useTheme } from '@/theme/ThemeProvider';
import { spacing } from '@/theme/spacing';

import { CheckInPage } from './CheckInPage';
import { SaveToday } from './SaveToday';
import { useTodayCheckIn } from './TodayCheckInProvider';

type CheckInResponseScreenProps = {
  choice: CheckInChoice;
  onBack: () => void;
  onHome: () => void;
  onBreathe?: () => void;
};

export function CheckInResponseScreen({ choice, onBack, onHome, onBreathe }: CheckInResponseScreenProps) {
  const { theme: { colors } } = useTheme();
  const { savedChoice } = useTodayCheckIn();
  const [showPrayer, setShowPrayer] = useState(false);
  const { title, encouragement, verse, prayer } = checkInResponses[choice];

  return (
    <CheckInPage backLabel={responseCopy.backLabel} onBack={onBack}>
      <View style={styles.intro}>
        <Text accessibilityRole="header" style={[styles.title, { color: colors.text }]}>{title}</Text>
        <Text style={[styles.body, { color: colors.textMuted }]}>{encouragement}</Text>
      </View>

      {onBreathe && (
        <Pressable
          accessibilityRole="button"
          onPress={onBreathe}
          style={({ pressed }) => [
            styles.breatheAction,
            { borderColor: colors.border },
            pressed && styles.pressed,
          ]}>
          <OutlineIcon name="breathe" size={20} />
          <Text style={[styles.breatheLabel, { color: colors.text }]}>{responseCopy.breathe}</Text>
          <View style={I18nManager.isRTL && styles.reversed}>
            <OutlineIcon name="chevron" size={16} />
          </View>
        </Pressable>
      )}

      <View style={[styles.verseCard, { backgroundColor: colors.surface }]}>
        <Text style={[styles.verse, { color: colors.text }]}>“{verse.text}”</Text>
        <Text style={[styles.reference, { color: colors.textMuted }]}>{verse.reference} ({responseCopy.translation})</Text>
      </View>

      <View style={styles.prayerSection}>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ expanded: showPrayer }}
          onPress={() => setShowPrayer((current) => !current)}
          style={({ pressed }) => [
            styles.prayerToggle,
            { borderColor: colors.border },
            pressed && styles.pressed,
          ]}>
          <Text style={[styles.prayerLabel, { color: colors.text }]}>
            {showPrayer ? responseCopy.hidePrayer : responseCopy.showPrayer}
          </Text>
        </Pressable>
        {showPrayer && <Text style={[styles.body, { color: colors.textMuted }]}>{prayer}</Text>}
      </View>

      <View style={styles.actions}>
        <SaveToday choice={choice} onHome={onHome} />
        {savedChoice === choice && (
          <Pressable
            accessibilityRole="button"
            onPress={onBack}
            style={({ pressed }) => [styles.changeMood, pressed && styles.pressed]}>
            <Text style={[styles.prayerLabel, { color: colors.text }]}>{saveTodayCopy.change}</Text>
          </Pressable>
        )}
      </View>
    </CheckInPage>
  );
}

const styles = StyleSheet.create({
  intro: { gap: spacing.md },
  title: { fontSize: 30, fontWeight: '600' },
  body: { fontSize: 17, lineHeight: 25 },
  breatheAction: {
    minHeight: 52,
    borderWidth: 1,
    borderRadius: 16,
    padding: spacing.md,
    gap: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
  },
  breatheLabel: { flex: 1, fontSize: 16, fontWeight: '600' },
  reversed: { transform: [{ rotate: '180deg' }] },
  verseCard: { borderRadius: 16, padding: spacing.lg, gap: spacing.md },
  verse: { fontSize: 20, lineHeight: 29 },
  reference: { fontSize: 14, fontWeight: '600' },
  prayerSection: { gap: spacing.md },
  prayerToggle: {
    alignSelf: 'flex-start',
    minHeight: 48,
    justifyContent: 'center',
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  prayerLabel: { fontSize: 16, fontWeight: '600' },
  actions: { gap: spacing.xs },
  changeMood: {
    alignSelf: 'flex-start',
    minHeight: 48,
    justifyContent: 'center',
    paddingEnd: spacing.sm,
    paddingVertical: spacing.sm,
  },
  pressed: { opacity: 0.72 },
});

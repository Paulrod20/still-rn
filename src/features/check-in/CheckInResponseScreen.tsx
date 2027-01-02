import { useState } from 'react';
import { I18nManager, Pressable, StyleSheet, Text, View } from 'react-native';

import { OutlineIcon } from '@/components/ui/OutlineIcon';
import { checkInResponsePools, responseCopy, saveTodayCopy, type CheckInChoice } from '@/content/checkIn';
import { useTheme } from '@/theme/ThemeProvider';
import { spacing } from '@/theme/spacing';

import { CheckInPage } from './CheckInPage';
import { checkInResponseForDay } from './responseForDay';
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
  const { day, savedChoice } = useTodayCheckIn();
  const [view, setView] = useState({ choice, day, offset: 0, showPrayer: false });
  const sameContext = view.choice === choice && view.day === day;
  const offset = sameContext ? view.offset : 0;
  const showPrayer = sameContext ? view.showPrayer : false;
  const hasMoreReflections = checkInResponsePools[choice].length > 1;
  const { title, encouragement, verse, prayer } = checkInResponseForDay(choice, day, offset);

  function showAnotherReflection() {
    setView({ choice, day, offset: offset + 1, showPrayer: false });
  }

  return (
    <CheckInPage backLabel={responseCopy.backLabel} onBack={onBack}>
      <View accessibilityLiveRegion="polite" style={styles.intro}>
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
        <View style={styles.secondaryActions}>
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ expanded: showPrayer }}
            onPress={() => setView({ choice, day, offset, showPrayer: !showPrayer })}
            style={({ pressed }) => [
              styles.prayerToggle,
              { borderColor: colors.border },
              pressed && styles.pressed,
            ]}>
            <Text style={[styles.prayerLabel, { color: colors.text }]}>
              {showPrayer ? responseCopy.hidePrayer : responseCopy.showPrayer}
            </Text>
          </Pressable>
          {hasMoreReflections && (
            <Pressable
              accessibilityRole="button"
              onPress={showAnotherReflection}
              style={({ pressed }) => [styles.anotherButton, pressed && styles.pressed]}>
              <Text style={[styles.anotherLabel, { color: colors.textMuted }]}>
                {responseCopy.anotherReflection}
              </Text>
            </Pressable>
          )}
        </View>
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
  secondaryActions: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: spacing.md },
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
  anotherButton: {
    minHeight: 48,
    justifyContent: 'center',
    paddingVertical: spacing.sm,
  },
  anotherLabel: { fontSize: 15, fontWeight: '600' },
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

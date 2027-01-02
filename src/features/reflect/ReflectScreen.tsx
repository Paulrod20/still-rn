import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { I18nManager, Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/layout/Screen';
import { OutlineIcon } from '@/components/ui/OutlineIcon';
import { checkInCopy, responseCopy } from '@/content/checkIn';
import { reflectCopy as copy } from '@/content/reflect';
import { localDay, readCheckInMonth, type MonthCheckIns } from '@/features/check-in/checkInStore';
import { checkInResponseForDay } from '@/features/check-in/responseForDay';
import { useTodayCheckIn } from '@/features/check-in/TodayCheckInProvider';
import { moodColors } from '@/theme/moodColors';
import { useTheme } from '@/theme/ThemeProvider';
import { spacing } from '@/theme/spacing';

import { calendarWeeks } from './calendarDays';
import { RecentCheckIns } from './RecentCheckIns';
import { ReflectionsSection } from './ReflectionsSection';

const monthFormat = new Intl.DateTimeFormat(undefined, { month: 'long', year: 'numeric' });
const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'full' });

export function ReflectScreen() {
  const { mode, theme: { colors } } = useTheme();
  const { day, removeCheckIn } = useTodayCheckIn();
  const [month, setMonth] = useState(() => new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [confirmingRemove, setConfirmingRemove] = useState(false);
  const [removing, setRemoving] = useState(false);
  const [removeFailed, setRemoveFailed] = useState(false);
  const [lastRemoval, setLastRemoval] = useState<{ id: number; day: string } | null>(null);
  const [result, setResult] = useState<{ month: string; attempt: number; entries: MonthCheckIns | null }>();
  const [retry, setRetry] = useState(0);
  const monthId = localDay(month).slice(0, 7);
  const entries = result?.month === monthId && result.attempt === retry ? result.entries : undefined;
  const canGoNext = monthId < day.slice(0, 7);

  useFocusEffect(useCallback(() => {
    let active = true;

    readCheckInMonth(monthId)
      .then((entries) => {
        if (active) setResult({ month: monthId, attempt: retry, entries });
      })
      .catch(() => {
        if (active) setResult({ month: monthId, attempt: retry, entries: null });
      });

    return () => { active = false; };
  }, [monthId, retry]));

  function selectDate(date: Date | null) {
    if (removing) return;
    setSelectedDate(date);
    setConfirmingRemove(false);
    setRemoveFailed(false);
  }

  function moveMonth(offset: number) {
    if (removing) return;
    setMonth((current) => {
      const next = new Date(current.getFullYear(), current.getMonth() + offset, 1);
      return localDay(next).slice(0, 7) <= day.slice(0, 7) ? next : current;
    });
    selectDate(null);
  }

  async function handleConfirmRemove() {
    if (!selectedDate || removing) return;

    const targetDay = localDay(selectedDate);
    setRemoving(true);
    setRemoveFailed(false);
    const updatedEntries = await removeCheckIn(targetDay);
    setRemoving(false);

    if (!updatedEntries) {
      setRemoveFailed(true);
      return;
    }

    setConfirmingRemove(false);
    setSelectedDate(null);
    setResult((current) =>
      current && current.month === targetDay.slice(0, 7)
        ? { ...current, entries: updatedEntries }
        : current,
    );
    setLastRemoval((previous) => ({ id: (previous?.id ?? 0) + 1, day: targetDay }));
  }

  const selectedChoice = selectedDate ? entries?.[localDay(selectedDate)] : undefined;
  const selectedMood = checkInCopy.choices.find(({ id }) => id === selectedChoice);
  const verse = selectedDate && selectedMood
    ? checkInResponseForDay(selectedMood.id, localDay(selectedDate)).verse
    : undefined;
  const monthMoods = new Set(Object.values(entries ?? {}));

  return (
    <Screen>
      <View style={styles.content}>
        <Text accessibilityRole="header" style={[styles.title, { color: colors.text }]}>{copy.title}</Text>

        <View style={[styles.calendar, { borderColor: colors.border }]}>
          <View style={styles.controls}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={copy.previousMonth}
              onPress={() => moveMonth(-1)}
              style={({ pressed }) => [styles.control, pressed && styles.dimmed]}>
              <View style={!I18nManager.isRTL && styles.reversed}>
                <OutlineIcon name="chevron" size={20} />
              </View>
            </Pressable>
            <Text accessibilityRole="header" style={[styles.month, { color: colors.text }]}>
              {monthFormat.format(month)}
            </Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={copy.nextMonth}
              accessibilityState={{ disabled: !canGoNext }}
              disabled={!canGoNext}
              onPress={() => moveMonth(1)}
              style={({ pressed }) => [styles.control, (pressed || !canGoNext) && styles.dimmed]}>
              <View style={I18nManager.isRTL && styles.reversed}>
                <OutlineIcon name="chevron" size={20} />
              </View>
            </Pressable>
          </View>

          <View style={styles.week}>
            {copy.weekdays.map((weekday) => (
              <Text key={weekday} style={[styles.weekday, { color: colors.textMuted }]}>{weekday}</Text>
            ))}
          </View>
          {calendarWeeks(month).map((week, index) => (
            <View key={index} style={styles.week}>
              {week.map((date, offset) => {
                if (!date) return <View key={offset} style={styles.cell} />;
                const dateId = localDay(date);
                const choice = entries?.[dateId];
                const mood = checkInCopy.choices.find(({ id }) => id === choice);
                const dayNumber = (
                  <Text
                    numberOfLines={1}
                    adjustsFontSizeToFit
                    style={[styles.dayNumber, { color: choice ? colors.text : colors.textMuted }]}>
                    {date.getDate()}
                  </Text>
                );

                if (!mood) {
                  return (
                    <View key={offset} style={[styles.cell, { backgroundColor: colors.surface }]}>
                      {dayNumber}
                    </View>
                  );
                }

                const selected = selectedDate !== null && localDay(selectedDate) === dateId;
                return (
                  <Pressable
                    key={offset}
                    accessibilityRole="button"
                    accessibilityLabel={`${dateFormat.format(date)}, ${mood.label}`}
                    accessibilityState={{ selected }}
                    onPress={() => selectDate(date)}
                    style={({ pressed }) => [
                      styles.cell,
                      {
                        backgroundColor: moodColors[mode][mood.id],
                        borderColor: selected ? colors.text : 'transparent',
                      },
                      pressed && styles.dimmed,
                    ]}>
                    {dayNumber}
                  </Pressable>
                );
              })}
            </View>
          ))}
        </View>

        {monthMoods.size > 0 && (
          <View style={styles.legend}>
            {checkInCopy.choices.filter(({ id }) => monthMoods.has(id)).map(({ id, label }) => (
              <View key={id} style={styles.legendItem}>
                <View style={[styles.swatch, { backgroundColor: moodColors[mode][id] }]} />
                <Text style={[styles.caption, { color: colors.textMuted }]}>{label}</Text>
              </View>
            ))}
          </View>
        )}

        {selectedDate && selectedMood && verse ? (
          <View accessibilityLiveRegion="polite" style={[styles.detail, { backgroundColor: colors.surface }]}>
            <Text style={[styles.caption, { color: colors.textMuted }]}>{dateFormat.format(selectedDate)}</Text>
            <Text accessibilityRole="header" style={[styles.detailTitle, { color: colors.text }]}>
              {selectedMood.label}
            </Text>
            <Text style={[styles.verse, { color: colors.text }]}>“{verse.text}”</Text>
            <Text style={[styles.caption, { color: colors.textMuted }]}>
              {verse.reference} ({responseCopy.translation})
            </Text>

            <View style={[styles.removeSection, { borderColor: colors.border }]}>
              {confirmingRemove ? (
                <View style={styles.confirmBox}>
                  <Text accessibilityLiveRegion="polite" style={[styles.confirmPrompt, { color: colors.text }]}>
                    {copy.confirmRemovePrompt}
                  </Text>
                  <View style={styles.confirmActions}>
                    <Pressable
                      accessibilityRole="button"
                      accessibilityState={{ disabled: removing }}
                      disabled={removing}
                      onPress={() => {
                        setConfirmingRemove(false);
                        setRemoveFailed(false);
                      }}
                      style={({ pressed }) => [
                        styles.actionButton,
                        styles.outlineButton,
                        { borderColor: colors.border },
                        (pressed || removing) && styles.dimmed,
                      ]}>
                      <Text style={[styles.actionLabel, { color: colors.text }]}>{copy.cancelRemove}</Text>
                    </Pressable>
                    <Pressable
                      accessibilityRole="button"
                      accessibilityState={{ disabled: removing, busy: removing }}
                      disabled={removing}
                      onPress={handleConfirmRemove}
                      style={({ pressed }) => [
                        styles.actionButton,
                        { backgroundColor: colors.primary },
                        (pressed || removing) && styles.dimmed,
                      ]}>
                      <Text style={[styles.actionLabel, { color: colors.onPrimary }]}>
                        {removing ? copy.removing : copy.confirmRemove}
                      </Text>
                    </Pressable>
                  </View>
                  {removeFailed && (
                    <Text accessibilityRole="alert" style={[styles.caption, { color: colors.textMuted }]}>
                      {copy.removeError}
                    </Text>
                  )}
                </View>
              ) : (
                <Pressable
                  accessibilityRole="button"
                  onPress={() => {
                    setConfirmingRemove(true);
                    setRemoveFailed(false);
                  }}
                  style={({ pressed }) => [
                    styles.removeTrigger,
                    styles.outlineButton,
                    { borderColor: colors.border },
                    pressed && styles.dimmed,
                  ]}>
                  <Text style={[styles.actionLabel, { color: colors.text }]}>{copy.remove}</Text>
                </Pressable>
              )}
            </View>
          </View>
        ) : (
          <Text accessibilityLiveRegion="polite" style={[styles.caption, { color: colors.textMuted }]}>
            {entries === undefined ? copy.loading
              : entries === null ? copy.error
              : monthMoods.size ? copy.select : copy.empty}
          </Text>
        )}

        {entries === null && (
          <Pressable
            accessibilityRole="button"
            onPress={() => setRetry((attempt) => attempt + 1)}
            style={({ pressed }) => [styles.retry, pressed && styles.dimmed]}>
            <Text style={[styles.detailTitle, { color: colors.text }]}>{copy.retry}</Text>
          </Pressable>
        )}

        <RecentCheckIns today={day} lastRemoval={lastRemoval} />
        <ReflectionsSection />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', gap: spacing.lg },
  title: { fontSize: 34, fontWeight: '600' },
  calendar: {
    borderWidth: 1,
    borderRadius: 20,
    padding: spacing.md,
    paddingTop: spacing.xs,
    gap: spacing.xs,
  },
  controls: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  control: { width: 48, minHeight: 48, alignItems: 'center', justifyContent: 'center' },
  reversed: { transform: [{ rotate: '180deg' }] },
  month: { flex: 1, textAlign: 'center', fontWeight: '600', fontSize: 18 },
  week: { flexDirection: 'row', gap: spacing.xs },
  weekday: { flex: 1, fontSize: 12, textAlign: 'center' },
  cell: {
    flex: 1,
    minWidth: 0,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  dayNumber: { fontSize: 14, fontWeight: '600' },
  legend: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  legendItem: { maxWidth: '100%', flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  swatch: { width: 12, height: 12, borderRadius: 3 },
  caption: { fontSize: 14, flexShrink: 1 },
  detail: { borderRadius: 16, padding: spacing.lg, gap: spacing.sm },
  detailTitle: { fontSize: 18, fontWeight: '600' },
  verse: { fontSize: 18 },
  removeSection: {
    borderTopWidth: StyleSheet.hairlineWidth,
    marginTop: spacing.xs,
    paddingTop: spacing.md,
  },
  removeTrigger: {
    alignSelf: 'flex-start',
    minHeight: 48,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 14,
    justifyContent: 'center',
  },
  confirmBox: { gap: spacing.sm },
  confirmPrompt: { fontSize: 15, fontWeight: '600' },
  confirmActions: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  actionButton: {
    flex: 1,
    minWidth: 112,
    minHeight: 48,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 14,
    justifyContent: 'center',
  },
  outlineButton: { borderWidth: 1 },
  actionLabel: { fontSize: 15, fontWeight: '600', textAlign: 'center' },
  retry: { alignSelf: 'flex-start', justifyContent: 'center', minHeight: 48 },
  dimmed: { opacity: 0.5 },
});

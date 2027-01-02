import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { I18nManager, Pressable, StyleSheet, Text, View } from 'react-native';

import { OutlineIcon } from '@/components/ui/OutlineIcon';
import { checkInCopy, responseCopy } from '@/content/checkIn';
import { reflectCopy as copy } from '@/content/reflect';
import { dateFromLocalDay, readRecentCheckIns, type DailyCheckIn } from '@/features/check-in/checkInStore';
import { checkInResponseForDay } from '@/features/check-in/responseForDay';
import { moodColors } from '@/theme/moodColors';
import { useTheme } from '@/theme/ThemeProvider';
import { spacing } from '@/theme/spacing';

const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' });

type RecentCheckInRemoval = { id: number; day: string };

export function RecentCheckIns({
  today,
  lastRemoval = null,
}: {
  today: string;
  lastRemoval?: RecentCheckInRemoval | null;
}) {
  const { mode, theme: { colors } } = useTheme();
  const [result, setResult] = useState<{ removalId: number; entries: DailyCheckIn[] | null }>();
  const [expandedDay, setExpandedDay] = useState<string | null>(null);
  const [appliedRemovalId, setAppliedRemovalId] = useState(0);
  const removalId = lastRemoval?.id ?? 0;

  if (lastRemoval && lastRemoval.id !== appliedRemovalId) {
    setAppliedRemovalId(lastRemoval.id);
    setResult((current) =>
      current?.entries
        ? { ...current, entries: current.entries.filter(({ day }) => day !== lastRemoval.day) }
        : current,
    );
    if (expandedDay === lastRemoval.day) setExpandedDay(null);
  }

  const entries = result?.entries;

  useFocusEffect(useCallback(() => {
    let active = true;

    readRecentCheckIns(today)
      .then((recent) => {
        if (!active) return;
        setResult({ removalId, entries: recent });
        setExpandedDay((current) => (current && recent.some(({ day }) => day === current) ? current : null));
      })
      .catch(() => { if (active) setResult({ removalId, entries: null }); });

    return () => { active = false; };
  }, [removalId, today]));

  if (entries === undefined || entries?.length === 0) return null;

  return (
    <View style={styles.section}>
      <Text accessibilityRole="header" style={[styles.heading, { color: colors.text }]}>{copy.recent}</Text>
      {entries === null ? (
        <Text accessibilityLiveRegion="polite" style={[styles.caption, { color: colors.textMuted }]}>
          {copy.recentError}
        </Text>
      ) : entries.map(({ day, choice }) => {
        const mood = checkInCopy.choices.find(({ id }) => id === choice);
        if (!mood) return null;

        const date = dateFormat.format(dateFromLocalDay(day));
        const { verse } = checkInResponseForDay(choice, day);
        const expanded = expandedDay === day;

        return (
          <View key={day} style={[styles.card, { backgroundColor: colors.surface }]}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`${date}, ${mood.label}, ${verse.reference}`}
              accessibilityState={{ expanded }}
              onPress={() => setExpandedDay(expanded ? null : day)}
              style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
              <View style={[styles.swatch, { backgroundColor: moodColors[mode][choice] }]} />
              <View style={styles.labels}>
                <Text style={[styles.caption, { color: colors.textMuted }]}>{date}</Text>
                <Text style={[styles.mood, { color: colors.text }]}>{mood.label}</Text>
                <Text style={[styles.caption, { color: colors.textMuted }]}>{verse.reference}</Text>
              </View>
              <View style={expanded ? styles.expanded : I18nManager.isRTL && styles.reversed}>
                <OutlineIcon name="chevron" size={16} />
              </View>
            </Pressable>

            {expanded && (
              <View accessibilityLiveRegion="polite" style={[styles.versePanel, { borderColor: colors.border }]}>
                <Text style={[styles.verse, { color: colors.text }]}>“{verse.text}”</Text>
                <Text style={[styles.caption, { color: colors.textMuted }]}>{responseCopy.translation}</Text>
              </View>
            )}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: spacing.sm, marginTop: spacing.sm },
  heading: { fontSize: 20, fontWeight: '600', marginBottom: spacing.xs },
  card: { borderRadius: 16 },
  row: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
  },
  labels: { flex: 1, gap: spacing.xs },
  swatch: { width: 12, height: 12, borderRadius: 3 },
  caption: { fontSize: 14 },
  mood: { fontSize: 17, fontWeight: '600' },
  expanded: { transform: [{ rotate: '90deg' }] },
  reversed: { transform: [{ rotate: '180deg' }] },
  versePanel: {
    borderTopWidth: StyleSheet.hairlineWidth,
    marginHorizontal: spacing.md,
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  verse: { fontSize: 18 },
  pressed: { opacity: 0.72 },
});

import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { I18nManager, Pressable, StyleSheet, Text, View } from 'react-native';

import { OutlineIcon } from '@/components/ui/OutlineIcon';
import { reflectionCopy as copy } from '@/content/reflect';
import { dateFromLocalDay } from '@/features/check-in/checkInStore';
import { useTheme } from '@/theme/ThemeProvider';
import { spacing } from '@/theme/spacing';

import { readReflections, type ReflectionEntry } from './reflectionStore';

const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' });

export function ReflectionsSection() {
  const router = useRouter();
  const { theme: { colors } } = useTheme();
  const [result, setResult] = useState<{ attempt: number; entries: ReflectionEntry[] | null }>();
  const [retry, setRetry] = useState(0);
  const entries = result?.attempt === retry ? result.entries : undefined;

  useFocusEffect(useCallback(() => {
    let active = true;

    readReflections()
      .then((loaded) => {
        if (active) setResult({ attempt: retry, entries: loaded });
      })
      .catch(() => {
        if (active) setResult({ attempt: retry, entries: null });
      });

    return () => { active = false; };
  }, [retry]));

  return (
    <View style={styles.section}>
      <Text accessibilityRole="header" style={[styles.heading, { color: colors.text }]}>
        {copy.sectionTitle}
      </Text>

      <View style={[styles.inviteCard, { backgroundColor: colors.surface }]}>
        <Text accessibilityRole="header" style={[styles.inviteTitle, { color: colors.text }]}>
          {copy.inviteTitle}
        </Text>
        <Text style={[styles.inviteBody, { color: colors.textMuted }]}>
          {copy.inviteBody}
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.navigate('/reflect/entry')}
          style={({ pressed }) => [
            styles.writeButton,
            { backgroundColor: colors.primary },
            pressed && styles.pressed,
          ]}>
          <Text style={[styles.writeLabel, { color: colors.onPrimary }]}>{copy.writeAction}</Text>
        </Pressable>
      </View>

      {entries === undefined && (
        <Text accessibilityLiveRegion="polite" style={[styles.caption, { color: colors.textMuted }]}>
          {copy.loading}
        </Text>
      )}

      {entries === null && (
        <View style={styles.errorBox}>
          <Text accessibilityRole="alert" style={[styles.caption, { color: colors.textMuted }]}>
            {copy.loadError}
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => setRetry((attempt) => attempt + 1)}
            style={({ pressed }) => [styles.retry, pressed && styles.pressed]}>
            <Text style={[styles.retryLabel, { color: colors.text }]}>{copy.retry}</Text>
          </Pressable>
        </View>
      )}

      {entries && entries.length > 0 && entries.map((entry) => {
        const date = dateFormat.format(dateFromLocalDay(entry.day));
        return (
          <Pressable
            key={entry.id}
            accessibilityRole="button"
            accessibilityLabel={entry.prompt ? `${date}, ${entry.prompt}` : `${date}, reflection`}
            onPress={() => router.navigate({ pathname: '/reflect/entry', params: { id: entry.id } })}
            style={({ pressed }) => [
              styles.entryCard,
              { backgroundColor: colors.surface },
              pressed && styles.pressed,
            ]}>
            <View style={styles.entryBody}>
              <Text style={[styles.caption, { color: colors.textMuted }]}>{date}</Text>
              {entry.prompt && (
                <Text style={[styles.entryPrompt, { color: colors.text }]}>{entry.prompt}</Text>
              )}
              <Text numberOfLines={2} style={[styles.entryPreview, { color: colors.text }]}>
                {entry.body}
              </Text>
            </View>
            <View style={I18nManager.isRTL && styles.reversed}>
              <OutlineIcon name="chevron" size={16} />
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: spacing.sm, marginTop: spacing.sm },
  heading: { fontSize: 20, fontWeight: '600', marginBottom: spacing.xs },
  inviteCard: { borderRadius: 16, padding: spacing.lg, gap: spacing.sm },
  inviteTitle: { fontSize: 18, fontWeight: '600' },
  inviteBody: { fontSize: 15, lineHeight: 22 },
  writeButton: {
    marginTop: spacing.xs,
    minHeight: 48,
    borderRadius: 14,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    justifyContent: 'center',
  },
  writeLabel: { fontSize: 16, fontWeight: '600', textAlign: 'center' },
  caption: { fontSize: 14 },
  errorBox: { gap: spacing.xs },
  retry: { alignSelf: 'flex-start', justifyContent: 'center', minHeight: 48 },
  retryLabel: { fontSize: 16, fontWeight: '600' },
  entryCard: {
    borderRadius: 16,
    padding: spacing.md,
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  entryBody: { flex: 1, gap: spacing.xs },
  entryPrompt: { fontSize: 15, fontWeight: '600' },
  entryPreview: { fontSize: 16, lineHeight: 23 },
  reversed: { transform: [{ rotate: '180deg' }] },
  pressed: { opacity: 0.72 },
});

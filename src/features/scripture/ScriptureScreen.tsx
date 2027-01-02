import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/layout/Screen';
import { devotionals, scriptureCopy as copy } from '@/content/scripture';
import { useTodayCheckIn } from '@/features/check-in/TodayCheckInProvider';
import { useTheme } from '@/theme/ThemeProvider';
import { spacing } from '@/theme/spacing';

import { DevotionalCard } from './DevotionalCard';
import { devotionalForDay } from './devotionalForDay';

export function ScriptureScreen({ onRead }: { onRead: (id: string) => void }) {
  const { theme: { colors } } = useTheme();
  const { day } = useTodayCheckIn();
  const todayDevotional = devotionalForDay(day);
  const otherDevotionals = devotionals.filter(({ id }) => id !== todayDevotional.id);

  return (
    <Screen>
      <View style={styles.content}>
        <View style={styles.intro}>
          <Text accessibilityRole="header" style={[styles.title, { color: colors.text }]}>{copy.title}</Text>
          <Text style={[styles.subtitle, { color: colors.textMuted }]}>{copy.subtitle}</Text>
        </View>
        <DevotionalCard
          devotional={todayDevotional}
          label={copy.featured}
          onPress={() => onRead(todayDevotional.id)}
        />

        <View style={styles.readings}>
          <Text accessibilityRole="header" style={[styles.sectionTitle, { color: colors.text }]}>{copy.more}</Text>
          {otherDevotionals.map((devotional) => (
            <DevotionalCard
              key={devotional.id}
              devotional={devotional}
              label={devotional.verse.reference}
              onPress={() => onRead(devotional.id)}
            />
          ))}
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', gap: spacing.lg },
  intro: { gap: spacing.sm },
  title: { fontSize: 34, fontWeight: '600' },
  subtitle: { fontSize: 17 },
  readings: { gap: spacing.md },
  sectionTitle: { fontSize: 20, fontWeight: '600' },
});

import { useState } from 'react';
import { I18nManager, Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/layout/Screen';
import { OutlineIcon } from '@/components/ui/OutlineIcon';
import { ScreenBackButton } from '@/components/ui/ScreenBackButton';
import { scriptureCopy as copy, type Devotional } from '@/content/scripture';
import { useTheme } from '@/theme/ThemeProvider';
import { spacing } from '@/theme/spacing';

export function DevotionalScreen({ devotional, onBack }: { devotional: Devotional; onBack: () => void }) {
  const { theme: { colors } } = useTheme();
  const [showPrayer, setShowPrayer] = useState(false);
  const { title, verse, reflection, question, prayer } = devotional;

  return (
    <Screen>
      <View style={styles.content}>
        <ScreenBackButton label="Back" onPress={onBack} />
        <Text accessibilityRole="header" style={[styles.title, { color: colors.text }]}>{title}</Text>

        <View style={[styles.verseCard, { backgroundColor: colors.surface }]}>
          <Text style={[styles.verse, { color: colors.text }]}>“{verse.text}”</Text>
          <Text style={[styles.reference, { color: colors.textMuted }]}>{verse.reference} ({verse.translation})</Text>
        </View>

        <Text style={[styles.body, { color: colors.text }]}>{reflection}</Text>

        <View style={styles.reflection}>
          <Text accessibilityRole="header" style={[styles.sectionTitle, { color: colors.text }]}>
            {copy.reflect}
          </Text>
          <Text style={[styles.body, { color: colors.textMuted }]}>{question}</Text>
        </View>

        <View style={[styles.prayerCard, { borderColor: colors.border }]}>
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ expanded: showPrayer }}
            onPress={() => setShowPrayer((visible) => !visible)}
            style={({ pressed }) => [styles.prayerToggle, pressed && styles.pressed]}>
            <Text style={[styles.prayerLabel, { color: colors.text }]}>{copy.prayer}</Text>
            <View style={showPrayer ? styles.expanded : I18nManager.isRTL && styles.reversed}>
              <OutlineIcon name="chevron" size={16} />
            </View>
          </Pressable>
          {showPrayer && (
            <Text accessibilityLiveRegion="polite" style={[styles.body, styles.prayer, { color: colors.textMuted }]}>
              {prayer}
            </Text>
          )}
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', gap: spacing.xl },
  title: { fontSize: 32, fontWeight: '600' },
  verseCard: { borderRadius: 16, padding: spacing.lg, gap: spacing.md },
  verse: { fontSize: 21, lineHeight: 31 },
  reference: { fontSize: 14, fontWeight: '600' },
  body: { fontSize: 17, lineHeight: 25 },
  reflection: { gap: spacing.sm },
  sectionTitle: { fontSize: 19, fontWeight: '600' },
  prayerCard: { borderWidth: 1, borderRadius: 16 },
  prayerToggle: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.lg,
  },
  prayerLabel: { flex: 1, fontSize: 16, fontWeight: '600' },
  prayer: { paddingHorizontal: spacing.lg, paddingBottom: spacing.lg },
  expanded: { transform: [{ rotate: '90deg' }] },
  reversed: { transform: [{ rotate: '180deg' }] },
  pressed: { opacity: 0.72 },
});

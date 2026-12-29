import { I18nManager, Pressable, StyleSheet, Text, View } from 'react-native';

import { OutlineIcon } from '@/components/ui/OutlineIcon';
import type { Devotional } from '@/content/scripture';
import { useTheme } from '@/theme/ThemeProvider';
import { spacing } from '@/theme/spacing';

type DevotionalCardProps = {
  devotional: Devotional;
  label: string;
  onPress: () => void;
};

export function DevotionalCard({ devotional, label, onPress }: DevotionalCardProps) {
  const { theme: { colors } } = useTheme();

  return (
    <Pressable
      accessibilityRole="link"
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.surface },
        pressed && styles.pressed,
      ]}>
      <View style={styles.header}>
        <OutlineIcon name="scripture" size={20} />
        <Text style={[styles.label, { color: colors.textMuted }]}>{label}</Text>
        <View style={I18nManager.isRTL && styles.reversed}>
          <OutlineIcon name="chevron" size={16} />
        </View>
      </View>
      <Text style={[styles.title, { color: colors.text }]}>{devotional.title}</Text>
      <Text style={[styles.summary, { color: colors.textMuted }]}>{devotional.summary}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 16, padding: spacing.lg, gap: spacing.sm },
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  label: { fontSize: 14, fontWeight: '600', flex: 1 },
  title: { fontSize: 20, fontWeight: '600' },
  summary: { fontSize: 16 },
  reversed: { transform: [{ rotate: '180deg' }] },
  pressed: { opacity: 0.72 },
});

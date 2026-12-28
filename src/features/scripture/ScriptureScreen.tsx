import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/layout/Screen';
import { scriptureCopy as copy } from '@/content/scripture';
import { useTheme } from '@/theme/ThemeProvider';
import { spacing } from '@/theme/spacing';

import { DevotionalCard } from './DevotionalCard';

export function ScriptureScreen({ onRead }: { onRead: () => void }) {
  const { theme: { colors } } = useTheme();

  return (
    <Screen>
      <View style={styles.content}>
        <View style={styles.intro}>
          <Text accessibilityRole="header" style={[styles.title, { color: colors.text }]}>{copy.title}</Text>
          <Text style={[styles.subtitle, { color: colors.textMuted }]}>{copy.subtitle}</Text>
        </View>
        <DevotionalCard label={copy.featured} onPress={onRead} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', gap: spacing.lg },
  intro: { gap: spacing.sm },
  title: { fontSize: 34, fontWeight: '600' },
  subtitle: { fontSize: 17 },
});

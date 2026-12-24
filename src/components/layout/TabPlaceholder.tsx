import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/theme/ThemeProvider';
import { spacing } from '@/theme/spacing';

import { Screen } from './Screen';

export function TabPlaceholder({ title }: { title: string }) {
  const { theme: { colors } } = useTheme();

  return (
    <Screen>
      <View style={styles.content}>
        <Text accessibilityRole="header" style={[styles.title, { color: colors.text }]}>{title}</Text>
        <Text style={[styles.description, { color: colors.textMuted }]}>Development preview. This feature is coming in a later milestone.</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', gap: spacing.sm },
  title: { fontSize: 30, fontWeight: '600' },
  description: { fontSize: 17 },
});

import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

import { Screen } from './Screen';

export function TabPlaceholder({ title }: { title: string }) {
  return (
    <Screen>
      <View style={styles.content}>
        <Text accessibilityRole="header" style={styles.title}>{title}</Text>
        <Text style={styles.description}>Development preview. This feature is coming in a later milestone.</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', gap: spacing.sm },
  title: { fontSize: 30, fontWeight: '600', color: colors.text },
  description: { fontSize: 17, color: colors.textMuted },
});

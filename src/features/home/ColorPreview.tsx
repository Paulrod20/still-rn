import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, palette } from '@/theme/colors';

export function ColorPreview() {
  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.wordmark}>still.</Text>
        <View style={styles.surface}>
          <Text accessibilityRole="header" style={styles.title}>Color preview</Text>
          <Text style={styles.description}>Muted text on a linen surface</Text>
          {Object.entries(palette).map(([name, hex]) => (
            <View key={name} style={styles.row}>
              <View style={[styles.swatch, { backgroundColor: hex }]} />
              <Text style={styles.label}>{name}</Text>
              <Text style={styles.description}>{hex}</Text>
            </View>
          ))}
        </View>
        <View style={styles.primary}>
          <Text style={styles.onPrimary}>Ivory text on forest</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 24, gap: 16, width: '100%', maxWidth: 520, alignSelf: 'center' },
  wordmark: { fontSize: 36, fontWeight: '700', color: colors.text },
  surface: {
    padding: 16,
    gap: 12,
    borderRadius: 16,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  title: { fontSize: 22, fontWeight: '600', color: colors.text },
  row: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 8 },
  swatch: { width: 24, height: 24, borderRadius: 6, borderWidth: 1, borderColor: colors.border },
  label: { fontSize: 16, color: colors.text, flexGrow: 1 },
  description: { fontSize: 16, color: colors.textMuted },
  primary: { padding: 16, borderRadius: 16, backgroundColor: colors.primary },
  onPrimary: { fontSize: 16, color: colors.onPrimary },
});

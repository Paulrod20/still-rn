import { useRouter, type Href } from 'expo-router';
import { Alert, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { Screen } from '@/components/layout/Screen';
import { OutlineIcon } from '@/components/ui/OutlineIcon';
import { homeCopy } from '@/content/home';
import { colors, palette } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

import { Landscape } from './Landscape';

const featureRows = [
  ['scripture', 'breathe'],
  ['prayer', 'journal'],
] as const;

const featureRoutes: Partial<Record<keyof typeof homeCopy.features, Href>> = {
  scripture: '/abide',
  breathe: '/breathe',
  journal: '/reflect',
};

function showFeaturePreview(title: string) {
  Alert.alert(title, homeCopy.previewMessage);
}

export function HomeScreen() {
  const router = useRouter();
  const { width, fontScale } = useWindowDimensions();
  const stackTiles = width < 360 || fontScale >= 1.4;
  const { checkIn } = homeCopy;

  return (
    <Screen>
      <View style={styles.home}>
        <View style={styles.header}>
          <Text style={styles.wordmark}>{homeCopy.wordmark}</Text>
          <OutlineIcon name="sun" />
        </View>

        <Landscape />

        <View style={styles.intro}>
          <Text accessibilityRole="header" style={styles.headline}>
            {homeCopy.headline}
          </Text>
          <Text style={styles.supporting}>{homeCopy.supporting}</Text>
        </View>

        <View style={styles.checkIn}>
          <Text accessibilityRole="header" style={styles.checkInTitle}>
            {checkIn.title}
          </Text>
          <Text style={styles.checkInSupporting}>{checkIn.supporting}</Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => showFeaturePreview(checkIn.title)}
            style={({ pressed }) => [styles.checkInButton, pressed && styles.pressed]}>
            <Text style={styles.checkInLabel}>{checkIn.action}</Text>
          </Pressable>
        </View>

        <View style={styles.featureGrid}>
          {featureRows.map((row) => (
            <View key={row[0]} style={[styles.featureRow, stackTiles && styles.stackedRow]}>
              {row.map((feature) => {
                const label = homeCopy.features[feature];
                const route = featureRoutes[feature];
                return (
                  <Pressable
                    key={feature}
                    accessibilityRole={route ? 'link' : 'button'}
                    onPress={() => {
                      if (route) {
                        router.navigate(route);
                      } else {
                        showFeaturePreview(label);
                      }
                    }}
                    style={({ pressed }) => [
                      styles.tile,
                      !stackTiles && styles.tileColumn,
                      pressed && styles.pressed,
                    ]}>
                    <OutlineIcon name={feature} />
                    <Text style={styles.tileLabel}>{label}</Text>
                  </Pressable>
                );
              })}
            </View>
          ))}
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  home: { width: '100%', maxWidth: 560, alignSelf: 'center', gap: spacing.lg },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.lg,
    marginBottom: spacing.md,
  },
  wordmark: { fontSize: 34, fontWeight: '700', color: colors.text, flexShrink: 1 },
  intro: { gap: spacing.md },
  headline: { fontSize: 30, fontWeight: '600', color: colors.text },
  supporting: { fontSize: 17, color: colors.textMuted },
  checkIn: {
    backgroundColor: colors.primary,
    borderRadius: 20,
    padding: spacing.lg,
    gap: spacing.md,
  },
  checkInTitle: { fontSize: 21, fontWeight: '600', color: colors.onPrimary },
  checkInSupporting: { fontSize: 17, color: palette.softSage },
  checkInButton: {
    backgroundColor: colors.background,
    borderRadius: 16,
    minHeight: 52,
    justifyContent: 'center',
    padding: spacing.md,
  },
  checkInLabel: { fontSize: 18, fontWeight: '600', color: colors.text, textAlign: 'center' },
  featureGrid: { gap: spacing.sm },
  featureRow: { flexDirection: 'row', gap: spacing.sm },
  stackedRow: { flexDirection: 'column' },
  tile: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    minHeight: 82,
    padding: spacing.md,
    gap: spacing.sm,
    justifyContent: 'center',
  },
  tileColumn: { flex: 1 },
  tileLabel: { fontSize: 16, fontWeight: '600', color: colors.text },
  pressed: { opacity: 0.72 },
});

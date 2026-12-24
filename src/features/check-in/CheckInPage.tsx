import type { PropsWithChildren } from 'react';
import { I18nManager, Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/layout/Screen';
import { OutlineIcon } from '@/components/ui/OutlineIcon';
import { checkInCopy } from '@/content/checkIn';
import { useTheme } from '@/theme/ThemeProvider';
import { spacing } from '@/theme/spacing';

type CheckInPageProps = PropsWithChildren<{
  backLabel: string;
  onBack: () => void;
}>;

export function CheckInPage({ backLabel, onBack, children }: CheckInPageProps) {
  const { theme: { colors } } = useTheme();

  return (
    <Screen>
      <View style={styles.content}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={backLabel}
          onPress={onBack}
          style={({ pressed }) => [styles.back, pressed && styles.pressed]}>
          <View style={!I18nManager.isRTL && styles.backChevron}>
            <OutlineIcon name="chevron" size={18} />
          </View>
          <Text style={[styles.backLabel, { color: colors.text }]}>{checkInCopy.back}</Text>
        </Pressable>
        {children}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', gap: spacing.xl },
  back: {
    minHeight: 48,
    minWidth: 48,
    alignSelf: 'flex-start',
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.xs,
    paddingEnd: spacing.sm,
  },
  backChevron: { transform: [{ rotate: '180deg' }] },
  backLabel: { fontSize: 16, fontWeight: '600' },
  pressed: { opacity: 0.72 },
});

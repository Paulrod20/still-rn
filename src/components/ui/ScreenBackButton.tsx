import { I18nManager, Pressable, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/theme/ThemeProvider';
import { spacing } from '@/theme/spacing';

import { OutlineIcon } from './OutlineIcon';

export function ScreenBackButton({ label, onPress }: { label: string; onPress: () => void }) {
  const { theme: { colors } } = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
      <View style={!I18nManager.isRTL && styles.chevron}>
        <OutlineIcon name="chevron" size={18} />
      </View>
      <Text style={[styles.label, { color: colors.text }]}>Back</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    minWidth: 48,
    alignSelf: 'flex-start',
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.xs,
    paddingEnd: spacing.sm,
  },
  chevron: { transform: [{ rotate: '180deg' }] },
  label: { fontSize: 16, fontWeight: '600' },
  pressed: { opacity: 0.72 },
});

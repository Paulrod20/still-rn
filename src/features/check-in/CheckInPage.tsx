import type { PropsWithChildren } from 'react';
import { StyleSheet, View } from 'react-native';

import { Screen } from '@/components/layout/Screen';
import { ScreenBackButton } from '@/components/ui/ScreenBackButton';
import { spacing } from '@/theme/spacing';

type CheckInPageProps = PropsWithChildren<{
  backLabel: string;
  onBack: () => void;
}>;

export function CheckInPage({ backLabel, onBack, children }: CheckInPageProps) {
  return (
    <Screen>
      <View style={styles.content}>
        <ScreenBackButton label={backLabel} onPress={onBack} />
        {children}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', gap: spacing.xl },
});

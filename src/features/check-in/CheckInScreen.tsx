import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { checkInCopy, type CheckInChoice } from '@/content/checkIn';
import { useTheme } from '@/theme/ThemeProvider';
import { spacing } from '@/theme/spacing';

import { CheckInPage } from './CheckInPage';
import { SaveToday } from './SaveToday';
import { useTodayCheckIn } from './TodayCheckInProvider';

type CheckInScreenProps = {
  onBack: () => void;
  onOverwhelmed: () => void;
};

export function CheckInScreen({ onBack, onOverwhelmed }: CheckInScreenProps) {
  const { theme: { colors } } = useTheme();
  const { savedChoice } = useTodayCheckIn();
  const [selectedChoice, setSelectedChoice] = useState<CheckInChoice | null>(null);

  const choice = selectedChoice ?? savedChoice;

  return (
    <CheckInPage backLabel={checkInCopy.backLabel} onBack={onBack}>
      <View style={styles.intro}>
        <Text accessibilityRole="header" style={[styles.title, { color: colors.text }]}>
          {checkInCopy.title}
        </Text>
        <Text style={[styles.instruction, { color: colors.textMuted }]}>{checkInCopy.instruction}</Text>
      </View>

      <View accessibilityRole="radiogroup" style={styles.choices}>
        {checkInCopy.choices.map(({ id, label }) => {
          const selected = id === choice;
          return (
            <Pressable
              key={id}
              accessibilityRole="radio"
              accessibilityLabel={label}
              accessibilityState={{ checked: selected }}
              onPress={() => {
                setSelectedChoice(id);
                if (id === 'overwhelmed') onOverwhelmed();
              }}
              style={({ pressed }) => [
                styles.choice,
                { backgroundColor: colors.surface, borderColor: selected ? colors.text : colors.border },
                pressed && styles.pressed,
              ]}>
              <Text style={[styles.choiceLabel, { color: colors.text }]}>{label}</Text>
              <View style={[styles.radio, { borderColor: selected ? colors.text : colors.textMuted }]}>
                {selected && <View style={[styles.radioDot, { backgroundColor: colors.text }]} />}
              </View>
            </Pressable>
          );
        })}
      </View>

      {choice && choice !== 'overwhelmed' && <SaveToday key={choice} choice={choice} />}
    </CheckInPage>
  );
}

const styles = StyleSheet.create({
  intro: { gap: spacing.sm },
  title: { fontSize: 30, fontWeight: '600' },
  instruction: { fontSize: 17 },
  choices: { gap: spacing.sm },
  choice: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    borderWidth: 1,
    borderRadius: 16,
    padding: spacing.lg,
  },
  choiceLabel: { fontSize: 17, fontWeight: '600', flexShrink: 1 },
  radio: {
    width: 20,
    height: 20,
    borderWidth: 1.5,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioDot: { width: 10, height: 10, borderRadius: 5 },
  pressed: { opacity: 0.72 },
});

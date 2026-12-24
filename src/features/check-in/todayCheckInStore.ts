import * as SecureStore from 'expo-secure-store';

import { checkInCopy, type CheckInChoice } from '@/content/checkIn';

const storageKey = 'still.today-check-in';
const storageOptions = { keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY };

export type DailyCheckIn = { day: string; choice: CheckInChoice };

export function localDay(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export async function readCheckIn(): Promise<DailyCheckIn | null> {
  const stored = await SecureStore.getItemAsync(storageKey, storageOptions);
  if (!stored) return null;

  const value: unknown = JSON.parse(stored);
  if (!value || typeof value !== 'object' || !('day' in value) || typeof value.day !== 'string') {
    return null;
  }

  const choice = checkInCopy.choices.find(({ id }) => 'choice' in value && value.choice === id);
  return choice ? { day: value.day, choice: choice.id } : null;
}

export function writeCheckIn(entry: DailyCheckIn) {
  return SecureStore.setItemAsync(storageKey, JSON.stringify(entry), storageOptions);
}

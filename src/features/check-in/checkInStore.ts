import * as SecureStore from 'expo-secure-store';

import { checkInCopy, type CheckInChoice } from '@/content/checkIn';

const legacyKey = 'still.today-check-in';
const storageOptions = { keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY };
const recentDayCount = 90;
const recentEntryCount = 5;

export type DailyCheckIn = { day: string; choice: CheckInChoice };
export type MonthCheckIns = Partial<Record<string, CheckInChoice>>;

let migration: Promise<void> | undefined;

export function localDay(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

function monthKey(month: string) {
  return `still.check-ins.${month}`;
}

export function dateFromLocalDay(day: string) {
  const [year, month, date] = day.split('-').map(Number);
  return new Date(year, month - 1, date);
}

function isChoice(value: unknown): value is CheckInChoice {
  return checkInCopy.choices.some(({ id }) => id === value);
}

async function loadMonth(month: string): Promise<MonthCheckIns> {
  const stored = await SecureStore.getItemAsync(monthKey(month), storageOptions);
  if (!stored) return {};

  const value: unknown = JSON.parse(stored);
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error('Invalid check-in history');
  }

  const entries: MonthCheckIns = {};
  for (const [day, choice] of Object.entries(value)) {
    if (day.startsWith(`${month}-`) && isChoice(choice) && localDay(dateFromLocalDay(day)) === day) {
      entries[day] = choice;
    }
  }
  return entries;
}

async function migrateLegacyEntry() {
  const stored = await SecureStore.getItemAsync(legacyKey, storageOptions);
  if (!stored) return;

  const value: unknown = JSON.parse(stored);
  if (
    !value || typeof value !== 'object' ||
    !('day' in value) || typeof value.day !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value.day) ||
    !('choice' in value) || !isChoice(value.choice)
  ) return;

  const month = value.day.slice(0, 7);
  const entries = await loadMonth(month);
  if (!entries[value.day]) {
    entries[value.day] = value.choice;
    await SecureStore.setItemAsync(monthKey(month), JSON.stringify(entries), storageOptions);
  }
  await SecureStore.deleteItemAsync(legacyKey, storageOptions);
}

export async function readCheckInMonth(month: string) {
  migration ??= migrateLegacyEntry().catch((error: unknown) => {
    migration = undefined;
    throw error;
  });
  await migration;
  return loadMonth(month);
}

export async function readCheckIn(day: string): Promise<DailyCheckIn | null> {
  const entries = await readCheckInMonth(day.slice(0, 7));
  const choice = entries[day];
  return choice ? { day, choice } : null;
}

export async function readRecentCheckIns(today: string): Promise<DailyCheckIn[]> {
  const current = dateFromLocalDay(today);
  const year = current.getFullYear();
  const month = current.getMonth();
  const firstDay = localDay(new Date(year, month, current.getDate() - (recentDayCount - 1)));
  // A 90-day window spans at most four calendar months.
  const months = [0, 1, 2, 3]
    .map((offset) => localDay(new Date(year, month - offset, 1)).slice(0, 7))
    .filter((monthId) => monthId >= firstDay.slice(0, 7));
  const entries = await Promise.all(months.map(readCheckInMonth));

  return entries
    .flatMap((entriesByDay) => Object.entries(entriesByDay))
    .flatMap(([day, choice]) => choice && day >= firstDay && day <= today ? [{ day, choice }] : [])
    .sort((left, right) => right.day.localeCompare(left.day))
    .slice(0, recentEntryCount);
}

export async function writeCheckIn(entry: DailyCheckIn) {
  const month = entry.day.slice(0, 7);
  const entries = await readCheckInMonth(month);
  entries[entry.day] = entry.choice;
  await SecureStore.setItemAsync(monthKey(month), JSON.stringify(entries), storageOptions);
}

export async function deleteCheckIn(day: string): Promise<MonthCheckIns> {
  const month = day.slice(0, 7);
  const entries = await readCheckInMonth(month);
  if (!(day in entries)) return entries;

  const nextEntries: MonthCheckIns = { ...entries };
  delete nextEntries[day];
  if (Object.keys(nextEntries).length === 0) {
    await SecureStore.deleteItemAsync(monthKey(month), storageOptions);
  } else {
    await SecureStore.setItemAsync(monthKey(month), JSON.stringify(nextEntries), storageOptions);
  }
  return nextEntries;
}

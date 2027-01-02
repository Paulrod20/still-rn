import { createContext, useContext, useEffect, useRef, useState, type PropsWithChildren } from 'react';
import { AppState } from 'react-native';

import type { CheckInChoice } from '@/content/checkIn';

import {
  deleteCheckIn,
  localDay,
  readCheckIn,
  writeCheckIn,
  type DailyCheckIn,
  type MonthCheckIns,
} from './checkInStore';

type TodayCheckIn = {
  day: string;
  loaded: boolean;
  savedChoice: CheckInChoice | null;
  canSave: boolean;
  saving: boolean;
  saveToday: (choice: CheckInChoice) => Promise<boolean>;
  removeCheckIn: (targetDay: string) => Promise<MonthCheckIns | null>;
};

const TodayCheckInContext = createContext<TodayCheckIn | null>(null);

export function TodayCheckInProvider({ children }: PropsWithChildren) {
  const [entry, setEntry] = useState<DailyCheckIn | null>(null);
  const [day, setDay] = useState(() => localDay(new Date()));
  const [loaded, setLoaded] = useState(false);
  const [saving, setSaving] = useState(false);
  const writeInFlight = useRef(false);
  const completedWritesByDay = useRef(new Map<string, number>());

  function recordWriteForDay(targetDay: string) {
    completedWritesByDay.current.set(targetDay, (completedWritesByDay.current.get(targetDay) ?? 0) + 1);
  }

  useEffect(() => {
    let midnightTimer: ReturnType<typeof setTimeout>;

    function refreshDay() {
      const now = new Date();
      setDay(localDay(now));
      const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      clearTimeout(midnightTimer);
      midnightTimer = setTimeout(refreshDay, nextMidnight.getTime() - now.getTime());
    }

    refreshDay();
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') refreshDay();
    });
    return () => {
      clearTimeout(midnightTimer);
      subscription.remove();
    };
  }, []);

  useEffect(() => {
    let active = true;
    const writesAtStart = completedWritesByDay.current.get(day) ?? 0;
    readCheckIn(day)
      .then((storedEntry) => {
        if (active && (completedWritesByDay.current.get(day) ?? 0) === writesAtStart) {
          setEntry(storedEntry);
        }
      })
      .catch(() => {
        // A failed read does not replace the current in-memory entry.
      })
      .finally(() => {
        if (active) setLoaded(true);
      });

    return () => { active = false; };
  }, [day]);

  async function saveToday(choice: CheckInChoice) {
    if (!loaded || writeInFlight.current) return false;

    writeInFlight.current = true;
    setSaving(true);
    const nextEntry = { day: localDay(new Date()), choice };
    try {
      await writeCheckIn(nextEntry);
      recordWriteForDay(nextEntry.day);
      setEntry(nextEntry);
      setDay(localDay(new Date()));
      return true;
    } catch {
      return false;
    } finally {
      writeInFlight.current = false;
      setSaving(false);
    }
  }

  async function removeCheckIn(targetDay: string): Promise<MonthCheckIns | null> {
    if (writeInFlight.current) return null;

    writeInFlight.current = true;
    setSaving(true);
    try {
      const updatedMonth = await deleteCheckIn(targetDay);
      recordWriteForDay(targetDay);
      setEntry((current) => (current?.day === targetDay ? null : current));
      return updatedMonth;
    } catch {
      return null;
    } finally {
      writeInFlight.current = false;
      setSaving(false);
    }
  }

  return (
    <TodayCheckInContext.Provider value={{
      day,
      loaded,
      savedChoice: entry?.day === day ? entry.choice : null,
      canSave: loaded && !saving,
      saving,
      saveToday,
      removeCheckIn,
    }}>
      {children}
    </TodayCheckInContext.Provider>
  );
}

export function useTodayCheckIn() {
  const context = useContext(TodayCheckInContext);
  if (!context) throw new Error('useTodayCheckIn must be used inside TodayCheckInProvider.');
  return context;
}

import { createContext, useContext, useEffect, useRef, useState, type PropsWithChildren } from 'react';
import { AppState } from 'react-native';

import type { CheckInChoice } from '@/content/checkIn';

import { localDay, readCheckIn, writeCheckIn, type DailyCheckIn } from './checkInStore';

type TodayCheckIn = {
  day: string;
  loaded: boolean;
  savedChoice: CheckInChoice | null;
  canSave: boolean;
  saving: boolean;
  saveToday: (choice: CheckInChoice) => Promise<boolean>;
};

const TodayCheckInContext = createContext<TodayCheckIn | null>(null);

export function TodayCheckInProvider({ children }: PropsWithChildren) {
  const [entry, setEntry] = useState<DailyCheckIn | null>(null);
  const [day, setDay] = useState(() => localDay(new Date()));
  const [loaded, setLoaded] = useState(false);
  const [saving, setSaving] = useState(false);
  const writeInFlight = useRef(false);
  const completedWrites = useRef(0);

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
    const writesAtStart = completedWrites.current;
    readCheckIn(day)
      .then((storedEntry) => {
        if (active && completedWrites.current === writesAtStart) setEntry(storedEntry);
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
      completedWrites.current += 1;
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

  return (
    <TodayCheckInContext.Provider value={{
      day,
      loaded,
      savedChoice: entry?.day === day ? entry.choice : null,
      canSave: loaded && !saving,
      saving,
      saveToday,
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

import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

import type { TimeOfDay } from '@/content/home';

const boundaries = [5, 12, 17, 21] as const;

export function timeOfDayForDate(date: Date): TimeOfDay {
  const hour = date.getHours();
  if (hour >= 5 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 17) return 'afternoon';
  if (hour >= 17 && hour < 21) return 'evening';
  return 'night';
}

function msUntilNextBoundary(now: Date) {
  const hour = now.getHours();
  const nextHour = boundaries.find((boundary) => boundary > hour);
  const next = nextHour !== undefined
    ? new Date(now.getFullYear(), now.getMonth(), now.getDate(), nextHour)
    : new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, boundaries[0]);
  return Math.max(1000, next.getTime() - now.getTime());
}

export function useTimeOfDay(): TimeOfDay {
  const [period, setPeriod] = useState<TimeOfDay>(() => timeOfDayForDate(new Date()));

  useEffect(() => {
    function refresh() {
      const now = new Date();
      setPeriod(timeOfDayForDate(now));
      clearTimeout(timer);
      timer = setTimeout(refresh, msUntilNextBoundary(now));
    }

    let timer = setTimeout(refresh, msUntilNextBoundary(new Date()));
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') refresh();
    });

    return () => {
      clearTimeout(timer);
      subscription.remove();
    };
  }, []);

  return period;
}

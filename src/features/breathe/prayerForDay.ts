import { dailyPrayers } from '@/content/breathe';

const millisecondsPerDay = 86_400_000;

export function prayerForDay(localDay: string) {
  // Count calendar dates in UTC to keep the rotation steady across daylight saving changes.
  const dayNumber = Math.floor(Date.parse(`${localDay}T00:00:00Z`) / millisecondsPerDay);
  const index = ((dayNumber % dailyPrayers.length) + dailyPrayers.length) % dailyPrayers.length;
  return dailyPrayers[index] ?? dailyPrayers[0];
}

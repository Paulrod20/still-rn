import { devotionals, type Devotional } from '@/content/scripture';

const millisecondsPerDay = 86_400_000;

export function devotionalForDay(localDay: string): Devotional {
  const parsed = Date.parse(`${localDay}T00:00:00Z`);
  if (!Number.isFinite(parsed)) return devotionals[0];

  // Count calendar dates in UTC to keep rotation steady across daylight saving changes.
  const dayNumber = Math.floor(parsed / millisecondsPerDay);
  const index = ((dayNumber % devotionals.length) + devotionals.length) % devotionals.length;
  return devotionals[index] ?? devotionals[0];
}

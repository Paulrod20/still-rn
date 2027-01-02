import {
  checkInResponsePools,
  type CheckInChoice,
  type CheckInResponse,
} from '@/content/checkIn';

const millisecondsPerDay = 86_400_000;

export function checkInResponseForDay(
  choice: CheckInChoice,
  localDay: string,
  offset = 0,
): CheckInResponse {
  const pool = checkInResponsePools[choice];
  const parsed = Date.parse(`${localDay}T00:00:00Z`);
  const dayNumber = Number.isFinite(parsed) ? Math.floor(parsed / millisecondsPerDay) : 0;
  const index = (((dayNumber + offset) % pool.length) + pool.length) % pool.length;
  return pool[index] ?? pool[0];
}

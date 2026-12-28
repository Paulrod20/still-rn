const inhaleMs = 4_000;
const exhaleMs = 4_000;
const cycleMs = inhaleMs + exhaleMs;
export const sessionDurationMs = cycleMs * 8;

export function getBreathFrame(elapsedMs: number) {
  if (elapsedMs >= sessionDurationMs) return null;

  const cycleTime = Math.max(0, elapsedMs) % cycleMs;
  if (cycleTime < inhaleMs) {
    return {
      cue: 'inhale',
      progress: cycleTime / inhaleMs,
      target: 1,
      remainingMs: inhaleMs - cycleTime,
    } as const;
  }

  return {
    cue: 'exhale',
    progress: (cycleMs - cycleTime) / exhaleMs,
    target: 0,
    remainingMs: cycleMs - cycleTime,
  } as const;
}

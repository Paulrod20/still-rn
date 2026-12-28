import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';

import { getBreathFrame, sessionDurationMs } from './breathingTimeline';

type SessionStatus = 'ready' | 'running' | 'paused' | 'complete';
type Session = { status: SessionStatus; elapsedMs: number };
type SessionClock = { elapsedMs: number; startedAt: number | null };

export function useBreathingSession() {
  const [session, setSession] = useState<Session>({ status: 'ready', elapsedMs: 0 });
  const clock = useRef<SessionClock>({ elapsedMs: 0, startedAt: null });

  const readElapsed = useCallback(() => {
    const { elapsedMs, startedAt } = clock.current;
    return startedAt === null ? elapsedMs : elapsedMs + performance.now() - startedAt;
  }, []);

  const pause = useCallback(() => {
    if (clock.current.startedAt === null) return;

    const elapsedMs = Math.min(sessionDurationMs, readElapsed());
    clock.current = { elapsedMs, startedAt: null };
    setSession({ status: elapsedMs < sessionDurationMs ? 'paused' : 'complete', elapsedMs });
  }, [readElapsed]);

  useFocusEffect(useCallback(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state !== 'active') pause();
    });

    return () => {
      subscription.remove();
      pause();
    };
  }, [pause]));

  useEffect(() => {
    if (session.status !== 'running') return;
    let timer: ReturnType<typeof setTimeout> | undefined;

    function tick() {
      if (clock.current.startedAt === null) return;

      const elapsedMs = readElapsed();
      const frame = getBreathFrame(elapsedMs);
      if (!frame) {
        clock.current = { elapsedMs: sessionDurationMs, startedAt: null };
        setSession({ status: 'complete', elapsedMs: sessionDurationMs });
        return;
      }

      setSession({ status: 'running', elapsedMs });
      timer = setTimeout(tick, Math.ceil(frame.remainingMs));
    }

    tick();
    return () => clearTimeout(timer);
  }, [readElapsed, session.status]);

  function begin() {
    if (clock.current.startedAt !== null) return;

    const elapsedMs = clock.current.elapsedMs >= sessionDurationMs ? 0 : clock.current.elapsedMs;
    clock.current = { elapsedMs, startedAt: performance.now() };
    setSession({ status: 'running', elapsedMs });
  }

  function stop() {
    clock.current = { elapsedMs: 0, startedAt: null };
    setSession({ status: 'ready', elapsedMs: 0 });
  }

  return { ...session, begin, pause, stop, readElapsed };
}

import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback } from 'react';

import { supportsBreathingPause } from '@/content/checkIn';
import { BreatheScreen } from '@/features/breathe/BreatheScreen';

export default function CheckInBreathingRoute() {
  const { mood } = useLocalSearchParams<{ mood?: string }>();
  const router = useRouter();

  const returnToCheckIn = useCallback(() => {
    if (supportsBreathingPause(mood)) {
      router.dismissTo({ pathname: '/check-in/[mood]', params: { mood } });
    }
  }, [mood, router]);

  if (!supportsBreathingPause(mood)) return <Redirect href="/check-in" />;

  return <BreatheScreen onReturnToCheckIn={returnToCheckIn} />;
}

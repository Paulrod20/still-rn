import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';

import { checkInCopy } from '@/content/checkIn';
import { CheckInResponseScreen } from '@/features/check-in/CheckInResponseScreen';

export default function CheckInResponseRoute() {
  const { mood } = useLocalSearchParams<{ mood: string }>();
  const router = useRouter();
  const choice = checkInCopy.choices.find(({ id }) => id === mood);

  if (!choice) return <Redirect href="/check-in" />;

  return (
    <CheckInResponseScreen
      key={choice.id}
      choice={choice.id}
      onBack={() => router.dismissTo('/check-in')}
      onHome={() => router.dismissTo('/')}
    />
  );
}

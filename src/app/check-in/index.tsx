import { useRouter } from 'expo-router';

import { CheckInScreen } from '@/features/check-in/CheckInScreen';

export default function CheckInRoute() {
  const router = useRouter();

  function returnHome() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  return (
    <CheckInScreen onBack={returnHome} onOverwhelmed={() => router.navigate('/check-in/overwhelmed')} />
  );
}

import { useRouter } from 'expo-router';

import { OverwhelmedScreen } from '@/features/check-in/OverwhelmedScreen';

export default function OverwhelmedRoute() {
  const router = useRouter();

  return <OverwhelmedScreen onBack={() => router.dismissTo('/check-in')} />;
}

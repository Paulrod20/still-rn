import { useRouter } from 'expo-router';

import { DevotionalScreen } from '@/features/scripture/DevotionalScreen';

export default function DevotionalRoute() {
  const router = useRouter();

  function goBack() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/scripture');
    }
  }

  return <DevotionalScreen onBack={goBack} />;
}

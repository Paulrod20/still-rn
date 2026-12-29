import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';

import { devotionals } from '@/content/scripture';
import { DevotionalScreen } from '@/features/scripture/DevotionalScreen';

export default function DevotionalRoute() {
  const { reading } = useLocalSearchParams<{ reading: string }>();
  const router = useRouter();
  const devotional = devotionals.find(({ id }) => id === reading);

  if (!devotional) return <Redirect href="/scripture" />;

  function goBack() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/scripture');
    }
  }

  return <DevotionalScreen key={devotional.id} devotional={devotional} onBack={goBack} />;
}

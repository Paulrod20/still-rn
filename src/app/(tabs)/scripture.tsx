import { useRouter } from 'expo-router';

import { ScriptureScreen } from '@/features/scripture/ScriptureScreen';

export default function ScriptureRoute() {
  const router = useRouter();

  return <ScriptureScreen onRead={() => router.navigate('/scripture/when-today-feels-heavy')} />;
}

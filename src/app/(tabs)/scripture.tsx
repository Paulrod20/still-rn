import { useRouter } from 'expo-router';

import { ScriptureScreen } from '@/features/scripture/ScriptureScreen';

export default function ScriptureRoute() {
  const router = useRouter();

  return (
    <ScriptureScreen onRead={(reading) => router.navigate({ pathname: '/scripture/[reading]', params: { reading } })} />
  );
}

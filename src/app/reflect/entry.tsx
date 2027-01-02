import { useLocalSearchParams, useRouter } from 'expo-router';

import { ReflectionEditorScreen } from '@/features/reflect/ReflectionEditorScreen';

export default function ReflectionEntryRoute() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const entryId = Array.isArray(id) ? id[0] : id;

  function returnToReflect() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/reflect');
    }
  }

  return <ReflectionEditorScreen key={entryId ?? 'new'} entryId={entryId} onDone={returnToReflect} />;
}

import * as SecureStore from 'expo-secure-store';

import { localDay } from '@/features/check-in/checkInStore';

const indexKeyPrefix = 'still.reflections.index';
const storageOptions = { keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY };

// Stay safely below SecureStore's 2,048-byte per-key limit on iOS/Android.
const maxSerializedBytes = 1900;
export const maxReflectionChars = 1200;

export type ReflectionEntry = {
  id: string;
  day: string;
  updatedAt: number;
  body: string;
  prompt?: string;
};

export class ReflectionTooLongError extends Error {
  constructor() {
    super('Reflection exceeds private device storage size limit.');
    this.name = 'ReflectionTooLongError';
  }
}

let mutationQueue: Promise<unknown> = Promise.resolve();

function serializeMutation<T>(operation: () => Promise<T>): Promise<T> {
  const next = mutationQueue.then(operation, operation);
  mutationQueue = next.then(() => undefined, () => undefined);
  return next;
}

function indexChunkKey(chunkIndex: number) {
  return chunkIndex === 0 ? indexKeyPrefix : `${indexKeyPrefix}.${chunkIndex}`;
}

function entryKey(id: string) {
  return `still.reflection.${id}`;
}

function utf8ByteLength(value: string) {
  let bytes = 0;
  for (let index = 0; index < value.length; index += 1) {
    const code = value.charCodeAt(index);
    if (code <= 0x7f) {
      bytes += 1;
    } else if (code <= 0x7ff) {
      bytes += 2;
    } else if (code >= 0xd800 && code <= 0xdbff && index + 1 < value.length) {
      const next = value.charCodeAt(index + 1);
      if (next >= 0xdc00 && next <= 0xdfff) {
        bytes += 4;
        index += 1;
      } else {
        bytes += 3;
      }
    } else {
      bytes += 3;
    }
  }
  return bytes;
}

function createId(existing: readonly string[]) {
  const existingSet = new Set(existing);
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const stamp = Date.now().toString(36);
    const random = Math.floor(Math.random() * 0xffff).toString(36).padStart(3, '0');
    const candidate = `${stamp}-${random}`;
    if (!existingSet.has(candidate)) return candidate;
  }
  return `${Date.now().toString(36)}-${existing.length}`;
}

function isValidId(value: unknown): value is string {
  return typeof value === 'string' && /^[a-z0-9-]+$/i.test(value);
}

function parseEntry(raw: string): ReflectionEntry | null {
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
    if (
      !('id' in value) || !isValidId(value.id) ||
      !('day' in value) || typeof value.day !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value.day) ||
      !('updatedAt' in value) || typeof value.updatedAt !== 'number' || !Number.isFinite(value.updatedAt) ||
      !('body' in value) || typeof value.body !== 'string'
    ) {
      return null;
    }
    const prompt = 'prompt' in value && typeof value.prompt === 'string' && value.prompt.trim().length > 0
      ? value.prompt
      : undefined;
    return {
      id: value.id,
      day: value.day,
      updatedAt: value.updatedAt,
      body: value.body,
      ...(prompt ? { prompt } : {}),
    };
  } catch {
    return null;
  }
}

function chunkIds(ids: readonly string[]): string[][] {
  const chunks: string[][] = [];
  let current: string[] = [];

  for (const id of ids) {
    const candidate = [...current, id];
    if (current.length > 0 && utf8ByteLength(JSON.stringify(candidate)) > maxSerializedBytes) {
      chunks.push(current);
      current = [id];
    } else {
      current = candidate;
    }
  }
  if (current.length > 0) chunks.push(current);
  return chunks;
}

async function readIndexChunks(): Promise<{ ids: string[]; chunkCount: number }> {
  const ids: string[] = [];
  const seen = new Set<string>();
  let chunkIndex = 0;

  while (true) {
    const stored = await SecureStore.getItemAsync(indexChunkKey(chunkIndex), storageOptions);
    if (!stored) break;

    const parsed: unknown = JSON.parse(stored);
    if (!Array.isArray(parsed)) throw new Error('Invalid reflections index');
    for (const item of parsed) {
      if (isValidId(item) && !seen.has(item)) {
        seen.add(item);
        ids.push(item);
      }
    }
    chunkIndex += 1;
  }

  return { ids, chunkCount: chunkIndex };
}

async function writeIndexChunks(ids: readonly string[], previousChunkCount: number) {
  const nextChunks = chunkIds(ids);

  // Write higher-indexed chunks first so a failure never leaves a gap in the chunk sequence.
  for (let index = nextChunks.length - 1; index >= 0; index -= 1) {
    await SecureStore.setItemAsync(
      indexChunkKey(index),
      JSON.stringify(nextChunks[index]),
      storageOptions,
    );
  }

  // Delete trailing obsolete chunks from highest to lowest.
  for (let index = previousChunkCount - 1; index >= nextChunks.length; index -= 1) {
    await SecureStore.deleteItemAsync(indexChunkKey(index), storageOptions);
  }
}

async function loadReflection(id: string): Promise<ReflectionEntry | null> {
  if (!isValidId(id)) return null;
  const raw = await SecureStore.getItemAsync(entryKey(id), storageOptions);
  return raw ? parseEntry(raw) : null;
}

export async function readReflection(id: string): Promise<ReflectionEntry | null> {
  await mutationQueue;
  return loadReflection(id);
}

export async function readReflections(): Promise<ReflectionEntry[]> {
  await mutationQueue;
  const { ids } = await readIndexChunks();
  if (ids.length === 0) return [];

  const loaded = await Promise.all(ids.map((id) => loadReflection(id)));
  const missingIds = ids.filter((_, index) => loaded[index] === null);

  // Best-effort cleanup of any stale index IDs left by an interrupted deletion.
  if (missingIds.length > 0) {
    const missingSet = new Set(missingIds);
    void serializeMutation(async () => {
      const latest = await readIndexChunks();
      const pruned = latest.ids.filter((id) => !missingSet.has(id));
      if (pruned.length !== latest.ids.length) {
        await writeIndexChunks(pruned, latest.chunkCount);
      }
    }).catch(() => undefined);
  }

  return loaded
    .filter((entry): entry is ReflectionEntry => entry !== null)
    .sort((left, right) => right.updatedAt - left.updatedAt);
}

export function saveReflection(input: {
  id?: string;
  body: string;
  prompt?: string;
}): Promise<ReflectionEntry> {
  return serializeMutation(async () => {
    const trimmedBody = input.body.trim();
    if (!trimmedBody) throw new Error('Reflection body cannot be empty.');

    const trimmedPrompt = input.prompt?.trim() || undefined;
    const { ids, chunkCount } = await readIndexChunks();
    const existing = input.id ? await loadReflection(input.id) : null;
    const id = existing ? existing.id : createId(ids);
    const entry: ReflectionEntry = {
      id,
      day: existing ? existing.day : localDay(new Date()),
      updatedAt: Date.now(),
      body: trimmedBody,
      ...(trimmedPrompt ? { prompt: trimmedPrompt } : {}),
    };

    const serialized = JSON.stringify(entry);
    if (utf8ByteLength(serialized) > maxSerializedBytes) {
      throw new ReflectionTooLongError();
    }

    await SecureStore.setItemAsync(entryKey(id), serialized, storageOptions);
    if (!ids.includes(id)) {
      try {
        await writeIndexChunks([id, ...ids], chunkCount);
      } catch (error) {
        // Avoid leaving an orphaned entry if updating the index failed on create.
        if (!existing) {
          await SecureStore.deleteItemAsync(entryKey(id), storageOptions).catch(() => undefined);
        }
        throw error;
      }
    }

    return entry;
  });
}

export function deleteReflection(id: string): Promise<void> {
  return serializeMutation(async () => {
    if (!isValidId(id)) return;

    // Delete the private reflection text first so an interrupted delete never leaves text behind.
    await SecureStore.deleteItemAsync(entryKey(id), storageOptions);

    // Best-effort index cleanup; if this fails or is interrupted, readReflections prunes stale IDs.
    try {
      const { ids, chunkCount } = await readIndexChunks();
      if (ids.includes(id)) {
        await writeIndexChunks(ids.filter((existingId) => existingId !== id), chunkCount);
      }
    } catch {
      // Body is already deleted; stale index entry is harmless and pruned on next read.
    }
  });
}

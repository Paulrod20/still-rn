import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Screen } from '@/components/layout/Screen';
import { ScreenBackButton } from '@/components/ui/ScreenBackButton';
import { reflectionCopy as copy } from '@/content/reflect';
import { dateFromLocalDay, localDay } from '@/features/check-in/checkInStore';
import { useTheme } from '@/theme/ThemeProvider';
import { spacing } from '@/theme/spacing';

import {
  deleteReflection,
  maxReflectionChars,
  readReflection,
  ReflectionTooLongError,
  saveReflection,
  type ReflectionEntry,
} from './reflectionStore';

const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'full' });

type LoadState = 'loading' | 'ready' | 'not-found' | 'error';

export function ReflectionEditorScreen({
  entryId,
  onDone,
}: {
  entryId?: string;
  onDone: () => void;
}) {
  const { theme: { colors } } = useTheme();
  const isEditing = Boolean(entryId);
  const [loadState, setLoadState] = useState<LoadState>(entryId ? 'loading' : 'ready');
  const [retry, setRetry] = useState(0);
  const [entryDay, setEntryDay] = useState(() => localDay(new Date()));
  const [prompt, setPrompt] = useState<string | undefined>(undefined);
  const [body, setBody] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [confirmingRemove, setConfirmingRemove] = useState(false);
  const [removing, setRemoving] = useState(false);
  const [removeFailed, setRemoveFailed] = useState(false);
  const actionInFlight = useRef(false);
  const exitedRef = useRef(false);

  useEffect(() => () => {
    exitedRef.current = true;
  }, []);

  function exitScreen() {
    if (exitedRef.current) return;
    exitedRef.current = true;
    onDone();
  }

  useEffect(() => {
    if (!entryId) return;

    let active = true;

    readReflection(entryId)
      .then((loaded: ReflectionEntry | null) => {
        if (!active) return;
        if (!loaded) {
          setLoadState('not-found');
          return;
        }
        setEntryDay(loaded.day);
        setPrompt(loaded.prompt);
        setBody(loaded.body);
        setLoadState('ready');
      })
      .catch(() => {
        if (active) setLoadState('error');
      });

    return () => { active = false; };
  }, [entryId, retry]);

  const busy = saving || removing;
  const canSave = loadState === 'ready' && !busy && body.trim().length > 0;

  async function handleSave() {
    if (!canSave || actionInFlight.current) return;

    actionInFlight.current = true;
    setSaving(true);
    setSaveError(null);
    try {
      await saveReflection({ id: entryId, body, prompt });
      exitScreen();
    } catch (error) {
      setSaveError(error instanceof ReflectionTooLongError ? copy.tooLongError : copy.saveError);
    } finally {
      actionInFlight.current = false;
      setSaving(false);
    }
  }

  async function handleConfirmRemove() {
    if (!entryId || busy || actionInFlight.current) return;

    actionInFlight.current = true;
    setRemoving(true);
    setRemoveFailed(false);
    try {
      await deleteReflection(entryId);
      exitScreen();
    } catch {
      setRemoveFailed(true);
    } finally {
      actionInFlight.current = false;
      setRemoving(false);
    }
  }

  return (
    <Screen keyboardAware>
      <View style={styles.content}>
        <ScreenBackButton label={copy.backLabel} onPress={exitScreen} />

        <View style={styles.header}>
          <Text accessibilityRole="header" style={[styles.title, { color: colors.text }]}>
            {isEditing ? copy.editTitle : copy.newTitle}
          </Text>
          {loadState === 'ready' && (
            <Text style={[styles.caption, { color: colors.textMuted }]}>
              {dateFormat.format(dateFromLocalDay(entryDay))}
            </Text>
          )}
        </View>

        {loadState === 'loading' && (
          <Text accessibilityLiveRegion="polite" style={[styles.caption, { color: colors.textMuted }]}>
            {copy.loading}
          </Text>
        )}

        {loadState === 'not-found' && (
          <Text accessibilityLiveRegion="polite" style={[styles.caption, { color: colors.textMuted }]}>
            {copy.notFound}
          </Text>
        )}

        {loadState === 'error' && (
          <View style={styles.errorBox}>
            <Text accessibilityRole="alert" style={[styles.caption, { color: colors.textMuted }]}>
              {copy.entryLoadError}
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => {
                setLoadState('loading');
                setRetry((attempt) => attempt + 1);
              }}
              style={({ pressed }) => [styles.retry, pressed && styles.dimmed]}>
              <Text style={[styles.retryLabel, { color: colors.text }]}>{copy.retry}</Text>
            </Pressable>
          </View>
        )}

        {loadState === 'ready' && (
          <>
            {!isEditing && (
              <View style={styles.promptSection}>
                <Text style={[styles.caption, { color: colors.textMuted }]}>{copy.promptsLabel}</Text>
                <View style={styles.prompts}>
                  {copy.prompts.map((option) => {
                    const selected = prompt === option;
                    return (
                      <Pressable
                        key={option}
                        accessibilityRole="button"
                        accessibilityState={{ selected, disabled: busy }}
                        disabled={busy}
                        onPress={() => setPrompt(selected ? undefined : option)}
                        style={({ pressed }) => [
                          styles.promptChip,
                          {
                            backgroundColor: selected ? colors.primary : colors.surface,
                            borderColor: selected ? colors.primary : colors.border,
                          },
                          (pressed || busy) && styles.dimmed,
                        ]}>
                        <Text
                          style={[
                            styles.promptChipLabel,
                            { color: selected ? colors.onPrimary : colors.text },
                          ]}>
                          {option}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              </View>
            )}

            {isEditing && prompt && (
              <Text style={[styles.savedPrompt, { color: colors.textMuted }]}>{prompt}</Text>
            )}

            <View style={[styles.editorCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <TextInput
                accessibilityLabel={copy.inputLabel}
                editable={!busy}
                maxLength={maxReflectionChars}
                multiline
                onChangeText={(next) => {
                  setBody(next);
                  if (saveError) setSaveError(null);
                }}
                placeholder={copy.placeholder}
                placeholderTextColor={colors.textMuted}
                selectionColor={colors.text}
                style={[styles.input, { color: colors.text }]}
                textAlignVertical="top"
                value={body}
              />
            </View>

            <Text style={[styles.caption, { color: colors.textMuted }]}>{copy.privacyNote}</Text>

            <View style={styles.actions}>
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ disabled: !canSave, busy: saving }}
                disabled={!canSave}
                onPress={handleSave}
                style={({ pressed }) => [
                  styles.primaryButton,
                  { backgroundColor: colors.primary },
                  (!canSave || pressed) && styles.dimmed,
                ]}>
                <Text style={[styles.buttonLabel, { color: colors.onPrimary }]}>
                  {saving ? copy.saving : copy.save}
                </Text>
              </Pressable>

              {saveError && (
                <Text accessibilityRole="alert" style={[styles.caption, { color: colors.textMuted }]}>
                  {saveError}
                </Text>
              )}
            </View>

            {isEditing && (
              <View style={[styles.removeSection, { borderColor: colors.border }]}>
                {confirmingRemove ? (
                  <View style={styles.confirmBox}>
                    <Text accessibilityLiveRegion="polite" style={[styles.confirmPrompt, { color: colors.text }]}>
                      {copy.confirmRemovePrompt}
                    </Text>
                    <View style={styles.confirmActions}>
                      <Pressable
                        accessibilityRole="button"
                        accessibilityState={{ disabled: busy }}
                        disabled={busy}
                        onPress={() => {
                          setConfirmingRemove(false);
                          setRemoveFailed(false);
                        }}
                        style={({ pressed }) => [
                          styles.secondaryButton,
                          styles.outlineButton,
                          { borderColor: colors.border },
                          (pressed || busy) && styles.dimmed,
                        ]}>
                        <Text style={[styles.secondaryLabel, { color: colors.text }]}>{copy.cancelRemove}</Text>
                      </Pressable>
                      <Pressable
                        accessibilityRole="button"
                        accessibilityState={{ disabled: busy, busy: removing }}
                        disabled={busy}
                        onPress={handleConfirmRemove}
                        style={({ pressed }) => [
                          styles.secondaryButton,
                          { backgroundColor: colors.primary },
                          (pressed || busy) && styles.dimmed,
                        ]}>
                        <Text style={[styles.secondaryLabel, { color: colors.onPrimary }]}>
                          {removing ? copy.removing : copy.confirmRemove}
                        </Text>
                      </Pressable>
                    </View>
                    {removeFailed && (
                      <Text accessibilityRole="alert" style={[styles.caption, { color: colors.textMuted }]}>
                        {copy.removeError}
                      </Text>
                    )}
                  </View>
                ) : (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityState={{ disabled: busy }}
                    disabled={busy}
                    onPress={() => {
                      setConfirmingRemove(true);
                      setRemoveFailed(false);
                    }}
                    style={({ pressed }) => [
                      styles.removeTrigger,
                      styles.outlineButton,
                      { borderColor: colors.border },
                      (pressed || busy) && styles.dimmed,
                    ]}>
                    <Text style={[styles.secondaryLabel, { color: colors.text }]}>{copy.remove}</Text>
                  </Pressable>
                )}
              </View>
            )}
          </>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', gap: spacing.lg },
  header: { gap: spacing.xs },
  title: { fontSize: 32, fontWeight: '600' },
  caption: { fontSize: 14 },
  errorBox: { gap: spacing.xs },
  retry: { alignSelf: 'flex-start', justifyContent: 'center', minHeight: 48 },
  retryLabel: { fontSize: 16, fontWeight: '600' },
  promptSection: { gap: spacing.sm },
  prompts: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  promptChip: {
    minHeight: 48,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 999,
    borderWidth: 1,
    justifyContent: 'center',
  },
  promptChipLabel: { fontSize: 14, fontWeight: '600' },
  savedPrompt: { fontSize: 15, fontWeight: '600' },
  editorCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: spacing.md,
  },
  input: {
    minHeight: 180,
    fontSize: 17,
    lineHeight: 26,
  },
  actions: { gap: spacing.sm },
  primaryButton: {
    minHeight: 52,
    borderRadius: 16,
    padding: spacing.md,
    justifyContent: 'center',
  },
  buttonLabel: { fontSize: 16, fontWeight: '600', textAlign: 'center' },
  removeSection: {
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: spacing.lg,
  },
  removeTrigger: {
    alignSelf: 'flex-start',
    minHeight: 48,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 14,
    justifyContent: 'center',
  },
  confirmBox: { gap: spacing.sm },
  confirmPrompt: { fontSize: 15, fontWeight: '600' },
  confirmActions: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  secondaryButton: {
    flex: 1,
    minWidth: 112,
    minHeight: 48,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 14,
    justifyContent: 'center',
  },
  outlineButton: { borderWidth: 1 },
  secondaryLabel: { fontSize: 15, fontWeight: '600', textAlign: 'center' },
  dimmed: { opacity: 0.5 },
});

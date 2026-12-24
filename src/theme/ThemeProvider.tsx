import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useRef, useState, type PropsWithChildren } from 'react';
import { Appearance } from 'react-native';

import { themes, type ThemeMode } from './colors';

const storageKey = 'still.theme';

type ThemeContextValue = {
  mode: ThemeMode;
  theme: (typeof themes)[ThemeMode];
  toggleMode: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: PropsWithChildren) {
  const [{ mode, hasChanged }, setPreference] = useState<{ mode: ThemeMode; hasChanged: boolean }>({
    mode: 'light',
    hasChanged: false,
  });
  const pendingWrite = useRef<Promise<void>>(Promise.resolve());

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(storageKey)
      .then((storedMode) => {
        if (active && (storedMode === 'light' || storedMode === 'dark')) {
          setPreference((current) => current.hasChanged ? current : { mode: storedMode, hasChanged: false });
        }
      })
      .catch(() => {
        // The light default still works if local storage cannot be read.
      });

    return () => {
      active = false;
      Appearance.setColorScheme('auto');
    };
  }, []);

  useEffect(() => {
    Appearance.setColorScheme(mode);
    if (!hasChanged) return;

    // Save in order so rapid toggles leave the latest choice on disk.
    pendingWrite.current = pendingWrite.current
      .then(() => AsyncStorage.setItem(storageKey, mode))
      .catch(() => {
        // Keep the selected mode for this session if local storage is unavailable.
      });
  }, [hasChanged, mode]);

  function toggleMode() {
    setPreference((current) => ({
      mode: current.mode === 'light' ? 'dark' : 'light',
      hasChanged: true,
    }));
  }

  return (
    <ThemeContext.Provider value={{ mode, theme: themes[mode], toggleMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const theme = useContext(ThemeContext);
  if (!theme) throw new Error('useTheme must be used inside ThemeProvider.');
  return theme;
}

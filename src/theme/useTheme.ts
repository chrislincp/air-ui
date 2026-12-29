import { useCallback, useEffect, useState } from 'react';

export type ThemeMode = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';
export type AccentPreset = 'blue' | 'indigo' | 'emerald' | 'amber' | 'rose';

export interface UseThemeOptions {
  storageKey?: string;
  accentStorageKey?: string;
  defaultMode?: ThemeMode;
  themeColor?: Record<ResolvedTheme, string>;
  defaultAccent?: AccentPreset;
}

function getSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function readStorage<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key) as T | null;
    if (raw && allowed.includes(raw)) return raw;
  } catch {
    /* ignore storage restrictions */
  }
  return fallback;
}

const THEME_MODES: readonly ThemeMode[] = ['light', 'dark', 'system'];
const ACCENT_PRESETS: readonly AccentPreset[] = ['blue', 'indigo', 'emerald', 'amber', 'rose'];

export function useTheme(options: UseThemeOptions = {}) {
  const {
    storageKey = 'air_ui_theme',
    accentStorageKey = 'air_ui_accent',
    defaultMode = 'system',
    defaultAccent = 'blue',
  } = options;

  const [mode, setModeState] = useState<ThemeMode>(() =>
    readStorage(storageKey, THEME_MODES, defaultMode),
  );
  const [accent, setAccentState] = useState<AccentPreset>(() =>
    readStorage(accentStorageKey, ACCENT_PRESETS, defaultAccent),
  );
  const [systemTheme, setSystemTheme] = useState<ResolvedTheme>(getSystemTheme);

  const resolvedTheme: ResolvedTheme = mode === 'system' ? systemTheme : mode;

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => setSystemTheme(e.matches ? 'dark' : 'light');
    setSystemTheme(mq.matches ? 'dark' : 'light');
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const themeColor = options.themeColor?.[resolvedTheme];
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', resolvedTheme);
    root.style.colorScheme = resolvedTheme;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (meta && themeColor) meta.content = themeColor;
    try {
      window.localStorage.setItem(storageKey, mode);
    } catch {
      /* ignore */
    }
  }, [mode, resolvedTheme, storageKey, themeColor]);

  useEffect(() => {
    const root = document.documentElement;
    if (accent === 'blue') root.removeAttribute('data-accent');
    else root.setAttribute('data-accent', accent);
    try {
      window.localStorage.setItem(accentStorageKey, accent);
    } catch {
      /* ignore */
    }
  }, [accent, accentStorageKey]);

  const setMode = useCallback((next: ThemeMode) => setModeState(next), []);
  const setAccent = useCallback((next: AccentPreset) => setAccentState(next), []);
  const toggleTheme = useCallback(() => {
    setModeState((cur) => {
      const active = cur === 'system' ? getSystemTheme() : cur;
      return active === 'dark' ? 'light' : 'dark';
    });
  }, []);

  return {
    mode,
    resolvedTheme,
    accent,
    setMode,
    setAccent,
    toggleTheme,
  };
}

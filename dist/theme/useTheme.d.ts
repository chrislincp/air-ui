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
export declare function useTheme(options?: UseThemeOptions): {
    mode: ThemeMode;
    resolvedTheme: ResolvedTheme;
    accent: AccentPreset;
    setMode: (next: ThemeMode) => void;
    setAccent: (next: AccentPreset) => void;
    toggleTheme: () => void;
};

import { createStore } from 'zustand/vanilla';
import { SITE_THEME, type SiteTheme } from '../constants/site-theme';
import type { ThemePreference } from '../models/theme-preference';

export interface ThemeState extends ThemePreference {
  toggleTheme: () => void;
  /** 직접 고른 적이 없을 때만 기기 설정 변화를 따라간다 */
  syncSystemTheme: (theme: SiteTheme) => void;
  reset: () => void;
}

export function createThemeStore(initial: ThemePreference) {
  return createStore<ThemeState>()((set) => ({
    ...initial,
    toggleTheme: () =>
      set((state) => ({ theme: state.theme === SITE_THEME.DARK ? SITE_THEME.LIGHT : SITE_THEME.DARK, followsSystem: false })),
    syncSystemTheme: (theme) => set((state) => (state.followsSystem ? { theme } : {})),
    reset: () => set(initial),
  }));
}

export type ThemeStore = ReturnType<typeof createThemeStore>;

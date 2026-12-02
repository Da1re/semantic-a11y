import { createStore } from 'zustand/vanilla';
import type { SiteLocale } from '../constants/site-locale';

export interface LocaleState {
  locale: SiteLocale;
  changeLocale: (locale: SiteLocale) => void;
  reset: () => void;
}

export function createLocaleStore(initialLocale: SiteLocale) {
  return createStore<LocaleState>()((set) => ({
    locale: initialLocale,
    changeLocale: (locale) => set({ locale }),
    reset: () => set({ locale: initialLocale }),
  }));
}

export type LocaleStore = ReturnType<typeof createLocaleStore>;

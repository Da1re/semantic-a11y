import { useContext } from 'react';
import { useStore } from 'zustand';
import type { ThemeState } from './theme-store';
import { ThemeStoreContext } from './theme-store-context';

export function useThemeStore<T>(selector: (state: ThemeState) => T): T {
  const store = useContext(ThemeStoreContext);
  if (!store) throw new Error('ThemeStoreProvider 안에서만 쓸 수 있습니다.');
  return useStore(store, selector);
}

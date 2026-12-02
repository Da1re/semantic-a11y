import { useContext } from 'react';
import { useStore } from 'zustand';
import type { LocaleState } from './locale-store';
import { LocaleStoreContext } from './locale-store-context';

export function useLocaleStore<T>(selector: (state: LocaleState) => T): T {
  const store = useContext(LocaleStoreContext);
  if (!store) throw new Error('LocaleStoreProvider 안에서만 쓸 수 있습니다.');
  return useStore(store, selector);
}

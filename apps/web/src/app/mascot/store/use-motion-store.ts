import { useContext } from 'react';
import { useStore } from 'zustand';
import type { MotionState } from './motion-store';
import { MotionStoreContext } from './motion-store-context';

export function useMotionStore<T>(selector: (state: MotionState) => T): T {
  const store = useContext(MotionStoreContext);
  if (!store) throw new Error('MotionStoreProvider 안에서만 쓸 수 있습니다.');
  return useStore(store, selector);
}

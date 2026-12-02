import { useEffect } from 'react';
import { useStore } from 'zustand';
import { saveMotionPaused } from '../models/motion-preference';
import type { MotionStore } from '../store/motion-store';

const TICK_MS = 450;

/** 박자를 하나만 돌려서 그림마다 타이머를 따로 두지 않는다. CSS 애니메이션은 html[data-motion]으로 같이 멈춘다 */
export function useMotionTicker(store: MotionStore) {
  const paused = useStore(store, (state) => state.paused);

  useEffect(() => {
    document.documentElement.dataset.motion = paused ? 'off' : 'on';
    saveMotionPaused(paused);
    if (paused) return;
    const id = window.setInterval(() => store.getState().advance(), TICK_MS);
    return () => window.clearInterval(id);
  }, [paused, store]);
}

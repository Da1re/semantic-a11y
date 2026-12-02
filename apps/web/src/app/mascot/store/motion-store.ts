import { createStore } from 'zustand/vanilla';

export interface MotionState {
  /** KWCAG 6.2.2 정지 기능 */
  paused: boolean;
  tick: number;
  togglePaused: () => void;
  advance: () => void;
  reset: () => void;
}

type MotionData = Pick<MotionState, 'paused' | 'tick'>;

const INITIAL_STATE: MotionData = { paused: false, tick: 0 };

export function createMotionStore(initialPaused: boolean) {
  return createStore<MotionState>()((set) => ({
    ...INITIAL_STATE,
    paused: initialPaused,
    togglePaused: () => set((state) => ({ paused: !state.paused })),
    advance: () => set((state) => ({ tick: state.tick + 1 })),
    reset: () => set({ ...INITIAL_STATE, paused: initialPaused }),
  }));
}

export type MotionStore = ReturnType<typeof createMotionStore>;

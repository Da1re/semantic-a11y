import { createContext } from 'react';
import type { MotionStore } from './motion-store';

export const MotionStoreContext = createContext<MotionStore | null>(null);

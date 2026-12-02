import { useState, type ReactNode } from 'react';
import { useMotionTicker } from '../hooks/use-motion-ticker';
import { readMotionPaused } from '../models/motion-preference';
import { createMotionStore } from './motion-store';
import { MotionStoreContext } from './motion-store-context';

interface MotionStoreProviderProps {
  children: ReactNode;
}

// 헤더의 멈추기 버튼이 모든 페이지의 그림을 함께 멈춰야 해서 앱 전체에 하나만 둔다
export function MotionStoreProvider({ children }: MotionStoreProviderProps) {
  const [store] = useState(() => createMotionStore(readMotionPaused()));
  useMotionTicker(store);
  return <MotionStoreContext value={store}>{children}</MotionStoreContext>;
}

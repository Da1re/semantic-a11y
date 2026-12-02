import { useEffect, useState, type ReactNode } from 'react';
import { useStore } from 'zustand';
import { readThemePreference, saveTheme, SYSTEM_DARK_QUERY, toSystemTheme } from '../models/theme-preference';
import { createThemeStore } from './theme-store';
import { ThemeStoreContext } from './theme-store-context';

interface ThemeStoreProviderProps {
  children: ReactNode;
}

// 헤더 버튼 하나가 모든 페이지 색을 바꿔야 해서 레이아웃에 하나만 둔다.
// 첫 화면 색은 index.html 스크립트가 먼저 정하고, 여기서는 그 뒤의 바뀜만 문서에 옮긴다
export function ThemeStoreProvider({ children }: ThemeStoreProviderProps) {
  const [store] = useState(() => createThemeStore(readThemePreference()));
  const theme = useStore(store, (state) => state.theme);
  const followsSystem = useStore(store, (state) => state.followsSystem);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    if (!followsSystem) saveTheme(theme);
  }, [theme, followsSystem]);

  useEffect(() => {
    const query = window.matchMedia(SYSTEM_DARK_QUERY);
    const onChange = (event: MediaQueryListEvent) => store.getState().syncSystemTheme(toSystemTheme(event.matches));
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, [store]);

  return <ThemeStoreContext value={store}>{children}</ThemeStoreContext>;
}

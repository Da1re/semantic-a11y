import { useEffect, useState, type ReactNode } from 'react';
import { useLocaleStore } from '@/app/i18n';
import { createPlaygroundStore } from './playground-store';
import { PlaygroundStoreContext } from './playground-store-context';

interface PlaygroundStoreProviderProps {
  children: ReactNode;
}

// 페이지를 떠났다 돌아오면 선택·레이어 상태가 초기화되도록 전역이 아니라 페이지 단위로 스토어를 만든다
export function PlaygroundStoreProvider({ children }: PlaygroundStoreProviderProps) {
  const siteLocale = useLocaleStore((state) => state.locale);
  // 처음 보는 리포트가 화면과 같은 언어여야 해서 사이트 언어로 시작한다
  const [store] = useState(() => createPlaygroundStore({ locale: siteLocale }));

  // 헤더에서 사이트 언어를 바꾸면 화면만 바뀌고 리포트는 이전 언어로 남아 섞여 보이므로 리포트도 따라 바꾼다.
  // 리포트 언어만 따로 고르는 것은 그대로 할 수 있다
  useEffect(() => {
    store.getState().changeLocale(siteLocale);
  }, [store, siteLocale]);

  return <PlaygroundStoreContext value={store}>{children}</PlaygroundStoreContext>;
}

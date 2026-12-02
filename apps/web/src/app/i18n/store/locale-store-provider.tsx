import { useEffect, useState, type ReactNode } from 'react';
import { useStore } from 'zustand';
import { readLocale, saveLocale } from '../models/locale-preference';
import { createLocaleStore } from './locale-store';
import { LocaleStoreContext } from './locale-store-context';

interface LocaleStoreProviderProps {
  children: ReactNode;
}

// 헤더의 언어 전환이 모든 페이지 문장을 함께 바꿔야 해서 레이아웃에 하나만 둔다
export function LocaleStoreProvider({ children }: LocaleStoreProviderProps) {
  const [store] = useState(() => createLocaleStore(readLocale()));
  const locale = useStore(store, (state) => state.locale);

  // 화면낭독기가 문장을 그 언어 발음으로 읽도록 문서 언어도 같이 바꾼다(KWCAG 7.1.1)
  useEffect(() => {
    document.documentElement.lang = locale;
    saveLocale(locale);
  }, [locale]);

  return <LocaleStoreContext value={store}>{children}</LocaleStoreContext>;
}

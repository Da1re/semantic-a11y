import type { SiteLocale } from '../constants/site-locale';
import { useLocaleStore } from '../store/use-locale-store';

/** 화면 문장은 기능 폴더마다 { ko, en } 묶음으로 두고, 지금 언어의 묶음만 꺼내 쓴다 */
export function useMessages<T>(messages: Record<SiteLocale, T>): T {
  const locale = useLocaleStore((state) => state.locale);
  return messages[locale];
}

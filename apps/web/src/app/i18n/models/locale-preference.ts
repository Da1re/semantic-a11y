import { SITE_LOCALE, type SiteLocale } from '../constants/site-locale';

const STORAGE_KEY = 'semantic-a11y:locale';

function readSaved(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function isSiteLocale(value: string | null): value is SiteLocale {
  return value === SITE_LOCALE.KO || value === SITE_LOCALE.EN;
}

// 처음 온 사람은 브라우저 언어를 따른다. 주 사용자가 한국어라 한국어가 아니면 영어로 보여 준다
export function readLocale(): SiteLocale {
  const saved = readSaved();
  if (isSiteLocale(saved)) return saved;
  return window.navigator.language.toLowerCase().startsWith('ko') ? SITE_LOCALE.KO : SITE_LOCALE.EN;
}

export function saveLocale(locale: SiteLocale): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // 저장소가 막혀 있어도 이번 방문 동안은 고른 언어로 보인다
  }
}

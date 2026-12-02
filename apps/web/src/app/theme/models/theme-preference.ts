import { SITE_THEME, type SiteTheme } from '../constants/site-theme';

/** index.html의 첫 화면 스크립트도 같은 키를 읽는다. 바꾸면 거기도 같이 바꾼다 */
const STORAGE_KEY = 'semantic-a11y:theme';
export const SYSTEM_DARK_QUERY = '(prefers-color-scheme: dark)';

export interface ThemePreference {
  theme: SiteTheme;
  followsSystem: boolean;
}

function readSaved(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function toSystemTheme(prefersDark: boolean): SiteTheme {
  return prefersDark ? SITE_THEME.DARK : SITE_THEME.LIGHT;
}

// 직접 고른 적이 없으면 기기 설정(밝게·어둡게)을 따른다
export function readThemePreference(): ThemePreference {
  const saved = readSaved();
  if (saved === SITE_THEME.LIGHT || saved === SITE_THEME.DARK) return { theme: saved, followsSystem: false };
  return { theme: toSystemTheme(window.matchMedia(SYSTEM_DARK_QUERY).matches), followsSystem: true };
}

export function saveTheme(theme: SiteTheme): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // 저장소가 막혀 있어도 이번 방문 동안은 고른 화면으로 보인다
  }
}

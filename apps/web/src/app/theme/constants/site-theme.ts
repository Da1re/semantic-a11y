export const SITE_THEME = {
  LIGHT: 'light',
  DARK: 'dark',
} as const;
export type SiteTheme = (typeof SITE_THEME)[keyof typeof SITE_THEME];

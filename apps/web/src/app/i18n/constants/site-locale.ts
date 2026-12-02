import { REPORT_LOCALE, type ReportLocale } from '@semantic-a11y/core';

// 리포트를 이미 한·영으로 내므로 사이트 언어도 같은 값을 써서 리포트 언어와 바로 맞춘다
export const SITE_LOCALE = REPORT_LOCALE;
export type SiteLocale = ReportLocale;
export const SITE_LOCALES = Object.values(SITE_LOCALE);

/** 언어 이름은 그 언어로 적어야 해당 언어 사용자가 바로 찾는다 */
export const SITE_LOCALE_NAME: Record<SiteLocale, string> = {
  ko: '한국어',
  en: 'English',
};

export const SITE_LOCALE_SHORT: Record<SiteLocale, string> = {
  ko: 'KR',
  en: 'EN',
};

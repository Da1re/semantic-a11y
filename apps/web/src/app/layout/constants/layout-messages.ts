import type { SiteLocale } from '@/app/i18n';

export const LAYOUT_MESSAGES: Record<
  SiteLocale,
  { skip: string; home: string; nav: string; navItems: Record<'/try' | '/start' | '/how', string>; footer: string }
> = {
  ko: {
    skip: '본문 바로가기',
    home: 'semantic-a11y 처음으로',
    nav: '주요 메뉴',
    navItems: { '/try': '체험하기', '/start': '시작하기', '/how': '판정 방식' },
    footer: 'semantic-a11y · KWCAG 2.2 · WCAG 기반 접근성 의미 판정 · 샘플 페이지와 수치는 모두 가상이에요.',
  },
  en: {
    skip: 'Skip to content',
    home: 'semantic-a11y home',
    nav: 'Main menu',
    navItems: { '/try': 'Try it', '/start': 'Get started', '/how': 'How it works' },
    footer: 'semantic-a11y · Semantic accessibility checks on KWCAG 2.2 and WCAG · All sample pages and numbers are fictional.',
  },
};

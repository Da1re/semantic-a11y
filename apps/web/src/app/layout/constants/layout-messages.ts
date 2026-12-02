import type { SiteLocale } from '@/app/i18n';

interface FooterMessages {
  tagline: string;
  standard: string;
  browse: string;
  project: string;
  tryNow: string;
  command: string;
  note: string;
  newTab: string;
}

export const LAYOUT_MESSAGES: Record<
  SiteLocale,
  { skip: string; skipNav: string; home: string; nav: string; navItems: Record<'/try' | '/start' | '/how', string>; footer: FooterMessages }
> = {
  ko: {
    skip: '본문 바로가기',
    skipNav: '메뉴 바로가기',
    home: 'semantic-a11y 처음으로',
    nav: '주요 메뉴',
    navItems: { '/try': '체험하기', '/start': '시작하기', '/how': '판정 방식' },
    footer: {
      tagline: '검사기는 못 읽는 걸 읽어요.',
      standard: 'KWCAG 2.2 · WCAG 기반 접근성 의미 판정',
      browse: '둘러보기',
      project: '프로젝트',
      tryNow: '바로 써 보기',
      command: 'npx @dalre/semantic-a11y <주소>',
      note: '샘플 페이지와 수치는 모두 가상이에요.',
      newTab: '새 창으로 열림',
    },
  },
  en: {
    skip: 'Skip to content',
    skipNav: 'Skip to menu',
    home: 'semantic-a11y home',
    nav: 'Main menu',
    navItems: { '/try': 'Try it', '/start': 'Get started', '/how': 'How it works' },
    footer: {
      tagline: "We read what checkers can't.",
      standard: 'Semantic accessibility checks on KWCAG 2.2 · WCAG',
      browse: 'Explore',
      project: 'Project',
      tryNow: 'Try it now',
      command: 'npx @dalre/semantic-a11y <url>',
      note: 'All sample pages and numbers are fictional.',
      newTab: 'opens in a new tab',
    },
  },
};

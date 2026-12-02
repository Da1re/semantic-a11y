import { Outlet, ScrollRestoration } from 'react-router';
import { useMessages } from '@/app/i18n';
import { SiteFooter } from '@/app/layout/site-footer';
import { SiteHeader } from '@/app/layout/site-header';
import { LAYOUT_MESSAGES } from './constants/layout-messages';
import { ScrollTopButton } from './scroll-top-button';
import { usePageTitle } from './hooks/use-page-title';

export function LayoutShell() {
  const messages = useMessages(LAYOUT_MESSAGES);
  usePageTitle();

  return (
    <>
      <div className="flex min-h-dvh flex-col break-keep bg-paper text-ink">
        {/* Tab을 처음 누르면 보이는 바로가기. 본문과 메뉴로 바로 건너뛸 수 있다 */}
        {[
          ['#main', messages.skip],
          ['#site-nav', messages.skipNav],
        ].map(([href, label]) => (
          <a
            key={href}
            href={href}
            className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-xl focus:bg-primary focus:px-4 focus:py-2 focus:font-bold focus:text-paper"
          >
            {label}
          </a>
        ))}
        <SiteHeader />
        <main id="main" className="flex-1">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
      <ScrollTopButton />
      {/* 새 페이지로 가면 맨 위에서 시작하고, 뒤로 가기는 보던 자리로 돌아간다 */}
      <ScrollRestoration />
    </>
  );
}

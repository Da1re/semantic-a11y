import { useRef } from 'react';
import { Outlet } from 'react-router';
import { useMessages } from '@/app/i18n';
import { SiteFooter } from '@/app/layout/site-footer';
import { SiteHeader } from '@/app/layout/site-header';
import { LAYOUT_MESSAGES } from './constants/layout-messages';
import { ScrollTopButton } from './scroll-top-button';
import { usePageKeyboardScroll } from './hooks/use-page-keyboard-scroll';
import { usePageScrollRestoration } from './hooks/use-page-scroll-restoration';
import { usePageTitle } from './hooks/use-page-title';
import { PAGE_SCROLL_ID } from './models/page-scroller';

export function LayoutShell() {
  const messages = useMessages(LAYOUT_MESSAGES);
  const scrollRef = useRef<HTMLDivElement>(null);
  usePageTitle();
  usePageScrollRestoration(scrollRef);
  usePageKeyboardScroll(scrollRef);

  return (
    <>
      {/* 메뉴바는 본문 위에 떠 있고 본문 영역만 스크롤한다. 메뉴바가 본문 스크롤바의 위쪽을 덮어 메뉴바 옆에는 스크롤바가 보이지 않는다.
          인쇄할 때는 다시 펼친다 */}
      <div className="relative h-dvh overflow-hidden break-keep bg-paper text-ink print:h-auto print:overflow-visible">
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
        {/* relative: 안쪽의 절대 위치 요소가 이 영역 밖으로 새어 문서 전체가 스크롤되지 않게 이 영역을 기준으로 삼는다 */}
        <div id={PAGE_SCROLL_ID} ref={scrollRef} className="relative h-full overflow-y-auto print:h-auto print:overflow-visible">
          <div className="flex min-h-full flex-col pt-(--header-h) print:pt-0">
            <main id="main" className="flex-1">
              <Outlet />
            </main>
            <SiteFooter />
          </div>
        </div>
      </div>
      <ScrollTopButton />
    </>
  );
}

import { Outlet } from 'react-router';
import { MotionStoreProvider } from '@/app/mascot';
import { SiteFooter } from '@/app/layout/site-footer';
import { SiteHeader } from '@/app/layout/site-header';

export function RootLayout() {
  return (
    <MotionStoreProvider>
      <div className="flex min-h-dvh flex-col break-keep bg-paper text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-xl focus:bg-primary focus:px-4 focus:py-2 focus:font-bold focus:text-white"
        >
          본문 바로가기
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </MotionStoreProvider>
  );
}

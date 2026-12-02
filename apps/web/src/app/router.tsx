import { createBrowserRouter, Navigate } from 'react-router';
import { RootLayout } from '@/app/layout/root-layout';
import { HowPage } from '@/pages/how';
import { LandingPage } from '@/pages/landing';
import { PlaygroundPage, ReviewPage } from '@/pages/playground';
import { StartPage } from '@/pages/start';

// handle.title은 탭 이름이 된다. 페이지마다 제목이 달라야 해서(KWCAG 6.4.2) 경로마다 붙인다
export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: '/', element: <LandingPage /> },
      { path: '/try', element: <PlaygroundPage />, handle: { title: { ko: '체험하기', en: 'Try it' } } },
      { path: '/try/review', element: <ReviewPage />, handle: { title: { ko: '사람 확인 · 체험하기', en: 'Human review · Try it' } } },
      { path: '/start', element: <StartPage />, handle: { title: { ko: '시작하기', en: 'Get started' } } },
      { path: '/how', element: <HowPage />, handle: { title: { ko: '판정 방식', en: 'How it works' } } },
      // 예전 주소(README·공유된 링크)로 들어와도 새 주소로 보낸다
      { path: '/playground', element: <Navigate to="/try" replace /> },
      { path: '/playground/review', element: <Navigate to="/try/review" replace /> },
    ],
  },
]);

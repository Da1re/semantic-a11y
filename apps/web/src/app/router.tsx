import { createBrowserRouter } from 'react-router';
import { RootLayout } from '@/app/layout/root-layout';
import { LandingPage } from '@/pages/landing';
import { PlaygroundPage, ReviewPage } from '@/pages/playground';

// handle.title은 탭 이름이 된다. 페이지마다 제목이 달라야 해서(KWCAG 6.4.2) 경로마다 붙인다
export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: '/', element: <LandingPage /> },
      { path: '/playground', element: <PlaygroundPage />, handle: { title: '플레이그라운드' } },
      { path: '/playground/review', element: <ReviewPage />, handle: { title: '검수 대기열' } },
    ],
  },
]);

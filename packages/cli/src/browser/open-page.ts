import type { ViewportName } from '@semantic-a11y/core';
import type { Browser, Page } from 'playwright-core';
import { loginStateOf } from './login-state';

export const VIEWPORT_SIZE: Record<ViewportName, { width: number; height: number }> = {
  pc: { width: 1440, height: 900 },
  mobile: { width: 390, height: 844 },
};

export interface OpenedPage {
  page: Page;
  /** 첫 문서의 HTTP 상태. file:// 처럼 응답이 없으면 null */
  status: number | null;
  /** 네트워크가 5초 안에 잠잠해졌는지. 아니면 데이터가 덜 그려졌을 수 있다 */
  settled: boolean;
  blocked(): number;
  close(): Promise<void>;
}

export async function openPage(browser: Browser, url: string, viewport: ViewportName): Promise<OpenedPage> {
  // 페이지의 CSP가 검사 코드 주입을 막지 않게 한다. 검사 대상 페이지의 동작은 바꾸지 않는다.
  // --login으로 받은 쿠키·저장소가 있으면 검사 창마다 넣어서 로그인한 화면을 연다
  const context = await browser.newContext({ viewport: VIEWPORT_SIZE[viewport], deviceScaleFactor: 1, bypassCSP: true, storageState: loginStateOf(browser) });
  let blocked = 0;
  // 검사하다 사용자 앱의 데이터를 바꾸지 않게, 읽기 요청(GET·HEAD) 말고는 모두 막는다
  await context.route('**/*', (route) => {
    const method = route.request().method();
    if (method === 'GET' || method === 'HEAD') return route.continue();
    blocked += 1;
    return route.abort();
  });
  try {
    const page = await context.newPage();
    const response = await page.goto(url, { waitUntil: 'load', timeout: 30_000 });
    // 계속 폴링하는 앱은 네트워크가 잠잠해지지 않는다. 데이터가 그려질 시간만 짧게 기다리고, 못 채우면 그 시점 화면을 검사한다
    const settled = await page.waitForLoadState('networkidle', { timeout: 5_000 }).then(
      () => true,
      () => false,
    );
    // 네트워크가 잠잠해진 뒤에도 그리는 SPA가 있어 조금 더 기다린다
    await page.waitForTimeout(300);
    return { page, status: response?.status() ?? null, settled, blocked: () => blocked, close: () => context.close() };
  } catch (error) {
    await context.close();
    throw error;
  }
}

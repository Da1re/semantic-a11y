import type { Browser, BrowserContext } from 'playwright-core';

/** 로그인 창에서 받은 쿠키·저장소. 파일로 쓰지 않고 실행하는 동안 메모리에만 둔다 */
export type LoginState = Awaited<ReturnType<BrowserContext['storageState']>>;

// 검사 브라우저에 로그인 상태를 붙여 두면, 페이지를 여는 곳(판정·키보드 검사)이 인자를 늘리지 않고 같은 상태를 쓴다.
// 브라우저가 닫히면 같이 사라지게 WeakMap에 둔다. MCP 서버처럼 브라우저를 여러 번 띄워도 섞이지 않는다
const states = new WeakMap<Browser, LoginState>();

export function rememberLogin(browser: Browser, state: LoginState): void {
  states.set(browser, state);
}

export function loginStateOf(browser: Browser): LoginState | undefined {
  return states.get(browser);
}

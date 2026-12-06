import { createInterface } from 'node:readline/promises';
import type { Page } from 'playwright-core';
import { CliError } from '../types';
import { launchBrowser } from './launch-browser';
import type { LoginState } from './login-state';

// 사용자가 창을 닫으면 Enter를 기다리지 않고 멈춘다. 끝난 뒤 도구가 창을 닫을 때는 울리지 않게 리스너를 뗀다
async function waitForEnter(page: Page): Promise<void> {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  let onClose: () => void = () => undefined;
  const closed = new Promise<never>((_, reject) => {
    onClose = () => reject(new CliError('로그인 창이 닫혀서 점검을 멈췄습니다.'));
  });
  const answered = rl.question('열린 크롬 창에서 로그인해 주세요. 로그인한 화면이 보이면 여기서 Enter를 누릅니다(비밀번호는 이 도구를 거치지 않습니다). ');
  // 창이 먼저 닫혀 rl을 닫으면 남은 question이 뒤늦게 거절될 수 있어, 처리되지 않은 거절로 멈추지 않게 받아 둔다
  answered.catch(() => undefined);
  page.once('close', onClose);
  try {
    await Promise.race([answered, closed]);
  } finally {
    page.off('close', onClose);
    rl.close();
  }
}

// 사람이 보이는 크롬 창에서 직접 로그인하고, 도구는 그 뒤의 쿠키·저장소만 받아 검사 창에 넘긴다.
// 로그인은 POST라서 이 창에서는 요청을 막지 않는다. 검사 창은 지금처럼 GET·HEAD만 보낸다
export async function waitForLogin(url: string): Promise<LoginState> {
  if (!process.stdin.isTTY) throw new CliError('--login은 터미널에서 직접 실행할 때만 쓸 수 있습니다. 창 앞에서 로그인할 사람이 있어야 하기 때문입니다.');
  const browser = await launchBrowser({ visible: true });
  try {
    const context = await browser.newContext({ viewport: null });
    const page = await context.newPage();
    await page.goto(url, { waitUntil: 'load', timeout: 30_000 }).catch((error: unknown) => {
      throw new CliError(`로그인 창에서 주소를 열지 못했습니다: ${url}`, { cause: error });
    });
    await waitForEnter(page);
    // 토큰을 IndexedDB에 두는 로그인(Firebase 등)도 넘기려고 함께 받는다
    return await context.storageState({ indexedDB: true });
  } finally {
    await browser.close();
  }
}

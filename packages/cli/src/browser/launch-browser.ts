import { chromium, type Browser } from 'playwright-core';
import { CliError } from '../types';

export interface LaunchOptions {
  /** 화면에 창을 띄울지. --login의 로그인 창만 띄우고, 검사 창은 페이지마다 번쩍이지 않게 숨긴다 */
  visible?: boolean;
}

// 브라우저를 따로 내려받지 않게 사용자 PC에 설치된 Chrome을 쓴다
export async function launchBrowser({ visible = false }: LaunchOptions = {}): Promise<Browser> {
  try {
    return await chromium.launch({ channel: 'chrome', headless: !visible });
  } catch (error) {
    throw new CliError(
      'Chrome을 찾지 못했습니다. https://www.google.com/chrome 에서 설치하거나 `npx playwright install chrome`을 실행해 주세요.',
      { cause: error },
    );
  }
}

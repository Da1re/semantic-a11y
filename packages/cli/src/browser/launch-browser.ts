import { chromium, type Browser } from 'playwright-core';
import { CliError } from '../types';

// 브라우저를 따로 내려받지 않게 사용자 PC에 설치된 Chrome을 쓴다
export async function launchBrowser(): Promise<Browser> {
  try {
    return await chromium.launch({ channel: 'chrome', headless: true });
  } catch (error) {
    throw new CliError(
      'Chrome을 찾지 못했습니다. https://www.google.com/chrome 에서 설치하거나 `npx playwright install chrome`을 실행해 주세요.',
      { cause: error },
    );
  }
}

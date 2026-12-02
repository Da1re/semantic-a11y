import type { Browser } from 'playwright-core';
import { launchBrowser } from '../browser';
import { resolveInput, type ResolvedInput } from '../run';
import type { CliOptions } from '../types';

/** 도구 호출 하나 안에서만 브라우저와 (폴더·파일이면) 정적 서버를 연다. 판정 묶음은 모은 사실만으로 이어 가서 다시 열 필요가 없다 */
export async function withInput<T>(options: CliOptions, run: (browser: Browser, input: ResolvedInput) => Promise<T>): Promise<T> {
  const browser = await launchBrowser();
  const input = await resolveInput(options.input).catch(async (error: unknown) => {
    await browser.close();
    throw error;
  });
  try {
    return await run(browser, input);
  } finally {
    await browser.close();
    await input.close();
  }
}

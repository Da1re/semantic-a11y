import type { KeyboardDriver, ViewportName } from '@semantic-a11y/core';
import type { Browser } from 'playwright-core';
import { injectEngine, openPage } from '../browser';
import { createPlaywrightDriver } from './playwright-driver';

/** 키보드 검사 한 번이 여는 페이지의 조건 */
export interface KeyboardTarget {
  browser: Browser;
  url: string;
  viewport: ViewportName;
  exclude: string[];
}

export interface DriverPage {
  driver: KeyboardDriver;
  close(): Promise<void>;
}

export async function openDriverPage(target: KeyboardTarget): Promise<DriverPage> {
  const opened = await openPage(target.browser, target.url, target.viewport);
  try {
    await injectEngine(opened.page);
  } catch (error) {
    await opened.close();
    throw error;
  }
  return { driver: createPlaywrightDriver(opened.page, target.exclude), close: opened.close };
}

// 검사마다 페이지를 새로 연다. 앞 검사가 남긴 초점·스크롤이 다음 검사에 섞이지 않게 하려는 것이다
export async function withFreshPage<T>(target: KeyboardTarget, run: (driver: KeyboardDriver) => Promise<T>): Promise<T> {
  const page = await openDriverPage(target);
  try {
    return await run(page.driver);
  } finally {
    await page.close();
  }
}

import { createRequire } from 'node:module';
import type { Page } from 'playwright-core';

const require = createRequire(import.meta.url);

// axe는 자기가 실행된 문서만 검사할 수 있어서, axe와 검사 코드를 검사할 페이지 안에 넣는다
export async function injectEngine(page: Page): Promise<void> {
  await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
  await page.addScriptTag({ content: __PAGE_SCRIPT__ });
}

import type { KeyboardDriver, Rect } from '@semantic-a11y/core';
import type { Page } from 'playwright-core';

interface ViewportSize {
  width: number;
  height: number;
}

// 요소 + 여백을 화면 안으로 자른다. 화면 밖은 찍을 수 없다
function toClip(rect: Rect, padding: number, viewport: ViewportSize): Rect {
  const x = Math.max(0, rect.x - padding);
  const y = Math.max(0, rect.y - padding);
  const right = Math.min(viewport.width, rect.x + rect.width + padding);
  const bottom = Math.min(viewport.height, rect.y + rect.height + padding);
  return { x, y, width: right - x, height: bottom - y };
}

// 초점 전후를 같은 자리에서 비교하려고 가운데로 스크롤한 뒤 찍는다. 애니메이션·깜빡이는 커서가 차이로 잡히지 않게 끈다
async function captureRegion(page: Page, selector: string, padding: number): Promise<string | null> {
  const rect = await page.evaluate((target) => window.__sa11y.centerElement(target), selector);
  const viewport = page.viewportSize();
  if (!rect || !viewport || rect.width === 0 || rect.height === 0) return null;
  const clip = toClip(rect, padding, viewport);
  if (clip.width <= 0 || clip.height <= 0) return null;
  const png = await page.screenshot({ clip, animations: 'disabled', caret: 'hide' });
  return png.toString('base64');
}

/** 키는 Playwright가 실제로 누르고(CDP 키 입력), 스냅숏은 페이지에 주입한 core 함수가 뜬다 */
export function createPlaywrightDriver(page: Page, exclude: string[]): KeyboardDriver {
  return {
    press: (key) => page.keyboard.press(key),
    snapshotActive: () => page.evaluate((selectors) => window.__sa11y.snapshotActive(selectors), exclude),
    listTabbables: () => page.evaluate(() => window.__sa11y.listTabbables()),
    landedInTarget: (selector) => page.evaluate((target) => window.__sa11y.landedInTarget(target), selector),
    baselineStyles: (selectors) => page.evaluate((targets) => window.__sa11y.baselineStyles(targets), selectors),
    captureRegion: (selector, padding) => captureRegion(page, selector, padding),
  };
}

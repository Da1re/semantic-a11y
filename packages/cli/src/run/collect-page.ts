import type { LocalizedText, PageFacts } from '@semantic-a11y/core';
import type { Page } from 'playwright-core';
import { injectEngine, type OpenedPage } from '../browser';
import { collectLinks } from './crawl';
import { fillMissingImages } from './fill-missing-images';

interface ScopeCounts {
  excluded: number[];
  iframes: number;
}

// 리포트를 읽는 사람이 검사하지 않은 부분을 알 수 있게, 뺀 영역과 검사하지 않은 iframe 수를 센다
async function countScope(page: Page, exclude: string[]): Promise<ScopeCounts> {
  return page.evaluate((selectors) => {
    const count = (selector: string) => {
      try {
        return document.querySelectorAll(selector).length;
      } catch {
        return 0;
      }
    };
    const inExcluded = (el: Element) =>
      selectors.some((selector) => {
        try {
          return el.closest(selector) !== null;
        } catch {
          return false;
        }
      });
    const iframes = Array.from(document.querySelectorAll('iframe')).filter((frame) => !inExcluded(frame)).length;
    return { excluded: selectors.map(count), iframes };
  }, exclude);
}

function toNotes(exclude: string[], scope: ScopeCounts, blocked: number): LocalizedText[] {
  const excluded = exclude.map((selector, index) => {
    const found = scope.excluded[index] ?? 0;
    return { ko: `검사에서 뺀 영역: ${selector} (${found}곳)`, en: `Excluded from checks: ${selector} (${found} found)` };
  });
  const iframe = scope.iframes > 0 ? [{ ko: `iframe ${scope.iframes}개 안은 검사하지 않았습니다.`, en: `Did not check inside ${scope.iframes} iframe(s).` }] : [];
  const blockedNote =
    blocked > 0
      ? [{ ko: `GET이 아닌 요청 ${blocked}개를 막았습니다. 데이터가 덜 그려졌을 수 있습니다.`, en: `Blocked ${blocked} non-GET request(s). Some data may not have rendered.` }]
      : [];
  return [...excluded, ...iframe, ...blockedNote];
}

function toSettleNotes(settled: boolean): LocalizedText[] {
  if (settled) return [];
  return [{ ko: '네트워크 요청이 5초 넘게 이어져 그 시점의 화면을 검사했습니다(폴링하는 화면이면 정상).', en: 'Network requests kept going for over 5 seconds; checked the page as it was then (normal for polling screens).' }];
}

export interface CollectedPage {
  facts: PageFacts;
  /** 뺀 영역·검사하지 않은 iframe·막은 요청 메모 */
  notes: LocalizedText[];
  /** 크롤에 쓸, 렌더 뒤 페이지의 링크 */
  links: string[];
}

/** 열린 페이지에서 판정할 사실과 검사 범위 메모를 모은다. 이미지를 보는 판정(API 키·MCP)이면 캔버스로 못 읽은 이미지를 화면 캡처로 채운다 */
export async function collectPage(opened: OpenedPage, exclude: string[], withImages: boolean): Promise<CollectedPage> {
  await injectEngine(opened.page);
  const collected = await opened.page.evaluate((selectors) => window.__sa11y.collect(selectors), exclude);
  const facts = withImages ? await fillMissingImages(opened.page, collected) : collected;
  const scope = await countScope(opened.page, exclude);
  const links = await collectLinks(opened.page);
  return { facts, notes: [...toNotes(exclude, scope, opened.blocked()), ...toSettleNotes(opened.settled)], links };
}

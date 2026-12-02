import {
  analyzeFocusClip,
  analyzeFocusVisible,
  analyzeSkipLink,
  analyzeTabOrder,
  analyzeTrap,
  KEYBOARD_STEP_CAP,
  probeSkipLink,
  toKeyboardViolations,
  type KeyboardFinding,
  type LocalizedText,
  type Violation,
  type ViewportName,
} from '@semantic-a11y/core';
import type { Browser } from 'playwright-core';
import type { CliOptions } from '../types';
import { withFreshPage, type KeyboardTarget } from './driver-page';
import { walkWithFocusCheck } from './focus-walk';

const VIEWPORT_LABEL: Record<ViewportName, LocalizedText> = {
  pc: { ko: 'PC(1440×900)', en: 'PC (1440×900)' },
  mobile: { ko: '모바일(390×844)', en: 'Mobile (390×844)' },
};

interface ViewportResult {
  viewport: ViewportName;
  findings: KeyboardFinding[];
  notes: LocalizedText[];
  /** 이 화면 폭 검사가 실패했으면 그 이유 */
  failure?: string;
}

export interface KeyboardResult {
  violations: Violation[];
  notes: LocalizedText[];
  /** 끝까지 검사한 화면 폭. 하나도 없으면 리포트에 키보드 줄을 싣지 않는다(돌리지 않은 검사를 '0'으로 읽지 않게) */
  ran: ViewportName[];
  /** 어느 화면 폭이라도 실패했으면 첫 이유. 그 페이지는 '다 못 함'이다 */
  failure?: string;
}

async function checkViewport(target: KeyboardTarget): Promise<ViewportResult> {
  const probe = await withFreshPage(target, (driver) => probeSkipLink(driver, target.viewport));
  const { walk, unchangedOnScreen, baselines } = await walkWithFocusCheck(target);
  const findings = [
    ...analyzeSkipLink(probe),
    ...analyzeTabOrder(walk),
    ...analyzeTrap(walk),
    ...analyzeFocusVisible(walk, unchangedOnScreen),
    ...analyzeFocusClip(walk, baselines),
  ];
  const label = VIEWPORT_LABEL[target.viewport];
  const notes = walk.truncated
    ? [{ ko: `${label.ko} 화면에서 Tab을 ${KEYBOARD_STEP_CAP}번 눌러도 끝까지 돌지 못했습니다.`, en: `On ${label.en}, ${KEYBOARD_STEP_CAP} Tab presses did not reach the end.` }]
    : [];
  return { viewport: target.viewport, findings, notes };
}

// 한 화면 폭에서 실패해도(다시 연 페이지가 멈춤 등) 다른 화면 폭 결과와 이미 낸 규칙·AI 결과는 버리지 않는다
function checkViewportSafely(target: KeyboardTarget): Promise<ViewportResult> {
  return checkViewport(target).catch((error: unknown) => {
    const label = VIEWPORT_LABEL[target.viewport];
    const detail = error instanceof Error ? (error.message.split('\n')[0] ?? error.message) : String(error);
    const failure = `키보드 검사 못 함(${label.ko}): ${detail}`;
    return { viewport: target.viewport, findings: [], notes: [{ ko: failure, en: `Keyboard checks failed (${label.en}): ${detail}` }], failure };
  });
}

function toScopeNotes(viewports: readonly ViewportName[]): LocalizedText[] {
  if (viewports.length === 0) return [];
  return [
    {
      ko: `키보드 검사: ${viewports.map((v) => VIEWPORT_LABEL[v].ko).join(', ')}`,
      en: `Keyboard checks: ${viewports.map((v) => VIEWPORT_LABEL[v].en).join(', ')}`,
    },
  ];
}

/** 화면 폭마다 진짜로 Tab·Enter를 눌러 보고, 결과를 위반으로 바꾼다 */
export async function runKeyboardChecks(browser: Browser, url: string, options: CliOptions, sourceKey: string): Promise<KeyboardResult> {
  const results: ViewportResult[] = [];
  for (const viewport of options.viewports) results.push(await checkViewportSafely({ browser, url, viewport, exclude: options.exclude }));
  const ran = results.filter((result) => result.failure === undefined).map((result) => result.viewport);
  return {
    violations: toKeyboardViolations(results.flatMap((r) => r.findings), sourceKey, ran),
    notes: [...toScopeNotes(ran), ...results.flatMap((r) => r.notes)],
    ran,
    failure: results.find((result) => result.failure !== undefined)?.failure,
  };
}

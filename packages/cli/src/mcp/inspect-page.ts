import { createDisconnectedJudge, createFactsLookup, judgeFacts, toSourceKey, type AuditReport, type AuditSource, type LocalizedText, type PageFacts, type Violation } from '@semantic-a11y/core';
import type { Browser } from 'playwright-core';
import { openPage, type OpenedPage } from '../browser';
import { runKeyboardChecks } from '../keyboard';
import { collectPage, type CollectedPage } from '../run';
import { CliError, type CliOptions } from '../types';
import { withInput } from './with-input';

export interface InspectedPage {
  url: string;
  facts: PageFacts;
  /** AI 없이 규칙 위반만 넣은 리포트. 판정 전에 보여 줄 요약에 쓴다 */
  ruleReport: AuditReport;
  keyboard: Violation[] | null;
  notes: LocalizedText[];
}

function collectOpened(opened: OpenedPage, url: string, exclude: string[]): Promise<CollectedPage> {
  if (opened.status !== null && opened.status >= 400) throw new CliError(`페이지를 열지 못했습니다(HTTP ${opened.status}): ${url}`);
  // 코딩 AI가 이미지를 보고 판정하게 캔버스로 못 읽은 이미지도 화면 캡처로 채운다
  return collectPage(opened, exclude, true);
}

async function collectOnce(browser: Browser, url: string, exclude: string[]): Promise<CollectedPage> {
  const opened = await openPage(browser, url, 'pc');
  try {
    return await collectOpened(opened, url, exclude);
  } finally {
    await opened.close();
  }
}

/** 페이지 하나에서 판정할 사실을 모으고 규칙·키보드 결과를 낸다. AI 판정은 코딩 AI가 묶음으로 따로 한다 */
export function inspectPage(options: CliOptions): Promise<InspectedPage> {
  return withInput(options, async (browser, input) => {
    const url = input.startUrl;
    const source: AuditSource = { kind: 'url', url };
    const page = await collectOnce(browser, url, options.exclude);
    const ruleReport = await judgeFacts(page.facts, createDisconnectedJudge(), createFactsLookup(page.facts), source);
    const keyboard = options.keyboard ? await runKeyboardChecks(browser, url, options, toSourceKey(source)) : null;
    // 한 화면 폭도 못 돌았으면 키보드를 '안 함'으로 두고 실패 이유는 메모로 남긴다
    const violations = keyboard !== null && keyboard.ran.length > 0 ? keyboard.violations : null;
    return { url, facts: page.facts, ruleReport, keyboard: violations, notes: [...page.notes, ...(keyboard?.notes ?? [])] };
  });
}

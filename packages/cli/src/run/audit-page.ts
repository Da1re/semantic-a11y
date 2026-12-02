import { toSourceKey, withExtraViolations, type AuditReport, type LocalizedText } from '@semantic-a11y/core';
import { openPage, type OpenedPage } from '../browser';
import { runKeyboardChecks } from '../keyboard';
import type { PageResult, RunContext } from '../types';
import { collectPage } from './collect-page';
import { judgeOrFallback } from './judge-page';

export interface PageVisit {
  result: PageResult;
  /** 크롤에 쓸, 렌더 뒤 페이지의 링크 */
  links: string[];
}

export interface VisitOptions {
  /** 시작 주소·--pages로 직접 준 주소인지. 크롤로 찾은 링크의 HTTP 오류는 건너뛰기만 한다 */
  explicit: boolean;
}

// 페이지를 여는 단계에서 실패했는지에 따라 앞말을 고른다. 모두 '접속 실패'로 쓰면 원인을 잘못 짚게 한다
function toErrorText(error: unknown): string {
  const detail = error instanceof Error ? (error.message.split('\n')[0] ?? error.message) : String(error);
  const stage = detail.startsWith('page.goto') ? '접속 실패' : '검사 실패';
  return `${stage}: ${detail}`;
}

function withNotes(report: AuditReport, notes: LocalizedText[]): AuditReport {
  if (notes.length === 0) return report;
  return { ...report, notes: [...(report.notes ?? []), ...notes] };
}

function httpFailure(url: string, status: number, visit: VisitOptions): PageVisit {
  const text = `HTTP ${status}`;
  const result: PageResult = visit.explicit ? { url, error: text, incomplete: true } : { url, skipped: text, incomplete: false };
  return { result, links: [] };
}

async function collectAndJudge(opened: OpenedPage, url: string, context: RunContext, visit: VisitOptions): Promise<PageVisit> {
  const { options } = context;
  if (opened.status !== null && opened.status >= 400) return httpFailure(url, opened.status, visit);
  const page = await collectPage(opened, options.exclude, options.judge === 'api');
  const judged = await judgeOrFallback(page.facts, context.judge, url);
  const result: PageResult = { url, report: withNotes(judged.report, page.notes), error: judged.error, incomplete: judged.error !== undefined };
  return { result, links: page.links };
}

// axe·AI 판정은 PC 화면에서 한 번만 한다. 화면 폭마다 돌리면 AI 비용이 두 배가 된다
async function auditOpened(url: string, context: RunContext, visit: VisitOptions): Promise<PageVisit> {
  const opened = await openPage(context.browser, url, 'pc');
  try {
    return await collectAndJudge(opened, url, context, visit);
  } finally {
    await opened.close();
  }
}

// 키보드 검사는 화면 폭마다 페이지를 새로 열어서 하므로, 판정이 끝난 뒤 따로 돌려 리포트에 더한다.
// 실패한 화면 폭이 있으면 이미 낸 결과는 남기고 이유를 보이며 '다 못 함'으로 센다
async function withKeyboard(visit: PageVisit, context: RunContext): Promise<PageVisit> {
  const { report } = visit.result;
  if (!context.options.keyboard || !report) return visit;
  const keyboard = await runKeyboardChecks(context.browser, visit.result.url, context.options, toSourceKey(report.source));
  // 한 화면 폭도 못 돌았으면 '키보드 위반 0'으로 싣지 않고 메모만 남긴다
  const next = keyboard.ran.length > 0 ? withExtraViolations(report, keyboard.violations, keyboard.notes) : withNotes(report, keyboard.notes);
  const result: PageResult = { ...visit.result, report: next, error: visit.result.error ?? keyboard.failure, incomplete: visit.result.incomplete || keyboard.failure !== undefined };
  return { ...visit, result };
}

export async function auditPage(context: RunContext, url: string, visit: VisitOptions): Promise<PageVisit> {
  try {
    return await withKeyboard(await auditOpened(url, context, visit), context);
  } catch (error) {
    return { result: { url, error: toErrorText(error), incomplete: true }, links: [] };
  }
}

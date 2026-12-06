import type { AuditReport, Judge, ReportLocale, ViewportName } from '@semantic-a11y/core';
import type { Browser } from 'playwright-core';

export interface CliOptions {
  input: string;
  pages: string[];
  maxPages: number;
  viewports: ViewportName[];
  keyboard: boolean;
  exclude: string[];
  judge: 'none' | 'api';
  model: string;
  maxCandidates: number;
  strict: boolean;
  locale: ReportLocale;
  outDir: string;
  /** 디자인 PDF 보고서(report.pdf)도 쓸지 */
  pdf: boolean;
  /** 검사 전에 보이는 크롬 창을 띄워 사람이 직접 로그인할지. 비밀번호는 도구를 거치지 않는다 */
  login: boolean;
  expect?: string;
}

/** 실행 한 번이 페이지마다 함께 쓰는 것. 판정기는 키가 거절되면 남은 페이지를 멈추는 상태를 가진다 */
export interface RunContext {
  browser: Browser;
  options: CliOptions;
  judge: Judge;
}

export type ParsedArgs = { command: 'check'; options: CliOptions } | { command: 'mcp' } | { command: 'help' };

/** 페이지 하나의 결과. 접속 실패·건너뜀도 남겨야 "다 검사했다"고 잘못 읽히지 않는다 */
export interface PageResult {
  url: string;
  report?: AuditReport;
  /** 검사하지 못한 이유(접속 실패, HTTP 오류 등). 리포트가 있으면 일부만 못 한 것(AI 판정 실패 등) */
  error?: string;
  /** 크롤로 찾은 링크라 실패해도 '다 못 함'으로 치지 않고 건너뛴 이유 */
  skipped?: string;
  /** 요청한 검사를 다 하지 못했으면 true. 종료 코드 2의 근거 */
  incomplete: boolean;
}

/** 사용자에게 그대로 보여 줄 한국어 오류. 종료 코드 2로 끝난다 */
export class CliError extends Error {
  readonly exitCode = 2;
  name = 'CliError';
}

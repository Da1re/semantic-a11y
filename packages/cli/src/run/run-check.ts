import { readFile } from 'node:fs/promises';
import { basename, join, resolve } from 'node:path';
import type { ExpectedLabel, ReportLocale } from '@semantic-a11y/core';
import type { Browser } from 'playwright-core';
import { launchBrowser, rememberLogin, waitForLogin } from '../browser';
import { printAccuracy, printSummary, toExitCode, writePdfReport, writeReports } from '../output';
import { CliError, type CliOptions, type PageResult } from '../types';
import { createCliJudge } from './create-cli-judge';
import { resolveInput } from './resolve-input';
import { runSite } from './run-site';

async function readExpected(path: string): Promise<ExpectedLabel[]> {
  const parsed: unknown = JSON.parse(await readFile(path, 'utf8'));
  if (!Array.isArray(parsed)) throw new CliError(`정답표는 JSON 배열이어야 합니다: ${path}`);
  return parsed as ExpectedLabel[];
}

// 로컬 폴더·파일은 임시 서버(127.0.0.1:포트)로 열어서, 보고서에는 그 주소 대신 이름·경로를 쓴다
function toPdfNames(options: CliOptions, results: PageResult[]) {
  const local = !/^https?:\/\//.test(options.input);
  const labelOf = (url: string) => (local ? new URL(url).pathname : url);
  const site = local ? basename(resolve(options.input)) : new URL(options.input).host;
  const only = results.length === 1 ? results[0] : undefined;
  return { labelOf, title: only && !local ? only.url : site };
}

// PDF는 덤이라 만들다 실패해도 점검 결과(종료 코드)는 그대로 두고 알리기만 한다
async function writePdf(browser: Browser, results: PageResult[], options: CliOptions, runDir: string, generatedAt: Date) {
  if (!options.pdf) return undefined;
  const dirs = [runDir, join(options.outDir, 'latest')];
  return writePdfReport(browser, results, { dirs, locale: options.locale, generatedAt, ...toPdfNames(options, results) })
    .then((written) => (written ? ('written' as const) : undefined))
    .catch(() => 'failed' as const);
}

// CI 로그나 코딩 AI가 읽는 출력에는 볼 사람이 없어서, 사람이 터미널에서 직접 돌렸을 때만 의견 창구를 알린다
function printFeedback(locale: ReportLocale): void {
  if (!process.stdout.isTTY || process.env.CI) return;
  const ask = locale === 'ko' ? '결과가 이상하거나 불편했나요? 알려 주세요' : 'Results look wrong, or something got in your way? Let me know';
  process.stdout.write(`\n${ask}: https://github.com/Da1re/semantic-a11y/issues/new/choose\n`);
}

async function report(browser: Browser, results: PageResult[], options: CliOptions): Promise<0 | 1 | 2> {
  const generatedAt = new Date();
  const runDir = await writeReports(results, { outDir: options.outDir, locale: options.locale, generatedAt });
  const pdf = await writePdf(browser, results, options, runDir, generatedAt);
  process.stdout.write(printSummary(results, options.locale, runDir, pdf));
  if (options.expect) process.stdout.write(printAccuracy(results, await readExpected(options.expect)));
  printFeedback(options.locale);
  return toExitCode(results, options.strict);
}

// 로그인 창은 검사 브라우저와 따로 띄운다. 검사 창까지 화면에 뜨면 페이지마다 창이 번쩍인다
async function prepareLogin(browser: Browser, startUrl: string, login: boolean): Promise<void> {
  if (!login) return;
  rememberLogin(browser, await waitForLogin(startUrl));
}

export async function runCheck(options: CliOptions): Promise<0 | 1 | 2> {
  const browser = await launchBrowser();
  const input = await resolveInput(options.input).catch(async (error: unknown) => {
    await browser.close();
    throw error;
  });
  try {
    await prepareLogin(browser, input.startUrl, options.login);
    const results = await runSite({ browser, options, judge: createCliJudge(options) }, input);
    return await report(browser, results, options);
  } finally {
    await browser.close();
    await input.close();
  }
}

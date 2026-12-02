import { readFile } from 'node:fs/promises';
import type { ExpectedLabel } from '@semantic-a11y/core';
import { launchBrowser } from '../browser';
import { printAccuracy, printSummary, toExitCode, writeReports } from '../output';
import { CliError, type CliOptions, type PageResult } from '../types';
import { createCliJudge } from './create-cli-judge';
import { resolveInput } from './resolve-input';
import { runSite } from './run-site';

async function readExpected(path: string): Promise<ExpectedLabel[]> {
  const parsed: unknown = JSON.parse(await readFile(path, 'utf8'));
  if (!Array.isArray(parsed)) throw new CliError(`정답표는 JSON 배열이어야 합니다: ${path}`);
  return parsed as ExpectedLabel[];
}

async function report(results: PageResult[], options: CliOptions): Promise<0 | 1 | 2> {
  const runDir = await writeReports(results, { outDir: options.outDir, locale: options.locale, generatedAt: new Date() });
  process.stdout.write(printSummary(results, options.locale, runDir));
  if (options.expect) process.stdout.write(printAccuracy(results, await readExpected(options.expect)));
  return toExitCode(results, options.strict);
}

export async function runCheck(options: CliOptions): Promise<0 | 1 | 2> {
  const browser = await launchBrowser();
  const input = await resolveInput(options.input).catch(async (error: unknown) => {
    await browser.close();
    throw error;
  });
  try {
    const results = await runSite({ browser, options, judge: createCliJudge(options) }, input);
    return await report(results, options);
  } finally {
    await browser.close();
    await input.close();
  }
}

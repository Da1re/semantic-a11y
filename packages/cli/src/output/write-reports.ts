import { existsSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { ReportLocale } from '@semantic-a11y/core';
import type { PageResult } from '../types';
import { toSiteJson, toSiteMarkdown } from './site-report';

interface WriteOptions {
  outDir: string;
  locale: ReportLocale;
  generatedAt: Date;
}

function toStamp(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  const day = `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}`;
  return `${day}-${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}`;
}

/** 사용자 레포에 리포트·점검 기록이 커밋되지 않게 폴더 스스로 git에서 빠지게 한다. 사용자가 둔 파일은 덮어쓰지 않는다 */
export async function ensureSelfIgnore(outDir: string): Promise<void> {
  const ignore = join(outDir, '.gitignore');
  if (existsSync(ignore)) return;
  await mkdir(outDir, { recursive: true });
  await writeFile(ignore, '*\n');
}

/** 이번 실행 폴더와 latest 폴더에 같은 리포트를 쓰고, 이번 실행 폴더 경로를 돌려준다 */
export async function writeReports(results: PageResult[], { outDir, locale, generatedAt }: WriteOptions): Promise<string> {
  const runDir = join(outDir, toStamp(generatedAt));
  const latestDir = join(outDir, 'latest');
  await Promise.all([mkdir(runDir, { recursive: true }), mkdir(latestDir, { recursive: true })]);
  await ensureSelfIgnore(outDir);
  const markdown = toSiteMarkdown(results, locale, generatedAt);
  const json = toSiteJson(results, generatedAt);
  await Promise.all(
    [runDir, latestDir].flatMap((dir) => [writeFile(join(dir, 'report.md'), markdown), writeFile(join(dir, 'report.json'), json)]),
  );
  return runDir;
}

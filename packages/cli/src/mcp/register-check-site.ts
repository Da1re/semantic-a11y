import { resolve } from 'node:path';
import type { McpServer } from '@modelcontextprotocol/server';
import { createDisconnectedJudge } from '@semantic-a11y/core';
import * as z from 'zod/v4';
import { defaultOptions } from '../args';
import { printSummary, writeReports } from '../output';
import { runSite } from '../run';
import { errorResult, textResult, type ToolResult } from './tool-result';
import { withInput } from './with-input';

const CheckSiteInput = z.object({
  url: z.string().describe('시작 주소(같은 사이트 링크를 따라간다) 또는 빌드 폴더 경로'),
  maxPages: z.number().int().min(1).optional().describe('검사할 페이지 수 상한. 기본 20'),
  exclude: z.array(z.string()).optional().describe('검사에서 뺄 영역의 CSS 선택자'),
});

type CheckSiteInput = z.infer<typeof CheckSiteInput>;

async function handleCheckSite(input: CheckSiteInput): Promise<ToolResult> {
  const base = defaultOptions(input.url);
  const options = { ...base, maxPages: input.maxPages ?? base.maxPages, exclude: input.exclude ?? base.exclude };
  const results = await withInput(options, (browser, start) => runSite({ browser, options, judge: createDisconnectedJudge() }, start));
  const runDir = resolve(await writeReports(results, { outDir: options.outDir, locale: options.locale, generatedAt: new Date() }));
  return textResult(`${printSummary(results, options.locale, runDir)}\nAI 판정은 페이지마다 check_page로 합니다.`);
}

export function registerCheckSite(server: McpServer): void {
  server.registerTool(
    'check_site',
    {
      title: '사이트 전체 점검(규칙·키보드)',
      description: '같은 사이트 링크를 따라가며 여러 페이지를 axe-core 규칙과 키보드 실측으로 점검하고 페이지별 요약과 리포트 경로를 돌려준다. AI 판정은 하지 않는다.',
      inputSchema: CheckSiteInput,
    },
    (input) => handleCheckSite(input).catch(errorResult),
  );
}

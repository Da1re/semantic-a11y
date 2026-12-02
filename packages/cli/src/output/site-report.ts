import { toMarkdown, toReportDocument, toReportJson, type ReportContext, type ReportLocale } from '@semantic-a11y/core';
import type { PageResult } from '../types';
import { toPageCounts } from './page-counts';

const TEXT = {
  ko: {
    title: 'semantic-a11y 점검 리포트',
    fixNote: '수정 코드는 브라우저에 그려진 HTML 기준의 제안입니다. 소스(JSX 등)에 옮기는 일은 사람이나 코딩 AI(MCP)가 합니다.',
    header: '| 페이지 | 규칙 | AI | 키보드 | 확인 필요 | 상태 |',
    done: '검사함', notConnected: '미연결', notRun: '안 함',
  },
  en: {
    title: 'semantic-a11y site report',
    fixNote: 'Fixes are suggestions against the HTML the browser rendered. Moving them into source (JSX etc.) is done by a person or a coding AI (MCP).',
    header: '| Page | Rule | AI | Keyboard | Needs review | Status |',
    done: 'Checked', notConnected: 'Not connected', notRun: 'Not run',
  },
} as const;

export function toReportContext(url: string, locale: ReportLocale, generatedAt: Date): ReportContext {
  return { locale, generatedAt, rejected: new Set(), targetLabel: url };
}

function toRow(result: PageResult, locale: ReportLocale): string {
  const text = TEXT[locale];
  if (!result.report) return `| ${result.url} | - | - | - | - | ${result.error ?? result.skipped ?? ''} |`;
  const counts = toPageCounts(result.report);
  const ai = counts.ai ?? text.notConnected;
  const keyboard = counts.keyboard ?? text.notRun;
  return `| ${result.url} | ${counts.rule} | ${ai} | ${keyboard} | ${counts.review} | ${result.error ?? text.done} |`;
}

// 페이지마다 웹과 같은 리포트 문서를 쓰고, 한 파일 안에서 제목 단계가 겹치지 않게 한 단계씩 내린다
function toPageSection(result: PageResult, locale: ReportLocale, generatedAt: Date): string[] {
  if (!result.report) return [];
  const markdown = toMarkdown(toReportDocument(result.report, toReportContext(result.url, locale, generatedAt)));
  return [markdown.replace(/^(#{1,5}) /gm, '#$1 ')];
}

export function toSiteMarkdown(results: PageResult[], locale: ReportLocale, generatedAt: Date): string {
  const text = TEXT[locale];
  const table = [text.header, '| --- | ---: | ---: | ---: | ---: | --- |', ...results.map((result) => toRow(result, locale))].join('\n');
  return [`# ${text.title}`, `> ${text.fixNote}`, table, ...results.flatMap((r) => toPageSection(r, locale, generatedAt))].join('\n\n');
}

function toPageJson(result: PageResult, generatedAt: Date): unknown {
  if (!result.report) return { url: result.url, error: result.error ?? null, skipped: result.skipped ?? null };
  return JSON.parse(toReportJson(result.report, toReportContext(result.url, 'ko', generatedAt)));
}

export function toSiteJson(results: PageResult[], generatedAt: Date): string {
  const pages = results.map((result) => toPageJson(result, generatedAt));
  return JSON.stringify({ tool: 'semantic-a11y', generatedAt: generatedAt.toISOString(), pages }, null, 2);
}

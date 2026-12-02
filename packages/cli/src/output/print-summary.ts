import { toViolationTitle, type ReportLocale } from '@semantic-a11y/core';
import type { PageResult } from '../types';
import { toPageCounts } from './page-counts';

const TEXT = {
  ko: { violations: '위반', review: '확인 필요', rule: '규칙', ai: 'AI', keyboard: '키보드', notConnected: '미연결', notRun: '안 함', failed: '검사 못 함', skipped: '건너뜀', report: '리포트', pdf: 'PDF', pdfFailed: 'PDF 보고서를 만들지 못했어요' },
  en: { violations: 'Violations', review: 'Needs review', rule: 'Rule', ai: 'AI', keyboard: 'Keyboard', notConnected: 'not connected', notRun: 'not run', failed: 'Not checked', skipped: 'Skipped', report: 'Report', pdf: 'PDF', pdfFailed: "Couldn't create the PDF report" },
} as const;

// 색을 쓰지 않아도 뜻이 전해지게 기호와 글자를 함께 쓴다
function toUncheckedLine(result: PageResult, locale: ReportLocale): string[] {
  const text = TEXT[locale];
  const mark = result.skipped ? '–' : '✖';
  const label = result.skipped ? text.skipped : text.failed;
  return [`${mark} ${label}: ${result.error ?? result.skipped ?? ''}  ${result.url}`];
}

function toPageLines(result: PageResult, locale: ReportLocale): string[] {
  if (!result.report) return toUncheckedLine(result, locale);
  const text = TEXT[locale];
  const counts = toPageCounts(result.report);
  const mark = counts.confirmed > 0 ? '✖' : '✔';
  const ai = counts.ai ?? text.notConnected;
  const keyboard = counts.keyboard ?? text.notRun;
  const head = `${mark} ${text.violations} ${counts.confirmed} · △ ${text.review} ${counts.review} · ${text.rule} ${counts.rule} / ${text.ai} ${ai} / ${text.keyboard} ${keyboard}  ${result.url}`;
  const top = result.report.violations
    .filter((v) => !v.needsReview)
    // 터미널에는 확정 위반 앞 5건만 보이고 전체는 리포트 파일로 보낸다
    .slice(0, 5)
    .map((v) => `    - ${toViolationTitle(v, locale)} · ${v.selector}`);
  // 리포트는 있지만 일부(AI 판정 등)를 못 한 페이지는 이유를 바로 보여 준다
  const warning = result.error ? [`    ! ${result.error}`] : [];
  return [head, ...warning, ...top];
}

/** pdf: 디자인 PDF를 썼으면 'written', 만들려다 실패했으면 'failed', 끈 경우(--no-pdf·MCP)는 넘기지 않는다 */
export function printSummary(results: PageResult[], locale: ReportLocale, runDir: string, pdf?: 'written' | 'failed'): string {
  const text = TEXT[locale];
  const lines = results.flatMap((result) => toPageLines(result, locale));
  const pdfLines: Record<'written' | 'failed', string[]> = { written: [`${text.pdf}: ${runDir}/report.pdf`], failed: [`! ${text.pdfFailed}`] };
  const pdfLine = pdf ? pdfLines[pdf] : [];
  return [...lines, '', `${text.report}: ${runDir}/report.md`, ...pdfLine, ''].join('\n');
}

import { toReportDocument, type AuditReport, type ReportContext } from '@semantic-a11y/core';
import pretendardCss from '@/fonts/pretendard.css?raw';
import { toAppendixHtml, toCardsHtml } from './print-report-cards';
import { toCoverHtml } from './print-report-cover';
import { esc } from './print-report-parts';
import styleCss from './print-report.css?raw';
import { toSummaryHtml } from './print-report-summary';
import { toPrintItems } from './to-print-items';

const JUDGE_LABEL = { ko: '판정', en: 'Judgement' } as const;

// @page 바닥글은 CSS 문자열이라 따옴표·역슬래시를 막는다
function toCssString(text: string): string {
  return `"${text.replace(/["\\]/g, '\\$&').replace(/\s+/g, ' ')}"`;
}

// 인쇄 창은 blob 주소라 /fonts/… 같은 상대 주소를 풀 수 없어서 앱 주소를 붙인다
function toStyle(origin: string, footer: string): string {
  const fonts = pretendardCss.replaceAll('url(/fonts/', `url(${origin}/fonts/`);
  return fonts + styleCss.replaceAll('__ORIGIN__', origin).replace('__FOOTER__', toCssString(footer));
}

/** 친구들이 주는 PDF 보고서. 브라우저 인쇄로 저장하면 글자가 남는 PDF가 되어 화면낭독기로도 읽힌다 */
export function toReportPrintHtml(report: AuditReport, context: ReportContext, origin: string): string {
  const { locale, targetLabel } = context;
  const doc = toReportDocument(report, context);
  const items = toPrintItems(report, context);
  const date = context.generatedAt.toLocaleDateString(locale === 'ko' ? 'ko-KR' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  const metaLine = [...(context.extraMeta ?? []).map((row) => row.value), date].join(' · ');
  // 판정 줄은 core 리포트 문서가 만든 그대로 쓴다(모델 이름·mock 여부가 들어 있다)
  const judgeRow = doc.meta.find((row) => row.label === JUDGE_LABEL[locale]);
  const judgeLine = judgeRow ? `${judgeRow.label}: ${judgeRow.value}` : '';
  const body = [
    toCoverHtml(items, { target: targetLabel, metaLine, judgeLine }, locale),
    `<div class="flow">${toSummaryHtml(report, items, locale)}${toCardsHtml(items, locale)}${toAppendixHtml(items, locale)}</div>`,
  ].join('');
  return `<!doctype html>
<html lang="${locale}">
<head>
<meta charset="utf-8">
<title>${esc(`${targetLabel} · ${doc.title}`)}</title>
<style>${toStyle(origin, `semantic-a11y · ${targetLabel}`)}</style>
</head>
<body>
${body}
<script>addEventListener('load', () => document.fonts.ready.then(() => setTimeout(() => print(), 200)));</script>
</body>
</html>`;
}

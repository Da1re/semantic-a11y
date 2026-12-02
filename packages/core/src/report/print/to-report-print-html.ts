import { toReportDocument } from '../report-document';
import { toAppendixHtml, toCardsHtml } from './print-report-cards';
import { toCoverHtml } from './print-report-cover';
import { esc } from './print-report-parts';
import { PRINT_STYLE } from './print-report-style';
import { toSummaryHtml } from './print-report-summary';
import { PRINT_TEXT } from './print-report-text';
import { bySeverity, toPrintItems, type PrintReportPage } from './to-print-items';

export type { PrintReportPage } from './to-print-items';

export interface PrintReportOptions {
  /** 표지 제목. 웹은 샘플·대상 이름, CLI는 점검한 주소나 사이트 */
  title: string;
  /** 글꼴 CSS(@font-face 등). 웹은 앱의 글꼴 파일, CLI는 배포 사이트·CDN 주소를 넣는다. 못 받으면 기본 글꼴로 보인다 */
  fontCss: string;
  /** 문서를 열자마자 인쇄 창을 띄울지(웹의 PDF 내보내기) */
  autoPrint: boolean;
}

const JUDGE_LABEL = { ko: '판정', en: 'Judgement' } as const;

/** HS활공굴림(제목 글꼴) @font-face. baseUrl 아래 /fonts/에 글꼴 파일이 있어야 한다 */
export function toHsFontFace(baseUrl: string): string {
  return `@font-face { font-family: 'HS'; src: url('${baseUrl}/fonts/hs-hwalgong-gulim-medium.otf') format('opentype'); font-weight: 500; }`;
}

// @page 바닥글은 CSS 문자열이라 따옴표·역슬래시를 막는다
function toCssString(text: string): string {
  return `"${text.replace(/["\\]/g, '\\$&').replace(/\s+/g, ' ')}"`;
}

function toCoverMeta(pages: PrintReportPage[]): { metaLine: string; judgeLine: string } {
  const head = pages[0];
  if (!head) return { metaLine: '', judgeLine: '' };
  const { locale, generatedAt, extraMeta } = head.context;
  const date = generatedAt.toLocaleDateString(locale === 'ko' ? 'ko-KR' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  const pageCount = pages.length > 1 ? [PRINT_TEXT[locale].pages(pages.length)] : [];
  // 판정 줄은 리포트 문서가 만든 그대로 쓴다(모델 이름·mock 여부가 들어 있다)
  const judgeRow = toReportDocument(head.report, head.context).meta.find((row) => row.label === JUDGE_LABEL[locale]);
  return {
    metaLine: [...(extraMeta ?? []).map((row) => row.value), ...pageCount, date].join(' · '),
    judgeLine: judgeRow ? `${judgeRow.label}: ${judgeRow.value}` : '',
  };
}

/**
 * 친구들이 주는 PDF 보고서(표지 · 한눈에 보기 · 위반 하나씩 · 부록). 웹은 인쇄 창으로, CLI는 브라우저 PDF로 저장한다.
 * 글자가 그림이 아닌 진짜 글자로 남는다
 */
export function toReportPrintHtml(pages: PrintReportPage[], { title, fontCss, autoPrint }: PrintReportOptions): string {
  const locale = pages[0]?.context.locale ?? 'ko';
  const groups = pages.map((page) => ({ page: page.context.targetLabel, items: toPrintItems(page) }));
  const items = groups.flatMap((group) => group.items).sort(bySeverity);
  const body = [
    toCoverHtml(items, { target: title, ...toCoverMeta(pages) }, locale),
    `<div class="flow">${toSummaryHtml(pages, items, locale)}${toCardsHtml(groups, locale)}${toAppendixHtml(items, locale)}</div>`,
  ].join('');
  const printScript = autoPrint ? "<script>addEventListener('load', () => document.fonts.ready.then(() => setTimeout(() => print(), 200)));</script>" : '';
  const docTitle = locale === 'ko' ? `${title} · 접근성 점검 리포트` : `${title} · Accessibility report`;
  return `<!doctype html>
<html lang="${locale}">
<head>
<meta charset="utf-8">
<title>${esc(docTitle)}</title>
<style>${fontCss}
${PRINT_STYLE.replace('__FOOTER__', toCssString(`semantic-a11y · ${title}`))}</style>
</head>
<body>
${body}
${printScript}
</body>
</html>`;
}

import { toHsFontFace, toReportPrintHtml, type AuditReport, type ReportContext } from '@semantic-a11y/core';
import pretendardCss from '@/fonts/pretendard.css?raw';

// 인쇄 창은 blob 주소라 /fonts/… 같은 상대 주소를 풀 수 없어서 앱 주소를 붙인다
export function toWebReportPrintHtml(report: AuditReport, context: ReportContext, origin: string): string {
  const fontCss = pretendardCss.replaceAll('url(/fonts/', `url(${origin}/fonts/`) + toHsFontFace(origin);
  return toReportPrintHtml([{ report, context }], { title: context.targetLabel, fontCss, autoPrint: true });
}

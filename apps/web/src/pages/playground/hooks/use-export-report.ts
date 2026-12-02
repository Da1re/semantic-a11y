import { useState } from 'react';
import { toMarkdown, toReportDocument, toReportJson, toSourceKey, type ReportContext } from '@semantic-a11y/core';
import type { AuditReport, AuditSource } from '@semantic-a11y/core';

import { toWebReportContext } from '../models/report-context';
import { toRejectedSet } from '../models/review-decision';

import { usePlaygroundStore } from '../store/use-playground-store';
import { useReviewStore } from '../store/use-review-store';
import { useCurrentAudit } from './use-current-audit';

/** 화면이 언어별 문장으로 바꾼다. 리포트 언어와 화면 언어가 다를 수 있어서 여기서는 문장을 만들지 않는다 */
export type ExportStatus = 'idle' | 'json' | 'markdown' | 'print-opened' | 'popup-blocked';

type ExportRun = (report: AuditReport, context: ReportContext, fileStem: string) => ExportStatus;

function toFileStem(source: AuditSource, view: string): string {
  // 파일 이름에 쓸 수 없는 글자(출처 키의 ':' 등)를 하이픈으로 바꾼다. 샘플은 지금처럼 id만 쓴다
  const target = source.kind === 'sample' ? source.sampleId : toSourceKey(source).replace(/[^a-zA-Z0-9-]+/g, '-');
  return `semantic-a11y-${target}-${view}`;
}

function download(content: string, type: string, fileName: string) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = fileName;
  anchor.click();
  // 브라우저가 내려받기를 시작하기 전에 주소를 없애면 실패하는 경우가 있어 한 박자 늦게 해제한다
  setTimeout(() => URL.revokeObjectURL(url), 1_000);
}

function exportJson(report: AuditReport, context: ReportContext, fileStem: string): ExportStatus {
  download(toReportJson(report, context), 'application/json', `${fileStem}.json`);
  return 'json';
}

function exportMarkdown(report: AuditReport, context: ReportContext, fileStem: string): ExportStatus {
  download(toMarkdown(toReportDocument(report, context)), 'text/markdown', `${fileStem}-${context.locale}.md`);
  return 'markdown';
}

// 전역 print CSS를 건드리지 않으려고, 리포트만 담은 문서를 새 창에 띄워 인쇄한다.
// 팝업 차단을 피하려고 창은 누른 순간 열고, 글꼴 정의까지 든 무거운 리포트 모듈은 그다음에 불러와 채운다
function printPdf(report: AuditReport, context: ReportContext): ExportStatus {
  const opened = window.open('', '_blank');
  if (!opened) return 'popup-blocked';
  import('../models/print-report/to-web-report-print-html')
    .then(({ toWebReportPrintHtml }) => {
      const html = toWebReportPrintHtml(report, context, window.location.origin);
      const url = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
      opened.location.href = url;
      // 새 창이 문서를 다 읽기 전에 주소를 없애면 빈 창이 뜨므로 넉넉히 기다렸다 해제한다
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
    })
    .catch(() => opened.close());
  return 'print-opened';
}

export function useExportReport() {
  const { data: report } = useCurrentAudit();
  const locale = usePlaygroundStore((state) => state.locale);
  const view = usePlaygroundStore((state) => state.view);
  const decisions = useReviewStore((state) => state.decisions);
  const [status, setStatus] = useState<ExportStatus>('idle');

  const run = (exportRun: ExportRun) => () => {
    if (!report) return;
    const context = toWebReportContext(report.source, { locale, view, generatedAt: new Date(), rejected: toRejectedSet(decisions) });
    setStatus(exportRun(report, context, toFileStem(report.source, view)));
  };

  return { exportJson: run(exportJson), exportMarkdown: run(exportMarkdown), printPdf: run(printPdf), status };
}

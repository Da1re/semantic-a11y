import { SEVERITY } from '../../constants/severity';
import { toPetKind, type PetKind } from '../../mascot';
import type { AuditReport, Violation } from '../../types';
import { toExportedViolations, type ReportContext } from '../report-document';
import { toSourceText, toStandardText, toViolationTitle } from '../violation-text';

/** 보고서에 실을 페이지 하나. 웹은 한 페이지, CLI는 여러 페이지를 한 PDF에 묶는다 */
export interface PrintReportPage {
  report: AuditReport;
  context: ReportContext;
}

export interface PrintItem {
  violation: Violation;
  /** 체험하기 미리보기 핀과 같은 번호(거르기 전 순서) */
  number: number;
  title: string;
  standard: string;
  source: string;
  pet: PetKind;
  /** 어느 페이지의 위반인지(여러 페이지일 때 카드 묶음 제목) */
  page: string;
}

export const SEVERITY_ORDER = Object.values(SEVERITY);

export function bySeverity(a: PrintItem, b: PrintItem): number {
  return SEVERITY_ORDER.indexOf(a.violation.severity) - SEVERITY_ORDER.indexOf(b.violation.severity) || a.number - b.number;
}

// 검수에서 반려된 판정은 빼고, 심각한 것부터 읽게 줄 세운다
export function toPrintItems({ report, context }: PrintReportPage): PrintItem[] {
  const kept = new Set(toExportedViolations(report, context.rejected));
  return report.violations
    .map((violation, index) => ({
      violation,
      number: index + 1,
      title: toViolationTitle(violation, context.locale),
      standard: toStandardText(violation, context.locale),
      source: toSourceText(violation, context.locale),
      pet: toPetKind(violation.kwcag),
      page: context.targetLabel,
    }))
    .filter((item) => kept.has(item.violation))
    .sort(bySeverity);
}

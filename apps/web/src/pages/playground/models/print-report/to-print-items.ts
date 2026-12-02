import {
  SEVERITY,
  toExportedViolations,
  toSourceText,
  toStandardText,
  toViolationTitle,
  type AuditReport,
  type ReportContext,
  type Violation,
} from '@semantic-a11y/core';
import { toPetKind, type PetKind } from '@/app/mascot';

export interface PrintItem {
  violation: Violation;
  /** 체험하기 미리보기 핀과 같은 번호(거르기 전 순서) */
  number: number;
  title: string;
  standard: string;
  source: string;
  pet: PetKind;
}

export const SEVERITY_ORDER = Object.values(SEVERITY);

function bySeverity(a: PrintItem, b: PrintItem): number {
  return SEVERITY_ORDER.indexOf(a.violation.severity) - SEVERITY_ORDER.indexOf(b.violation.severity) || a.number - b.number;
}

// 검수에서 반려된 판정은 빼고, 심각한 것부터 읽게 줄 세운다
export function toPrintItems(report: AuditReport, context: ReportContext): PrintItem[] {
  const kept = new Set(toExportedViolations(report, context.rejected));
  return report.violations
    .map((violation, index) => ({
      violation,
      number: index + 1,
      title: toViolationTitle(violation, context.locale),
      standard: toStandardText(violation, context.locale),
      source: toSourceText(violation, context.locale),
      pet: toPetKind(violation.kwcag),
    }))
    .filter((item) => kept.has(item.violation))
    .sort(bySeverity);
}

import type { AuditReport, LocalizedText, Violation } from '../types';

/** 페이지 판정 뒤에 따로 잰 결과(키보드 검사)를 리포트에 더한다. 키보드 수는 검사를 돌렸을 때만 채운다 */
export function withExtraViolations(report: AuditReport, extra: Violation[], notes: LocalizedText[]): AuditReport {
  const keyboard = extra.filter((violation) => violation.judgedBy === 'keyboard').length;
  return {
    ...report,
    violations: [...report.violations, ...extra],
    stats: { ...report.stats, byJudge: { ...report.stats.byJudge, keyboard } },
    notes: [...(report.notes ?? []), ...notes],
  };
}

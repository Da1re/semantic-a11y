import { hasAiResult, type AuditReport, type JudgedBy } from '@semantic-a11y/core';

export interface PageCounts {
  confirmed: number;
  review: number;
  rule: number;
  /** AI 판정을 하지 않은 점검이면 null. '0'으로 보이면 문제없다는 뜻으로 읽히기 때문이다 */
  ai: number | null;
  /** 키보드 검사를 돌리지 않았으면 null */
  keyboard: number | null;
}

// 터미널 요약과 리포트 표가 같은 수를 보여 주도록 한곳에서 센다
export function toPageCounts(report: AuditReport): PageCounts {
  const count = (judgedBy: JudgedBy) => report.violations.filter((v) => v.judgedBy === judgedBy).length;
  return {
    confirmed: report.violations.filter((v) => !v.needsReview).length,
    review: report.violations.filter((v) => v.needsReview).length,
    rule: count('rule'),
    ai: hasAiResult(report.judgeMode) ? count('ai') : null,
    keyboard: report.stats.byJudge.keyboard === undefined ? null : count('keyboard'),
  };
}

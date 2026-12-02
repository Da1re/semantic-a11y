import { hasAiResult } from '@semantic-a11y/core';
import type { AuditReport } from '@semantic-a11y/core';

// AI 판정이 아직 없는데 위반 0건을 "다 고쳤다"로 보이면 문제가 없다고 오해하므로, AI까지 본 결과만 깨끗하다고 본다
export function isCleanReport(report: AuditReport): boolean {
  return report.violations.length === 0 && hasAiResult(report.judgeMode);
}

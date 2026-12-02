import type { AuditReport } from '@semantic-a11y/core';
import { TOOL_TEXT_LIMIT } from './constants';
import { toViolationLines } from './violation-lines';

/** 마지막 묶음을 받은 뒤 코딩 AI에게 돌려줄 전체 결과. 리포트 경로와 위반 목록을 함께 준다 */
export function toFinalText({ report, runDir }: { report: AuditReport; runDir: string }): string {
  const { byJudge } = report.stats;
  const review = report.violations.filter((violation) => violation.needsReview).length;
  const keyboard = byJudge.keyboard === undefined ? '' : ` · 키보드 ${byJudge.keyboard}`;
  return [
    `리포트: ${runDir}/report.md`,
    `위반 ${report.violations.length}건(규칙 ${byJudge.rule} · AI ${byJudge.ai}${keyboard}), 그중 사람 확인 필요 ${review}건`,
    '## 위반',
    // 머리말 몫을 빼고 목록을 상한 안에 담는다
    toViolationLines(report.violations, TOOL_TEXT_LIMIT - 2_000),
  ].join('\n');
}

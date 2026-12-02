import type { Violation } from '@semantic-a11y/core';
import type { PageResult } from '../types';

// '확인 필요'는 사람이 볼 때까지 확정하지 않는다. 기본은 KWCAG 항목에 해당하는 위반만, --strict면 권장 사항까지 실패로 친다
function isConfirmed(violation: Violation, strict: boolean): boolean {
  if (violation.needsReview) return false;
  return strict || violation.kwcag !== null;
}

export function toExitCode(results: PageResult[], strict: boolean): 0 | 1 | 2 {
  if (results.length === 0 || results.some((result) => result.incomplete)) return 2;
  const failed = results.some((result) => (result.report?.violations ?? []).some((v) => isConfirmed(v, strict)));
  return failed ? 1 : 0;
}

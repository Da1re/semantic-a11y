import { toViolationTitle, type Violation } from '@semantic-a11y/core';

// 코딩 AI가 바로 고칠 수 있게 위치·이유·수정 코드를 한 덩어리로 준다
function toLine(violation: Violation): string {
  const review = violation.needsReview ? ' (사람 확인 필요)' : '';
  const fix = violation.fix ? `\n  수정 전: ${violation.fix.before}\n  수정 후: ${violation.fix.after}` : '';
  return `- ${toViolationTitle(violation, 'ko')} · ${violation.selector}${review}\n  ${violation.reason.ko}${fix}`;
}

/** 도구 결과가 길어지지 않게 글자 예산(budget) 안에서 많아야 50건까지 적고, 나머지는 리포트 파일로 보낸다 */
export function toViolationLines(violations: Violation[], budget: number): string {
  if (violations.length === 0) return '- 없음';
  const lines = violations.slice(0, 50).map(toLine);
  const ends = lines.reduce<number[]>((acc, line) => [...acc, (acc.at(-1) ?? 0) + line.length + 1], []);
  const kept = lines.filter((_, index) => (ends[index] ?? 0) <= budget);
  const rest = violations.length - kept.length;
  const more = rest > 0 ? [`- 외 ${rest}건은 리포트 파일에 있습니다.`] : [];
  return [...kept, ...more].join('\n');
}

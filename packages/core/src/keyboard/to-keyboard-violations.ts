import { KWCAG } from '../constants/kwcag-catalog';
import { fingerprint } from '../report/fingerprint';
import type { Violation, ViewportName } from '../types';
import type { KeyboardFinding } from './types';

function groupByTarget(findings: KeyboardFinding[]): KeyboardFinding[][] {
  const groups = new Map<string, KeyboardFinding[]>();
  findings.forEach((finding) => {
    const key = `${finding.check}|${finding.selector}`;
    groups.set(key, [...(groups.get(key) ?? []), finding]);
  });
  return [...groups.values()];
}

function toViolation(group: KeyboardFinding[], first: KeyboardFinding, sourceKey: string, viewportsRun: readonly ViewportName[]): Violation {
  const viewports = new Set(group.map((finding) => finding.viewport));
  const viewport = viewports.size > 1 ? 'both' : first.viewport;
  // PC도 돌렸는데 모바일에서만 나오면, PC만 보고는 놓치는 문제라고 알려 준다
  const mobileOnly = viewport === 'mobile' && viewportsRun.includes('pc');
  const reason = mobileOnly ? { ko: `${first.reason.ko} 모바일 화면에서만 생깁니다.`, en: `${first.reason.en} Only on mobile.` } : first.reason;
  const confidence = Math.max(...group.map((finding) => finding.confidence));
  return {
    fingerprint: fingerprint([sourceKey, first.kwcag, first.selector, first.check]),
    kwcag: first.kwcag,
    wcag: [...KWCAG[first.kwcag].wcag],
    severity: first.severity,
    judgedBy: 'keyboard',
    ruleId: `keyboard-${first.check}`,
    confidence,
    // 확신이 낮은 측정은 위반으로 확정하지 않고 사람이 확인하게 한다(AI 판정과 같은 0.7 기준)
    needsReview: confidence < 0.7,
    selector: first.selector,
    snippet: first.snippet,
    reason,
    viewport,
  };
}

/** 같은 검사·같은 요소의 결과는 화면 폭이 달라도 하나로 묶는다 */
export function toKeyboardViolations(findings: KeyboardFinding[], sourceKey: string, viewportsRun: readonly ViewportName[]): Violation[] {
  return groupByTarget(findings).flatMap((group) => {
    const [first] = group;
    return first ? [toViolation(group, first, sourceKey, viewportsRun)] : [];
  });
}

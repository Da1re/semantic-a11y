import type { LocalizedText } from '../types';
import type { FocusSnapshot, KeyboardFinding, KeyboardWalk, Rect } from './types';

type OrderIssue = 'left' | 'up' | 'fixed-late';

interface IssueRule {
  /** 문제의 요소가 앞(prev)인지 뒤(next)인지. 보이는 자리보다 먼저 초점을 받는 쪽을 가리킨다 */
  pick: 'prev' | 'next';
  confidence: number;
  reason: (other: FocusSnapshot) => LocalizedText;
}

function label(step: FocusSnapshot): string {
  return step.name || step.selector;
}

const RULES: Record<OrderIssue, IssueRule> = {
  left: {
    pick: 'prev',
    confidence: 0.8,
    reason: (next) => ({
      ko: `보이는 자리보다 먼저 초점을 받습니다. 다음 초점(${label(next)})이 같은 줄의 왼쪽에 있습니다.`,
      en: `Receives focus before its visual position: the next focus (${label(next)}) sits to its left on the same row.`,
    }),
  },
  up: {
    pick: 'prev',
    confidence: 0.65,
    reason: (next) => ({
      ko: `이 요소 다음에 초점이 위 줄(${label(next)})로 되돌아갑니다. 화면에 보이는 순서와 다를 수 있습니다.`,
      en: `After this element focus jumps back up to ${label(next)}, which may not match the visual order.`,
    }),
  },
  'fixed-late': {
    pick: 'next',
    confidence: 0.65,
    reason: (prev) => ({
      ko: `화면에 고정된 영역인데 ${label(prev)} 다음, 늦게 초점을 받습니다. 화면에서는 더 앞에 보입니다.`,
      en: `This fixed area receives focus late, after ${label(prev)}, although it appears earlier on screen.`,
    }),
  },
};

function verticalOverlap(a: Rect, b: Rect): number {
  const overlap = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);
  return Math.max(0, overlap) / Math.max(1, Math.min(a.height, b.height));
}

function isComparable(step: FocusSnapshot): boolean {
  return !step.inFrame && !step.excluded && step.rect.width > 0 && step.rect.height > 0;
}

// 고정 영역은 스크롤에 따라 문서 좌표가 바뀌어서 화면 위치(viewportTop)로만 본다
function fixedIssue(prev: FocusSnapshot, next: FocusSnapshot): OrderIssue | null {
  return next.fixed && !prev.fixed && next.viewportTop < prev.viewportTop ? 'fixed-late' : null;
}

function flowIssue(prev: FocusSnapshot, next: FocusSnapshot): OrderIssue | null {
  // 세로로 절반 넘게 겹치면 같은 줄로 본다
  const sameRow = verticalOverlap(prev.rect, next.rect) >= 0.5;
  if (sameRow && next.rect.x + next.rect.width <= prev.rect.x) return 'left';
  // 오른쪽 단으로 넘어가며 위로 가는 것은 2단 배치의 정상 순서라 내지 않는다
  // 4px 안쪽은 줄 높이 차이라서 위 줄로 보지 않는다
  const above = next.rect.y + next.rect.height <= prev.rect.y - 4;
  if (above && next.rect.x < prev.rect.x + prev.rect.width) return 'up';
  return null;
}

function toIssue(prev: FocusSnapshot, next: FocusSnapshot): OrderIssue | null {
  if (prev.fixed || next.fixed) return fixedIssue(prev, next);
  return flowIssue(prev, next);
}

function toFinding(issue: OrderIssue, prev: FocusSnapshot, next: FocusSnapshot, walk: KeyboardWalk): KeyboardFinding {
  const rule = RULES[issue];
  const target = rule.pick === 'prev' ? prev : next;
  const other = rule.pick === 'prev' ? next : prev;
  return {
    check: 'tab-order',
    kwcag: '5.3.2',
    selector: target.selector,
    viewport: walk.viewport,
    confidence: rule.confidence,
    severity: 'serious',
    reason: rule.reason(other),
    snippet: target.snippet,
  };
}

/** 연속한 두 걸음을 비교해 Tab 순서가 보이는 순서와 어긋나는 곳을 찾는다 */
export function analyzeTabOrder(walk: KeyboardWalk): KeyboardFinding[] {
  // 순환으로 끝났으면 마지막 걸음은 처음으로 되돌아간 것이라 순서 비교에서 뺀다
  const steps = (walk.endedBy === 'cycle' ? walk.steps.slice(0, -1) : walk.steps).filter(isComparable);
  return steps.slice(1).flatMap((next, index) => {
    const prev = steps[index];
    const issue = prev ? toIssue(prev, next) : null;
    return issue && prev ? [toFinding(issue, prev, next, walk)] : [];
  });
}

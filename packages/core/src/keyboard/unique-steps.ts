import type { FocusSnapshot } from './types';

// 순환으로 같은 요소가 두 번 나와도 결과는 한 번만 낸다
export function uniqueBySelector(steps: FocusSnapshot[]): FocusSnapshot[] {
  const bySelector = new Map(steps.map((step) => [step.selector, step] as const));
  return [...bySelector.values()];
}

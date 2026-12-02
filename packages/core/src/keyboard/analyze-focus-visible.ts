import { outlineKey } from './focus-indicator';
import type { FocusSnapshot, FocusStyle, KeyboardFinding, KeyboardWalk } from './types';
import { uniqueBySelector } from './unique-steps';

function sameStyle(a: FocusStyle, b: FocusStyle): boolean {
  const keys = ['boxShadow', 'border', 'background', 'color', 'textDecoration', 'before', 'after'] as const;
  return outlineKey(a) === outlineKey(b) && keys.every((key) => a[key] === b[key]);
}

/** 초점을 받았는데 계산 스타일이 기준과 같으면 화면 캡처로 다시 확인해야 한다(부모의 :focus-within 등 다른 방식일 수 있다) */
export function isFocusUnchanged(step: FocusSnapshot, baselines: Readonly<Record<string, FocusStyle>>): boolean {
  const baseline = baselines[step.selector];
  // 다른 출처 iframe 안은 들여다볼 수 없어 판정하지 않는다
  if (step.inFrame || step.opaque || step.excluded || !baseline) return false;
  return sameStyle(step.style, baseline);
}

/** 스타일도 화면도 바뀌지 않은 요소를 낸다. 클래스가 아니라 실제로 그려진 결과로 본다 */
export function analyzeFocusVisible(walk: KeyboardWalk, unchangedOnScreen: ReadonlySet<string>): KeyboardFinding[] {
  return uniqueBySelector(walk.steps.filter((step) => unchangedOnScreen.has(step.selector))).map((step) => ({
    check: 'focus-visible',
    kwcag: '6.1.2',
    selector: step.selector,
    viewport: walk.viewport,
    confidence: 0.9,
    severity: 'serious',
    reason: {
      ko: '키보드 초점을 받아도 화면이 바뀌지 않아 초점이 어디 있는지 보이지 않습니다.',
      en: 'The screen does not change when this element receives keyboard focus, so the focus position is invisible.',
    },
    snippet: step.snippet,
  }));
}

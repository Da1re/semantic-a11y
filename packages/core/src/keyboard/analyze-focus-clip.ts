import type { LocalizedText } from '../types';
import { changedIndicators } from './focus-indicator';
import type { ClipInfo, FocusSnapshot, FocusStyle, KeyboardFinding, KeyboardWalk } from './types';
import { uniqueBySelector } from './unique-steps';

const SIDE_LABEL: Record<keyof ClipInfo, LocalizedText> = {
  top: { ko: '위', en: 'top' },
  right: { ko: '오른쪽', en: 'right' },
  bottom: { ko: '아래', en: 'bottom' },
  left: { ko: '왼쪽', en: 'left' },
};

const NO_CLIP: ClipInfo = { top: 0, right: 0, bottom: 0, left: 0 };

// 초점을 받으며 바뀐 표시가 그리는 범위만 본다. 두 가지가 다 바뀌었으면 변마다 더 많이 잘린 쪽
function indicatorClip(step: FocusSnapshot, baseline: FocusStyle | undefined): ClipInfo {
  const changed = changedIndicators(step.style, baseline);
  const outline = changed.outline ? step.clip.outline : NO_CLIP;
  const shadow = changed.shadow ? step.clip.shadow : NO_CLIP;
  return {
    top: Math.max(outline.top, shadow.top),
    right: Math.max(outline.right, shadow.right),
    bottom: Math.max(outline.bottom, shadow.bottom),
    left: Math.max(outline.left, shadow.left),
  };
}

// 2px 미만은 소수점 배치 오차라서 보지 않는다
function clippedSides(clip: ClipInfo): (keyof ClipInfo)[] {
  return (Object.keys(clip) as (keyof ClipInfo)[]).filter((side) => clip[side] >= 2);
}

function toReason(clip: ClipInfo): LocalizedText {
  const sides = clippedSides(clip);
  const px = Math.round(Math.max(...sides.map((side) => clip[side])));
  return {
    ko: `초점 표시의 ${sides.map((side) => SIDE_LABEL[side].ko).join('·')} 변이 최대 ${px}px 잘립니다. 스크롤 영역·카드·화면 끝에서 잘리는 경우가 많습니다.`,
    en: `The focus indicator is clipped by up to ${px}px on the ${sides.map((side) => SIDE_LABEL[side].en).join('/')} side, often by a scroll area, card or the screen edge.`,
  };
}

/** 초점을 받으며 생긴 표시가 한 변이라도 2px 이상, 스크롤해도 볼 수 없게 잘리면 낸다 */
export function analyzeFocusClip(walk: KeyboardWalk, baselines: Readonly<Record<string, FocusStyle>>): KeyboardFinding[] {
  const measured = walk.steps
    .filter((step) => !step.inFrame && !step.opaque && !step.excluded)
    .map((step) => ({ step, clip: indicatorClip(step, baselines[step.selector]) }))
    .filter(({ clip }) => clippedSides(clip).length > 0);
  const bySelector = new Map(measured.map((item) => [item.step.selector, item] as const));
  return uniqueBySelector(measured.map((item) => item.step)).map((step) => ({
    check: 'focus-clip',
    kwcag: '6.1.2',
    selector: step.selector,
    viewport: walk.viewport,
    confidence: 0.8,
    severity: 'moderate',
    reason: toReason(bySelector.get(step.selector)?.clip ?? NO_CLIP),
    snippet: step.snippet,
  }));
}

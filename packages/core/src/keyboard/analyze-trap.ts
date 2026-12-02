import type { KeyboardFinding, KeyboardWalk } from './types';

/** 일부 요소끼리만 돌고 문서 끝으로 나가지 못하면 키보드 트랩으로 본다. 열린 모달 안의 순환은 의도된 것이라 뺀다 */
export function analyzeTrap(walk: KeyboardWalk): KeyboardFinding[] {
  const last = walk.steps.at(-1);
  if (walk.endedBy !== 'cycle' || !last) return [];
  const loop = walk.steps.slice(walk.steps.findIndex((step) => step.key === last.key), -1);
  const distinct = new Set(loop.map((step) => step.key)).size;
  const first = loop[0];
  // 초점 요소의 90% 이상을 돌았으면 페이지 전체 순환(정상)으로 본다
  if (!first || distinct >= walk.tabbableCount * 0.9) return [];
  if (loop.every((step) => step.inModal) || loop.every((step) => step.excluded)) return [];
  const names = loop.map((step) => step.name || step.selector).join(' → ');
  return [
    {
      check: 'trap',
      kwcag: '6.1.1',
      selector: first.selector,
      viewport: walk.viewport,
      confidence: 0.85,
      severity: 'critical',
      reason: {
        ko: `Tab으로 이 영역을 빠져나갈 수 없습니다. 초점이 ${names} 사이만 돕니다(초점 요소 ${walk.tabbableCount}개 중 ${distinct}개).`,
        en: `Keyboard focus cannot leave this area. It cycles through ${names} only (${distinct} of ${walk.tabbableCount} focusable elements).`,
      },
      snippet: first.snippet,
    },
  ];
}

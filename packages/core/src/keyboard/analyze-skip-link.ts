import type { KeyboardFinding, SkipLinkProbe } from './types';

/** 건너뛰기 링크를 실행한 뒤 다음 초점이 본문 밖이면 낸다. 대상이 없는 경우는 axe skip-link가 이미 잡는다 */
export function analyzeSkipLink(probe: SkipLinkProbe): KeyboardFinding[] {
  const { link } = probe;
  if (!link || probe.landedInside !== false) return [];
  return [
    {
      check: 'skip-link',
      kwcag: '6.4.1',
      selector: link.selector,
      viewport: probe.viewport,
      confidence: 0.85,
      severity: 'moderate',
      reason: {
        ko: `'${link.name}'을(를) 실행한 뒤 다음 초점이 본문이 아닌 곳으로 갑니다. 도착점은 본문 시작이어야 합니다.`,
        en: `After activating '${link.name}', the next focus lands outside the main content. It should land at the start of the main content.`,
      },
      snippet: link.snippet,
    },
  ];
}

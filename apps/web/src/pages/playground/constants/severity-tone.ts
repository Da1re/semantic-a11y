import type { Severity } from '@semantic-a11y/core';

/** 심각도는 색만으로 알리지 않도록 기호를 함께 쓴다. Tailwind가 클래스 이름을 찾을 수 있게 문자열을 통째로 둔다 */
export const SEVERITY_TONE: Record<Severity, { symbol: string; pin: string; chip: string; token: string }> = {
  critical: { symbol: '!!', pin: 'bg-crit', chip: 'bg-crit-soft text-crit', token: '--color-crit' },
  serious: { symbol: '!', pin: 'bg-ser', chip: 'bg-ser-soft text-ser', token: '--color-ser' },
  moderate: { symbol: '·', pin: 'bg-mod', chip: 'bg-mod-soft text-mod', token: '--color-mod' },
};

import type { Severity } from '@semantic-a11y/core';

/** Tailwind가 클래스 이름을 찾을 수 있게 문자열을 통째로 둔다 */
export const SEVERITY_TONE: Record<Severity, { pin: string; chip: string; token: string }> = {
  critical: { pin: 'bg-crit', chip: 'bg-crit-soft text-crit', token: '--color-crit' },
  serious: { pin: 'bg-ser', chip: 'bg-ser-soft text-ser', token: '--color-ser' },
  moderate: { pin: 'bg-mod', chip: 'bg-mod-soft text-mod', token: '--color-mod' },
};

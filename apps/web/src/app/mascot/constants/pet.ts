import type { PetKind } from '@semantic-a11y/core';

// 이름·담당은 PDF 보고서(웹·CLI)도 같이 써서 core에 있다. 화면 전용(색 클래스·움직임)만 여기 둔다
export { PET_KIND, PET_KINDS, PET_NAME, PET_ROLE, type PetKind } from '@semantic-a11y/core';

/** Tailwind가 클래스 이름을 찾을 수 있게 문자열을 통째로 둔다 */
export const PET_TONE: Record<PetKind, { bg: string; text: string }> = {
  rabbit: { bg: 'bg-rabbit', text: 'text-rabbit-ink' },
  bear: { bg: 'bg-bear', text: 'text-bear-ink' },
  cat: { bg: 'bg-cat', text: 'text-cat-ink' },
  dog: { bg: 'bg-dog', text: 'text-dog-ink' },
};

export const PET_MODE = {
  IDLE: 'idle',
  LOOP: 'loop',
  SEARCH: 'search',
  SLEEP: 'sleep',
  HAPPY: 'happy',
  OOPS: 'oops',
} as const;

export type PetMode = (typeof PET_MODE)[keyof typeof PET_MODE];

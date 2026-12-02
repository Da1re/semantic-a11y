import type { Violation } from '@semantic-a11y/core';
import type { PetKind } from '@/app/mascot';
import { isPetVisible } from './pet-filter';

export interface NumberedViolation {
  violation: Violation;
  number: number;
}

export interface DetailPosition {
  current: NumberedViolation;
  index: number;
  total: number;
  prev: string | null;
  next: string | null;
}

// 번호는 미리보기 핀과 맞아야 해서 거르기 전에 매긴다
export function toShownViolations(violations: Violation[], petFilter: Record<PetKind, boolean>): NumberedViolation[] {
  return violations
    .map((violation, index) => ({ violation, number: index + 1 }))
    .filter(({ violation }) => isPetVisible(petFilter, violation));
}

// 목록에 보이는 순서로 이전·다음을 정한다. 고른 위반이 목록에서 빠졌으면 null이라 결과 칸이 목록으로 돌아간다
export function toDetailPosition(shown: NumberedViolation[], selected: string | null): DetailPosition | null {
  const index = shown.findIndex(({ violation }) => violation.fingerprint === selected);
  const current = shown[index];
  if (!current) return null;
  return {
    current,
    index,
    total: shown.length,
    prev: shown[index - 1]?.violation.fingerprint ?? null,
    next: shown[index + 1]?.violation.fingerprint ?? null,
  };
}

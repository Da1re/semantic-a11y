import type { Violation } from '@semantic-a11y/core';
import { toPetKind, type PetKind } from '@/app/mascot';

export function countByPet(violations: Violation[]): Record<PetKind, number> {
  const counts: Record<PetKind, number> = { rabbit: 0, bear: 0, cat: 0, dog: 0 };
  violations.forEach((violation) => {
    counts[toPetKind(violation.kwcag)] += 1;
  });
  return counts;
}

export function isPetVisible(petFilter: Record<PetKind, boolean>, violation: Violation): boolean {
  return petFilter[toPetKind(violation.kwcag)];
}

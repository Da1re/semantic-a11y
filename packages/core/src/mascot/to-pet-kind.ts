import type { KwcagId } from '../constants/kwcag-catalog';
import { PET_KIND, type PetKind } from './pet-identity';

const { RABBIT, BEAR, CAT, DOG } = PET_KIND;

// 묶음 담당과 다른 항목: 자동 재생은 귀가 큰 아롱이, Tab 순서는 누룽이, 레이블과 네임은 미옹이
const BY_ID: Partial<Record<KwcagId, PetKind>> = {
  '5.4.2': RABBIT,
  '5.3.2': DOG,
  '6.5.3': CAT,
};

const BY_GROUP: Readonly<Record<string, PetKind>> = {
  '5.1': RABBIT,
  '5.2': RABBIT,
  '5.3': CAT,
  '5.4': CAT,
  '6.1': DOG,
  '6.2': DOG,
  '6.3': DOG,
  '6.4': BEAR,
  '6.5': DOG,
  '7.1': BEAR,
  '7.2': BEAR,
  '7.3': CAT,
  '8.1': BEAR,
  '8.2': BEAR,
};

export function toPetKind(kwcag: KwcagId | null): PetKind {
  if (!kwcag) return BEAR;
  return BY_ID[kwcag] ?? BY_GROUP[kwcag.slice(0, 3)] ?? BEAR;
}

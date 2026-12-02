import { KWCAG, type KwcagId } from '@semantic-a11y/core';
import { toPetKind, type PetKind } from '@/app/mascot';

function isKwcagId(id: string): id is KwcagId {
  return Object.hasOwn(KWCAG, id);
}

const KWCAG_IDS = Object.keys(KWCAG).filter(isKwcagId);

/** 결과 목록의 담당 친구와 어긋나지 않게, 표를 손으로 쓰지 않고 같은 매핑(toPetKind)으로 만든다 */
export function kwcagOf(kind: PetKind): KwcagId[] {
  return KWCAG_IDS.filter((id) => toPetKind(id) === kind);
}

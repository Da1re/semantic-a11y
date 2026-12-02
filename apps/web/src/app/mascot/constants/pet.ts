export const PET_KIND = {
  RABBIT: 'rabbit',
  BEAR: 'bear',
  CAT: 'cat',
  DOG: 'dog',
} as const;

export type PetKind = (typeof PET_KIND)[keyof typeof PET_KIND];

export const PET_KINDS = Object.values(PET_KIND);

export const PET_NAME: Record<PetKind, { ko: string; en: string }> = {
  rabbit: { ko: '아롱이', en: 'Arong' },
  bear: { ko: '모롱이', en: 'Morong' },
  cat: { ko: '미옹이', en: 'Miong' },
  dog: { ko: '누룽이', en: 'Nurung' },
};

export const PET_ROLE: Record<PetKind, { ko: string; en: string }> = {
  rabbit: { ko: '사진·대체 텍스트', en: 'Images & alt text' },
  bear: { ko: '링크 문구', en: 'Link text' },
  cat: { ko: '색·폼', en: 'Color & forms' },
  dog: { ko: '키보드', en: 'Keyboard' },
};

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

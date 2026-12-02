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
  bear: { ko: '모룽이', en: 'Morung' },
  cat: { ko: '미옹이', en: 'Miong' },
  dog: { ko: '누룽이', en: 'Nurung' },
};

export const PET_ROLE: Record<PetKind, { ko: string; en: string }> = {
  rabbit: { ko: '사진·대체 텍스트', en: 'Images & alt text' },
  bear: { ko: '링크 문구', en: 'Link text' },
  cat: { ko: '색·폼', en: 'Color & forms' },
  dog: { ko: '키보드', en: 'Keyboard' },
};

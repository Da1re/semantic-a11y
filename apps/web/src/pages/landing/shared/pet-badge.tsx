import { PET_MODE, PET_TONE, PetSprite, type PetKind, type PetMode } from '@/app/mascot';

const BADGE_SIZE = {
  sm: { box: 'size-11 rounded-[14px]', pet: 'w-8' },
  lg: { box: 'size-16 rounded-[20px]', pet: 'w-11.5' },
} as const;

type PetBadgeSize = keyof typeof BADGE_SIZE;

interface PetBadgeProps {
  kind: PetKind;
  size: PetBadgeSize;
  mode?: PetMode;
  offset?: number;
}

// 꾸밈이라 이름은 늘 옆 글자로 준다
export function PetBadge({ kind, size, mode = PET_MODE.IDLE, offset = 0 }: PetBadgeProps) {
  const style = BADGE_SIZE[size];
  return (
    <span aria-hidden="true" className={`grid flex-none place-items-center ${style.box} ${PET_TONE[kind].bg}`}>
      <PetSprite kind={kind} mode={mode} offset={offset} className={style.pet} />
    </span>
  );
}

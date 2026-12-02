import { PET_NAME, PET_TONE, PetSprite, type PetKind } from '@/app/mascot';
import { usePlaygroundStore } from '../../../store/use-playground-store';

interface PetFilterButtonProps {
  kind: PetKind;
  count: number;
}

// 켜짐·꺼짐은 aria-pressed로 알리고, 눈으로는 바탕색만이 아니라 테두리와 흐려진 그림으로도 구분되게 한다
export function PetFilterButton({ kind, count }: PetFilterButtonProps) {
  const pressed = usePlaygroundStore((state) => state.petFilter[kind]);
  const togglePetFilter = usePlaygroundStore((state) => state.togglePetFilter);
  const tone = pressed ? `${PET_TONE[kind].bg} ${PET_TONE[kind].text}` : 'bg-surface text-sub inset-ring-2 inset-ring-line-strong';
  const sprite = pressed ? '' : 'opacity-50 grayscale';

  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={() => togglePetFilter(kind)}
      className={`grid justify-items-center gap-0.5 rounded-[14px] px-1 py-2 text-[13px] font-bold ${tone}`}
    >
      <PetSprite kind={kind} className={`w-[30px] ${sprite}`} />
      <span>{PET_NAME[kind].ko}</span>{' '}
      <span className="text-base">
        {count}
        <span className="sr-only">건</span>
      </span>
    </button>
  );
}

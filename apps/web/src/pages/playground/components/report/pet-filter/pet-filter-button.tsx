import { useLocaleStore, type SiteLocale } from '@/app/i18n';
import { PET_ROLE, PET_TONE, PetSprite, type PetKind } from '@/app/mascot';
import { toViolationNoun } from '../../../models/violation-noun';
import { usePlaygroundStore } from '../../../store/use-playground-store';

// 숫자만 들리면 무엇의 수인지 몰라서 단위를 숨김 글자로 붙인다
const COUNT_UNIT: Record<SiteLocale, (count: number) => string> = {
  ko: () => '건',
  en: (count) => ` ${toViolationNoun(count)}`,
};

interface PetFilterButtonProps {
  kind: PetKind;
  count: number;
}

// 켜짐·꺼짐은 aria-pressed로 알리고, 눈으로는 바탕색만이 아니라 테두리와 흐려진 그림으로도 구분되게 한다
export function PetFilterButton({ kind, count }: PetFilterButtonProps) {
  const pressed = usePlaygroundStore((state) => state.petFilter[kind]);
  const togglePetFilter = usePlaygroundStore((state) => state.togglePetFilter);
  const locale = useLocaleStore((state) => state.locale);
  const tone = pressed ? `${PET_TONE[kind].bg} ${PET_TONE[kind].text}` : 'bg-surface text-sub inset-ring-2 inset-ring-line-strong';
  const sprite = pressed ? '' : 'opacity-50 grayscale';

  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={() => togglePetFilter(kind)}
      className={`grid grid-rows-[auto_1fr_auto] items-center justify-items-center gap-0.5 rounded-[14px] px-1 py-2 text-center text-[13px] leading-snug font-bold ${tone}`}
    >
      <PetSprite kind={kind} className={`w-7.5 ${sprite}`} />
      {/* 친구 이름만으로는 무엇을 거르는지 알 수 없어서 맡은 분야를 적는다 */}
      <span>{PET_ROLE[kind][locale]}</span>{' '}
      <span className="text-base">
        {count}
        <span className="sr-only">{COUNT_UNIT[locale](count)}</span>
      </span>
    </button>
  );
}

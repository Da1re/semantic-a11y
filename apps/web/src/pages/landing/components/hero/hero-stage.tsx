import { useLocaleStore } from '@/app/i18n';
import { PET_KINDS, PET_MODE, PET_NAME, PET_ROLE, PetSprite } from '@/app/mascot';

// 친구 그림과 이름을 한 칸에 두어야 세로줄이 어긋나지 않는다
export function HeroStage() {
  const locale = useLocaleStore((state) => state.locale);

  return (
    <ul className="mx-auto mt-[clamp(36px,5vw,56px)] mb-8.5 grid max-w-260 grid-cols-4 text-center font-display font-bold">
      {PET_KINDS.map((kind, index) => (
        <li key={kind}>
          <PetSprite kind={kind} mode={PET_MODE.LOOP} offset={index} className="mx-auto w-[min(150px,72%)]" />
          <span className="mt-3.5 block">{PET_NAME[kind][locale]}</span>
          <small className="block text-sm font-medium text-sub max-sm:hidden">{PET_ROLE[kind][locale]}</small>
        </li>
      ))}
    </ul>
  );
}

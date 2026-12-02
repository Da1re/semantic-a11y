import { PetTeam } from '@/app/mascot';

export function HowHeader() {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,46em)_1fr] lg:items-end lg:gap-12">
      <div>
        <h1 className="text-[clamp(28px,3.4vw,40px)] leading-[1.3] font-bold tracking-[-0.02em]">판정 방식</h1>
        <p className="mt-3 text-[17px] leading-[1.8] text-sub">
          규칙이 “있는지”, AI가 “맞는지”, 키보드는 “닿는지”를 봐요. 세 가지 판정이 각각 무엇을 보고, AI 판정을 어떻게 믿을 수 있게
          하는지, 어디까지 못 보는지 적었어요.
        </p>
      </div>
      <PetTeam className="flex gap-2 lg:justify-self-end" petClassName="w-12" />
    </div>
  );
}

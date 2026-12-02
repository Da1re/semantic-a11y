import { PET_KIND, PetSprite, TalkBox } from '@/app/mascot';

const REQUIREMENTS = ['Node.js 22 이상', 'Chrome'] as const;

export function StartHeader() {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,46em)_1fr] lg:items-end lg:gap-12">
      <div>
        <h1 className="text-[clamp(28px,3.4vw,40px)] leading-[1.3] font-bold tracking-[-0.02em]">시작하기</h1>
        <p className="mt-3 text-[17px] leading-[1.8] text-sub">
          내 프로젝트에 semantic-a11y를 붙이는 법이에요. 터미널에서 명령 한 줄로 검사하고, 쓰고 있는 코딩 AI에 연결하고, CI에서
          위반을 막을 수 있어요.
        </p>
        <dl className="mt-4 flex flex-wrap items-center gap-2 text-sm">
          <dt className="mr-1 font-semibold text-sub">필요한 것</dt>
          {REQUIREMENTS.map((item) => (
            <dd key={item} className="rounded-lg bg-surface px-2.5 py-1 font-semibold inset-ring-2 inset-ring-line-strong">
              {item}
            </dd>
          ))}
        </dl>
      </div>
      <div className="flex items-end gap-2 lg:justify-self-end">
        <PetSprite kind={PET_KIND.DOG} className="w-14 flex-none" />
        <TalkBox speaker={PET_KIND.DOG} className="max-w-68">
          명령 한 줄이면 돼요. 저는 Tab을 진짜로 눌러 볼게요!
        </TalkBox>
      </div>
    </div>
  );
}

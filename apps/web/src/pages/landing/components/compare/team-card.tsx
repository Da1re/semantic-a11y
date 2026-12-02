import { PET_KIND, PET_MODE, PET_NAME } from '@/app/mascot';
import { PetBadge } from '../../shared';

const FINDINGS = [
  { kind: PET_KIND.RABBIT, text: '사진은 린넨 셔츠인데 설명은 "빨간 원피스"', count: 5 },
  { kind: PET_KIND.BEAR, text: '"자세히" 셋이 어디로 가는지 몰라요', count: 4 },
  { kind: PET_KIND.CAT, text: '고른 사이즈를 빨간 테두리로만 알려요', count: 1 },
  { kind: PET_KIND.DOG, text: '"리뷰 더보기"에 Tab이 닿지 않아요', count: 1 },
] as const;

export function TeamCard() {
  return (
    <div className="rounded-3xl border-3 border-transparent p-6 [background:linear-gradient(var(--color-surface),var(--color-surface))_padding-box,linear-gradient(100deg,var(--color-rabbit-ink),var(--color-bear-ink),var(--color-cat-ink),var(--color-dog-ink))_border-box]">
      <h3 className="font-bold text-sub">넷이 다시 보면</h3>
      <p className="mt-0.5 text-[56px] leading-[1.1] font-bold">
        +11<small className="ml-1 text-xl">건</small>
      </p>
      <ul className="mt-4.5 grid gap-2.5">
        {FINDINGS.map((finding, index) => (
          <li key={finding.kind} className="flex items-center gap-3">
            <PetBadge kind={finding.kind} size="sm" mode={PET_MODE.OOPS} offset={index} />
            <span>
              {PET_NAME[finding.kind].ko} · {finding.text}
            </span>
            <span className="ml-auto font-bold whitespace-nowrap">
              <span className="sr-only">, </span>
              {finding.count}건
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

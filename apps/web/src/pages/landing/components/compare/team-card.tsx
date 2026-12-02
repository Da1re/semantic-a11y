import { useLocaleStore, useMessages, type SiteLocale } from '@/app/i18n';
import { PET_KIND, PET_MODE, PET_NAME } from '@/app/mascot';
import { PetBadge } from '../../shared';

// 영어는 1건일 때 단수형이라 건수 글자를 숫자와 함께 통째로 둔다
const FINDINGS = [
  {
    kind: PET_KIND.RABBIT,
    text: { ko: '사진은 린넨 셔츠인데 설명은 "빨간 원피스"', en: 'The photo is a linen shirt, but the alt says "red dress"' },
    count: { ko: '5건', en: '5 issues' },
  },
  {
    kind: PET_KIND.BEAR,
    text: { ko: '"자세히" 셋이 어디로 가는지 몰라요', en: 'Three "more" links, and no telling where they go' },
    count: { ko: '4건', en: '4 issues' },
  },
  {
    kind: PET_KIND.CAT,
    text: { ko: '고른 사이즈를 빨간 테두리로만 알려요', en: 'The chosen size is marked only by a red border' },
    count: { ko: '1건', en: '1 issue' },
  },
  {
    kind: PET_KIND.DOG,
    text: { ko: '"리뷰 더보기"에 Tab이 닿지 않아요', en: 'Tab never reaches "More reviews"' },
    count: { ko: '1건', en: '1 issue' },
  },
] as const;

const MESSAGES: Record<SiteLocale, { title: string; unit: string }> = {
  ko: { title: '넷이 다시 보면', unit: '건' },
  en: { title: 'When the four look again', unit: 'issues' },
};

export function TeamCard() {
  const messages = useMessages(MESSAGES);
  const locale = useLocaleStore((state) => state.locale);

  return (
    <div className="rounded-3xl border-3 border-transparent p-6 [background:linear-gradient(var(--color-surface),var(--color-surface))_padding-box,linear-gradient(100deg,var(--color-rabbit-ink),var(--color-bear-ink),var(--color-cat-ink),var(--color-dog-ink))_border-box]">
      <h3 className="font-bold text-sub">{messages.title}</h3>
      <p className="mt-0.5 text-[56px] leading-[1.1] font-bold">
        +11<small className="ml-1 text-xl">{messages.unit}</small>
      </p>
      <ul className="mt-4.5 grid gap-2.5">
        {FINDINGS.map((finding, index) => (
          <li key={finding.kind} className="flex items-center gap-3">
            <PetBadge kind={finding.kind} size="sm" mode={PET_MODE.OOPS} offset={index} />
            <span>
              {PET_NAME[finding.kind][locale]} · {finding.text[locale]}
            </span>
            <span className="ml-auto font-bold whitespace-nowrap">
              <span className="sr-only">, </span>
              {finding.count[locale]}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

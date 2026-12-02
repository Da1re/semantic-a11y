import { useMessages, type SiteLocale } from '@/app/i18n';
import { LandingBand, SectionIntro } from '../../shared';
import { RuleCard } from './rule-card';
import { TeamCard } from './team-card';

const MESSAGES: Record<SiteLocale, { kicker: string; title: string; lead: string }> = {
  ko: {
    kicker: '같은 페이지, 다른 결과',
    title: '규칙은 통과, 넷이 보면 11건 더',
    lead: '가상 쇼핑몰 shop.example의 상품 상세 페이지를 점검했어요. 규칙 엔진은 alt가 있고 링크에 이름이 있으니 통과시켰지만, 내용을 읽어 보면 맞지 않는 곳이 더 있어요.',
  },
  en: {
    kicker: 'Same page, different results',
    title: 'The rules pass it. The four find 11 more.',
    lead: 'We checked a product page on shop.example, a fictional online store. The rule engine passed it because the images have alt and the links have names. Read what they actually say, though, and more turns out to be wrong.',
  },
};

export function CompareSection() {
  const messages = useMessages(MESSAGES);

  return (
    <LandingBand titleId="compare-title" className="border-y-2 border-line bg-surface">
      <SectionIntro titleId="compare-title" kicker={messages.kicker} title={messages.title} lead={messages.lead} />
      <div className="mt-9 grid gap-5 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.5fr)]">
        <RuleCard />
        <span aria-hidden="true" className="rotate-90 self-center justify-self-center text-[32px] font-bold text-sub lg:rotate-0">
          →
        </span>
        <TeamCard />
      </div>
    </LandingBand>
  );
}

import { useMessages, type SiteLocale } from '@/app/i18n';
import { DocSection, PageToc } from './doc';
import { FriendsSection } from './friends';
import { HowHeader } from './how-header';
import { JudgesSection } from './judges';
import { LimitsSection } from './limits';
import { ModesSection } from './modes';
import { TrustSection } from './trust';

const SECTIONS = [
  { id: 'judges', body: <JudgesSection /> },
  { id: 'friends', body: <FriendsSection /> },
  { id: 'trust', body: <TrustSection /> },
  { id: 'modes', body: <ModesSection /> },
  { id: 'limits', body: <LimitsSection /> },
] as const;

type SectionId = (typeof SECTIONS)[number]['id'];

const MESSAGES: Record<SiteLocale, Record<SectionId, string>> = {
  ko: {
    judges: '세 가지 판정',
    friends: '담당 친구와 분야',
    trust: 'AI 판정을 믿을 수 있게 하는 장치',
    modes: 'AI 판정 방식 세 가지',
    limits: '한계',
  },
  en: {
    judges: 'Three kinds of checks',
    friends: 'Friends and their areas',
    trust: 'Safeguards that make AI judgment trustworthy',
    modes: 'Three ways to run AI judgment',
    limits: 'Limitations',
  },
};

export function HowPage() {
  const titles = useMessages(MESSAGES);
  const sections = SECTIONS.map((section) => ({ ...section, title: titles[section.id] }));

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <HowHeader />
      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,46em)_16rem] lg:gap-12">
        {/* 폰에서 차례가 본문보다 먼저 보이고 읽히도록 앞에 두고, 넓은 화면에서만 오른쪽으로 보낸다 */}
        <div className="lg:sticky lg:top-[calc(var(--header-offset,0px)+1.5rem)] lg:order-last lg:self-start lg:transition-[top] lg:duration-300 motion-reduce:transition-none">
          <PageToc items={sections} />
        </div>
        <div className="min-w-0 space-y-14">
          {sections.map((section, index) => (
            <DocSection key={section.id} id={section.id} number={index + 1} title={section.title}>
              {section.body}
            </DocSection>
          ))}
        </div>
      </div>
    </div>
  );
}

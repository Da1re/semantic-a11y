import { DocSection, PageToc } from './doc';
import { FriendsSection } from './friends';
import { HowHeader } from './how-header';
import { JudgesSection } from './judges';
import { LimitsSection } from './limits';
import { ModesSection } from './modes';
import { TrustSection } from './trust';

const SECTIONS = [
  { id: 'judges', title: '세 가지 판정', body: <JudgesSection /> },
  { id: 'friends', title: '담당 친구와 분야', body: <FriendsSection /> },
  { id: 'trust', title: 'AI 판정을 믿을 수 있게 하는 장치', body: <TrustSection /> },
  { id: 'modes', title: 'AI 판정 방식 세 가지', body: <ModesSection /> },
  { id: 'limits', title: '한계', body: <LimitsSection /> },
] as const;

// 사이트 언어를 영어로 바꿔도 이 페이지 본문은 아직 한국어뿐이라, 화면낭독기가 한국어로 읽도록 언어를 못 박는다(KWCAG 7.1.1)
export function HowPage() {
  return (
    <div lang="ko" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <HowHeader />
      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,46em)_16rem] lg:gap-12">
        {/* 폰에서 차례가 본문보다 먼저 보이고 읽히도록 앞에 두고, 넓은 화면에서만 오른쪽으로 보낸다 */}
        <div className="lg:sticky lg:top-6 lg:order-last lg:self-start">
          <PageToc items={SECTIONS} />
        </div>
        <div className="min-w-0 space-y-14">
          {SECTIONS.map((section, index) => (
            <DocSection key={section.id} id={section.id} number={index + 1} title={section.title}>
              {section.body}
            </DocSection>
          ))}
        </div>
      </div>
    </div>
  );
}

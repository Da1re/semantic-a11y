import { CiSection } from './ci';
import { DocSection, PageToc } from './doc';
import { McpSection } from './mcp';
import { OptionsSection } from './options';
import { PrebuildNotice } from './prebuild-notice';
import { QuickSection } from './quick';
import { ResultsSection } from './results';
import { StartHeader } from './start-header';

const SECTIONS = [
  { id: 'quick', title: '1분 만에 써 보기', body: <QuickSection /> },
  { id: 'mcp', title: '코딩 AI에 붙이기', body: <McpSection /> },
  { id: 'ci', title: 'CI에서 막기', body: <CiSection /> },
  { id: 'results', title: '결과 읽기', body: <ResultsSection /> },
  { id: 'options', title: '자주 쓰는 옵션', body: <OptionsSection /> },
] as const;

// 사이트 언어를 영어로 바꿔도 이 페이지 본문은 아직 한국어뿐이라, 화면낭독기가 한국어로 읽도록 언어를 못 박는다(KWCAG 7.1.1)
export function StartPage() {
  return (
    <div lang="ko" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <StartHeader />
      <div className="mt-8">
        <PrebuildNotice />
      </div>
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

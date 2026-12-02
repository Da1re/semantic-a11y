import { useMessages, type SiteLocale } from '@/app/i18n';
import { CiSection } from './ci';
import { DocSection, PageToc } from './doc';
import { McpSection } from './mcp';
import { OptionsSection } from './options';
import { PrebuildNotice } from './prebuild-notice';
import { QuickSection } from './quick';
import { ResultsSection } from './results';
import { StartHeader } from './start-header';

const SECTIONS = [
  { id: 'quick', body: <QuickSection /> },
  { id: 'mcp', body: <McpSection /> },
  { id: 'ci', body: <CiSection /> },
  { id: 'results', body: <ResultsSection /> },
  { id: 'options', body: <OptionsSection /> },
] as const;

type SectionId = (typeof SECTIONS)[number]['id'];

const MESSAGES: Record<SiteLocale, Record<SectionId, string>> = {
  ko: {
    quick: '1분 만에 써 보기',
    mcp: '코딩 AI에 붙이기',
    ci: 'CI에서 막기',
    results: '결과 읽기',
    options: '자주 쓰는 옵션',
  },
  en: {
    quick: 'Try it in a minute',
    mcp: 'Connect your coding AI',
    ci: 'Block violations in CI',
    results: 'Reading the results',
    options: 'Common options',
  },
};

export function StartPage() {
  const titles = useMessages(MESSAGES);
  const sections = SECTIONS.map((section) => ({ ...section, title: titles[section.id] }));

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <StartHeader />
      <div className="mt-8">
        <PrebuildNotice />
      </div>
      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,46em)_16rem] lg:gap-12">
        {/* 폰에서 차례가 본문보다 먼저 보이고 읽히도록 앞에 두고, 넓은 화면에서만 오른쪽으로 보낸다 */}
        <div className="lg:sticky lg:top-6 lg:order-last lg:self-start">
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

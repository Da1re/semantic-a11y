import type { ReactNode } from 'react';
import { useMessages, type SiteLocale } from '@/app/i18n';
import { LandingBand, SectionIntro } from '../../shared';
import { ReportCard } from './report-card';

const MESSAGES: Record<
  SiteLocale,
  { kicker: string; title: ReactNode; lead: string; formatsLabel: string; formats: readonly string[] }
> = {
  ko: {
    kicker: '리포트',
    title: (
      <>
        누가 무엇을 찾았는지,
        <br />
        고칠 코드까지 한 장에
      </>
    ),
    lead: '항목마다 KWCAG 검사항목 번호와 WCAG 성공기준, 판정 근거, 신뢰도, 수정 코드를 붙여요. 확신이 낮은 판정은 검수 대기열로 보내 사람이 정해요.',
    formatsLabel: '내보내기 형식',
    formats: ['Markdown', 'PDF', 'JSON', '한국어', 'English'],
  },
  en: {
    kicker: 'Report',
    title: (
      <>
        Who found what,
        <br />
        and the code to fix it, on one page
      </>
    ),
    lead: 'Every item carries its KWCAG item number, WCAG success criterion, the reason behind the judgment, a confidence score and a suggested fix. Low-confidence judgments go to the review queue, where a person decides.',
    formatsLabel: 'Export formats',
    formats: ['Markdown', 'PDF', 'JSON', 'Korean', 'English'],
  },
};

// 화면낭독기가 제목을 먼저 읽도록 글을 앞에 두고, 넓은 화면에서만 카드를 왼쪽으로 옮긴다
export function ReportPreviewSection() {
  const messages = useMessages(MESSAGES);

  return (
    <LandingBand titleId="report-title" className="border-y-2 border-line bg-surface">
      <div className="grid items-center gap-[clamp(28px,5vw,64px)] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <div>
          <SectionIntro titleId="report-title" kicker={messages.kicker} title={messages.title} lead={messages.lead} />
          <ul aria-label={messages.formatsLabel} className="mt-5 flex flex-wrap gap-2">
            {messages.formats.map((format) => (
              <li key={format} className="rounded-full bg-paper px-3 py-1 text-sm font-semibold inset-ring-2 inset-ring-line">
                {format}
              </li>
            ))}
          </ul>
        </div>
        <ReportCard className="lg:order-first" />
      </div>
    </LandingBand>
  );
}

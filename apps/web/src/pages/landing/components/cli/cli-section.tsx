import { useMessages, type SiteLocale } from '@/app/i18n';
import { PET_KIND, PET_NAME } from '@/app/mascot';
import { LandingBand, SectionIntro } from '../../shared';
import { TerminalCard } from './terminal-card';

const MESSAGES: Record<SiteLocale, { title: string; lead: string }> = {
  ko: {
    title: '터미널과 코딩 AI에서도',
    lead: `명령 한 줄로 사이트 링크를 따라가며 검사해요. ${PET_NAME[PET_KIND.DOG].ko}는 Tab·Enter를 진짜로 눌러 보고, AI 판정은 API 키로 하거나 쓰고 있는 코딩 AI(MCP)에게 맡겨요.`,
  },
  en: {
    title: 'In your terminal and coding AI, too',
    lead: `One command follows your site's links and checks each page. ${PET_NAME[PET_KIND.DOG].en} really presses Tab and Enter, and AI judgment runs on your API key or goes to the coding AI you already use (MCP).`,
  },
};

export function CliSection() {
  const messages = useMessages(MESSAGES);

  return (
    <LandingBand id="cli" titleId="cli-title">
      <div className="grid items-center gap-[clamp(28px,5vw,64px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <SectionIntro titleId="cli-title" kicker="CLI · MCP" title={messages.title} lead={messages.lead} />
        <TerminalCard />
      </div>
    </LandingBand>
  );
}

import type { ReactNode } from 'react';
import { useMessages, type SiteLocale } from '@/app/i18n';
import { DocLink, InlineCode } from '../doc';
import { ModeCards } from './mode-cards';

const MESSAGES: Record<SiteLocale, { intro: ReactNode; cli: ReactNode }> = {
  ko: {
    intro: (
      <>
        <DocLink to="/try">체험하기</DocLink>
        의 ‘AI 판정’에서 세 가지 중 하나를 골라요. 실제 모델로 판정하는 두 방식은 한 번에 요소 150개까지 보낼 수 있어요.
      </>
    ),
    cli: (
      <>
        CLI에서는 환경 변수 <InlineCode>ANTHROPIC_API_KEY</InlineCode>로 API 판정을 하거나, MCP로 연결한 코딩 AI가 판정해요. 연결
        방법은{' '}
        <DocLink to="/start#mcp">시작하기</DocLink>
        에 있어요.
      </>
    ),
  },
  en: {
    intro: (
      <>
        Pick one of the three under ‘AI judgment’ in <DocLink to="/try">Try it</DocLink>. The two modes that judge with a real model
        can send up to 150 elements at once.
      </>
    ),
    cli: (
      <>
        In the CLI, judgment runs through the API with the <InlineCode>ANTHROPIC_API_KEY</InlineCode> environment variable, or a
        coding AI connected over MCP judges. See <DocLink to="/start#mcp">Get started</DocLink> for how to connect.
      </>
    ),
  },
};

export function ModesSection() {
  const messages = useMessages(MESSAGES);

  return (
    <>
      <p>{messages.intro}</p>
      <ModeCards />
      <p>{messages.cli}</p>
    </>
  );
}

import { DocLink, InlineCode } from '../doc';
import { ModeCards } from './mode-cards';

export function ModesSection() {
  return (
    <>
      <p>
        <DocLink to="/try">체험하기</DocLink>
        의 ‘AI 판정’에서 세 가지 중 하나를 골라요. 실제 모델로 판정하는 두 방식은 한 번에 요소 150개까지 보낼 수 있어요.
      </p>
      <ModeCards />
      <p>
        CLI에서는 환경 변수 <InlineCode>ANTHROPIC_API_KEY</InlineCode>로 API 판정을 하거나, MCP로 연결한 코딩 AI가 판정해요. 연결
        방법은{' '}
        <DocLink to="/start#mcp">시작하기</DocLink>
        에 있어요.
      </p>
    </>
  );
}

import { useMessages, type SiteLocale } from '@/app/i18n';
import { FactCard, InlineCode, type Fact } from '../doc';
import { MarkerSample } from './marker-sample';

interface JudgeCard {
  title: string;
  facts: readonly Fact[];
}

const MESSAGES: Record<SiteLocale, readonly JudgeCard[]> = {
  ko: [
    {
      title: '규칙 판정 · axe-core',
      facts: [
        { term: '누가', detail: 'axe-core 규칙 엔진이요. WCAG 2.0·2.1 A·AA와 2.2 AA 규칙, 권장 사항(best-practice)을 함께 돌려요.' },
        {
          term: '무엇을',
          detail:
            '속성이 “있는지”를 봐요. 이름 없는 버튼, 레이블 없는 입력칸, 글자 명도 대비처럼 코드로 정해지는 것이에요. axe가 알려 주는 WCAG 번호를 KWCAG 항목에 대응시켜요.',
        },
        {
          term: '어디서',
          detail:
            '체험하기는 이 브라우저 안에서 돌려요. 붙여 넣은 HTML을 DOMPurify로 정리하고, 화면 밖 프레임에 실제 크기(1280px 폭)로 그려서 대비·크기도 계산해요. CLI는 실제 Chrome 페이지에서 돌려요.',
        },
        { term: '화면 표시', detail: <MarkerSample judgedBy="rule" /> },
      ],
    },
    {
      title: 'AI 의미 판정',
      facts: [
        { term: '누가', detail: '언어 모델이요. 체험하기에서는 내 AI나 Claude API, CLI에서는 Claude API나 MCP로 연결한 코딩 AI가 판정해요.' },
        {
          term: '무엇을',
          detail:
            '내용이 “맞는지”를 봐요. 대체 텍스트가 그림 내용과 맞는지, 링크 문구로 목적지를 알 수 있는지, 색으로만 알리는지처럼 속성은 있지만 내용을 봐야 하는 것이에요. axe가 이미 찾은 위반은 다시 판정하지 않고 수정 코드만 받아요.',
        },
        { term: '어디서', detail: '판정 방식에 따라 달라요. 아래 ‘AI 판정 방식 세 가지’에 적었어요.' },
        { term: '화면 표시', detail: <MarkerSample judgedBy="ai" /> },
      ],
    },
    {
      title: '키보드 실측',
      facts: [
        { term: '누가', detail: 'CLI가 실제 Chrome에서 Tab·Enter를 진짜로 눌러 봐요.' },
        {
          term: '무엇을',
          detail:
            '키보드로 “닿는지”를 봐요. Tab 순서(5.3.2), 초점 표시(6.1.2), 초점 잘림(6.1.2), 키보드 트랩(6.1.1), 건너뛰기 링크 도착(6.4.1) 다섯 가지를 PC(1440×900)와 모바일(390×844) 화면 폭에서 각각 확인해요.',
        },
        {
          term: '어디서',
          detail: (
            <>
              CLI와 MCP(<InlineCode>check_page</InlineCode>·<InlineCode>check_site</InlineCode>)에서만 해요. 체험하기는 진짜 키를 누를
              수 없어서 하지 않아요.
            </>
          ),
        },
        { term: '화면 표시', detail: '리포트에 ‘키보드’ 출처로 적어요. 모바일 화면에서만 생기는 문제는 그렇다고 함께 알려 줘요.' },
      ],
    },
  ],
  en: [
    {
      title: 'Rule check · axe-core',
      facts: [
        { term: 'Who', detail: 'The axe-core rule engine. It runs WCAG 2.0 and 2.1 A/AA rules, WCAG 2.2 AA rules, and best practices together.' },
        {
          term: 'What',
          detail:
            'Checks whether attributes “exist”: buttons without a name, inputs without a label, text contrast, and other things the code decides. The WCAG numbers axe reports are mapped to KWCAG items.',
        },
        {
          term: 'Where',
          detail:
            'Try it runs it inside this browser. Pasted HTML is cleaned with DOMPurify and drawn at real size (1280px wide) in an off-screen frame, so contrast and size can be calculated too. The CLI runs it on real Chrome pages.',
        },
        { term: 'On screen', detail: <MarkerSample judgedBy="rule" /> },
      ],
    },
    {
      title: 'AI semantic judgment',
      facts: [
        {
          term: 'Who',
          detail:
            'A language model. In Try it, your own AI or the Claude API judges; in the CLI, the Claude API or a coding AI connected over MCP does.',
        },
        {
          term: 'What',
          detail:
            'Checks whether the content is “right”: does the alt text match the image, does the link text tell you where it goes, is something conveyed only by color. These are cases where the attribute exists but the content has to be read. Violations axe already found are not judged again; only a suggested fix is requested.',
        },
        { term: 'Where', detail: 'It depends on the judgment mode. See ‘Three ways to run AI judgment’ below.' },
        { term: 'On screen', detail: <MarkerSample judgedBy="ai" /> },
      ],
    },
    {
      title: 'Keyboard test',
      facts: [
        { term: 'Who', detail: 'The CLI really presses Tab and Enter in real Chrome.' },
        {
          term: 'What',
          detail:
            'Checks whether things are “reachable” by keyboard. It checks five things — Tab order (5.3.2), focus indicator (6.1.2), clipped focus (6.1.2), keyboard traps (6.1.1) and skip link destination (6.4.1) — at both PC (1440×900) and mobile (390×844) widths.',
        },
        {
          term: 'Where',
          detail: (
            <>
              Only in the CLI and MCP (<InlineCode>check_page</InlineCode> · <InlineCode>check_site</InlineCode>). Try it can’t press
              real keys, so it doesn’t run this test.
            </>
          ),
        },
        {
          term: 'On screen',
          detail: 'Recorded in the report with the ‘Keyboard’ source. Problems that occur only at mobile width are flagged as such.',
        },
      ],
    },
  ],
};

export function JudgeCards() {
  const cards = useMessages(MESSAGES);

  return (
    <div className="space-y-4">
      {cards.map((card) => (
        <FactCard key={card.title} title={card.title} facts={card.facts} />
      ))}
    </div>
  );
}

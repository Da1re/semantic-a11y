import type { ReactNode } from 'react';
import { useMessages, type SiteLocale } from '@/app/i18n';
import { InlineCode } from '../doc';

const MESSAGES: Record<SiteLocale, { intro: string; items: readonly ReactNode[]; outro: string }> = {
  ko: {
    intro: '자동 검사로 접근성 100%를 증명할 수는 없어요. 지금 알고 있는 한계는 이래요.',
    items: [
      'AI도 틀릴 수 있어요. 신뢰도가 높아도 근거를 읽어 보고, 낮은 판정은 사람이 확인해 주세요.',
      '체험하기에서는 키보드 실측을 하지 않아요. 진짜 키를 누를 수 없어서예요. 키보드 결과는 CLI와 MCP에서만 나와요.',
      '체험하기에 붙여 넣은 HTML은 스크립트를 빼고 정리한 뒤 점검해요. 스크립트가 그리는 내용은 점검되지 않을 수 있어요.',
      <>
        KWCAG 항목에 대응하지 않는 axe 권장 사항도 리포트에는 보여 주지만, CLI 종료 코드에서는 기본으로 실패로 치지 않아요.{' '}
        <InlineCode className="whitespace-nowrap">--strict</InlineCode>를 주면 실패로 쳐요.
      </>,
      <>
        AI 판정에는 비용 상한이 있어요. CLI는 페이지당 300개(<InlineCode className="whitespace-nowrap">--max-candidates</InlineCode>
        )까지 판정하고 넘는 후보는 리포트에 적어요. 체험하기는 한 번에 150개를 넘으면 보내지 않고 알려 줘요.
      </>,
      'CLI는 검사하는 동안 GET·HEAD 말고는 모든 요청을 막아요. 그래서 데이터가 덜 그려진 채로 검사했을 수 있어요(막은 요청 수는 리포트에 적어요).',
      'CLI는 로그인해야 보이는 화면을 아직 검사하지 못해요. 세션·쿠키를 넘기는 기능이 없어요.',
      'CLI는 iframe 안을 검사하지 않아요. 리포트에 개수만 적어요.',
      '화면낭독기가 실제로 읽어 주는 소리는 확인하지 않아요.',
      '수정 코드는 브라우저에 그려진 HTML 기준의 제안이에요. 소스(JSX 등)에 옮기는 일은 사람이나 코딩 AI가 해요.',
      'MCP 판정 묶음에는 검사할 페이지의 글이 그대로 들어가요. 믿을 수 없는 외부 사이트를 검사할 때는 코딩 AI의 파일 쓰기·명령 실행 권한을 확인해 주세요.',
    ],
    outro: '그래서 키보드만으로, 화면낭독기로 주요 흐름을 사람이 한 번 확인해 주세요.',
  },
  en: {
    intro: 'Automated checks can’t prove 100% accessibility. These are the limits we know of today.',
    items: [
      'AI can be wrong too. Even when confidence is high, read the reasoning, and have a person review low-confidence judgments.',
      'Try it doesn’t run the keyboard test, because it can’t press real keys. Keyboard results come only from the CLI and MCP.',
      'HTML pasted into Try it is cleaned, with scripts removed, before it’s checked. Content drawn by scripts may not be checked.',
      <>
        axe best practices with no matching KWCAG item are shown in the report, but by default they don’t count as failures in the
        CLI exit code. With <InlineCode className="whitespace-nowrap">--strict</InlineCode>, they do.
      </>,
      <>
        AI judgment has a cost limit. The CLI judges up to 300 per page (
        <InlineCode className="whitespace-nowrap">--max-candidates</InlineCode>) and notes the remaining candidates in the report.
        Try it won’t send more than 150 at once and tells you instead.
      </>,
      'While checking, the CLI blocks every request except GET and HEAD, so a page may have been checked with its data not fully rendered (the number of blocked requests is noted in the report).',
      'The CLI can’t check screens that need a login yet. There is no way to pass sessions or cookies.',
      'The CLI doesn’t check inside iframes. The report only notes how many there are.',
      'We don’t check what a screen reader actually reads out loud.',
      'Suggested fixes are based on the HTML rendered in the browser. Moving them into your source (JSX, etc.) is up to a person or a coding AI.',
      'MCP judgment batches include the text of the page being checked as is. When checking untrusted external sites, review your coding AI’s permissions for writing files and running commands.',
    ],
    outro: 'So please have a person go through the main flows once, using only the keyboard and with a screen reader.',
  },
};

export function LimitsSection() {
  const messages = useMessages(MESSAGES);

  return (
    <>
      <p>{messages.intro}</p>
      <ul className="list-disc space-y-2.5 pl-5">
        {messages.items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
      <p className="font-semibold">{messages.outro}</p>
    </>
  );
}

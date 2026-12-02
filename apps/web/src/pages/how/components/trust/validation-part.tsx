import type { ReactNode } from 'react';
import { useMessages, type SiteLocale } from '@/app/i18n';
import { DocSubheading, InlineCode } from '../doc';

interface ValidationMessages {
  title: string;
  intro: string;
  /** 한국어는 검증기(packages/core/src/judge/validate-judge-output.ts)가 돌려주는 이유 문구 그대로고, 영어는 그 번역이다 */
  rejectReasons: readonly string[];
  notes: readonly ReactNode[];
}

const MESSAGES: Record<SiteLocale, ValidationMessages> = {
  ko: {
    title: '답의 형식을 하나씩 검사해요',
    intro:
      '답은 정해진 JSON 형식으로 받아요. API로 판정할 때는 그 형식으로만 답하게 하고(구조화 출력), 내 AI와 MCP에는 형식을 글로 건네요. 어느 쪽이든 받은 답은 같은 검증기를 거치고, 아래에 걸리는 판정은 리포트에 넣지 않고 버려요.',
    rejectReasons: [
      '요청한 후보에 없는 선택자',
      '문서에서 요소 하나를 가리키지 않는 선택자',
      '기준표에 없는 KWCAG 번호',
      '판정이 pass·fail이 아님',
      '신뢰도가 0~1 사이 숫자가 아님',
      '한·영 근거가 비어 있음',
      '위반인데 심각도가 없음',
    ],
    notes: [
      <>
        수정 코드는 페이지 원문에 <strong>정확히 한 번</strong> 나오는 코드만 써요. 두 번 이상 나오면 엉뚱한 곳을 고칠 수 있어서,
        판정은 두고 수정 코드만 빼요.
      </>,
      '같은 요소·같은 항목의 판정이 둘이면 더 확신하는 쪽만 남겨요.',
      <>
        버린 수는 체험하기 결과에 함께 보여 주고, MCP에서는 <InlineCode>submit_judgements</InlineCode>가 받은 수·버린 수와 이유를
        돌려줘요.
      </>,
    ],
  },
  en: {
    title: 'Every answer’s format is checked',
    intro:
      'Answers come back in a fixed JSON format. When judging through the API, the model can only answer in that format (structured output); your own AI and MCP get the format in writing. Either way, every answer goes through the same validator, and any judgment caught by the checks below is dropped instead of going into the report.',
    rejectReasons: [
      'Selector not among the requested candidates',
      'Selector that doesn’t point to exactly one element in the document',
      'KWCAG number not in the criteria table',
      'Verdict is not pass or fail',
      'Confidence is not a number between 0 and 1',
      'Korean or English reasoning is empty',
      'Violation without a severity',
    ],
    notes: [
      <>
        Suggested fixes only use code that appears <strong>exactly once</strong> in the page source. If it appears more than once,
        the fix could change the wrong spot, so the judgment is kept and only the fix is removed.
      </>,
      'If there are two judgments for the same element and item, only the more confident one is kept.',
      <>
        The number dropped is shown with the Try it results, and in MCP, <InlineCode>submit_judgements</InlineCode> returns how many
        were accepted and dropped, with reasons.
      </>,
    ],
  },
};

export function ValidationPart() {
  const messages = useMessages(MESSAGES);

  return (
    <>
      <DocSubheading>{messages.title}</DocSubheading>
      <p>{messages.intro}</p>
      <ul className="grid gap-x-5 gap-y-1 rounded-2xl bg-surface px-5 py-3.5 text-[15px] inset-ring-2 inset-ring-line sm:grid-cols-2">
        {messages.rejectReasons.map((reason) => (
          <li key={reason} className="flex gap-2">
            <span aria-hidden="true" className="text-sub">
              ✕
            </span>
            {reason}
          </li>
        ))}
      </ul>
      <ul className="list-disc space-y-1.5 pl-5">
        {messages.notes.map((note, index) => (
          <li key={index}>{note}</li>
        ))}
      </ul>
    </>
  );
}

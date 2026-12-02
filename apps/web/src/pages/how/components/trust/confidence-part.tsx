import type { ReactNode } from 'react';
import { useMessages, type SiteLocale } from '@/app/i18n';
import { DocLink, DocSubheading, DocTable } from '../doc';

interface ConfidenceMessages {
  title: string;
  intro: string;
  caption: string;
  columns: readonly string[];
  /** 구간은 기준서(rubric.md), 70% 경계는 to-ai-violations.ts의 needsReview를 따른다 */
  rows: readonly (readonly [string, string, string])[];
  notes: readonly ReactNode[];
}

const MESSAGES: Record<SiteLocale, ConfidenceMessages> = {
  ko: {
    title: '확신이 70%에 못 미치면 사람이 봐요',
    intro: 'AI는 판정마다 신뢰도(0~1)를 함께 내요. 기준서는 지어내지 말고, 모르면 신뢰도를 낮추고 무엇을 확인해야 하는지 적으라고 해요.',
    caption: '신뢰도 구간',
    columns: ['신뢰도', '뜻', '처리'],
    rows: [
      ['0.9 이상', '코드와 이미지로 확실히 보여요.', '확정'],
      ['0.7 ~ 0.9', '근거는 있지만 맥락에 따라 달라질 수 있어요.', '확정'],
      ['0.7 미만', '이미지를 못 봤거나, 그림 속 글자·목적지를 확인할 수 없어요.', '사람 확인'],
    ],
    notes: [
      '이미지를 보지 못하고 한 대체 텍스트(5.1.1) 판정은 모델이 확신해도 신뢰도를 0.69로 낮춰 사람 확인으로 보내요.',
      '키보드 실측도 같은 0.7 기준이에요. 확신이 낮은 측정은 위반으로 확정하지 않아요.',
      <>
        사람 확인 판정은 확정 위반으로 세지 않고, CLI 종료 코드에서도 실패로 치지 않아요. 체험하기의{' '}
        <DocLink to="/try/review">사람 확인</DocLink> 탭에서 승인하거나 사유를 적어 반려해요.
      </>,
    ],
  },
  en: {
    title: 'Below 70% confidence, a person takes a look',
    intro: 'AI gives a confidence (0–1) with every judgment. The rubric tells it not to make things up: when unsure, lower the confidence and write down what needs checking.',
    caption: 'Confidence ranges',
    columns: ['Confidence', 'Meaning', 'Handling'],
    rows: [
      ['0.9 or higher', 'Clearly visible from the code and image.', 'Confirmed'],
      ['0.7 – 0.9', 'There is evidence, but it may depend on context.', 'Confirmed'],
      ['Below 0.7', 'The image wasn’t seen, or text in the image or the destination couldn’t be verified.', 'Human review'],
    ],
    notes: [
      'Alt text (5.1.1) judgments made without seeing the image are lowered to 0.69 confidence and sent to human review, even if the model is sure.',
      'The keyboard test uses the same 0.7 threshold. Low-confidence measurements are not confirmed as violations.',
      <>
        Judgments in human review aren’t counted as confirmed violations and don’t count as failures in the CLI exit code either.
        Approve them, or reject them with a reason, in the <DocLink to="/try/review">Human review</DocLink> tab of Try it.
      </>,
    ],
  },
};

export function ConfidencePart() {
  const messages = useMessages(MESSAGES);

  return (
    <>
      <DocSubheading>{messages.title}</DocSubheading>
      <p>{messages.intro}</p>
      <DocTable caption={messages.caption} columns={messages.columns} rows={messages.rows} />
      <ul className="list-disc space-y-1.5 pl-5">
        {messages.notes.map((note, index) => (
          <li key={index}>{note}</li>
        ))}
      </ul>
    </>
  );
}

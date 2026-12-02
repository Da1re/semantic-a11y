import type { ReactNode } from 'react';
import { useMessages, type SiteLocale } from '@/app/i18n';
import { DocSubheading, DocTable, InlineCode } from '../doc';

type Row = readonly [string, ...string[]];

interface AccuracyMessages {
  title: string;
  intro: string;
  sampleCaption: string;
  sampleColumns: readonly string[];
  // samples/*/expected.json에서 센 수(2026-12-02). 샘플 정답을 고치면 같이 고친다
  sampleRows: readonly Row[];
  compare: ReactNode;
  columnCaption: string;
  columnColumns: readonly string[];
  /** 칸의 뜻은 packages/core/src/report/evaluate-judgements.ts를 따른다 */
  columnRows: readonly Row[];
  mockNote: string;
}

const MESSAGES: Record<SiteLocale, AccuracyMessages> = {
  ko: {
    title: '샘플 정답표로 채점해요',
    intro:
      '체험하기 샘플 세 개마다 정답 라벨을 만들어 두었어요. 판정 결과를 정답과 맞춰 보면, 판정하는 쪽이 바뀌어도 같은 잣대로 성능을 볼 수 있어요. 요소(선택자)와 KWCAG 항목이 둘 다 같아야 맞힌 것으로 세요.',
    sampleCaption: '샘플별 정답 라벨 수',
    sampleColumns: ['샘플', '규칙 판정 라벨', 'AI 판정 라벨'],
    sampleRows: [
      ['쇼핑몰 상품 상세', '위반 3 · 정상 1', '위반 11 · 정상 3'],
      ['회원가입 폼', '위반 3 · 정상 2', '위반 9 · 정상 1'],
      ['기관 공지·통계', '위반 5 · 정상 1', '위반 8 · 정상 2'],
    ],
    compare: (
      <>
        정상 라벨은 오탐을 잡으려고 넣었어요. 결과는 체험하기의 ‘정답 대비’에 아래 칸으로 보여 줘요. CLI에서는{' '}
        <InlineCode className="whitespace-nowrap">--expect &lt;파일&gt;</InlineCode>로 같은 비교를 해요.
      </>
    ),
    columnCaption: '정답 대비 칸의 뜻',
    columnColumns: ['칸', '뜻'],
    columnRows: [
      ['맞음', '위반을 위반으로, 정상을 정상으로 본 수'],
      ['놓침', '위반인데 찾지 못한 수'],
      ['오탐', '정상인데 위반으로 본 수'],
      ['정답표 밖', '정답표에 없는 요소·항목을 위반으로 본 수. 틀렸다는 뜻이 아니라 정답표가 다루지 않은 것이에요.'],
    ],
    mockNote:
      '샘플 결과(mock)는 정답에 맞춰 준비한 판정이라 AI 줄이 모두 맞음인 게 정상이에요. 실제 성능은 내 AI나 API 키로 판정해 확인해요.',
  },
  en: {
    title: 'Scored against sample answer keys',
    intro:
      'Each of the three Try it samples has its own answer labels. Comparing judgments with the answers lets you measure performance with the same yardstick even when the judge changes. A judgment counts as a hit only when both the element (selector) and the KWCAG item match.',
    sampleCaption: 'Answer labels per sample',
    sampleColumns: ['Sample', 'Rule check labels', 'AI judgment labels'],
    sampleRows: [
      ['Shop product page', '3 violations · 1 pass', '11 violations · 3 passes'],
      ['Sign-up form', '3 violations · 2 passes', '9 violations · 1 pass'],
      ['Public notice and statistics', '5 violations · 1 pass', '8 violations · 2 passes'],
    ],
    compare: (
      <>
        Pass labels are there to catch false positives. Results appear in Try it’s ‘Answer comparison’ with the columns below. In
        the CLI, <InlineCode className="whitespace-nowrap">--expect &lt;file&gt;</InlineCode> does the same comparison.
      </>
    ),
    columnCaption: 'What the answer comparison columns mean',
    columnColumns: ['Column', 'Meaning'],
    columnRows: [
      ['Correct', 'Violations seen as violations, plus passes seen as passes'],
      ['Missed', 'Violations that weren’t found'],
      ['False positive', 'Passes seen as violations'],
      [
        'Outside answer key',
        'Elements or items not in the answer key that were seen as violations. This doesn’t mean they’re wrong; the answer key just doesn’t cover them.',
      ],
    ],
    mockNote:
      'Sample results (mock) are judgments prepared to match the answers, so an all-correct AI row is expected. To see real performance, judge with your own AI or an API key.',
  },
};

export function AccuracyPart() {
  const messages = useMessages(MESSAGES);

  return (
    <>
      <DocSubheading>{messages.title}</DocSubheading>
      <p>{messages.intro}</p>
      <DocTable caption={messages.sampleCaption} columns={messages.sampleColumns} rows={messages.sampleRows} />
      <p>{messages.compare}</p>
      <DocTable caption={messages.columnCaption} columns={messages.columnColumns} rows={messages.columnRows} />
      <p className="text-[15px] text-sub">{messages.mockNote}</p>
    </>
  );
}

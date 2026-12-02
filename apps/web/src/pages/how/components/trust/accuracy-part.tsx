import { DocSubheading, DocTable, InlineCode } from '../doc';

// 칸의 뜻은 packages/core/src/report/evaluate-judgements.ts를 따른다
const COLUMN_ROWS = [
  ['맞음', '위반을 위반으로, 정상을 정상으로 본 수'],
  ['놓침', '위반인데 찾지 못한 수'],
  ['오탐', '정상인데 위반으로 본 수'],
  ['정답표 밖', '정답표에 없는 요소·항목을 위반으로 본 수. 틀렸다는 뜻이 아니라 정답표가 다루지 않은 것이에요.'],
] as const;

// samples/*/expected.json에서 센 수(2026-12-02). 샘플 정답을 고치면 같이 고친다
const SAMPLE_ROWS = [
  ['쇼핑몰 상품 상세', '위반 3 · 정상 1', '위반 11 · 정상 3'],
  ['회원가입 폼', '위반 3 · 정상 2', '위반 9 · 정상 1'],
  ['기관 공지·통계', '위반 5 · 정상 1', '위반 8 · 정상 2'],
] as const;

export function AccuracyPart() {
  return (
    <>
      <DocSubheading>샘플 정답표로 채점해요</DocSubheading>
      <p>
        체험하기 샘플 세 개마다 정답 라벨을 만들어 두었어요. 판정 결과를 정답과 맞춰 보면, 판정하는 쪽이 바뀌어도 같은 잣대로 성능을 볼
        수 있어요. 요소(선택자)와 KWCAG 항목이 둘 다 같아야 맞힌 것으로 세요.
      </p>
      <DocTable caption="샘플별 정답 라벨 수" columns={['샘플', '규칙 판정 라벨', 'AI 판정 라벨']} rows={SAMPLE_ROWS} />
      <p>
        정상 라벨은 오탐을 잡으려고 넣었어요. 결과는 체험하기의 ‘정답 대비’에 아래 칸으로 보여 줘요. CLI에서는{' '}
        <InlineCode className="whitespace-nowrap">--expect &lt;파일&gt;</InlineCode>로 같은 비교를 해요.
      </p>
      <DocTable caption="정답 대비 칸의 뜻" columns={['칸', '뜻']} rows={COLUMN_ROWS} />
      <p className="text-[15px] text-sub">
        샘플 결과(mock)는 정답에 맞춰 준비한 판정이라 AI 줄이 모두 맞음인 게 정상이에요. 실제 성능은 내 AI나 API 키로 판정해 확인해요.
      </p>
    </>
  );
}

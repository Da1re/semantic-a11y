import { DocLink, DocSubheading, DocTable } from '../doc';

// 구간은 기준서(rubric.md), 70% 경계는 to-ai-violations.ts의 needsReview를 따른다
const CONFIDENCE_ROWS = [
  ['0.9 이상', '코드와 이미지로 확실히 보여요.', '확정'],
  ['0.7 ~ 0.9', '근거는 있지만 맥락에 따라 달라질 수 있어요.', '확정'],
  ['0.7 미만', '이미지를 못 봤거나, 그림 속 글자·목적지를 확인할 수 없어요.', '사람 확인'],
] as const;

export function ConfidencePart() {
  return (
    <>
      <DocSubheading>확신이 70%에 못 미치면 사람이 봐요</DocSubheading>
      <p>
        AI는 판정마다 신뢰도(0~1)를 함께 내요. 기준서는 지어내지 말고, 모르면 신뢰도를 낮추고 무엇을 확인해야 하는지 적으라고 해요.
      </p>
      <DocTable caption="신뢰도 구간" columns={['신뢰도', '뜻', '처리']} rows={CONFIDENCE_ROWS} />
      <ul className="list-disc space-y-1.5 pl-5">
        <li>이미지를 보지 못하고 한 대체 텍스트(5.1.1) 판정은 모델이 확신해도 신뢰도를 0.69로 낮춰 사람 확인으로 보내요.</li>
        <li>키보드 실측도 같은 0.7 기준이에요. 확신이 낮은 측정은 위반으로 확정하지 않아요.</li>
        <li>
          사람 확인 판정은 확정 위반으로 세지 않고, CLI 종료 코드에서도 실패로 치지 않아요. 체험하기의{' '}
          <DocLink to="/try/review">사람 확인</DocLink>{' '}
          탭에서 승인하거나 사유를 적어 반려해요.
        </li>
      </ul>
    </>
  );
}

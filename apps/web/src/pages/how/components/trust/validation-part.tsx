import { DocSubheading, InlineCode } from '../doc';

// 검증기(packages/core/src/judge/validate-judge-output.ts)가 돌려주는 이유 문구 그대로다
const REJECT_REASONS = [
  '요청한 후보에 없는 선택자',
  '문서에서 요소 하나를 가리키지 않는 선택자',
  '기준표에 없는 KWCAG 번호',
  '판정이 pass·fail이 아님',
  '신뢰도가 0~1 사이 숫자가 아님',
  '한·영 근거가 비어 있음',
  '위반인데 심각도가 없음',
] as const;

export function ValidationPart() {
  return (
    <>
      <DocSubheading>답의 형식을 하나씩 검사해요</DocSubheading>
      <p>
        답은 정해진 JSON 형식으로 받아요. API로 판정할 때는 그 형식으로만 답하게 하고(구조화 출력), 내 AI와 MCP에는 형식을 글로
        건네요. 어느 쪽이든 받은 답은 같은 검증기를 거치고, 아래에 걸리는 판정은 리포트에 넣지 않고 버려요.
      </p>
      <ul className="grid gap-x-5 gap-y-1 rounded-2xl bg-surface px-5 py-3.5 text-[15px] inset-ring-2 inset-ring-line sm:grid-cols-2">
        {REJECT_REASONS.map((reason) => (
          <li key={reason} className="flex gap-2">
            <span aria-hidden="true" className="text-sub">
              ✕
            </span>
            {reason}
          </li>
        ))}
      </ul>
      <ul className="list-disc space-y-1.5 pl-5">
        <li>
          수정 코드는 페이지 원문에 <strong>정확히 한 번</strong> 나오는 코드만 써요. 두 번 이상 나오면 엉뚱한 곳을 고칠 수 있어서,
          판정은 두고 수정 코드만 빼요.
        </li>
        <li>같은 요소·같은 항목의 판정이 둘이면 더 확신하는 쪽만 남겨요.</li>
        <li>
          버린 수는 체험하기 결과에 함께 보여 주고, MCP에서는 <InlineCode>submit_judgements</InlineCode>가 받은 수·버린 수와 이유를
          돌려줘요.
        </li>
      </ul>
    </>
  );
}

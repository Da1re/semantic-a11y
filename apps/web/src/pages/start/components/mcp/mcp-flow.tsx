import { InlineCode } from '../doc';

// 도구 이름은 packages/cli/src/mcp/register-*.ts에 등록된 이름 그대로다
export function McpFlow() {
  return (
    <>
      <ol className="list-decimal space-y-2 pl-5 marker:font-semibold marker:text-sub">
        <li>
          <InlineCode>check_page</InlineCode>로 페이지 하나를 규칙과 키보드로 검사해요. 결과와 함께 AI 판정 1번 묶음(기준서·답
          형식·후보)을 돌려줘요.
        </li>
        <li>
          코딩 AI가 기준서대로 판정해 <InlineCode>submit_judgements</InlineCode>로 내요. 같은 검증기로 확인해 받은 수·버린 수와
          이유를 알려 줘요.
        </li>
        <li>
          묶음이 더 있으면 <InlineCode>get_judge_batch</InlineCode>로 받아 판정하고 다시 <InlineCode>submit_judgements</InlineCode>
          로 내요.
        </li>
        <li>마지막 묶음을 내면 리포트 파일을 쓰고, 전체 위반 목록과 리포트 경로를 돌려줘요.</li>
      </ol>
      <p>
        여러 페이지를 한 번에 보려면 <InlineCode>check_site</InlineCode>를 써요. 규칙과 키보드로만 검사하고, AI 판정은 페이지마다{' '}
        <InlineCode>check_page</InlineCode>로 해요.
      </p>
    </>
  );
}

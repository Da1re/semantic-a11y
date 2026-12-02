import { CodeBlock, DocSubheading, DocTable, InlineCode } from '../doc';

export function QuickSection() {
  return (
    <>
      <p>
        검사할 대상을 하나 주고 실행해요. 개발 서버 주소를 주면 그 페이지부터 같은 사이트 링크를 따라가며 규칙 검사와 키보드 검사를
        해요.
      </p>
      <CodeBlock caption="터미널 · 검사 실행" code="npx semantic-a11y http://localhost:5173" />
      <p>
        Chrome이 없으면 먼저 <InlineCode>npx playwright install chrome</InlineCode>으로 설치해 주세요.
      </p>
      <DocSubheading>검사할 대상은 세 가지로 줄 수 있어요</DocSubheading>
      <DocTable
        caption="입력별 동작"
        columns={['입력', '동작']}
        rows={[
          [
            '주소',
            <>
              그 페이지부터 같은 사이트 링크를 따라가며 검사해요(<InlineCode className="whitespace-nowrap">--max-pages</InlineCode>까지).
            </>,
          ],
          [
            <>
              빌드 폴더(<InlineCode>./dist</InlineCode>)
            </>,
            <>
              폴더를 로컬 서버로 띄우고 <InlineCode>/</InlineCode>부터 따라가요. 없는 경로는 <InlineCode>index.html</InlineCode>로
              돌려서 SPA도 돼요.
            </>,
          ],
          ['HTML 파일', '그 페이지 하나만 검사해요.'],
        ]}
      />
      <p className="text-[15px] text-sub">
        검사하는 동안 GET·HEAD 말고는 모든 요청을 막아요. 그래서 저장·삭제 같은 요청이 앱 데이터를 바꾸지 않아요. 대신 데이터가 덜
        그려졌을 수 있고, 막은 요청이 있으면 리포트에 그 수를 적어요.
      </p>
    </>
  );
}

import { DocSubheading, DocTable, InlineCode } from '../doc';

// 기호는 색 없이도 뜻이 전해지게 CLI가 글자와 함께 찍는 것(packages/cli/src/output/print-summary.ts)이다
const SYMBOL_ROWS = [
  ['✖', '확정 위반이 있어요. 검사하지 못한 페이지에도 붙어요.'],
  ['✔', '확정 위반이 없어요.'],
  ['△', '사람 확인이 필요한 판정의 수예요. 확정 위반으로 세지 않아요.'],
  ['–', '건너뛴 페이지예요.'],
] as const;

const EXIT_CODE_ROWS = [
  ['0', '확정 위반 없음'],
  [
    '1',
    <>
      확정 위반 있음. 기본은 KWCAG 항목에 대응하는 위반만 쳐요.{' '}
      <InlineCode className="whitespace-nowrap">--strict</InlineCode>면 axe 권장 사항도 쳐요. ‘사람 확인 필요’는 실패로 치지 않아요.
    </>,
  ],
  ['2', '실행 오류이거나 요청한 검사를 다 하지 못함(접속 실패, AI 판정 실패 등)'],
] as const;

export function ResultsSection() {
  return (
    <>
      <p>
        터미널에는 페이지마다 한 줄 요약이 나와요. 기호, 확정 위반 수, 확인 필요 수, 출처별(규칙 / AI / 키보드) 위반 수, 주소 순이에요.
        그 아래에 확정 위반 앞 5건이 붙고, 전체는 리포트 파일에 있어요.
      </p>
      <DocTable caption="터미널 요약 기호" columns={['기호', '뜻']} rows={SYMBOL_ROWS} />
      <DocSubheading>리포트 파일</DocSubheading>
      <ul className="list-disc space-y-1.5 pl-5">
        <li>
          <InlineCode>.semantic-a11y/&lt;시각&gt;/report.md</InlineCode>와 <InlineCode>report.json</InlineCode>에 쓰고, 같은 내용을{' '}
          <InlineCode>.semantic-a11y/latest/</InlineCode>에도 써요.
        </li>
        <li>
          리포트 폴더 안에 <InlineCode>*</InlineCode> 한 줄짜리 <InlineCode>.gitignore</InlineCode>를 만들어 리포트가 커밋되지 않게
          해요.
        </li>
        <li>수정 코드는 브라우저에 그려진 HTML 기준의 제안이에요. 소스(JSX 등)에 옮기는 일은 사람이나 코딩 AI가 해요.</li>
      </ul>
      <DocSubheading>종료 코드</DocSubheading>
      <DocTable caption="종료 코드" columns={['코드', '뜻']} rows={EXIT_CODE_ROWS} />
    </>
  );
}

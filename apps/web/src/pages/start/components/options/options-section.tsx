import { Fragment } from 'react';
import { DocTable, InlineCode } from '../doc';

// packages/cli/README.md의 옵션 표를 따른다(이름은 src/args.ts에서 확인)
const OPTIONS = [
  ['--pages "/,/list"', '검사할 경로를 정해요. 주면 링크를 따라가지 않아요.'],
  ['--max-pages 20', '따라갈 페이지 수 상한이에요.'],
  ['--viewport pc,mobile', '키보드 검사를 할 화면 폭이에요(pc 1440×900, mobile 390×844).'],
  ['--no-keyboard', '키보드 검사를 꺼요.'],
  ['--exclude <선택자>', '검사에서 뺄 영역이에요(광고·서드파티 위젯 등). 여러 번 쓸 수 있어요.'],
  [
    '--judge none|api',
    <>
      AI 판정 방식이에요. 기본값은 <InlineCode className="wrap-anywhere">ANTHROPIC_API_KEY</InlineCode>가 있으면 api, 없으면 none이에요.
    </>,
  ],
  ['--model <id>', 'AI 판정 모델이에요(기본 claude-sonnet-5-5).'],
  ['--max-candidates 300', '페이지당 AI 판정 상한이에요(비용). 넘는 후보는 판정하지 않고 리포트에 적어요.'],
  ['--strict', 'KWCAG에 대응하지 않는 axe 권장 사항도 실패로 쳐요.'],
  ['--lang ko|en', '리포트 언어예요(기본 ko).'],
  ['--out .semantic-a11y', '리포트 폴더예요.'],
] as const;

// 하이픈에서 접히면 '--max-'와 'pages'처럼 다른 글자로 읽혀서, 옵션은 빈칸에서만 줄을 바꾼다
function toOptionCode(option: string) {
  return (
    <InlineCode key={option}>
      {option.split(' ').map((part, index) => (
        <Fragment key={part}>
          {index > 0 && ' '}
          <span className="whitespace-nowrap">{part}</span>
        </Fragment>
      ))}
    </InlineCode>
  );
}

export function OptionsSection() {
  return (
    <>
      <DocTable
        caption="자주 쓰는 옵션"
        columns={['옵션', '설명']}
        rows={OPTIONS.map(([option, description]) => [toOptionCode(option), description])}
      />
      <p>
        전체 옵션은 <InlineCode>npx semantic-a11y --help</InlineCode>로 볼 수 있어요.
      </p>
    </>
  );
}

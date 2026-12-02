import { Fragment, type ReactNode } from 'react';
import { useMessages, type SiteLocale } from '@/app/i18n';
import { DocTable, InlineCode } from '../doc';

interface OptionsMessages {
  caption: string;
  columns: readonly string[];
  /** packages/cli/README.md의 옵션 표를 따른다(이름은 src/args.ts에서 확인). 자리 표시(<선택자>)만 언어에 맞춘다 */
  options: readonly (readonly [string, ReactNode])[];
  help: ReactNode;
}

const MESSAGES: Record<SiteLocale, OptionsMessages> = {
  ko: {
    caption: '자주 쓰는 옵션',
    columns: ['옵션', '설명'],
    options: [
      ['--pages "/,/list"', '검사할 경로를 정해요. 주면 링크를 따라가지 않아요.'],
      ['--max-pages 20', '따라갈 페이지 수 상한이에요.'],
      ['--viewport pc,mobile', '키보드 검사를 할 화면 폭이에요(pc 1440×900, mobile 390×844).'],
      ['--no-keyboard', '키보드 검사를 꺼요.'],
      ['--no-pdf', '디자인 PDF 보고서(report.pdf)를 만들지 않아요.'],
      ['--exclude <선택자>', '검사에서 뺄 영역이에요(광고·서드파티 위젯 등). 여러 번 쓸 수 있어요.'],
      [
        '--judge none|api',
        <>
          AI 판정 방식이에요. 기본값은 <InlineCode className="wrap-anywhere">ANTHROPIC_API_KEY</InlineCode>가 있으면 api, 없으면
          none이에요.
        </>,
      ],
      ['--model <id>', 'AI 판정 모델이에요(기본 claude-sonnet-5-5).'],
      ['--max-candidates 300', '페이지당 AI 판정 상한이에요(비용). 넘는 후보는 판정하지 않고 리포트에 적어요.'],
      ['--strict', 'KWCAG에 대응하지 않는 axe 권장 사항도 실패로 쳐요.'],
      ['--lang ko|en', '리포트 언어예요(기본 ko).'],
      ['--out .semantic-a11y', '리포트 폴더예요.'],
    ],
    help: (
      <>
        전체 옵션은 <InlineCode>npx @dalre/semantic-a11y --help</InlineCode>로 볼 수 있어요.
      </>
    ),
  },
  en: {
    caption: 'Common options',
    columns: ['Option', 'Description'],
    options: [
      ['--pages "/,/list"', 'Sets the paths to check. When given, links are not followed.'],
      ['--max-pages 20', 'The maximum number of pages to follow.'],
      ['--viewport pc,mobile', 'Screen widths for the keyboard test (pc 1440×900, mobile 390×844).'],
      ['--no-keyboard', 'Turns off the keyboard test.'],
      ['--no-pdf', "Doesn't create the designed PDF report (report.pdf)."],
      ['--exclude <selector>', 'An area to leave out of the check (ads, third-party widgets, etc.). Can be used more than once.'],
      [
        '--judge none|api',
        <>
          How AI judgment runs. Defaults to api if <InlineCode className="wrap-anywhere">ANTHROPIC_API_KEY</InlineCode> is set,
          otherwise none.
        </>,
      ],
      ['--model <id>', 'The model for AI judgment (default claude-sonnet-5-5).'],
      ['--max-candidates 300', 'The per-page limit on AI judgments (cost). Candidates over the limit are not judged and are noted in the report.'],
      ['--strict', 'Also counts axe best practices with no KWCAG item as failures.'],
      ['--lang ko|en', 'The report language (default ko).'],
      ['--out .semantic-a11y', 'The report folder.'],
    ],
    help: (
      <>
        See all options with <InlineCode>npx @dalre/semantic-a11y --help</InlineCode>.
      </>
    ),
  },
};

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
  const messages = useMessages(MESSAGES);

  return (
    <>
      <DocTable
        caption={messages.caption}
        columns={messages.columns}
        rows={messages.options.map(([option, description]) => [toOptionCode(option), description])}
      />
      <p>{messages.help}</p>
    </>
  );
}

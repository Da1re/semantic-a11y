import type { ReactNode } from 'react';
import { useMessages, type SiteLocale } from '@/app/i18n';
import { CodeBlock, DocSubheading, DocTable, InlineCode } from '../doc';

interface QuickMessages {
  intro: string;
  caption: string;
  chrome: ReactNode;
  inputsTitle: string;
  tableCaption: string;
  columns: readonly string[];
  rows: readonly (readonly [ReactNode, ReactNode])[];
  note: string;
}

const MESSAGES: Record<SiteLocale, QuickMessages> = {
  ko: {
    intro:
      '검사할 대상을 하나 주고 실행해요. 개발 서버 주소를 주면 그 페이지부터 같은 사이트 링크를 따라가며 규칙 검사와 키보드 검사를 해요.',
    caption: '터미널 · 검사 실행',
    chrome: (
      <>
        Chrome이 없으면 먼저 <InlineCode>npx playwright install chrome</InlineCode>으로 설치해 주세요.
      </>
    ),
    inputsTitle: '검사할 대상은 세 가지로 줄 수 있어요',
    tableCaption: '입력별 동작',
    columns: ['입력', '동작'],
    rows: [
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
    ],
    note: '검사하는 동안 GET·HEAD 말고는 모든 요청을 막아요. 그래서 저장·삭제 같은 요청이 앱 데이터를 바꾸지 않아요. 대신 데이터가 덜 그려졌을 수 있고, 막은 요청이 있으면 리포트에 그 수를 적어요.',
  },
  en: {
    intro:
      'Give it one target and run it. With a dev server URL, it starts from that page and follows links within the same site, running rule checks and keyboard tests.',
    caption: 'Terminal · Run a check',
    chrome: (
      <>
        If you don’t have Chrome, install it first with <InlineCode>npx playwright install chrome</InlineCode>.
      </>
    ),
    inputsTitle: 'You can give it three kinds of targets',
    tableCaption: 'Behavior by input',
    columns: ['Input', 'Behavior'],
    rows: [
      [
        'URL',
        <>
          Starts from that page and follows links within the same site (up to{' '}
          <InlineCode className="whitespace-nowrap">--max-pages</InlineCode>).
        </>,
      ],
      [
        <>
          Build folder (<InlineCode>./dist</InlineCode>)
        </>,
        <>
          Serves the folder on a local server and follows links from <InlineCode>/</InlineCode>. Unknown paths fall back to{' '}
          <InlineCode>index.html</InlineCode>, so SPAs work too.
        </>,
      ],
      ['HTML file', 'Checks just that one page.'],
    ],
    note: 'While checking, it blocks every request except GET and HEAD, so requests like save or delete don’t change your app’s data. The trade-off is that some data may not be rendered, and if any requests were blocked, the report notes how many.',
  },
};

export function QuickSection() {
  const messages = useMessages(MESSAGES);

  return (
    <>
      <p>{messages.intro}</p>
      <CodeBlock caption={messages.caption} code="npx @dalre/semantic-a11y http://localhost:5173" />
      <p>{messages.chrome}</p>
      <DocSubheading>{messages.inputsTitle}</DocSubheading>
      <DocTable caption={messages.tableCaption} columns={messages.columns} rows={messages.rows} />
      <p className="text-[15px] text-sub">{messages.note}</p>
    </>
  );
}

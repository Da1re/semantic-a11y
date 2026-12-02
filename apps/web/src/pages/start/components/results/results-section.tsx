import type { ReactNode } from 'react';
import { useMessages, type SiteLocale } from '@/app/i18n';
import { DocSubheading, DocTable, InlineCode } from '../doc';

type Row = readonly [ReactNode, ReactNode];

interface ResultsMessages {
  intro: string;
  symbolCaption: string;
  symbolColumns: readonly string[];
  /** 기호는 색 없이도 뜻이 전해지게 CLI가 글자와 함께 찍는 것(packages/cli/src/output/print-summary.ts)이다 */
  symbolRows: readonly Row[];
  filesTitle: string;
  files: readonly ReactNode[];
  exitTitle: string;
  exitColumns: readonly string[];
  exitRows: readonly Row[];
}

const MESSAGES: Record<SiteLocale, ResultsMessages> = {
  ko: {
    intro:
      '터미널에는 페이지마다 한 줄 요약이 나와요. 기호, 확정 위반 수, 확인 필요 수, 출처별(규칙 / AI / 키보드) 위반 수, 주소 순이에요. 그 아래에 확정 위반 앞 5건이 붙고, 전체는 리포트 파일에 있어요.',
    symbolCaption: '터미널 요약 기호',
    symbolColumns: ['기호', '뜻'],
    symbolRows: [
      ['✖', '확정 위반이 있어요. 검사하지 못한 페이지에도 붙어요.'],
      ['✔', '확정 위반이 없어요.'],
      ['△', '사람 확인이 필요한 판정의 수예요. 확정 위반으로 세지 않아요.'],
      ['–', '건너뛴 페이지예요.'],
    ],
    filesTitle: '리포트 파일',
    files: [
      <>
        <InlineCode>.semantic-a11y/&lt;시각&gt;/report.md</InlineCode>·<InlineCode>report.json</InlineCode>·<InlineCode>report.pdf</InlineCode>에
        쓰고, 같은 내용을 <InlineCode>.semantic-a11y/latest/</InlineCode>에도 써요.
      </>,
      <>
        <InlineCode>report.pdf</InlineCode>는 체험하기의 PDF와 같은 디자인 보고서예요. 여러 페이지를 점검하면 페이지별로 묶어요. 필요 없으면{' '}
        <InlineCode>--no-pdf</InlineCode>로 꺼요.
      </>,
      <>
        리포트 폴더 안에 <InlineCode>*</InlineCode> 한 줄짜리 <InlineCode>.gitignore</InlineCode>를 만들어 리포트가 커밋되지 않게
        해요.
      </>,
      '수정 코드는 브라우저에 그려진 HTML 기준의 제안이에요. 소스(JSX 등)에 옮기는 일은 사람이나 코딩 AI가 해요.',
    ],
    exitTitle: '종료 코드',
    exitColumns: ['코드', '뜻'],
    exitRows: [
      ['0', '확정 위반 없음'],
      [
        '1',
        <>
          확정 위반 있음. 기본은 KWCAG 항목에 대응하는 위반만 쳐요.{' '}
          <InlineCode className="whitespace-nowrap">--strict</InlineCode>면 axe 권장 사항도 쳐요. ‘사람 확인 필요’는 실패로 치지
          않아요.
        </>,
      ],
      ['2', '실행 오류이거나 요청한 검사를 다 하지 못함(접속 실패, AI 판정 실패 등)'],
    ],
  },
  en: {
    intro:
      'The terminal prints a one-line summary per page: the symbol, confirmed violations, needs-review count, violations by source (rule / AI / keyboard), and the URL, in that order. The first 5 confirmed violations follow below it, and the full list is in the report files.',
    symbolCaption: 'Terminal summary symbols',
    symbolColumns: ['Symbol', 'Meaning'],
    symbolRows: [
      ['✖', 'There are confirmed violations. Also shown for pages that couldn’t be checked.'],
      ['✔', 'No confirmed violations.'],
      ['△', 'The number of judgments that need human review. They are not counted as confirmed violations.'],
      ['–', 'A skipped page.'],
    ],
    filesTitle: 'Report files',
    files: [
      <>
        Written to <InlineCode>.semantic-a11y/&lt;timestamp&gt;/report.md</InlineCode>, <InlineCode>report.json</InlineCode>, and{' '}
        <InlineCode>report.pdf</InlineCode>, with the same content also written to <InlineCode>.semantic-a11y/latest/</InlineCode>.
      </>,
      <>
        <InlineCode>report.pdf</InlineCode> is the same designed report as the PDF in Try it. Multiple pages are grouped page by
        page. Turn it off with <InlineCode>--no-pdf</InlineCode>.
      </>,
      <>
        A one-line <InlineCode>.gitignore</InlineCode> containing <InlineCode>*</InlineCode> is created in the report folder so
        reports don’t get committed.
      </>,
      'Suggested fixes are based on the HTML rendered in the browser. Moving them into your source (JSX, etc.) is up to a person or a coding AI.',
    ],
    exitTitle: 'Exit codes',
    exitColumns: ['Code', 'Meaning'],
    exitRows: [
      ['0', 'No confirmed violations'],
      [
        '1',
        <>
          Confirmed violations found. By default, only violations mapped to a KWCAG item count. With{' '}
          <InlineCode className="whitespace-nowrap">--strict</InlineCode>, axe best practices count too. ‘Needs human review’ items
          never count as failures.
        </>,
      ],
      ['2', 'A run error, or not all requested checks could be completed (connection failure, AI judgment failure, etc.)'],
    ],
  },
};

export function ResultsSection() {
  const messages = useMessages(MESSAGES);

  return (
    <>
      <p>{messages.intro}</p>
      <DocTable caption={messages.symbolCaption} columns={messages.symbolColumns} rows={messages.symbolRows} />
      <DocSubheading>{messages.filesTitle}</DocSubheading>
      <ul className="list-disc space-y-1.5 pl-5">
        {messages.files.map((file, index) => (
          <li key={index}>{file}</li>
        ))}
      </ul>
      <DocSubheading>{messages.exitTitle}</DocSubheading>
      <DocTable caption={messages.exitTitle} columns={messages.exitColumns} rows={messages.exitRows} />
    </>
  );
}

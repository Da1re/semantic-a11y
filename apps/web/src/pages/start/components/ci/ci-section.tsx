import type { ReactNode } from 'react';
import { useMessages, type SiteLocale } from '@/app/i18n';
import { CodeBlock, DocSubheading, InlineCode } from '../doc';

// packages/cli/README.md의 예시 그대로다
const WORKFLOW = `# .github/workflows/a11y.yml
name: a11y
on: [pull_request]
jobs:
  a11y:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 22
      - run: npm ci && npm run build
      - run: npx playwright install chrome
      - run: npx @dalre/semantic-a11y ./dist --judge none
      - uses: actions/upload-artifact@v7
        if: always()
        with:
          name: a11y-report
          path: .semantic-a11y/latest/`;

interface CiMessages {
  intro: string;
  aiTitle: string;
  ai: ReactNode;
  aiCaption: string;
  notes: readonly string[];
}

const MESSAGES: Record<SiteLocale, CiMessages> = {
  ko: {
    intro:
      'AI 판정 없이 규칙과 키보드만으로 빌드 결과를 검사하는 GitHub Actions 예예요. 확정 위반이 있으면 종료 코드 1로 끝나서 PR 검사가 실패하고, 리포트는 결과물(artifact)로 올라가요.',
    aiTitle: 'AI 판정까지 하려면',
    ai: (
      <>
        예시의 <InlineCode className="whitespace-nowrap">--judge none</InlineCode>을 빼고, 저장소 시크릿에 넣은{' '}
        <InlineCode>ANTHROPIC_API_KEY</InlineCode>를 환경 변수로 넘겨요. 키가 있으면 AI 판정이 기본으로 켜져요.
      </>
    ),
    aiCaption: 'API 키로 AI 판정까지',
    notes: [
      '키는 명령줄 옵션으로 받지 않아요. 셸 기록에 남기 때문이에요. 키 값은 터미널·리포트 어디에도 쓰지 않아요.',
      '후보를 40개씩 나눠 보내고, 이미지도 함께 보내요.',
      '요청 한도(429)에 걸리면 2초, 5초를 기다려 두 번 더 보내요. 그래도 안 되면 그 페이지는 규칙 결과만 남기고 종료 코드 2로 끝나요.',
      '키가 거절되면(401) 남은 페이지는 AI 판정을 보내지 않아요.',
    ],
  },
  en: {
    intro:
      'A GitHub Actions example that checks the build output with rules and the keyboard only, without AI judgment. If there are confirmed violations, it exits with code 1 so the PR check fails, and the report is uploaded as an artifact.',
    aiTitle: 'To add AI judgment',
    ai: (
      <>
        Remove <InlineCode className="whitespace-nowrap">--judge none</InlineCode> from the example and pass the{' '}
        <InlineCode>ANTHROPIC_API_KEY</InlineCode> stored in your repository secrets as an environment variable. When a key is
        present, AI judgment is on by default.
      </>
    ),
    aiCaption: 'AI judgment with an API key',
    notes: [
      'The key is never accepted as a command-line option, because it would stay in your shell history. The key value is never written to the terminal or the report.',
      'Candidates are sent in batches of 40, along with images.',
      'If it hits the rate limit (429), it waits 2 seconds, then 5 seconds, and retries twice more. If that still fails, the page keeps only the rule results and the run exits with code 2.',
      'If the key is rejected (401), AI judgment is not requested for the remaining pages.',
    ],
  },
};

export function CiSection() {
  const messages = useMessages(MESSAGES);

  return (
    <>
      <p>{messages.intro}</p>
      <CodeBlock caption=".github/workflows/a11y.yml" code={WORKFLOW} />
      <DocSubheading>{messages.aiTitle}</DocSubheading>
      <p>{messages.ai}</p>
      <CodeBlock caption={messages.aiCaption} code="ANTHROPIC_API_KEY=... npx @dalre/semantic-a11y http://localhost:5173" />
      <ul className="list-disc space-y-1.5 pl-5">
        {messages.notes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </>
  );
}

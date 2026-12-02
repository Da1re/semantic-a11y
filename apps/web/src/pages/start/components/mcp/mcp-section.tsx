import type { ReactNode } from 'react';
import { useMessages, type SiteLocale } from '@/app/i18n';
import { CodeBlock, DocSubheading, InlineCode } from '../doc';
import { McpFlow } from './mcp-flow';

const CLIENTS = [
  { name: 'Claude Code', command: 'claude mcp add semantic-a11y -- npx -y @dalre/semantic-a11y mcp' },
  { name: 'OpenAI Codex CLI', command: 'codex mcp add semantic-a11y -- npx -y @dalre/semantic-a11y mcp' },
  { name: 'GitHub Copilot CLI', command: 'copilot mcp add semantic-a11y -- npx -y @dalre/semantic-a11y mcp' },
] as const;

interface McpMessages {
  intro: string;
  team: ReactNode;
  teamCaption: string;
  ask: string;
  flowTitle: string;
  notes: readonly ReactNode[];
}

const MESSAGES: Record<SiteLocale, McpMessages> = {
  ko: {
    intro:
      'API 키 없이, 쓰고 있는 코딩 AI 구독으로 판정해요. MCP 서버로 연결해 두면 코딩 AI가 도구를 불러 검사하고, 판정을 낸 뒤, 리포트를 받아요.',
    team: (
      <>
        Claude Code에서 팀과 같이 쓰려면 <InlineCode className="whitespace-nowrap">--scope project</InlineCode>로 추가해요. 레포의{' '}
        <InlineCode>.mcp.json</InlineCode>에 저장돼서 팀원도 같은 서버를 써요. 연결됐는지는 Claude Code 세션에서{' '}
        <InlineCode>/mcp</InlineCode>로 확인해요.
      </>
    ),
    teamCaption: 'Claude Code · 팀 공유(.mcp.json)',
    ask: '연결한 뒤 “localhost:5173/list 접근성 검사해 줘”처럼 부탁하면 돼요.',
    flowTitle: '코딩 AI가 도구를 쓰는 순서',
    notes: [
      <>
        Codex는 도구 실행 시간 제한이 기본 60초예요. 페이지가 많은 <InlineCode>check_site</InlineCode>가 끊기면{' '}
        <InlineCode>config.toml</InlineCode>의 <InlineCode>tool_timeout_sec</InlineCode>를 늘려 주세요.
      </>,
      '판정 묶음에는 검사할 페이지의 글이 그대로 들어가요. 믿을 수 없는 외부 사이트를 검사할 때는 코딩 AI의 파일 쓰기·명령 실행 권한을 확인해 주세요.',
    ],
  },
  en: {
    intro:
      'No API key needed: judgment runs on the coding AI subscription you already have. Once it’s connected as an MCP server, your coding AI calls the tools to check pages, submits its judgments, and gets the report back.',
    team: (
      <>
        To share it with your team in Claude Code, add it with <InlineCode className="whitespace-nowrap">--scope project</InlineCode>.
        It’s saved to the repo’s <InlineCode>.mcp.json</InlineCode>, so teammates use the same server. To confirm the connection, run{' '}
        <InlineCode>/mcp</InlineCode> in a Claude Code session.
      </>
    ),
    teamCaption: 'Claude Code · Team sharing (.mcp.json)',
    ask: 'Once connected, just ask something like “Check localhost:5173/list for accessibility.”',
    flowTitle: 'The order in which your coding AI uses the tools',
    notes: [
      <>
        Codex has a default tool timeout of 60 seconds. If <InlineCode>check_site</InlineCode> on many pages gets cut off, raise{' '}
        <InlineCode>tool_timeout_sec</InlineCode> in <InlineCode>config.toml</InlineCode>.
      </>,
      'Judgment batches include the text of the page being checked as is. When checking untrusted external sites, review your coding AI’s permissions for writing files and running commands.',
    ],
  },
};

export function McpSection() {
  const messages = useMessages(MESSAGES);

  return (
    <>
      <p>{messages.intro}</p>
      {CLIENTS.map((client) => (
        <CodeBlock key={client.name} caption={client.name} code={client.command} />
      ))}
      <p>{messages.team}</p>
      <CodeBlock caption={messages.teamCaption} code="claude mcp add --scope project semantic-a11y -- npx -y @dalre/semantic-a11y mcp" />
      <p>{messages.ask}</p>
      <DocSubheading>{messages.flowTitle}</DocSubheading>
      <McpFlow />
      <ul className="list-disc space-y-1.5 pl-5 text-[15px] text-sub">
        {messages.notes.map((note, index) => (
          <li key={index}>{note}</li>
        ))}
      </ul>
    </>
  );
}

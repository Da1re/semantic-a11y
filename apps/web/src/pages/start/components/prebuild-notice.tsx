import type { ReactNode } from 'react';
import { useMessages, type SiteLocale } from '@/app/i18n';
import { CodeBlock, InlineCode } from './doc';

// 루트 package.json 이름도 semantic-a11y라서 이름 대신 경로로 CLI 패키지를 고른다
const BUILD_STEPS = `git clone https://github.com/Da1re/semantic-a11y.git
cd semantic-a11y
pnpm install
pnpm --filter ./packages/cli build
node packages/cli/dist/cli.js http://localhost:5173`;

const MESSAGES: Record<SiteLocale, { title: string; body: ReactNode; caption: string; note: ReactNode }> = {
  ko: {
    title: 'npm 배포 준비 중이에요',
    body: (
      <>
        <InlineCode>semantic-a11y</InlineCode>는 아직 npm에 올리기 전이에요. 올라가기 전에는 레포를 받아 직접 빌드해 쓸 수 있어요.
        아래 명령은 받은 레포의 루트에서 실행해요(pnpm이 필요해요).
      </>
    ),
    caption: '레포에서 직접 빌드해 실행',
    note: (
      <>
        그동안은 이 페이지의 <InlineCode>npx semantic-a11y</InlineCode>를 <InlineCode>node packages/cli/dist/cli.js</InlineCode>로
        바꿔 쓰면 돼요. 코딩 AI 연결 명령에는 <InlineCode>node /레포/절대/경로/packages/cli/dist/cli.js mcp</InlineCode>처럼
        절대 경로를 써 주세요.
      </>
    ),
  },
  en: {
    title: 'The npm release is on its way',
    body: (
      <>
        <InlineCode>semantic-a11y</InlineCode> is not on npm yet. Until it is, you can clone the repo and build it yourself. Run the
        commands below from the root of the cloned repo (pnpm required).
      </>
    ),
    caption: 'Build and run from the repo',
    note: (
      <>
        Meanwhile, replace <InlineCode>npx semantic-a11y</InlineCode> on this page with{' '}
        <InlineCode>node packages/cli/dist/cli.js</InlineCode>. In the commands that connect a coding AI, use an absolute path such as{' '}
        <InlineCode>node /absolute/path/to/repo/packages/cli/dist/cli.js mcp</InlineCode>.
      </>
    ),
  },
};

/** npm 배포 전 안내를 여기에만 모아 둔다. 배포하면 이 컴포넌트를 빼면 된다 */
export function PrebuildNotice() {
  const messages = useMessages(MESSAGES);

  return (
    <div className="max-w-[46em] space-y-3 rounded-2xl bg-primary-soft px-5 py-4 inset-ring-2 inset-ring-wood-light">
      <p className="font-bold text-primary">{messages.title}</p>
      <p className="leading-[1.8]">{messages.body}</p>
      <CodeBlock caption={messages.caption} code={BUILD_STEPS} />
      <p className="text-[15px] leading-[1.8] text-sub">{messages.note}</p>
    </div>
  );
}

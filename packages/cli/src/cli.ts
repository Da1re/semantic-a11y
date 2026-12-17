import { parseCliArgs } from './args';
import { HELP_TEXT } from './help';
import { startMcpServer } from './mcp';
import { runCheck } from './run';
import { CliError } from './types';

function toMessage(error: unknown): string {
  if (error instanceof CliError) return error.message;
  const detail = error instanceof Error ? error.message : String(error);
  return `예상하지 못한 오류로 멈췄습니다: ${detail}\n내부 주소는 지우고 이 메시지를 이슈로 알려 주세요: https://github.com/Da1re/semantic-a11y/issues/new/choose`;
}

async function main(argv: string[]): Promise<number> {
  const parsed = parseCliArgs(argv);
  if (parsed.command === 'help') {
    process.stdout.write(HELP_TEXT);
    return 0;
  }
  if (parsed.command === 'mcp') {
    await startMcpServer();
    return 0;
  }
  return runCheck(parsed.options);
}

main(process.argv.slice(2))
  .then((code) => {
    process.exitCode = code;
  })
  .catch((error: unknown) => {
    process.stderr.write(`${toMessage(error)}\n`);
    process.exitCode = 2;
  });

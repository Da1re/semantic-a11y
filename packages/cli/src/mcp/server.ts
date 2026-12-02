import { McpServer } from '@modelcontextprotocol/server';
import { StdioServerTransport } from '@modelcontextprotocol/server/stdio';
import { defaultOptions } from '../args';
import { createAuditStore } from './audit-store';
import { registerCheckPage } from './register-check-page';
import { registerCheckSite } from './register-check-site';
import { registerGetJudgeBatch } from './register-get-judge-batch';
import { registerSubmitJudgements } from './register-submit-judgements';

/** 코딩 AI(Claude Code 등)가 stdio로 띄우는 MCP 서버. 판정은 그 AI가 자기 구독으로 하고, 이 서버는 검사·묶음·검증·리포트를 맡는다 */
export async function startMcpServer(): Promise<void> {
  const server = new McpServer({ name: 'semantic-a11y', version: __CLI_VERSION__ });
  const store = createAuditStore(defaultOptions('').outDir);
  registerCheckPage(server, store);
  registerGetJudgeBatch(server, store);
  registerSubmitJudgements(server, store);
  registerCheckSite(server);
  // stdout은 MCP 메시지 통로라서 이 서버의 코드는 stdout에 아무것도 쓰지 않는다
  await server.connect(new StdioServerTransport());
}

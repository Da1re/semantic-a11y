import { randomUUID } from 'node:crypto';
import type { McpServer } from '@modelcontextprotocol/server';
import type { Violation } from '@semantic-a11y/core';
import { toBudgetNotes, toJudgeBatches } from '@semantic-a11y/core/llm-judge';
import * as z from 'zod/v4';
import { defaultOptions } from '../args';
import type { AuditSession, AuditStore } from './audit-store';
import { fitBatches, toBatchText } from './batch-prompt';
import { TOOL_TEXT_LIMIT } from './constants';
import { finalizeAudit } from './finalize-audit';
import { toFinalText } from './final-text';
import { inspectPage, type InspectedPage } from './inspect-page';
import { batchResult, errorResult, textResult, type ToolResult } from './tool-result';
import { toViolationLines } from './violation-lines';

const CheckPageInput = z.object({
  url: z.string().describe('검사할 주소(예: http://localhost:5173/list). HTML 파일·빌드 폴더 경로도 된다'),
  viewports: z.array(z.enum(['pc', 'mobile'])).optional().describe('키보드 검사 화면 폭. 기본은 둘 다'),
  keyboard: z.boolean().optional().describe('키보드 실측(Tab 순서·초점 표시·잘림·트랩·건너뛰기). 기본 true'),
  exclude: z.array(z.string()).optional().describe('검사에서 뺄 영역의 CSS 선택자(광고·서드파티 위젯 등)'),
});

type CheckPageInput = z.infer<typeof CheckPageInput>;

function toSession(inspected: InspectedPage, maxCandidates: number): AuditSession {
  const base = { id: randomUUID(), url: inspected.url, facts: inspected.facts };
  const planned = toJudgeBatches(inspected.facts, { batchSize: 40, maxCandidates, vision: true });
  const budget = toBudgetNotes(inspected.facts.request.candidates.length, planned);
  return { ...base, batches: fitBatches(planned.batches, base), submitted: {}, keyboard: inspected.keyboard, notes: [...inspected.notes, ...budget], imagesSeen: true };
}

function toSummary(session: AuditSession, ruleViolations: Violation[]): string {
  const keyboard = session.keyboard === null ? '키보드 검사 안 함' : `키보드 위반 ${session.keyboard.length}`;
  const candidates = session.batches.reduce((total, batch) => total + batch.candidates.length, 0);
  return [
    `점검한 페이지: ${session.url}`,
    `auditId: ${session.id}`,
    `규칙 위반 ${ruleViolations.length} · ${keyboard} · AI 판정 묶음 ${session.batches.length}개(후보 ${candidates}개)`,
    '## 규칙·키보드 위반(규칙 위반의 수정 코드는 AI 판정 뒤 리포트에 더해진다)',
    // 요약 목록은 1번 묶음 글과 합쳐 상한 안에 들게 8천 자까지
    toViolationLines([...ruleViolations, ...(session.keyboard ?? [])], 8_000),
    ...session.notes.map((note) => `메모: ${note.ko}`),
  ].join('\n');
}

async function handleCheckPage(input: CheckPageInput, store: AuditStore): Promise<ToolResult> {
  const base = defaultOptions(input.url);
  const options = { ...base, viewports: input.viewports ?? base.viewports, keyboard: input.keyboard ?? base.keyboard, exclude: input.exclude ?? base.exclude };
  const inspected = await inspectPage(options);
  const session = toSession(inspected, options.maxCandidates);
  await store.save(session);
  const summary = toSummary(session, inspected.ruleReport.violations);
  const [first] = session.batches;
  // 판정할 후보도 수정 코드를 받을 규칙 위반도 없으면 AI 판정 없이 바로 리포트를 쓴다
  if (!first) return textResult(`${summary}\n\n${toFinalText(await finalizeAudit(session, options))}`);
  const batchText = toBatchText(first, session, true);
  // 도구 결과 하나를 상한 안으로 지키려고, 넘으면 1번 묶음은 따로 받게 한다
  if (summary.length + batchText.length > TOOL_TEXT_LIMIT) return textResult(`${summary}\n\n1번 묶음은 get_judge_batch(auditId, batch: 1)로 받아 주세요.`);
  return batchResult(`${summary}\n\n${batchText}`, first.images);
}

export function registerCheckPage(server: McpServer, store: AuditStore): void {
  server.registerTool(
    'check_page',
    {
      title: '페이지 접근성 점검',
      description:
        '페이지 하나를 실제 브라우저로 점검한다(axe-core 규칙 + 키보드 실측, KWCAG 2.2 기준). 규칙·키보드 위반과 함께 AI 판정 1번 묶음을 돌려준다. ' +
        '묶음의 기준서대로 판정해 submit_judgements로 내고, 남은 묶음은 get_judge_batch로 받는다. 마지막 묶음을 내면 리포트 파일이 생긴다.',
      inputSchema: CheckPageInput,
    },
    (input) => handleCheckPage(input, store).catch(errorResult),
  );
}

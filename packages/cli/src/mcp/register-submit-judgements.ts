import type { McpServer } from '@modelcontextprotocol/server';
import { parseManualResponse } from '@semantic-a11y/core';
import type { JudgeBatch } from '@semantic-a11y/core/llm-judge';
import * as z from 'zod/v4';
import { defaultOptions } from '../args';
import type { AuditSession, AuditStore } from './audit-store';
import { checkAnswer, type CheckedAnswer } from './check-answer';
import { finalizeAudit } from './finalize-audit';
import { toFinalText } from './final-text';
import { findBatch } from './find-batch';
import { errorResult, textResult, type ToolResult } from './tool-result';

const SubmitInput = z.object({
  auditId: z.string().describe('check_page가 준 auditId'),
  batch: z.number().int().min(1).describe('판정한 묶음 번호'),
  answer: z.union([z.string(), z.record(z.string(), z.unknown())]).describe('판정 답. 1번 묶음의 답 형식(JSON 스키마)을 따르는 JSON 문자열이나 객체'),
  imagesSeen: z.boolean().optional().describe('이 묶음의 이미지를 보고 판정했는지. 기본 true'),
});

type SubmitInput = z.infer<typeof SubmitInput>;

function toReceipt(batch: JudgeBatch, checked: CheckedAnswer): string {
  const { judgements, ruleFixes } = checked.output;
  const reasons = checked.rejected.slice(0, 20).map((rejection) => `  - ${rejection.selector}: ${rejection.reason}`);
  const dropped = checked.droppedFixes > 0 ? [`수정 코드 ${checked.droppedFixes}개는 페이지에서 원문을 찾지 못해 뺐습니다.`] : [];
  const head = `묶음 ${batch.index}/${batch.total}: 판정 ${judgements.length}개·수정 코드 ${ruleFixes.length}개를 받고 ${checked.rejected.length}개를 버렸습니다.`;
  return [head, ...reasons, ...dropped].join('\n');
}

async function handleSubmit(input: SubmitInput, store: AuditStore): Promise<ToolResult> {
  const found = await findBatch(store, input.auditId, input.batch);
  if ('error' in found) return errorResult(found.error);
  const { session, batch } = found;
  const json = typeof input.answer === 'string' ? parseManualResponse(input.answer) : input.answer;
  const imagesSeen = input.imagesSeen ?? true;
  const checked = checkAnswer(session.facts, batch, json, imagesSeen);
  const next: AuditSession = { ...session, submitted: { ...session.submitted, [batch.index]: checked.output }, imagesSeen: session.imagesSeen && imagesSeen };
  await store.save(next);
  const receipt = toReceipt(batch, checked);
  const remaining = next.batches.filter((item) => next.submitted[item.index] === undefined).map((item) => item.index);
  if (remaining.length > 0) return textResult(`${receipt}\n남은 묶음: ${remaining.join(', ')}. get_judge_batch로 받아 판정한 뒤 submit_judgements로 내 주세요.`);
  return textResult(`${receipt}\n모든 묶음을 받았습니다.\n${toFinalText(await finalizeAudit(next, defaultOptions(next.url)))}`);
}

export function registerSubmitJudgements(server: McpServer, store: AuditStore): void {
  server.registerTool(
    'submit_judgements',
    {
      title: 'AI 판정 제출',
      description: '묶음 하나의 판정 답을 낸다. 같은 검증기로 확인해 받은 수·버린 수와 이유를 돌려준다. 마지막 묶음을 내면 리포트를 쓰고 전체 위반 목록과 경로를 돌려준다.',
      inputSchema: SubmitInput,
    },
    (input) => handleSubmit(input, store).catch(errorResult),
  );
}

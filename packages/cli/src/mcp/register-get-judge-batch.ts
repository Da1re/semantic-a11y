import type { McpServer } from '@modelcontextprotocol/server';
import * as z from 'zod/v4';
import type { AuditStore } from './audit-store';
import { toBatchText } from './batch-prompt';
import { findBatch } from './find-batch';
import { batchResult, errorResult } from './tool-result';

const GetBatchInput = z.object({
  auditId: z.string().describe('check_page가 준 auditId'),
  batch: z.number().int().min(1).describe('묶음 번호(1부터)'),
});

export function registerGetJudgeBatch(server: McpServer, store: AuditStore): void {
  server.registerTool(
    'get_judge_batch',
    {
      title: 'AI 판정 묶음 받기',
      description: 'check_page가 만든 AI 판정 묶음 하나의 요청 글과 이미지를 돌려준다. 판정한 답은 submit_judgements로 낸다.',
      inputSchema: GetBatchInput,
    },
    async ({ auditId, batch }) => {
      const found = await findBatch(store, auditId, batch);
      if ('error' in found) return errorResult(found.error);
      return batchResult(toBatchText(found.batch, found.session, found.batch.index === 1), found.batch.images);
    },
  );
}

import type { JudgeBatch } from '@semantic-a11y/core/llm-judge';
import type { AuditSession, AuditStore } from './audit-store';

export type FoundBatch = { session: AuditSession; batch: JudgeBatch } | { error: string };

export async function findBatch(store: AuditStore, auditId: string, index: number): Promise<FoundBatch> {
  const session = await store.get(auditId);
  if (!session) return { error: 'auditId를 찾지 못했습니다. check_page부터 다시 해 주세요.' };
  const batch = session.batches.find((item) => item.index === index);
  if (!batch) return { error: `묶음 번호는 1~${session.batches.length}입니다.` };
  return { session, batch };
}

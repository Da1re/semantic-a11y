import { resolve } from 'node:path';
import { createFactsLookup, createPrecomputedJudge, judgeFacts, withExtraViolations, type AuditReport, type LocalizedText } from '@semantic-a11y/core';
import { mergeJudgeOutputs } from '@semantic-a11y/core/llm-judge';
import { writeReports } from '../output';
import type { CliOptions } from '../types';
import type { AuditSession } from './audit-store';

function toFinalNotes(session: AuditSession): LocalizedText[] {
  const judgedBy = { ko: 'AI 판정: MCP로 연결한 코딩 AI가 했습니다(모델은 그쪽에서 정함).', en: 'AI judgement: by the coding AI connected over MCP (model chosen there).' };
  const unseen = session.imagesSeen
    ? []
    : [{ ko: '이미지를 보지 못하고 판정한 묶음이 있어 그 대체 텍스트 판정은 사람 확인으로 보냈습니다.', en: 'Some batches were judged without seeing images; those alt-text judgements need human review.' }];
  return [...session.notes, judgedBy, ...unseen];
}

/** 모든 묶음을 받으면 CLI와 같은 경로(judgeFacts)로 리포트를 만들고 키보드 결과를 더해 쓴다 */
export async function finalizeAudit(session: AuditSession, options: Pick<CliOptions, 'outDir' | 'locale'>): Promise<{ report: AuditReport; runDir: string }> {
  const output = mergeJudgeOutputs(Object.values(session.submitted));
  const judged = await judgeFacts(session.facts, createPrecomputedJudge(output), createFactsLookup(session.facts), { kind: 'url', url: session.url });
  const notes = toFinalNotes(session);
  const report = session.keyboard ? withExtraViolations(judged, session.keyboard, notes) : { ...judged, notes: [...(judged.notes ?? []), ...notes] };
  const runDir = await writeReports([{ url: session.url, report, incomplete: false }], { ...options, generatedAt: new Date() });
  return { report, runDir: resolve(runDir) };
}

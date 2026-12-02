import { collectPageFacts, createDocumentLookup, judgeFacts } from '@semantic-a11y/core';
import type { AuditReport, AuditSource, Judge, JudgeMode } from '@semantic-a11y/core';

import { mountAuditFrame } from './audit-frame';
import { runAxe } from './run-axe';

// 이미지는 실제 모델·내 AI가 판정할 때만 쓴다. mock·미연결 점검에서 캔버스로 그리는 일을 하지 않으려고 고른다
function needsImages(mode: JudgeMode): boolean {
  return mode === 'llm' || mode === 'awaiting';
}

export async function auditHtml(html: string, source: AuditSource, judge: Judge): Promise<AuditReport> {
  const frame = await mountAuditFrame(html);
  try {
    const axe = await runAxe(frame);
    const facts = collectPageFacts(frame.doc, axe, { html, captureImages: needsImages(judge.mode), exclude: [] });
    return await judgeFacts(facts, judge, createDocumentLookup(frame.doc), source);
  } finally {
    frame.remove();
  }
}

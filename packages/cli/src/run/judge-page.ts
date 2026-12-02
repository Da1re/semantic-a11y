import { createDisconnectedJudge, createFactsLookup, judgeFacts, LlmError, type AuditReport, type AuditSource, type Judge, type LocalizedText, type PageFacts } from '@semantic-a11y/core';

export interface JudgedPage {
  report: AuditReport;
  /** AI 판정을 못 했으면 그 이유. 규칙 결과는 report에 그대로 있다 */
  error?: string;
}

const AI_FAILURE_BY_STATUS: Record<number, LocalizedText> = {
  401: { ko: 'AI 판정 못 함: API 키가 거절되었습니다. ANTHROPIC_API_KEY를 확인해 주세요.', en: 'AI judgement failed: the API key was rejected. Check ANTHROPIC_API_KEY.' },
  429: { ko: 'AI 판정 못 함: 요청 한도. 잠시 뒤 다시 실행하거나 --max-candidates를 줄여 주세요.', en: 'AI judgement failed: rate limit. Try again later or lower --max-candidates.' },
};

// 키 값은 어떤 문장에도 넣지 않는다. 제공자 메시지도 401에서는 붙이지 않는다(llm-error)
function toAiFailureNote(error: unknown): LocalizedText {
  const status = error instanceof LlmError ? error.status : undefined;
  const known = status === undefined ? undefined : AI_FAILURE_BY_STATUS[status];
  if (known) return known;
  const message = error instanceof Error ? error.message : String(error);
  return { ko: `AI 판정 못 함: ${message}`, en: `AI judgement failed: ${message}` };
}

/** AI 판정이 실패해도 규칙 결과는 리포트에 남긴다. AI 줄이 '0'으로 읽히지 않게 미연결로 만들고, 그 페이지는 '다 못 함'으로 센다 */
export async function judgeOrFallback(facts: PageFacts, judge: Judge, url: string): Promise<JudgedPage> {
  const source: AuditSource = { kind: 'url', url };
  const lookup = createFactsLookup(facts);
  const outcome = await judgeFacts(facts, judge, lookup, source).then(
    (report) => ({ ok: true as const, report }),
    (error: unknown) => ({ ok: false as const, error }),
  );
  if (outcome.ok) return { report: outcome.report };
  const note = toAiFailureNote(outcome.error);
  const report = await judgeFacts(facts, createDisconnectedJudge(), lookup, source);
  return { report: { ...report, notes: [...(report.notes ?? []), note] }, error: note.ko };
}

import type { ApiProviderId } from '../constants/llm-provider';
import type { LocalizedText } from '../types';
import { toJudgeBatches, type JudgeBatches } from './batches';
import type { Judge, JudgeInput, JudgeOutput } from './judge';
import { JUDGE_OUTPUT_SCHEMA } from './judge-schema';
import { LlmError } from './llm-error';
import { prepareLlmPayload, toBatchPayload, toLlmJudgeOutput, type LlmPayload } from './llm-payload';
import { mergeJudgeOutputs } from './merge-outputs';
import { anthropicProvider } from './providers/anthropic';
import { openaiProvider } from './providers/openai';
import type { LlmProvider, LlmRequest, LlmResult } from './providers/provider';

// MCP(코딩 AI가 판정)도 같은 묶음·기준서·검증기를 쓴다. 이 경로는 AI를 연결할 때만 불러와서 웹 첫 화면 묶음에 들어가지 않는다
export { markImageOff, toJudgeBatches, type JudgeBatch, type JudgeBatches } from './batches';
export { JUDGE_OUTPUT_SCHEMA } from './judge-schema';
export { capUnseenImages, toBatchPayload } from './llm-payload';
export { mergeJudgeOutputs } from './merge-outputs';
export { buildSystemPrompt, toImageLabel } from './prompt';
export { validateJudgeOutput } from './validate-judge-output';

export interface LlmJudgeOptions {
  provider: ApiProviderId;
  model: string;
  apiKey: string;
  vision: boolean;
  /** 이 수씩 나눠 보낸다. 없으면 한 번에 보낸다(웹, 150개 상한) */
  batchSize?: number;
  /** 판정할 후보 상한(비용). 넘는 후보는 보내지 않고 리포트 메모로 알린다 */
  maxCandidates?: number;
  /** 제공자 주소. 없으면 공식 주소 */
  baseUrl?: string;
  /** 요청 한도(429)일 때 기다렸다 다시 보낼 간격(ms). 없으면 다시 보내지 않는다 */
  retryDelaysMs?: number[];
}

const PROVIDERS: Record<ApiProviderId, LlmProvider> = {
  anthropic: anthropicProvider,
  openai: openaiProvider,
};

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isRateLimited(error: unknown): boolean {
  return error instanceof LlmError && error.status === 429;
}

async function completeWithRetry(provider: LlmProvider, request: LlmRequest, delays: readonly number[]): Promise<LlmResult> {
  const outcome = await provider.complete(request).then(
    (result) => ({ ok: true as const, result }),
    (error: unknown) => ({ ok: false as const, error }),
  );
  if (outcome.ok) return outcome.result;
  const [delay, ...rest] = delays;
  if (delay === undefined || !isRateLimited(outcome.error)) throw outcome.error;
  await sleep(delay);
  return completeWithRetry(provider, request, rest);
}

async function judgePayload(input: JudgeInput, payload: LlmPayload, options: LlmJudgeOptions): Promise<JudgeOutput> {
  const request: LlmRequest = {
    model: options.model,
    apiKey: options.apiKey,
    baseUrl: options.baseUrl,
    system: payload.system,
    text: payload.text,
    images: payload.images,
    schema: JUDGE_OUTPUT_SCHEMA,
  };
  const { json, usage } = await completeWithRetry(PROVIDERS[options.provider], request, options.retryDelaysMs ?? []);
  return toLlmJudgeOutput(input, payload, json, usage, { provider: options.provider, model: options.model, vision: options.vision });
}

/** 일부만 판정한 것은 '다 못 함'이 아니라 정한 비용 안에서 한 것이라, 실패가 아니라 메모로 알린다(MCP도 같은 문장을 쓴다) */
export function toBudgetNotes(total: number, { skipped, fixesSkipped }: Pick<JudgeBatches, 'skipped' | 'fixesSkipped'>): LocalizedText[] {
  const judged = total - skipped;
  const candidates = skipped > 0 ? [{ ko: `AI 판정 대상 ${total}개 중 ${judged}개만 판정했습니다(비용 상한).`, en: `Judged ${judged} of ${total} AI candidates (cost limit).` }] : [];
  const fixes =
    fixesSkipped > 0
      ? [{ ko: `규칙 위반 수정 코드는 규칙마다 5개까지만 요청했습니다(${fixesSkipped}개는 수정 코드 없음).`, en: `Requested rule-violation fixes for up to 5 per rule (${fixesSkipped} without a fix).` }]
      : [];
  return [...candidates, ...fixes];
}

// 묶음을 차례로 보낸다. 한꺼번에 보내면 요청 한도에 먼저 걸린다
async function runBatches(input: JudgeInput, options: LlmJudgeOptions, batchSize: number): Promise<JudgeOutput> {
  const maxCandidates = options.maxCandidates ?? Number.POSITIVE_INFINITY;
  const planned = toJudgeBatches(input.facts, { batchSize, maxCandidates, vision: options.vision });
  const outputs: JudgeOutput[] = [];
  for (const batch of planned.batches) outputs.push(await judgePayload(input, toBatchPayload(input.facts, batch), options));
  const notes = toBudgetNotes(input.facts.request.candidates.length, planned);
  return { ...mergeJudgeOutputs(outputs), ...(notes.length > 0 ? { notes } : {}) };
}

function runLlmJudge(input: JudgeInput, options: LlmJudgeOptions): Promise<JudgeOutput> {
  if (options.batchSize === undefined) return judgePayload(input, prepareLlmPayload(input, options.vision), options);
  return runBatches(input, options, options.batchSize);
}

export function createLlmJudge(options: LlmJudgeOptions): Judge {
  return { mode: 'llm', judge: (input) => runLlmJudge(input, options) };
}

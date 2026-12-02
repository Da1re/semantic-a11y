import type { ImageAttachment } from '../page/candidate-images';
import type { CandidateInput } from '../page/candidate-input';
import type { LlmJudgeMeta, LlmUsage } from '../types';
import type { PageFacts } from '../types';
import { markImageOff, type JudgeBatch } from './batches';
import type { JudgeInput, JudgeOutput, Judgement, RuleTarget } from './judge';
import { LlmError } from './llm-error';
import { buildSystemPrompt, buildUserText } from './prompt';
import { validateJudgeOutput } from './validate-judge-output';

/** 모델에게 보낼 내용. API로 보내든 내 AI에 붙여 넣든 같은 것을 쓴다 */
export interface LlmPayload {
  candidates: CandidateInput[];
  images: ImageAttachment[];
  /** 수정 코드를 요청한 규칙 위반. 요청하지 않은 수정 코드는 검증기가 버린다 */
  ruleViolations: RuleTarget[];
  system: string;
  text: string;
}

export type LlmJudgeMetaBase = Pick<LlmJudgeMeta, 'provider' | 'model' | 'vision'>;

// 한 번에 보내는 판정(웹)의 비용 상한. 이보다 많으면 보내지 않고 알린다. CLI는 묶음으로 나눠 보낸다
const CANDIDATE_LIMIT = 150;

export function prepareLlmPayload(input: JudgeInput, vision: boolean): LlmPayload {
  const { request, images } = input.facts;
  const count = request.candidates.length;
  if (count > CANDIDATE_LIMIT) {
    throw new LlmError(`판정할 요소가 ${count}개로, 한 번에 보낼 수 있는 ${CANDIDATE_LIMIT}개를 넘습니다. 페이지 일부만 붙여 넣어 주세요.`);
  }
  const candidates = vision ? request.candidates : request.candidates.map(markImageOff);
  return {
    candidates,
    images: vision ? images : [],
    ruleViolations: request.ruleViolations,
    system: buildSystemPrompt(),
    text: buildUserText({ ...request, candidates }),
  };
}

/** 묶음 하나를 보낼 내용. 페이지 요약·문맥은 묶음마다 함께 보내야 후보를 판정할 수 있다 */
export function toBatchPayload(facts: PageFacts, batch: JudgeBatch): LlmPayload {
  const request = { ...facts.request, candidates: batch.candidates, ruleViolations: batch.ruleViolations };
  return { candidates: batch.candidates, images: batch.images, ruleViolations: batch.ruleViolations, system: buildSystemPrompt(), text: buildUserText(request) };
}

// 이미지를 보지 못한 대체 텍스트 판정은 alt 문구와 주변 글로 추측한 것이라, 모델이 확신해도 사람이 확인하게 한다.
// 신뢰도 0.7 미만은 사람 확인 대기열로 간다(to-ai-violations)
function capUnseenImage(judgement: Judgement, unseen: ReadonlySet<string>): Judgement {
  if (judgement.kwcag !== '5.1.1' || !unseen.has(judgement.selector)) return judgement;
  return { ...judgement, confidence: Math.min(judgement.confidence, 0.69) };
}

function toUnseenImages(candidates: CandidateInput[]): Set<string> {
  return new Set(candidates.filter((c) => c.kind === 'image' && c.image !== 'attached').map((c) => c.selector));
}

/** 이미지를 보지 못한 후보의 대체 텍스트(5.1.1) 판정은 신뢰도를 0.69로 낮춰 사람 확인으로 보낸다 */
export function capUnseenImages(judgements: Judgement[], candidates: CandidateInput[]): Judgement[] {
  const unseen = toUnseenImages(candidates);
  return judgements.map((judgement) => capUnseenImage(judgement, unseen));
}

// 모델의 답은 어디서 왔든 같은 검증기를 거친 것만 리포트에 넣는다
export function toLlmJudgeOutput(input: JudgeInput, payload: LlmPayload, json: unknown, usage: LlmUsage, base: LlmJudgeMetaBase): JudgeOutput {
  const { candidates, images } = payload;
  const validated = validateJudgeOutput(json, {
    lookup: input.lookup,
    html: input.facts.html,
    candidateSelectors: new Set(candidates.map((candidate) => candidate.selector)),
    ruleTargets: payload.ruleViolations,
  });
  return {
    judgements: capUnseenImages(validated.judgements, candidates),
    ruleFixes: validated.ruleFixes,
    meta: {
      ...base,
      imagesSent: images.length,
      candidatesSent: candidates.length,
      usage,
      rejected: validated.rejected,
      droppedFixes: validated.droppedFixes,
    },
  };
}

import type { LlmJudgeMeta } from '../types';
import type { JudgeOutput } from './judge';

function sumBy(metas: LlmJudgeMeta[], pick: (meta: LlmJudgeMeta) => number): number {
  return metas.reduce((total, meta) => total + pick(meta), 0);
}

function mergeMeta(metas: LlmJudgeMeta[]): LlmJudgeMeta | undefined {
  const [first] = metas;
  if (!first) return undefined;
  return {
    ...first,
    imagesSent: sumBy(metas, (meta) => meta.imagesSent),
    candidatesSent: sumBy(metas, (meta) => meta.candidatesSent),
    usage: { inputTokens: sumBy(metas, (meta) => meta.usage.inputTokens), outputTokens: sumBy(metas, (meta) => meta.usage.outputTokens) },
    rejected: metas.flatMap((meta) => meta.rejected),
    droppedFixes: sumBy(metas, (meta) => meta.droppedFixes),
  };
}

/** 묶음마다 받은 판정을 페이지 하나의 결과로 합친다. 쓴 토큰·보낸 이미지·버린 판정도 합산해야 리포트가 실제 쓴 양을 보여 준다 */
export function mergeJudgeOutputs(outputs: JudgeOutput[]): JudgeOutput {
  const meta = mergeMeta(outputs.flatMap((output) => (output.meta ? [output.meta] : [])));
  return {
    judgements: outputs.flatMap((output) => output.judgements),
    ruleFixes: outputs.flatMap((output) => output.ruleFixes),
    ...(meta ? { meta } : {}),
  };
}

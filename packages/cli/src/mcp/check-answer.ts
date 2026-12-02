import { createFactsLookup, type JudgeOutput, type JudgeRejection, type PageFacts } from '@semantic-a11y/core';
import { capUnseenImages, markImageOff, validateJudgeOutput, type JudgeBatch } from '@semantic-a11y/core/llm-judge';

export interface CheckedAnswer {
  output: JudgeOutput;
  rejected: JudgeRejection[];
  droppedFixes: number;
}

/** 웹·API 키 판정과 같은 검증기로 그 묶음의 답만 받는다. 이미지를 못 봤으면 대체 텍스트 판정을 사람 확인으로 보낸다 */
export function checkAnswer(facts: PageFacts, batch: JudgeBatch, json: unknown, imagesSeen: boolean): CheckedAnswer {
  const validated = validateJudgeOutput(json, {
    lookup: createFactsLookup(facts),
    html: facts.html,
    candidateSelectors: new Set(batch.candidates.map((candidate) => candidate.selector)),
    ruleTargets: batch.ruleViolations,
  });
  const candidates = imagesSeen ? batch.candidates : batch.candidates.map(markImageOff);
  return {
    output: { judgements: capUnseenImages(validated.judgements, candidates), ruleFixes: validated.ruleFixes },
    rejected: validated.rejected,
    droppedFixes: validated.droppedFixes,
  };
}

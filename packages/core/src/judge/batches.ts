import type { ImageAttachment } from '../page/candidate-images';
import type { CandidateInput } from '../page/candidate-input';
import type { PageFacts } from '../types';
import type { RuleTarget } from './judge';

export interface JudgeBatch {
  /** 1부터 센다 */
  index: number;
  total: number;
  candidates: CandidateInput[];
  images: ImageAttachment[];
  /** 수정 코드를 받을 규칙 위반. 후보처럼 묶음마다 나눠 싣는다(한 묶음에 몰리면 글·응답 길이 상한을 넘는다) */
  ruleViolations: RuleTarget[];
}

export interface BatchOptions {
  batchSize: number;
  maxCandidates: number;
  vision: boolean;
}

// 사용자가 이미지 전송을 끄면 모은 이미지를 보내지 않고, 이미지 후보에 'off'를 적어 기준서가 그에 맞게 판정하게 한다
export function markImageOff(candidate: CandidateInput): CandidateInput {
  if (candidate.image === undefined) return candidate;
  return { ...candidate, image: 'off' };
}

function chunk<T>(items: T[], size: number): T[][] {
  return Array.from({ length: Math.ceil(items.length / size) }, (_, index) => items.slice(index * size, (index + 1) * size));
}

// 같은 규칙의 위반은 고치는 법이 같아서, 규칙마다 문서 앞쪽 5개만 수정 코드를 요청한다(비용·응답 길이 상한)
function capPerRule(targets: RuleTarget[]): RuleTarget[] {
  const counts = new Map<string, number>();
  return targets.filter((target) => {
    const seen = counts.get(target.ruleId) ?? 0;
    counts.set(target.ruleId, seen + 1);
    return seen < 5;
  });
}

export interface JudgeBatches {
  batches: JudgeBatch[];
  /** 비용 상한으로 판정하지 않은 후보 수 */
  skipped: number;
  /** 규칙마다 5개 상한으로 수정 코드를 요청하지 않은 규칙 위반 수 */
  fixesSkipped: number;
}

/** 후보와 규칙 위반을 batchSize씩 나눠 묶음마다 싣는다. 비용 상한(maxCandidates)을 넘는 후보는 문서 앞쪽부터 남긴다 */
export function toJudgeBatches(facts: PageFacts, options: BatchOptions): JudgeBatches {
  const all = facts.request.candidates;
  const kept = all.slice(0, options.maxCandidates);
  const candidates = options.vision ? kept : kept.map(markImageOff);
  const images = options.vision ? facts.images : [];
  const rules = capPerRule(facts.request.ruleViolations);
  const candidateGroups = chunk(candidates, options.batchSize);
  const ruleGroups = chunk(rules, options.batchSize);
  const total = Math.max(candidateGroups.length, ruleGroups.length);
  const batches = Array.from({ length: total }, (_, index): JudgeBatch => {
    const group = candidateGroups[index] ?? [];
    const selectors = new Set(group.map((candidate) => candidate.selector));
    return {
      index: index + 1,
      total,
      candidates: group,
      images: images.filter((image) => selectors.has(image.selector)),
      ruleViolations: ruleGroups[index] ?? [],
    };
  });
  return { batches, skipped: all.length - kept.length, fixesSkipped: facts.request.ruleViolations.length - rules.length };
}

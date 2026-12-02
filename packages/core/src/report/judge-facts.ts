import type { Judge } from '../judge/judge';
import type { AuditReport, AuditSource, PageFacts, SelectorLookup } from '../types';
import { sortByDocument } from './sort-by-document';
import { toSourceKey } from './source-key';
import { toAiViolations } from './to-ai-violations';
import { toRuleViolations } from './to-rule-violations';

/** 모은 사실로 판정해 리포트를 만든다. 웹·CLI·MCP가 같은 함수를 써서 결과가 갈라지지 않는다 */
export async function judgeFacts(facts: PageFacts, judge: Judge, lookup: SelectorLookup, source: AuditSource): Promise<AuditReport> {
  const sourceKey = toSourceKey(source);
  const { judgements, ruleFixes, meta, manualRequest, notes } = await judge.judge({ facts, lookup });
  const ruleViolations = await toRuleViolations(facts.axe, ruleFixes, sourceKey);
  const aiViolations = toAiViolations(judgements, lookup, sourceKey);
  return {
    source,
    judgeMode: judge.mode,
    judgeMeta: meta,
    manualRequest,
    violations: sortByDocument([...ruleViolations, ...aiViolations], lookup),
    stats: {
      checkedElements: facts.stats.checkedElements,
      candidates: facts.stats.candidates,
      aiPassed: judgements.filter((j) => j.verdict === 'pass').length,
      byJudge: { rule: ruleViolations.length, ai: aiViolations.length },
    },
    ...(notes && notes.length > 0 ? { notes } : {}),
  };
}

import type { KwcagId } from '../constants/kwcag-catalog';
import type { Severity } from '../constants/severity';
import type { Fix, JudgeMode, LlmJudgeMeta, LocalizedText, ManualRequest, PageFacts, SelectorLookup } from '../types';

export interface Judgement {
  selector: string;
  kwcag: KwcagId;
  verdict: 'pass' | 'fail';
  confidence: number;
  severity?: Severity;
  reason: LocalizedText;
  fix?: Fix;
}

export interface RuleFix {
  selector: string;
  ruleId: string;
  fix: Fix;
}

/** axe가 찾은 위반. AI에게는 판정이 아니라 수정 코드만 요청한다 */
export interface RuleTarget {
  selector: string;
  ruleId: string;
  html: string;
}

/** 판정기는 살아 있는 문서 대신 페이지에서 모은 사실과 선택자 조회표만 받는다. CLI·MCP에서는 판정할 때 문서가 없을 수 있어서다 */
export interface JudgeInput {
  facts: PageFacts;
  lookup: SelectorLookup;
}

export interface JudgeOutput {
  judgements: Judgement[];
  ruleFixes: RuleFix[];
  /** 실제 모델(llm)로 판정했을 때만 있다 */
  meta?: LlmJudgeMeta;
  /** 내 AI로 판정할 때 사용자에게 건넬 요청 */
  manualRequest?: ManualRequest;
  /** 판정 범위 알림(비용 상한으로 일부만 판정 등). 그 페이지 리포트의 메모로 싣는다 */
  notes?: LocalizedText[];
}

export interface Judge {
  readonly mode: JudgeMode;
  judge(input: JudgeInput): Promise<JudgeOutput>;
}

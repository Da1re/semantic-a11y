import type { AxeResults } from 'axe-core';
import type { JudgedBy } from './constants/judged-by';
import type { KwcagId } from './constants/kwcag-catalog';
import type { LlmProviderId } from './constants/llm-provider';
import type { Severity } from './constants/severity';
import type { ImageAttachment } from './page/candidate-images';
import type { JudgeRequest } from './page/judge-request';

export interface LocalizedText {
  ko: string;
  en: string;
}

export interface Fix {
  before: string;
  after: string;
}

/** 키보드 검사를 돈 화면 폭. pc 1440×900, mobile 390×844 */
export type ViewportName = 'pc' | 'mobile';

export interface Violation {
  fingerprint: string;
  kwcag: KwcagId | null;
  wcag: string[];
  severity: Severity;
  judgedBy: JudgedBy;
  ruleId?: string;
  confidence?: number;
  needsReview: boolean;
  selector: string;
  snippet: string;
  reason: LocalizedText;
  fix?: Fix;
  /** 키보드 결과만 있다. 같은 문제가 두 화면 폭에서 다 나오면 both */
  viewport?: ViewportName | 'both';
}

export type AuditSource = { kind: 'sample'; sampleId: string } | { kind: 'html'; hash: string } | { kind: 'url'; url: string };

/** awaiting: 내 AI에 보낼 요청만 만들고 답을 기다리는 중(아직 AI 판정 없음) */
export type JudgeMode = 'mock' | 'disconnected' | 'llm' | 'awaiting';

export interface AuditStats {
  checkedElements: number;
  candidates: number;
  aiPassed: number;
  /** 키보드는 키보드 검사를 돌렸을 때만 있다. 웹은 돌리지 않으므로 '키보드 위반 0'처럼 보이지 않게 비워 둔다 */
  byJudge: { rule: number; ai: number; keyboard?: number };
}

export interface JudgeRejection {
  selector: string;
  reason: string;
}

export interface LlmUsage {
  inputTokens: number;
  outputTokens: number;
}

/** 실제 모델로 판정한 기록. API 키는 담지 않는다(리포트와 내보내기에 그대로 실리므로) */
export interface LlmJudgeMeta {
  provider: LlmProviderId;
  model: string;
  vision: boolean;
  imagesSent: number;
  candidatesSent: number;
  usage: LlmUsage;
  /** 검증기가 버린 판정과 이유 */
  rejected: JudgeRejection[];
  /** 판정은 남기고 수정 코드만 버린 수(fix.before가 페이지에 한 번만 나오지 않음) */
  droppedFixes: number;
}

/** 내 AI에 붙여 넣을 요청. 이미지는 화면에서 한 장으로 묶어 내려받게 한다 */
export interface ManualRequest {
  prompt: string;
  images: { selector: string; dataUrl: string }[];
}

export interface AuditReport {
  source: AuditSource;
  judgeMode: JudgeMode;
  judgeMeta?: LlmJudgeMeta;
  /** 내 AI로 판정할 때만 있다. 리포트 내보내기에는 싣지 않는다 */
  manualRequest?: ManualRequest;
  stats: AuditStats;
  violations: Violation[];
  /** 검사 범위에 대한 알림(뺀 영역, 막은 요청, AI 판정 상한 등). 결과가 덜 그려졌을 수 있다는 걸 숨기지 않으려고 둔다 */
  notes?: LocalizedText[];
}

/** 선택자 하나의 문서 순서와 코드 조각. 판정할 때 문서가 없어도 정렬·코드 조각을 만들 수 있게 페이지에서 미리 계산한다 */
export interface SelectorInfo {
  order: number;
  snippet: string;
  /** 문서에서 이 선택자가 요소 하나만 가리키는지. 문서 없이 판정할 때 웹의 문서 조회표와 같은 답을 내려고 적어 둔다 */
  unique: boolean;
}

/** 페이지 안에서 모은 사실. 직렬화할 수 있어서 CLI·MCP가 문서 없이 판정·검증에 쓴다 */
export interface PageFacts {
  /** 웹은 붙여 넣은 원문, CLI는 렌더된 outerHTML. 수정 코드(fix.before)가 한 번만 나오는지 이것으로 본다 */
  html: string;
  axe: AxeResults;
  request: JudgeRequest;
  /** 판정 후보와 axe 대상의 선택자 */
  selectors: Record<string, SelectorInfo>;
  images: ImageAttachment[];
  stats: { checkedElements: number; candidates: number };
}

/** 선택자로 요소를 찾는 방법. 웹은 살아 있는 문서로, CLI·MCP는 PageFacts의 조회표로 구현한다 */
export interface SelectorLookup {
  matchesOne(selector: string): boolean;
  exists(selector: string): boolean;
  order(selector: string): number;
  snippet(selector: string): string;
}

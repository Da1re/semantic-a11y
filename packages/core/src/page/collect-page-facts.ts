import type { AxeResults } from 'axe-core';
import type { RuleTarget } from '../judge/judge';
import { toSnippet } from '../report/snippet';
import type { PageFacts, SelectorInfo } from '../types';
import { captureCandidateImages } from './candidate-images';
import { extractCandidates } from './extract-candidates';
import { prepareJudgeRequest, type JudgeRequest } from './judge-request';
import { countSafe, querySafe } from './query-safe';

export interface CollectOptions {
  /** 웹은 붙여 넣은 원문, CLI는 렌더된 outerHTML */
  html: string;
  /** 이미지를 쓰는 판정(실제 모델·내 AI)에서만 캔버스로 그린다 */
  captureImages: boolean;
  /** 검사에서 뺄 영역의 선택자. 그 안의 요소는 AI 판정 후보에서 뺀다 */
  exclude: string[];
}

// to-rule-violations와 같은 선택자 형식이어야 AI가 낸 수정 코드가 해당 위반에 붙는다
function toRuleTargets(results: AxeResults): RuleTarget[] {
  return results.violations.flatMap((rule) =>
    rule.nodes.map((node) => ({ selector: node.target.flat().join(' '), ruleId: rule.id, html: toSnippet(node.html) })),
  );
}

// 사용자가 준 선택자가 잘못돼도 점검 전체가 멈추지 않게 찾지 못한 것으로 본다
function closestSafe(el: Element, selector: string): Element | null {
  try {
    return el.closest(selector);
  } catch {
    return null;
  }
}

function isExcluded(el: Element | undefined, exclude: readonly string[]): boolean {
  if (!el) return false;
  return exclude.some((selector) => closestSafe(el, selector) !== null);
}

// 판정할 때 문서가 없어도 정렬·코드 조각을 만들 수 있게, 후보와 axe 대상의 문서 순서·코드 조각을 미리 적어 둔다
function toSelectorIndex(doc: Document, request: JudgeRequest): Record<string, SelectorInfo> {
  const order = new Map(Array.from(doc.querySelectorAll('*'), (el, index) => [el, index] as const));
  const selectors = [...request.candidates.map((c) => c.selector), ...request.ruleViolations.map((t) => t.selector)];
  const entries = selectors.flatMap((selector) => {
    const el = querySafe(doc, selector);
    if (!el) return [];
    return [[selector, { order: order.get(el) ?? 0, snippet: toSnippet(el.outerHTML), unique: countSafe(doc, selector) === 1 }] as const];
  });
  return Object.fromEntries(entries);
}

export function collectPageFacts(doc: Document, axe: AxeResults, options: CollectOptions): PageFacts {
  const candidates = extractCandidates(doc).filter((el) => !isExcluded(el, options.exclude));
  const prepared = prepareJudgeRequest({ doc, candidates, ruleViolations: toRuleTargets(axe) });
  // 머리글·감각 안내 문장처럼 나중에 모인 후보도 제외 영역 안이면 뺀다
  const kept = prepared.request.candidates.filter((c) => !isExcluded(prepared.elements.get(c.selector), options.exclude));
  const captured = captureCandidateImages(kept, prepared.elements, options.captureImages);
  const request = { ...prepared.request, candidates: captured.candidates };
  return {
    html: options.html,
    axe,
    request,
    selectors: toSelectorIndex(doc, request),
    images: captured.images,
    stats: { checkedElements: doc.querySelectorAll('body *').length, candidates: candidates.length },
  };
}

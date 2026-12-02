import { toSnippet } from '../report/snippet';
import type { SelectorLookup } from '../types';

function queryAll(doc: Document, selector: string): NodeListOf<Element> | null {
  try {
    return doc.querySelectorAll(selector);
  } catch {
    return null;
  }
}

/** 웹은 판정할 때 점검용 문서가 아직 살아 있어서, 선택자를 그 문서에서 바로 찾는다 */
export function createDocumentLookup(doc: Document): SelectorLookup {
  let order: Map<Element, number> | null = null;
  const indexOf = (el: Element) => {
    order ??= new Map(Array.from(doc.querySelectorAll('*'), (node, index) => [node, index] as const));
    return order.get(el) ?? 0;
  };
  const first = (selector: string) => queryAll(doc, selector)?.[0];
  return {
    matchesOne: (selector) => queryAll(doc, selector)?.length === 1,
    exists: (selector) => first(selector) !== undefined,
    order: (selector) => {
      const el = first(selector);
      return el ? indexOf(el) : 0;
    },
    snippet: (selector) => toSnippet(first(selector)?.outerHTML ?? ''),
  };
}

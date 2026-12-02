import type { PageFacts, SelectorLookup } from '../types';

/** CLI·MCP는 판정할 때 문서가 없을 수 있어서, 페이지에서 미리 적어 둔 조회표로 선택자를 찾는다 */
export function createFactsLookup(facts: PageFacts): SelectorLookup {
  return {
    matchesOne: (selector) => facts.selectors[selector]?.unique === true,
    exists: (selector) => Object.hasOwn(facts.selectors, selector),
    order: (selector) => facts.selectors[selector]?.order ?? 0,
    snippet: (selector) => facts.selectors[selector]?.snippet ?? '',
  };
}

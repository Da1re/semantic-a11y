import type { PageResult, RunContext } from '../types';
import { auditPage } from './audit-page';
import { nextLinks, toCanonicalUrl } from './crawl';

interface CrawlState {
  queue: string[];
  seen: Set<string>;
  explicit: ReadonlySet<string>;
  results: PageResult[];
  follow: boolean;
  origin: string;
}

async function visitNext(context: RunContext, state: CrawlState): Promise<void> {
  const [url, ...rest] = state.queue;
  state.queue = rest;
  if (url === undefined) return;
  const visit = await auditPage(context, url, { explicit: state.explicit.has(url) });
  state.results.push(visit.result);
  const links = state.follow ? nextLinks(visit.links, state.origin, state.seen) : [];
  links.forEach((link) => state.seen.add(link));
  state.queue.push(...links);
}

/** 검사 시작점. follow가 false면(HTML 파일 하나) 링크를 따라가지 않는다 */
export interface SiteStart {
  startUrl: string;
  follow: boolean;
}

/** 너비 우선으로 같은 사이트 페이지를 --max-pages까지 검사한다. --pages를 주면 그 페이지만 검사하고 링크를 따라가지 않는다 */
export async function runSite(context: RunContext, start: SiteStart): Promise<PageResult[]> {
  const { options } = context;
  const { startUrl } = start;
  const explicit = options.pages.length > 0 ? options.pages.map((page) => toCanonicalUrl(page, startUrl)) : [toCanonicalUrl(startUrl)];
  const state: CrawlState = {
    queue: [...explicit],
    seen: new Set(explicit),
    explicit: new Set(explicit),
    results: [],
    follow: start.follow && options.pages.length === 0,
    origin: new URL(startUrl).origin,
  };
  while (state.queue.length > 0 && state.results.length < options.maxPages) await visitNext(context, state);
  return state.results;
}

import type { Page } from 'playwright-core';

export async function collectLinks(page: Page): Promise<string[]> {
  return page.evaluate(() => Array.from(document.querySelectorAll('a[href]'), (a) => (a as HTMLAnchorElement).href));
}

/** 같은 페이지를 두 번 검사하지 않게 #해시를 지우고 URL이 정한 모양(빈 경로는 '/')으로 맞춘다 */
export function toCanonicalUrl(href: string, base?: string): string {
  const url = new URL(href, base);
  url.hash = '';
  return url.href;
}

function toPageUrl(href: string, origin: string): string | null {
  const url = URL.canParse(href) ? new URL(href) : null;
  if (!url || url.origin !== origin) return null;
  // 이미지·파일 내려받기·스크립트는 페이지가 아니라서, 로그아웃은 GET이라도 상태를 바꿔서 따라가지 않는다
  const isFile = /\.(png|jpe?g|gif|svg|webp|ico|pdf|zip|gz|mp4|mp3|webm|css|js|mjs|json|xml|txt|csv|docx?|xlsx?|pptx?)$/i.test(url.pathname);
  if (isFile || /(log-?out|sign-?out)/i.test(url.pathname)) return null;
  return toCanonicalUrl(url.href);
}

export function nextLinks(found: string[], origin: string, seen: ReadonlySet<string>): string[] {
  const urls = found.map((href) => toPageUrl(href, origin)).filter((url): url is string => url !== null);
  return [...new Set(urls)].filter((url) => !seen.has(url));
}

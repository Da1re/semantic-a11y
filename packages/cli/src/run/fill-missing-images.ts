import type { ImageAttachment, PageFacts } from '@semantic-a11y/core';
import type { Locator, Page } from 'playwright-core';

// 지연 로드(loading="lazy") 이미지는 화면에 들어온 뒤에야 받아진다. 다 받아질 때까지 잠깐 기다리고, 못 받으면 찍지 않는다(빈 그림을 'attached'로 보내지 않게)
async function waitForImage(locator: Locator): Promise<boolean> {
  await locator.scrollIntoViewIfNeeded({ timeout: 1000 }).catch(() => undefined);
  const loaded = locator.evaluate(
    (el) =>
      new Promise<boolean>((resolve) => {
        const img = el as HTMLImageElement;
        const done = () => resolve(img.complete && img.naturalWidth > 0);
        if (img.complete) return done();
        img.addEventListener('load', done, { once: true });
        img.addEventListener('error', done, { once: true });
        setTimeout(done, 3000);
      }),
    undefined,
    { timeout: 5000 },
  );
  return loaded.catch(() => false);
}

// 보이지 않는 이미지는 기다려도 찍히지 않아서 짧게 끊는다
async function toAttachment(page: Page, selector: string): Promise<ImageAttachment | null> {
  const locator = page.locator(selector).first();
  if (!(await waitForImage(locator))) return null;
  const shot = await locator.screenshot({ timeout: 1000, animations: 'disabled' }).catch(() => null);
  return shot ? { selector, dataUrl: `data:image/png;base64,${shot.toString('base64')}` } : null;
}

/**
 * 다른 출처 이미지는 캔버스가 막혀 'unavailable'로 남는다. 브라우저 화면 캡처로 채워 AI가 이미지를 보고 판정하게 한다.
 * 페이지 안 수집과 합쳐 20장 상한을 지킨다(이미지가 많은 페이지에서 비용이 커지지 않게)
 */
export async function fillMissingImages(page: Page, facts: PageFacts): Promise<PageFacts> {
  const room = Math.max(0, 20 - facts.images.length);
  const missing = facts.request.candidates.filter((c) => c.kind === 'image' && c.image === 'unavailable').slice(0, room);
  const shots: (ImageAttachment | null)[] = [];
  for (const candidate of missing) shots.push(await toAttachment(page, candidate.selector));
  const captured = shots.filter((shot): shot is ImageAttachment => shot !== null);
  if (captured.length === 0) return facts;
  const attached = new Set(captured.map((image) => image.selector));
  const candidates = facts.request.candidates.map((c) => (attached.has(c.selector) ? { ...c, image: 'attached' as const } : c));
  return { ...facts, request: { ...facts.request, candidates }, images: [...facts.images, ...captured] };
}

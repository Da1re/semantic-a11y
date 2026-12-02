import type { ReportLocale } from '../../constants/report-locale';
import { SEVERITY_LABEL } from '../../constants/severity';
import { PET_KINDS, petSvgMarkup, pixelIconSvgMarkup } from '../../mascot';
import { esc } from './print-report-parts';
import { PRINT_TEXT } from './print-report-text';
import { SEVERITY_ORDER, type PrintItem } from './to-print-items';

export interface CoverInfo {
  target: string;
  /** 보기(수정 전·후)·페이지 수와 날짜 */
  metaLine: string;
  /** 어떤 판정으로 만들었는지. 리포트를 믿을 만한지 판단하는 근거라 표지에 둔다 */
  judgeLine: string;
}

// 표지: 연두 다마고치 화면 안의 친구 넷, 위반 수, 차례. 아래 풀밭 줄로 마무리한다
export function toCoverHtml(items: PrintItem[], { target, metaLine, judgeLine }: CoverInfo, locale: ReportLocale): string {
  const text = PRINT_TEXT[locale];
  const [count, unit] = text.total(items.length);
  const pets = PET_KINDS.map((kind) => `<span>${petSvgMarkup(kind)}</span>`).join('');
  const sevs = SEVERITY_ORDER.map((severity) => {
    const n = items.filter((item) => item.violation.severity === severity).length;
    return `<li class="sev-${severity}">${pixelIconSvgMarkup(`sev-${severity}`)}<b>${esc(SEVERITY_LABEL[severity][locale])}</b><span>${n}</span></li>`;
  });
  const review = items.filter((item) => item.violation.needsReview).length;
  const toc = text.toc.map((entry) => `<li><b>${esc(entry.title)}</b><span>${esc(entry.desc)}</span></li>`).join('');

  return `<section class="cover">
  <p class="kicker">${esc(text.kicker)}</p>
  <div class="lcd">
    <span class="pets cover-pets">${pets}</span>
    <h1 class="${target.length > 28 ? 'long' : ''}">${text.coverTitle(esc(target))}</h1>
    <p class="lcd-sub">${esc(metaLine)}</p>
  </div>
  <div class="big">
    <p class="total"><span class="num">${count}</span><span>${esc(unit)}</span></p>
    <ul class="sevs">${sevs.join('')}<li class="rev"><b>${esc(text.review)}</b><span>${review}</span></li></ul>
  </div>
  <p class="note">${esc(text.note)}<br>${esc(judgeLine)}</p>
  <ol class="toc">${toc}</ol>
  <div class="grass" aria-hidden="true"></div>
</section>`;
}

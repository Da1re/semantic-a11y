import { KWCAG } from '../../constants/kwcag-catalog';
import type { ReportLocale } from '../../constants/report-locale';
import { esc, petName, petTile, pin, reviewTag, sevChip, sourceTag } from './print-report-parts';
import { PRINT_TEXT } from './print-report-text';
import { SEVERITY_ORDER, type PrintItem } from './to-print-items';

function toCodeHtml({ violation }: PrintItem, locale: ReportLocale): string {
  const code = PRINT_TEXT[locale].code;
  if (!violation.fix) return `<div class="fix one"><div><p>${esc(code.snippet)}</p><pre>${esc(violation.snippet)}</pre></div></div>`;
  return `<div class="fix"><div><p>${esc(code.now)}</p><pre>${esc(violation.fix.before)}</pre></div><div class="after"><p>${esc(code.fix)}</p><pre>${esc(violation.fix.after)}</pre></div></div>`;
}

function toCard(item: PrintItem, locale: ReportLocale, heading: 'h3' | 'h4'): string {
  const text = PRINT_TEXT[locale];
  const { violation } = item;
  return `<article class="vcard">
  <header>${pin(item)}${petTile(item.pet, 'sm')}
    <div><p class="who pet-ink-${item.pet}">${esc(text.foundBy(petName(item.pet, locale)))}</p><${heading}>${esc(item.title)}</${heading}></div>
    <span class="tags">${sevChip(violation.severity, locale)}${sourceTag(item, locale)}${reviewTag(item, locale)}</span></header>
  <p class="reason">${esc(violation.reason[locale])}</p>
  <dl class="meta"><div><dt>${esc(text.meta.standard)}</dt><dd>${esc(item.standard)}</dd></div><div><dt>${esc(text.meta.source)}</dt><dd>${esc(item.source)}</dd></div><div><dt>${esc(text.meta.selector)}</dt><dd><code>${esc(violation.selector)}</code></dd></div></dl>
  ${toCodeHtml(item, locale)}
</article>`;
}

/** 여러 페이지를 묶을 때 페이지마다 카드를 모은다 */
export interface PrintGroup {
  page: string;
  items: PrintItem[];
}

function toGroup(group: PrintGroup, locale: ReportLocale): string {
  const text = PRINT_TEXT[locale];
  const cards = group.items.map((item) => toCard(item, locale, 'h4')).join('');
  return `<h3 class="page-head">${esc(group.page)} <small>${esc(text.cardsSub(group.items.length))}</small></h3>${cards}`;
}

// 위반 하나씩: 심각한 것부터 카드로, 지금 코드와 고칠 코드를 나란히. 여러 페이지면 페이지별로 묶는다
export function toCardsHtml(groups: PrintGroup[], locale: ReportLocale): string {
  const text = PRINT_TEXT[locale];
  const items = groups.flatMap((group) => group.items);
  const single = groups.length === 1 ? items.map((item) => toCard(item, locale, 'h3')).join('') : groups.map((group) => toGroup(group, locale)).join('');
  const body = items.length ? single : `<p class="empty">${esc(text.noViolations)}</p>`;
  return `<section class="cards"><h2>${esc(text.cardsTitle)} <small>${esc(text.cardsSub(items.length))}</small></h2>${body}</section>`;
}

function toRow(kwcag: string, items: PrintItem[], locale: ReportLocale): string {
  const text = PRINT_TEXT[locale];
  const mine = items.filter((item) => (item.violation.kwcag ?? '') === kwcag);
  const head = mine[0];
  if (!head) return '';
  const name = head.violation.kwcag ? KWCAG[head.violation.kwcag][locale] : text.noKwcag;
  const wcag = [...new Set(mine.flatMap((item) => item.violation.wcag))].join(', ') || '-';
  const worst = SEVERITY_ORDER.find((severity) => mine.some((item) => item.violation.severity === severity)) ?? 'moderate';
  return `<tr><td><b>${esc(kwcag ? `KWCAG ${kwcag}` : '-')}</b></td><td>${esc(name)}</td><td>${esc(wcag)}</td><td>${petTile(head.pet, 'xs')}${esc(petName(head.pet, locale))}</td><td class="n">${mine.length}</td><td>${sevChip(worst, locale)}</td></tr>`;
}

// 부록: KWCAG 항목별 표와 이 리포트의 한계
export function toAppendixHtml(items: PrintItem[], locale: ReportLocale): string {
  const text = PRINT_TEXT[locale];
  const ids = [...new Set(items.map((item) => item.violation.kwcag ?? ''))].sort();
  const t = text.table;
  const table = ids.length
    ? `<table class="kw"><thead><tr><th>${esc(t.item)}</th><th>${esc(t.name)}</th><th>${esc(t.wcag)}</th><th>${esc(t.owner)}</th><th class="n">${esc(t.count)}</th><th>${esc(t.worst)}</th></tr></thead><tbody>${ids.map((id) => toRow(id, items, locale)).join('')}</tbody></table>`
    : `<p class="empty">${esc(text.noViolations)}</p>`;
  const about = text.about.map((line) => `<li>${esc(line)}</li>`).join('');
  return `<section class="appendix"><h2>${esc(text.appendixTitle)}</h2>${table}<h3>${esc(text.aboutTitle)}</h3><ul class="about">${about}</ul></section>`;
}

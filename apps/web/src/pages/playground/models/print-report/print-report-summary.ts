import type { AuditReport, ReportLocale } from '@semantic-a11y/core';
import { PET_KINDS, PET_ROLE, pixelIconSvgMarkup, type PetKind } from '@/app/mascot';
import { esc, petName, petTile, pin, sevChip } from './print-report-parts';
import { PRINT_TEXT } from './print-report-text';
import { SEVERITY_ORDER, type PrintItem } from './to-print-items';

function toStats(report: AuditReport, items: PrintItem[], locale: ReportLocale): string {
  const text = PRINT_TEXT[locale].stats;
  const count = (judgedBy: string) => items.filter((item) => item.violation.judgedBy === judgedBy).length;
  const keyboardRan = report.stats.byJudge.keyboard !== undefined;
  const rows: [string, number][] = [
    [text.checked, report.stats.checkedElements],
    [text.candidates, report.stats.candidates],
    [text.rule, count('rule')],
    [text.ai, count('ai')],
    ...(keyboardRan ? [[text.keyboard, count('keyboard')] as [string, number]] : []),
  ];
  return `<dl class="stats">${rows.map(([label, value]) => `<div><dt>${esc(label)}</dt><dd>${value}</dd></div>`).join('')}</dl>`;
}

function toPetCard(kind: PetKind, items: PrintItem[], locale: ReportLocale): string {
  const text = PRINT_TEXT[locale];
  const mine = items.filter((item) => item.pet === kind);
  const titles = [...new Set(mine.map((item) => item.title))];
  const list = titles.map((title) => `<li>${esc(title)} <b>×${mine.filter((item) => item.title === title).length}</b></li>`);
  const body = list.length ? list.join('') : `<li class="none">${esc(text.none)}</li>`;
  return `<article class="petcard"><header>${petTile(kind)}<div><b class="pet-ink-${kind}">${esc(petName(kind, locale))}</b><small>${esc(PET_ROLE[kind][locale])}</small></div><span class="pc">${mine.length}<small>${esc(text.unit)}</small></span></header><ul>${body}</ul></article>`;
}

// 한눈에 보기: 숫자 네 칸, 친구별로 찾은 것, 먼저 고칠 것 세 건, 읽는 법
export function toSummaryHtml(report: AuditReport, items: PrintItem[], locale: ReportLocale): string {
  const text = PRINT_TEXT[locale];
  const first = items.slice(0, 3).map((item) => `<li>${pin(item)}<div><p class="t">${esc(item.title)} ${sevChip(item.violation.severity, locale)}</p><p class="r">${esc(item.violation.reason[locale])}</p></div></li>`);
  const firstBlock = first.length ? `<h3>${esc(text.first)}</h3><ol class="first">${first.join('')}</ol>` : '';
  const icons = SEVERITY_ORDER.map((severity) => pixelIconSvgMarkup(`sev-${severity}`)).join('');
  return `<section class="summary">
  <h2>${esc(text.summaryTitle)}</h2>
  ${toStats(report, items, locale)}
  <h3>${esc(text.byPet)}</h3>
  <div class="petgrid">${PET_KINDS.map((kind) => toPetCard(kind, items, locale)).join('')}</div>
  ${firstBlock}
  <aside class="legend"><b>${esc(text.legend.title)}</b> <span class="legend-icons">${icons}</span> ${esc(text.legend.shape)} · ${esc(text.legend.number)}</aside>
</section>`;
}

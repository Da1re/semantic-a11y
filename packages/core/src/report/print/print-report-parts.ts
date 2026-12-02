import type { ReportLocale } from '../../constants/report-locale';
import { SEVERITY_LABEL, type Severity } from '../../constants/severity';
import { PET_NAME, petSvgMarkup, pixelIconSvgMarkup, type PetKind } from '../../mascot';
import type { PrintItem } from './to-print-items';
import { PRINT_TEXT } from './print-report-text';

const ESCAPES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

// 근거·코드 조각에 점검 대상 HTML이 그대로 들어 있어서, 이스케이프하지 않으면 인쇄 창에서 실행·렌더링된다
export function esc(text: string): string {
  return text.replace(/[&<>"']/g, (char) => ESCAPES[char] ?? char);
}

export function petTile(kind: PetKind, size = ''): string {
  return `<span class="tile pet-${kind} ${size}">${petSvgMarkup(kind)}</span>`;
}

export function petName(kind: PetKind, locale: ReportLocale): string {
  return PET_NAME[kind][locale];
}

export function sevChip(severity: Severity, locale: ReportLocale): string {
  return `<span class="chip sev-${severity}">${pixelIconSvgMarkup(`sev-${severity}`)}${esc(SEVERITY_LABEL[severity][locale])}</span>`;
}

export function pin({ number, violation }: PrintItem): string {
  const shape = violation.judgedBy === 'rule' ? 'rule' : 'judged';
  return `<span class="pin ${shape} sev-${violation.severity}-solid">${number}</span>`;
}

export function sourceTag({ violation }: PrintItem, locale: ReportLocale): string {
  return `<span class="src">${esc(PRINT_TEXT[locale].source[violation.judgedBy])}</span>`;
}

export function reviewTag(item: PrintItem, locale: ReportLocale): string {
  if (!item.violation.needsReview) return '';
  return `<span class="src review">${esc(PRINT_TEXT[locale].review)}</span>`;
}

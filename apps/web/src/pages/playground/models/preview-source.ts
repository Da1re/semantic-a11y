import type { SiteLocale } from '@/app/i18n';
import { SAMPLE_CATALOG, toFixedSampleHtml } from '../samples';
import { SAMPLE_LABEL, type SampleId } from '../constants/sample';
import type { AuditTarget } from './audit-target';
import { toPreviewHtml } from './preview-html';

export interface PreviewSource {
  title: string;
  address: string;
  html: string;
  isFixedView: boolean;
}

const PREVIEW_TEXT: Record<SiteLocale, { preview: string; fixedPreview: string; pasted: string; pastedPreview: string }> = {
  ko: { preview: '미리보기', fixedPreview: '수정본 미리보기', pasted: '붙여 넣은 HTML', pastedPreview: '붙여 넣은 HTML 미리보기' },
  en: { preview: 'preview', fixedPreview: 'preview after fixes', pasted: 'Pasted HTML', pastedPreview: 'Pasted HTML preview' },
};

export function toSamplePreview(sampleId: SampleId, isFixedView: boolean, locale: SiteLocale): PreviewSource {
  const { site, html } = SAMPLE_CATALOG[sampleId];
  const text = PREVIEW_TEXT[locale];
  // 샘플을 바꾸면 수정 적용 상태가 풀리므로, 수정 후 보기는 늘 지금 고른 샘플의 수정본이다
  const source = isFixedView ? toFixedSampleHtml(sampleId) : html;
  const title = `${SAMPLE_LABEL[sampleId][locale]} ${isFixedView ? text.fixedPreview : text.preview}`;
  return { title, address: `https://${site}`, html: toPreviewHtml(source), isFixedView };
}

// 점검 전 원문을 그대로 띄우면 정리되지 않은 HTML이 화면에 그려지므로, 점검(정리) 후에만 보여 준다
export function toPastedPreview(target: AuditTarget | null, locale: SiteLocale): PreviewSource | null {
  if (target?.kind !== 'html') return null;
  const text = PREVIEW_TEXT[locale];
  return { title: text.pastedPreview, address: text.pasted, html: toPreviewHtml(target.html), isFixedView: false };
}

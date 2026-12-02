import type { AuditSource, ReportContext, ReportLocale } from '@semantic-a11y/core';
import { REPORT_VIEW_LABEL, type ReportView } from '../constants/report-view';
import { SAMPLE_ID, SAMPLE_LABEL, type SampleId } from '../constants/sample';

type SourceOf<K extends AuditSource['kind']> = Extract<AuditSource, { kind: K }>;

function isSampleId(id: string): id is SampleId {
  return Object.values(SAMPLE_ID).some((sampleId) => sampleId === id);
}

const TARGET_LABEL: { [K in AuditSource['kind']]: (source: SourceOf<K>, locale: ReportLocale) => string } = {
  sample: (source, locale) => (isSampleId(source.sampleId) ? SAMPLE_LABEL[source.sampleId][locale] : source.sampleId),
  html: (source, locale) => `${{ ko: '붙여 넣은 HTML', en: 'Pasted HTML' }[locale]} (${source.hash})`,
  url: (source) => source.url,
};

export function toTargetLabel(source: AuditSource, locale: ReportLocale): string {
  // 종류마다 다른 함수를 고르는 상관 유니온은 TS가 좁히지 못해서 넓은 타입으로 부른다
  const toLabel = TARGET_LABEL[source.kind] as (source: AuditSource, locale: ReportLocale) => string;
  return toLabel(source, locale);
}

interface WebReportOptions {
  locale: ReportLocale;
  view: ReportView;
  generatedAt: Date;
  rejected: ReadonlySet<string>;
}

/** 리포트 문서는 core에 있고, 샘플 이름·보기(수정 전·후)처럼 웹에만 있는 값은 여기서 채운다 */
export function toWebReportContext(source: AuditSource, { locale, view, generatedAt, rejected }: WebReportOptions): ReportContext {
  return {
    locale,
    generatedAt,
    rejected,
    targetLabel: toTargetLabel(source, locale),
    extraMeta: [{ label: { ko: '보기', en: 'View' }[locale], value: REPORT_VIEW_LABEL[view][locale] }],
    jsonExtra: { view },
  };
}

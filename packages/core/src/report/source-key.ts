import type { AuditSource } from '../types';

type SourceOf<K extends AuditSource['kind']> = Extract<AuditSource, { kind: K }>;

// 같은 페이지가 끝의 '/' 유무나 #해시 때문에 다른 지문을 갖지 않게 한다(설계 5-3)
function normalizeUrl(raw: string): string {
  if (!URL.canParse(raw)) return raw;
  const url = new URL(raw);
  url.hash = '';
  return url.href;
}

const ID_BY_KIND: { [K in AuditSource['kind']]: (source: SourceOf<K>) => string } = {
  sample: (source) => source.sampleId,
  html: (source) => source.hash,
  url: (source) => normalizeUrl(source.url),
};

// 지문의 출처 부분. 같은 출처를 다시 점검하면 같은 지문이 나와야 수정 전후를 비교할 수 있다
export function toSourceKey(source: AuditSource): string {
  // 종류마다 다른 함수를 고르는 상관 유니온은 TS가 좁히지 못해서 넓은 타입으로 부른다
  const toId = ID_BY_KIND[source.kind] as (source: AuditSource) => string;
  return `${source.kind}:${toId(source)}`;
}

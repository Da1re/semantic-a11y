// 패키지 밖에서 쓰는 것만 연다. 규칙·AI 위반 변환, 정렬, 코드 조각 같은 단계 함수는 judgeFacts 안에서만 쓴다
export * from './evaluate-judgements';
export * from './facts-lookup';
export * from './fingerprint';
export * from './judge-facts';
export * from './judge-mode';
export { toHsFontFace, toReportPrintHtml, type PrintReportOptions, type PrintReportPage } from './print/to-report-print-html';
export * from './report-document';
export * from './source-key';
export * from './to-markdown';
export * from './violation-text';
export * from './with-extra-violations';

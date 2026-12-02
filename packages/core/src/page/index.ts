// 패키지 밖(웹·CLI)에서 쓰는 것만 연다. 후보 모으기·문맥·이미지·키보드 스냅숏 같은 단계 함수는 페이지 안 코드끼리만 쓴다
export type { ImageAttachment } from './candidate-images';
export * from './collect-page-facts';
export * from './document-lookup';
export * from './page-api';
export { runAxeIn } from './run-axe';

import type { FocusSnapshot, FocusStyle, Rect } from '../keyboard/types';
import type { PageFacts } from '../types';

/** CLI가 Playwright로 페이지에 넣어 부르는 함수들. 문서는 브라우저 안에만 있어서 여기서 모은 사실만 꺼내 간다 */
export interface PageApi {
  collect(exclude: string[]): Promise<PageFacts>;
  snapshotActive(exclude: string[]): FocusSnapshot | null;
  listTabbables(): string[];
  landedInTarget(selector: string): boolean | null;
  baselineStyles(selectors: string[]): Record<string, FocusStyle>;
  centerElement(selector: string): Rect | null;
}

// CLI 빌드가 이 파일을 IIFE로 묶어 검사할 페이지에 주입한다. window를 바로 건드리므로 core 배럴에서 내보내지 않는다
import type { PageFacts } from '../types';
import { collectPageFacts } from './collect-page-facts';
import { baselineStyles, centerElement, landedInTarget, listTabbables, snapshotActive } from './keyboard';
import type { PageApi } from './page-api';
import { runAxeIn } from './run-axe';

async function collect(exclude: string[]): Promise<PageFacts> {
  const axe = await runAxeIn(window, document, exclude);
  return collectPageFacts(document, axe, { html: document.documentElement.outerHTML, captureImages: true, exclude });
}

const api: PageApi = { collect, snapshotActive, listTabbables, landedInTarget, baselineStyles, centerElement };
(window as Window & { __sa11y?: PageApi }).__sa11y = api;

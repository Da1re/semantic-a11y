import type { JudgedBy } from '@semantic-a11y/core';
import { WEB_JUDGED_BY, type WebJudgedBy } from '../constants/web-judged-by';

function isWebJudgedBy(judgedBy: JudgedBy): judgedBy is WebJudgedBy {
  return WEB_JUDGED_BY.some((value) => value === judgedBy);
}

// 웹이 토글로 다루지 않는 출처(키보드)는 미리보기에 그리지 않는다
export function isLayerVisible(layers: Record<WebJudgedBy, boolean>, judgedBy: JudgedBy): boolean {
  return isWebJudgedBy(judgedBy) && layers[judgedBy];
}

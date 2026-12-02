import { JUDGED_BY } from '@semantic-a11y/core';

// 웹은 키보드 검사를 돌리지 않는다(진짜 키를 누를 수 없다). 출처 토글·정답 대비에 키보드가 저절로 생기지 않게 웹이 그리는 출처만 둔다
export const WEB_JUDGED_BY = [JUDGED_BY.RULE, JUDGED_BY.AI] as const;

export type WebJudgedBy = (typeof WEB_JUDGED_BY)[number];

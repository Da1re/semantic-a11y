import { evaluateReport, JUDGED_BY_LABEL, type AuditReport, type ExpectedLabel, type JudgedBy } from '@semantic-a11y/core';
import type { PageResult } from '../types';
import { toPageCounts } from './page-counts';

function pad(value: string | number, width: number): string {
  return String(value).padStart(width);
}

// 판정하지 않은 출처를 세면 정상 라벨이 모두 '맞음'으로 잡혀 성능처럼 보인다. 그래서 돌린 출처만 센다
function toCheckedSources(report: AuditReport): { judgedBy: JudgedBy; checked: boolean }[] {
  const counts = toPageCounts(report);
  return [
    { judgedBy: 'rule', checked: true },
    { judgedBy: 'ai', checked: counts.ai !== null },
    { judgedBy: 'keyboard', checked: counts.keyboard !== null },
  ];
}

// 웹 결과 패널의 "정답 대비"와 같은 기준(선택자 + KWCAG 항목이 같으면 맞음)으로 센다
function toAccuracyLines(url: string, report: AuditReport, expected: ExpectedLabel[]): string[] {
  const rows = evaluateReport(report, expected);
  const lines = toCheckedSources(report).map(({ judgedBy, checked }) => {
    const label = JUDGED_BY_LABEL[judgedBy].ko.padEnd(6);
    if (!checked) return `  ${label}  판정하지 않음`;
    const row = rows[judgedBy];
    const cells = [row.correct, row.missed, row.falsePositive, row.unlabeled].map((n) => pad(n, 6)).join('');
    return `  ${label}${cells}${pad(`(${row.labels})`, 8)}`;
  });
  return [`정답 대비 · ${url}`, '  출처      맞음  놓침  오탐 정답표밖  (라벨)', ...lines, ''];
}

export function printAccuracy(results: PageResult[], expected: ExpectedLabel[]): string {
  const lines = results.flatMap((result) => (result.report ? toAccuracyLines(result.url, result.report, expected) : []));
  return `${lines.join('\n')}\n`;
}

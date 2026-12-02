import type { ReportLocale } from '../../constants/report-locale';

interface PrintText {
  kicker: string;
  coverTitle: (target: string) => string;
  total: (count: number) => [string, string];
  review: string;
  note: string;
  toc: { title: string; desc: string }[];
  summaryTitle: string;
  stats: { checked: string; candidates: string; rule: string; ai: string; keyboard: string };
  byPet: string;
  none: string;
  unit: string;
  first: string;
  legend: { title: string; shape: string; number: string };
  cardsTitle: string;
  cardsSub: (count: number) => string;
  noViolations: string;
  foundBy: (name: string) => string;
  meta: { standard: string; source: string; selector: string };
  code: { now: string; fix: string; snippet: string };
  source: { rule: string; ai: string; keyboard: string };
  appendixTitle: string;
  table: { item: string; name: string; wcag: string; owner: string; count: string; worst: string };
  noKwcag: string;
  aboutTitle: string;
  about: string[];
  pages: (count: number) => string;
}

export const PRINT_TEXT: Record<ReportLocale, PrintText> = {
  ko: {
    kicker: '접근성 점검 리포트 · KWCAG 2.2 · WCAG 2.2',
    coverTitle: (target) => `${target}<br>점검 결과`,
    total: (count) => [String(count), '건 위반'],
    review: '사람 확인',
    note: '규칙 엔진(axe-core)이 통과시킨 것까지 아롱이·모룽이·미옹이·누룽이가 의미로 다시 읽었어요.',
    toc: [
      { title: '한눈에 보기', desc: '친구별로 찾은 것 · 먼저 고칠 것' },
      { title: '위반 하나씩', desc: '근거 · 지금 코드와 고칠 코드' },
      { title: '부록', desc: 'KWCAG 항목별 정리 · 이 리포트에 대해' },
    ],
    summaryTitle: '한눈에 보기',
    stats: { checked: '검사한 요소', candidates: 'AI가 다시 본 요소', rule: '규칙 위반', ai: 'AI 위반', keyboard: '키보드 위반' },
    byPet: '친구별로 찾은 것',
    none: '찾은 문제 없음',
    unit: '건',
    first: '먼저 고칠 것',
    legend: { title: '읽는 법', shape: '둥근 핀은 규칙 판정, 네모 핀은 AI·키보드 판정', number: '번호는 그 페이지의 위반 순서예요' },
    cardsTitle: '위반 하나씩',
    cardsSub: (count) => `심각한 것부터 · ${count}건`,
    noViolations: '찾은 위반이 없어요.',
    foundBy: (name) => `${name}가 찾았어요`,
    meta: { standard: '기준', source: '출처', selector: '위치' },
    code: { now: '지금', fix: '이렇게 고쳐요', snippet: '코드 조각' },
    source: { rule: '규칙 판정', ai: 'AI 판정', keyboard: '키보드 측정' },
    appendixTitle: '부록 · KWCAG 항목별 정리',
    table: { item: '항목', name: '이름', wcag: 'WCAG', owner: '담당', count: '건수', worst: '가장 높은 심각도' },
    noKwcag: 'KWCAG 대응 없음(권장 사항)',
    aboutTitle: '이 리포트에 대해',
    about: [
      '규칙 판정은 axe-core가 실제로 실행한 결과예요. AI 판정은 규칙이 통과시킨 대체 텍스트·링크 문구·색·폼·키보드를 의미로 다시 본 결과예요.',
      "'사람 확인' 표시가 붙은 항목은 판정이 확신하지 못한 것이라 사람이 한 번 더 봐야 해요.",
      '키보드만으로, 화면낭독기로 주요 흐름을 사람이 직접 확인하는 일은 이 리포트로 대신할 수 없어요.',
    ],
    pages: (count) => `페이지 ${count}개`,
  },
  en: {
    kicker: 'Accessibility report · KWCAG 2.2 · WCAG 2.2',
    coverTitle: (target) => `${target}<br>results`,
    total: (count) => [String(count), count === 1 ? 'violation' : 'violations'],
    review: 'Needs review',
    note: 'Arong, Morung, Miong, and Nurung re-read for meaning what the rule engine (axe-core) passed.',
    toc: [
      { title: 'At a glance', desc: 'What each friend found · Fix these first' },
      { title: 'Violation by violation', desc: 'Why · current code and the fix' },
      { title: 'Appendix', desc: 'By KWCAG item · About this report' },
    ],
    summaryTitle: 'At a glance',
    stats: { checked: 'Elements checked', candidates: 'Re-read by AI', rule: 'Rule violations', ai: 'AI violations', keyboard: 'Keyboard violations' },
    byPet: 'What each friend found',
    none: 'Nothing found',
    unit: '',
    first: 'Fix these first',
    legend: { title: 'How to read', shape: 'Round pins are rule checks, square pins are AI or keyboard checks', number: 'Numbers are the order of violations on each page' },
    cardsTitle: 'Violation by violation',
    cardsSub: (count) => `Most severe first · ${count}`,
    noViolations: 'No violations found.',
    foundBy: (name) => `Found by ${name}`,
    meta: { standard: 'Criteria', source: 'Source', selector: 'Selector' },
    code: { now: 'Now', fix: 'Fix it like this', snippet: 'Code snippet' },
    source: { rule: 'Rule check', ai: 'AI judgment', keyboard: 'Keyboard test' },
    appendixTitle: 'Appendix · By KWCAG item',
    table: { item: 'Item', name: 'Name', wcag: 'WCAG', owner: 'Owner', count: 'Count', worst: 'Highest severity' },
    noKwcag: 'No KWCAG item (best practice)',
    aboutTitle: 'About this report',
    about: [
      'Rule checks are what axe-core actually ran. AI judgments re-read, for meaning, the alt text, link text, color, forms, and keyboard use that the rules passed.',
      "Items marked 'Needs review' were not judged with confidence, so a person should check them again.",
      'This report cannot replace a person checking the main flows with only a keyboard and with a screen reader.',
    ],
    pages: (count) => `${count} page${count === 1 ? '' : 's'}`,
  },
};

import type { AxeResults, RunOptions } from 'axe-core';

interface AxeWindow extends Window {
  axe?: { run: (context: unknown, options: RunOptions) => Promise<AxeResults> };
}

// 웹·CLI가 같은 규칙 묶음으로 돌아야 결과가 갈라지지 않아서 한곳에 둔다
export const AXE_RUN_OPTIONS: RunOptions = {
  runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] },
  resultTypes: ['violations'],
};

// axe는 자기가 실행된 문서만 검사할 수 있어서, 소스를 넣은 쪽(웹은 점검용 프레임, CLI는 실제 페이지)에서 부른다
export function runAxeIn(win: Window, doc: Document, exclude: string[]): Promise<AxeResults> {
  const { axe } = win as AxeWindow;
  if (!axe) throw new Error('axe-core를 불러오지 못했습니다.');
  const context = exclude.length === 0 ? doc : { exclude: exclude.map((selector) => [selector]) };
  return axe.run(context, AXE_RUN_OPTIONS);
}

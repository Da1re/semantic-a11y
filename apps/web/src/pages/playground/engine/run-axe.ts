import { runAxeIn } from '@semantic-a11y/core';
import type { AxeResults } from 'axe-core';
import type { AuditFrame } from './audit-frame';

// axe는 자기가 실행된 문서만 검사할 수 있어서, 점검 대상 프레임 안에 소스를 넣은 뒤 그 안에서 실행한다
export async function runAxe(frame: AuditFrame): Promise<AxeResults> {
  const { default: axeSource } = await import('axe-core/axe.min.js?raw');
  const script = frame.doc.createElement('script');
  script.textContent = axeSource;
  frame.doc.head.append(script);
  return runAxeIn(frame.win, frame.doc, []);
}

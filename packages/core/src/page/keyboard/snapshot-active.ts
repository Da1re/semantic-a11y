import type { FocusSnapshot } from '../../keyboard/types';
import { toSnippet } from '../../report/snippet';
import { toAccessibleName } from '../candidate-input';
import { toClipInfo } from './clip-info';
import { findActive } from './deep-active';
import { keyOf } from './element-key';
import { toFocusSelector } from './focus-selector';
import { readFocusStyle } from './focus-style';

function viewOf(el: Element): Window {
  return el.ownerDocument.defaultView ?? window;
}

// 순서 판정은 화면에 붙어 있는 영역(fixed·sticky)을 따로 보고, 잘림 판정은 스크롤해도 안 움직이는 fixed만 화면 끝과 비교한다
function hasPosition(el: Element | null, positions: readonly string[]): boolean {
  if (!el || el === el.ownerDocument.documentElement) return false;
  if (positions.includes(viewOf(el).getComputedStyle(el).position)) return true;
  return hasPosition(el.parentElement, positions);
}

// 사용자가 준 선택자가 잘못돼도 검사가 멈추지 않게 찾지 못한 것으로 본다
function closestSafe(el: Element, selector: string): Element | null {
  try {
    return el.closest(selector);
  } catch {
    return null;
  }
}

function decodeSafe(text: string): string {
  try {
    return decodeURIComponent(text);
  } catch {
    return text;
  }
}

function toSkipTarget(el: Element): string | undefined {
  const href = el.tagName === 'A' ? el.getAttribute('href') : null;
  if (!href || !href.startsWith('#') || href.length < 2) return undefined;
  return `#${CSS.escape(decodeSafe(href.slice(1)))}`;
}

/** 지금 초점을 가진 요소의 스냅숏. 초점이 문서 밖이면 null */
export function snapshotActive(exclude: string[]): FocusSnapshot | null {
  const active = findActive(document);
  if (!active) return null;
  const { el, inFrame, opaque, top } = active;
  const rect = el.getBoundingClientRect();
  const view = viewOf(el);
  return {
    selector: toFocusSelector(el),
    key: keyOf(el),
    name: toAccessibleName(el, el.ownerDocument),
    role: el.getAttribute('role') ?? el.tagName.toLowerCase(),
    rect: { x: rect.left + view.scrollX, y: rect.top + view.scrollY, width: rect.width, height: rect.height },
    viewportTop: rect.top,
    fixed: hasPosition(el, ['fixed', 'sticky']),
    style: readFocusStyle(el),
    clip: toClipInfo(el, hasPosition(el, ['fixed'])),
    inFrame,
    opaque,
    excluded: exclude.some((selector) => closestSafe(top, selector) !== null),
    inModal: el.closest('[aria-modal="true"]') !== null,
    skipTarget: toSkipTarget(el),
    snippet: toSnippet(el.outerHTML),
  };
}

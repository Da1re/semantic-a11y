import type { ClipInfo, IndicatorClip } from '../../keyboard/types';

interface Box {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

interface Range {
  start: number;
  end: number;
}

/** 한 축의 화면 좌표 시작점·안쪽 크기·스크롤 값 */
interface AxisMetrics {
  start: number;
  client: number;
  scroll: number;
  scrollSize: number;
}

/** 잘라 내는 범위와, 그 사이에 스스로 스크롤되는 조상이 있는 축 */
interface ClipScope {
  box: Box;
  scrollsX: boolean;
  scrollsY: boolean;
}

function px(value: string): number {
  return Number.parseFloat(value) || 0;
}

function outlineExtent(style: CSSStyleDeclaration): Box {
  const size = style.outlineStyle === 'none' ? 0 : Math.max(0, px(style.outlineWidth) + px(style.outlineOffset));
  return { top: size, right: size, bottom: size, left: size };
}

// box-shadow는 "색 x y blur spread[, …]" 꼴이다. 변마다 퍼지는 길이가 x·y만큼 다르고, 안쪽(inset) 그림자는 밖으로 나가지 않는다
function shadowExtent(boxShadow: string): Box {
  const outer = boxShadow === 'none' ? [] : boxShadow.split(/,(?![^(]*\))/).filter((shadow) => !shadow.includes('inset'));
  const sides = outer.map((shadow) => {
    const [x = 0, y = 0, blur = 0, spread = 0] = (shadow.match(/-?[\d.]+px/g) ?? []).map(px);
    const reach = blur + spread;
    return { top: reach - y, right: reach + x, bottom: reach + y, left: reach - x };
  });
  return {
    top: Math.max(0, ...sides.map((side) => side.top)),
    right: Math.max(0, ...sides.map((side) => side.right)),
    bottom: Math.max(0, ...sides.map((side) => side.bottom)),
    left: Math.max(0, ...sides.map((side) => side.left)),
  };
}

function intersect(a: Box, b: Box): Box {
  return { top: Math.max(a.top, b.top), right: Math.min(a.right, b.right), bottom: Math.min(a.bottom, b.bottom), left: Math.max(a.left, b.left) };
}

function scrollRange(axis: AxisMetrics): Range {
  return { start: axis.start - axis.scroll, end: axis.start - axis.scroll + axis.scrollSize };
}

// 그 축에서 초점 표시가 닿을 수 있는 범위. visible은 자르지 않고, clip은 스크롤이 없어 안쪽 상자가 끝이다.
// 나머지(hidden·auto·scroll)는 브라우저가 초점을 따라 스크롤해 주므로 스크롤 범위 전체를 본다
const RANGE_BY_OVERFLOW: Partial<Record<string, (axis: AxisMetrics) => Range>> = {
  visible: () => ({ start: -Infinity, end: Infinity }),
  clip: (axis) => ({ start: axis.start, end: axis.start + axis.client }),
};

function toRange(overflow: string, axis: AxisMetrics): Range {
  return (RANGE_BY_OVERFLOW[overflow] ?? scrollRange)(axis);
}

function overflowBox(el: Element, style: CSSStyleDeclaration): Box {
  const rect = el.getBoundingClientRect();
  const x = toRange(style.overflowX, { start: rect.left + px(style.borderLeftWidth), client: el.clientWidth, scroll: el.scrollLeft, scrollSize: el.scrollWidth });
  const y = toRange(style.overflowY, { start: rect.top + px(style.borderTopWidth), client: el.clientHeight, scroll: el.scrollTop, scrollSize: el.scrollHeight });
  return { top: y.start, right: x.end, bottom: y.end, left: x.start };
}

function scrollsOn(overflow: string, scrollSize: number, clientSize: number): boolean {
  return (overflow === 'auto' || overflow === 'scroll') && scrollSize > clientSize;
}

// html이 overflow: visible이면 body의 overflow는 화면으로 옮겨 가서 body 자신은 자르지 않는다(CSS overflow 전파)
function overflowMovedToViewport(el: Element): boolean {
  const doc = el.ownerDocument;
  if (el !== doc.body) return false;
  const rootStyle = (doc.defaultView ?? window).getComputedStyle(doc.documentElement);
  return rootStyle.overflowX === 'visible' && rootStyle.overflowY === 'visible';
}

// overflow가 visible이 아닌 조상마다, 스크롤해서 닿을 수 있는 범위와 겹치는 부분만 남긴다
function clipScope(el: Element | null, scope: ClipScope): ClipScope {
  if (!el || el === el.ownerDocument.documentElement) return scope;
  const style = (el.ownerDocument.defaultView ?? window).getComputedStyle(el);
  const clips = (style.overflowX !== 'visible' || style.overflowY !== 'visible') && !overflowMovedToViewport(el);
  if (!clips) return clipScope(el.parentElement, scope);
  return clipScope(el.parentElement, {
    box: intersect(scope.box, overflowBox(el, style)),
    scrollsX: scope.scrollsX || scrollsOn(style.overflowX, el.scrollWidth, el.clientWidth),
    scrollsY: scope.scrollsY || scrollsOn(style.overflowY, el.scrollHeight, el.clientHeight),
  });
}

// 문서는 스크롤로 닿는 범위 전체가 끝이다. fixed 요소는 스크롤해도 움직이지 않아 화면이 끝인데,
// 고정 영역 안에서 스스로 스크롤되는 축(사이드 목차 등)은 그 영역을 스크롤해 볼 수 있어서 화면 끝으로 자르지 않는다
function rootBox(root: Element, view: Window, fixed: boolean, scope: ClipScope): Box {
  if (!fixed) return { top: -view.scrollY, left: -view.scrollX, right: root.scrollWidth - view.scrollX, bottom: root.scrollHeight - view.scrollY };
  return {
    top: scope.scrollsY ? -Infinity : 0,
    bottom: scope.scrollsY ? Infinity : root.clientHeight,
    left: scope.scrollsX ? -Infinity : 0,
    right: scope.scrollsX ? Infinity : root.clientWidth,
  };
}

function clippedBy(rect: DOMRect, extent: Box, clip: Box): ClipInfo {
  return {
    top: Math.max(0, clip.top - (rect.top - extent.top)),
    right: Math.max(0, rect.right + extent.right - clip.right),
    bottom: Math.max(0, rect.bottom + extent.bottom - clip.bottom),
    left: Math.max(0, clip.left - (rect.left - extent.left)),
  };
}

/**
 * 초점 표시(outline 두께·offset, 그림자 퍼짐)가 스크롤해도 볼 수 없게 잘린 px를 종류마다·변마다 잰다.
 * Chrome은 반쯤 보이는 요소를 테두리 상자만 화면·스크롤 상자 끝에 맞춰 스크롤해서 표시가 잠깐 잘리는데,
 * 사이트 결함이 아니고 긴 페이지마다 생겨서 지금 보이는 영역이 아니라 닿을 수 있는 범위와 비교한다
 */
export function toClipInfo(el: Element, fixed: boolean): IndicatorClip {
  const view = el.ownerDocument.defaultView ?? window;
  const style = view.getComputedStyle(el);
  const rect = el.getBoundingClientRect();
  const scope = clipScope(el.parentElement, { box: { top: -Infinity, right: Infinity, bottom: Infinity, left: -Infinity }, scrollsX: false, scrollsY: false });
  const clip = intersect(scope.box, rootBox(el.ownerDocument.documentElement, view, fixed, scope));
  return { outline: clippedBy(rect, outlineExtent(style), clip), shadow: clippedBy(rect, shadowExtent(style.boxShadow), clip) };
}

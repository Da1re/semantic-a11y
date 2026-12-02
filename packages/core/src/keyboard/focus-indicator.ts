import type { FocusStyle } from './types';

// outline이 none이면 두께·offset·색은 화면에 아무 영향이 없다(Chrome은 none이어도 두께를 3px로 돌려준다)
export function outlineKey(style: FocusStyle): string {
  return style.outline.startsWith('none') ? 'none' : `${style.outline} ${style.outlineOffset}`;
}

/** 초점을 받으며 새로 생기거나 바뀐 표시만 초점 표시로 본다. 늘 있는 장식 그림자·outline은 초점 표시가 아니다 */
export function changedIndicators(focused: FocusStyle, baseline: FocusStyle | undefined): { outline: boolean; shadow: boolean } {
  const outline = outlineKey(focused) !== 'none' && (!baseline || outlineKey(focused) !== outlineKey(baseline));
  // 기준이 없으면 그림자가 장식인지 알 수 없어서 보지 않는다(오탐 쪽으로 가지 않게)
  const shadow = focused.boxShadow !== 'none' && baseline !== undefined && focused.boxShadow !== baseline.boxShadow;
  return { outline, shadow };
}

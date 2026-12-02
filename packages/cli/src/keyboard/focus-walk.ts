import { isFocusUnchanged, walkTabOrder, type FocusStyle, type KeyboardDriver, type KeyboardWalk } from '@semantic-a11y/core';
import { openDriverPage, withFreshPage, type KeyboardTarget } from './driver-page';

export interface FocusWalk {
  walk: KeyboardWalk;
  /** 초점 전후 계산 스타일도 화면도 같았던 선택자 */
  unchangedOnScreen: Set<string>;
  /** 초점이 없는 상태의 스타일. 초점을 받으며 새로 생긴 표시만 고르는 데 쓴다 */
  baselines: Record<string, FocusStyle>;
}

// 초점 전후 캡처가 같은 영역이어야 바이트 비교가 맞는다. 여백은 설계대로 8px
function capture(driver: KeyboardDriver, selector: string): Promise<string | null> {
  return driver.captureRegion(selector, 8);
}

// 화면이 하나라 동시에 찍으면 스크롤이 섞인다. 차례로 찍는다
async function captureEach(driver: KeyboardDriver, selectors: string[]): Promise<Map<string, string | null>> {
  const shots = new Map<string, string | null>();
  for (const selector of selectors) shots.set(selector, await capture(driver, selector));
  return shots;
}

// 걸음마다 초점이 그 요소에 있는 동안, 스타일이 그대로인 것만 찍어 둔다(초점 상태 캡처는 나중에 할 수 없다)
async function walkAndCapture(target: KeyboardTarget, baselines: Record<string, FocusStyle>): Promise<{ walk: KeyboardWalk; focused: Map<string, string> }> {
  const focused = new Map<string, string>();
  const walk = await withFreshPage(target, (driver) =>
    walkTabOrder(driver, target.viewport, async (step) => {
      if (focused.has(step.selector) || !isFocusUnchanged(step, baselines)) return;
      const shot = await capture(driver, step.selector);
      if (shot) focused.set(step.selector, shot);
    }),
  );
  return { walk, focused };
}

/** Tab 걸음과 초점 표시 확인을 함께 한다. 기준(초점 없음)은 따로 연 페이지에서 걸음 전에 뜨고, 걸음 뒤 같은 페이지에서 찍어 비교한다 */
export async function walkWithFocusCheck(target: KeyboardTarget): Promise<FocusWalk> {
  const baseline = await openDriverPage(target);
  try {
    const baselines = await baseline.driver.baselineStyles(await baseline.driver.listTabbables());
    const { walk, focused } = await walkAndCapture(target, baselines);
    const unfocused = await captureEach(baseline.driver, [...focused.keys()]);
    const same = [...focused].filter(([selector, shot]) => unfocused.get(selector) === shot).map(([selector]) => selector);
    return { walk, unchangedOnScreen: new Set(same), baselines };
  } finally {
    await baseline.close();
  }
}

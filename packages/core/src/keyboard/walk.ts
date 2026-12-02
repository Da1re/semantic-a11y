import { KEYBOARD_STEP_CAP } from '../constants/keyboard';
import type { ViewportName } from '../types';
import type { FocusSnapshot, KeyboardDriver, KeyboardWalk, SkipLinkProbe } from './types';

interface WalkState {
  steps: FocusSnapshot[];
  /** 지나간 요소의 번호. 선택자는 Shadow DOM·iframe 안에서 겹칠 수 있다 */
  seen: Set<number>;
  /** 누른 Tab 수. 들여다볼 수 없는 iframe 안에서 누른 것까지 센다 */
  presses: number;
  /** 걸음마다 부른다. 초점이 그 요소에 있는 동안 해야 하는 일(초점 상태 캡처)에 쓴다 */
  onStep?: (snapshot: FocusSnapshot) => Promise<void>;
}

// 다른 출처 iframe 안에서 Tab이 움직이는 동안은 바깥에서 같은 iframe으로만 보인다. 그 사이는 걸음으로 치지 않는다
function staysInOpaqueFrame(state: WalkState, snapshot: FocusSnapshot): boolean {
  return snapshot.opaque && state.steps.at(-1)?.key === snapshot.key;
}

// 반복문 안에 분기를 두지 않으려고 한 걸음씩 재귀로 나아간다
async function stepUntilDone(driver: KeyboardDriver, state: WalkState, remaining: number): Promise<KeyboardWalk['endedBy']> {
  if (remaining === 0 || state.presses >= KEYBOARD_STEP_CAP) return 'cap';
  await driver.press('Tab');
  state.presses += 1;
  const snapshot = await driver.snapshotActive();
  if (snapshot === null) return 'left-document';
  if (staysInOpaqueFrame(state, snapshot)) return stepUntilDone(driver, state, remaining);
  const repeated = state.seen.has(snapshot.key);
  state.steps.push(snapshot);
  await state.onStep?.(snapshot);
  if (repeated) return 'cycle';
  state.seen.add(snapshot.key);
  return stepUntilDone(driver, state, remaining - 1);
}

/** Tab을 눌러 가며 초점이 지나는 요소를 기록한다. 처음 요소로 돌아오거나 문서 밖으로 나가면 멈춘다 */
export async function walkTabOrder(
  driver: KeyboardDriver,
  viewport: ViewportName,
  onStep?: (snapshot: FocusSnapshot) => Promise<void>,
): Promise<KeyboardWalk> {
  const tabbableCount = (await driver.listTabbables()).length;
  const limit = Math.min(KEYBOARD_STEP_CAP, Math.ceil(tabbableCount * 1.3) + 10);
  // 페이지가 처음부터 초점을 준 요소(autofocus, 모달의 첫 버튼)도 걸음에 넣어야, 그 요소로 되돌아가는 순환을 알아본다
  const initial = await driver.snapshotActive();
  const state: WalkState = { steps: initial ? [initial] : [], seen: new Set(initial ? [initial.key] : []), presses: 0, onStep };
  if (initial) await onStep?.(initial);
  const endedBy = await stepUntilDone(driver, state, limit);
  return { viewport, steps: state.steps, tabbableCount, truncated: endedBy === 'cap', endedBy };
}

/** 첫 Tab이 건너뛰기 링크면 실행해 보고, 본문에 닿는지 본다 */
export async function probeSkipLink(driver: KeyboardDriver, viewport: ViewportName): Promise<SkipLinkProbe> {
  await driver.press('Tab');
  const link = await driver.snapshotActive();
  // 이름이 건너뛰기 링크처럼 보이는 같은 페이지 앵커만 실행해 본다
  if (!link?.skipTarget || !/(본문|콘텐츠|컨텐츠|content|main|skip|건너뛰)/i.test(link.name)) return { viewport, link: null, landedInside: null };
  await driver.press('Enter');
  // 대상이 초점을 받을 수 있으면(main tabindex="-1" 등) Enter만으로 본문에 닿는다. 대상이 없으면 axe skip-link 몫이다
  const atTarget = await driver.landedInTarget(link.skipTarget);
  if (atTarget !== false) return { viewport, link, landedInside: atTarget };
  await driver.press('Tab');
  return { viewport, link, landedInside: await driver.landedInTarget(link.skipTarget) };
}

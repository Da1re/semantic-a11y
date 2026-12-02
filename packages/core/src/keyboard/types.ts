import type { KwcagId } from '../constants/kwcag-catalog';
import type { Severity } from '../constants/severity';
import type { LocalizedText, ViewportName } from '../types';

/** 좌표가 문서 기준인지 화면 기준인지는 이 값을 쓰는 필드·함수가 밝힌다 */
export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** 초점 표시를 비교할 계산 스타일. 클래스가 아니라 실제로 그려지는 값을 본다 */
export interface FocusStyle {
  outline: string;
  outlineWidth: number;
  outlineOffset: number;
  boxShadow: string;
  border: string;
  background: string;
  color: string;
  textDecoration: string;
  before: string;
  after: string;
}

/** 초점 표시 범위가 overflow 조상·화면 끝에서 잘린 px. 0이면 안 잘림 */
export interface ClipInfo {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

/** 초점 표시 종류마다 잘린 px. 초점을 받으며 새로 생긴 표시만 골라 보려고 나눠 잰다 */
export interface IndicatorClip {
  outline: ClipInfo;
  shadow: ClipInfo;
}

export interface FocusSnapshot {
  /** 사람이 읽는 위치. Shadow DOM 안이면 '호스트 >>> 그림자 안 경로' */
  selector: string;
  /** 페이지 안에서 요소마다 붙인 번호. 선택자가 겹쳐도(Shadow DOM·iframe) 같은 요소인지는 이것으로 본다 */
  key: number;
  name: string;
  role: string;
  /** 문서 좌표(스크롤을 더한 값) */
  rect: Rect;
  /** 스냅숏을 뜰 때 화면 위쪽에서 떨어진 거리. 고정 영역의 보이는 위치를 비교한다 */
  viewportTop: number;
  /** 자신이나 조상이 position: fixed·sticky */
  fixed: boolean;
  style: FocusStyle;
  clip: IndicatorClip;
  /** 같은 출처 iframe 안. 바깥 문서와 좌표 기준이 달라 순서 판정에서 뺀다 */
  inFrame: boolean;
  /** 들여다볼 수 없는(다른 출처) iframe에 초점이 있다. 안에서 Tab이 움직여도 바깥에서는 같은 요소로 보인다 */
  opaque: boolean;
  /** --exclude 영역 안 */
  excluded: boolean;
  /** 열린 aria-modal 대화상자 안. 의도된 초점 가두기라 트랩으로 보지 않는다 */
  inModal: boolean;
  /** 같은 페이지 앵커 링크면 그 대상의 선택자 */
  skipTarget?: string;
  snippet: string;
}

export interface KeyboardWalk {
  viewport: ViewportName;
  /** Tab을 누를 때마다 남긴 스냅숏. 순환으로 끝나면 마지막 걸음이 처음 반복된 요소다 */
  steps: FocusSnapshot[];
  tabbableCount: number;
  truncated: boolean;
  endedBy: 'left-document' | 'cycle' | 'cap';
}

export interface SkipLinkProbe {
  viewport: ViewportName;
  link: FocusSnapshot | null;
  /** 건너뛰기 뒤 초점이 본문에 닿았는지. 대상 요소가 없으면 null(axe skip-link가 잡는다) */
  landedInside: boolean | null;
}

export type KeyboardKey = 'Tab' | 'Shift+Tab' | 'Enter' | 'Escape';

/** 키 누르기와 페이지 안 스냅숏을 맡는 쪽. CLI는 Playwright, 나중에 크롬 확장은 chrome.debugger로 같은 분석을 돌린다 */
export interface KeyboardDriver {
  press(key: KeyboardKey): Promise<void>;
  snapshotActive(): Promise<FocusSnapshot | null>;
  listTabbables(): Promise<string[]>;
  landedInTarget(selector: string): Promise<boolean | null>;
  /** 초점이 없는 상태의 스타일(초점 표시 비교 기준) */
  baselineStyles(selectors: string[]): Promise<Record<string, FocusStyle>>;
  /** 요소를 화면 가운데로 스크롤한 뒤 요소 + 여백 영역을 캡처한 PNG(base64). 못 찍으면 null */
  captureRegion(selector: string, padding: number): Promise<string | null>;
}

export type KeyboardCheck = 'tab-order' | 'trap' | 'skip-link' | 'focus-visible' | 'focus-clip';

export interface KeyboardFinding {
  check: KeyboardCheck;
  kwcag: KwcagId;
  selector: string;
  viewport: ViewportName;
  confidence: number;
  severity: Severity;
  reason: LocalizedText;
  snippet: string;
}

import { createStore } from 'zustand/vanilla';
import type { ReportLocale } from '@semantic-a11y/core';
import type { PetKind } from '@/app/mascot';
import type { WebJudgedBy } from '../constants/web-judged-by';

import type { ReportView } from '../constants/report-view';
import type { AuditTarget } from '../models/audit-target';

export interface PlaygroundState {
  auditTarget: AuditTarget | null;
  fixesApplied: boolean;
  view: ReportView;
  locale: ReportLocale;
  highlighted: string | null;
  selected: string | null;
  /** 키보드 초점이 있는 위반. 마우스를 올린 것(highlighted)과 달리 미리보기를 그 위치로 스크롤한다 */
  focused: string | null;
  /** 상세에서 목록으로 돌아올 때 초점을 돌려줄 항목. 결과 칸이 상세와 목록을 바꿔 그려서 버튼이 새로 생기기 때문이다 */
  returnTo: string | null;
  layers: Record<WebJudgedBy, boolean>;
  petFilter: Record<PetKind, boolean>;
  focusMode: boolean;
  startAudit: (target: AuditTarget) => void;
  clearAudit: () => void;
  applyAllFixes: () => void;
  changeView: (view: ReportView) => void;
  changeLocale: (locale: ReportLocale) => void;
  highlight: (fingerprint: string | null) => void;
  focusItem: (fingerprint: string | null) => void;
  openViolation: (fingerprint: string) => void;
  closeViolation: () => void;
  toggleLayer: (judgedBy: WebJudgedBy) => void;
  togglePetFilter: (kind: PetKind) => void;
  toggleFocusMode: () => void;
  reset: () => void;
}

type PlaygroundData = Pick<
  PlaygroundState,
  | 'auditTarget'
  | 'fixesApplied'
  | 'view'
  | 'locale'
  | 'highlighted'
  | 'selected'
  | 'focused'
  | 'returnTo'
  | 'layers'
  | 'petFilter'
  | 'focusMode'
>;

// 결과가 바뀌면 이전 결과의 지문을 가리키는 강조·선택·초점이 남지 않도록 함께 비운다
const NO_SELECTION = { highlighted: null, selected: null, focused: null, returnTo: null } as const;

// 새 대상을 점검하면 이전에 꺼 둔 친구 때문에 위반이 안 보이는 일이 없도록 넷 다 켠다
const ALL_PETS: Record<PetKind, boolean> = { rabbit: true, bear: true, cat: true, dog: true };

const INITIAL_STATE: PlaygroundData = {
  auditTarget: null,
  fixesApplied: false,
  view: 'original',
  locale: 'ko',
  ...NO_SELECTION,
  layers: { rule: true, ai: true },
  petFilter: ALL_PETS,
  focusMode: false,
};

// 리포트 언어처럼 페이지가 열릴 때 정해지는 초기값은 Provider가 넘긴다. reset도 그 값으로 돌아간다
export function createPlaygroundStore(init: Partial<PlaygroundData> = {}) {
  const initialState: PlaygroundData = { ...INITIAL_STATE, ...init };
  return createStore<PlaygroundState>()((set) => ({
    ...initialState,
    // 점검 대상이 바뀌면 이전 대상의 수정 적용 상태도 새 결과와 어긋나므로 함께 비운다
    startAudit: (auditTarget) =>
      set({ auditTarget, fixesApplied: false, view: 'original', petFilter: ALL_PETS, ...NO_SELECTION }),
    clearAudit: () => set({ auditTarget: null, fixesApplied: false, view: 'original', petFilter: ALL_PETS, ...NO_SELECTION }),
    applyAllFixes: () => set({ fixesApplied: true, view: 'fixed', ...NO_SELECTION }),
    // 선택한 위반이 다른 보기에는 없을 수 있어서 선택을 비운다
    changeView: (view) => set({ view, ...NO_SELECTION }),
    // 언어는 화면 표시만 바꾸므로 다시 점검하지 않고 선택도 유지한다
    changeLocale: (locale) => set({ locale }),
    highlight: (highlighted) => set({ highlighted }),
    // 키보드 초점은 강조도 함께 옮겨서, 화살표·Tab으로 이동하면 오버레이가 따라오게 한다
    focusItem: (fingerprint) => set({ focused: fingerprint, highlighted: fingerprint }),
    // 이전·다음으로 옮길 때 예전 초점·강조가 남으면 미리보기가 엉뚱한 위반으로 스크롤되므로 함께 비운다
    openViolation: (fingerprint) => set({ ...NO_SELECTION, selected: fingerprint }),
    closeViolation: () => set((state) => ({ selected: null, returnTo: state.selected })),
    toggleLayer: (judgedBy) => set((state) => ({ layers: { ...state.layers, [judgedBy]: !state.layers[judgedBy] } })),
    togglePetFilter: (kind) => set((state) => ({ petFilter: { ...state.petFilter, [kind]: !state.petFilter[kind] } })),
    toggleFocusMode: () => set((state) => ({ focusMode: !state.focusMode })),
    reset: () => set(initialState),
  }));
}

export type PlaygroundStore = ReturnType<typeof createPlaygroundStore>;

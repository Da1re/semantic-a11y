import { PET_MODE, type PetMode } from '../constants/pet';
import { EMOTE, PET_FACE, type Emote, type PetFace } from '@semantic-a11y/core';

/** x·y는 그림 크기 대비 % */
export interface PetFrame {
  face: PetFace;
  emote: Emote | null;
  x: number;
  y: number;
}

const { IDLE, BLINK, SLEEP, OOPS, DONE } = PET_FACE;
const LOOP: PetFace[] = [IDLE, IDLE, IDLE, BLINK, IDLE, IDLE, IDLE, IDLE, OOPS, OOPS, OOPS, DONE, DONE, DONE, IDLE];
const LOOP_EMOTE: Partial<Record<PetFace, Emote>> = { oops: EMOTE.OOPS, done: EMOTE.DONE };
const LOOK_AROUND = [-8, 0, 8, 0];

function frame(face: PetFace, emote: Emote | null = null, x = 0, y = 0): PetFrame {
  return { face, emote, x, y };
}

const MOVING: Record<PetMode, (tick: number) => PetFrame> = {
  idle: (t) => frame(t % 9 === 4 ? BLINK : IDLE, null, 0, (t % 2) * 3),
  loop: (t) => {
    const face = LOOP[t % LOOP.length] ?? IDLE;
    const hop = face === OOPS && t % 2 === 0 ? -6 : (t % 2) * 3;
    return frame(face, LOOP_EMOTE[face] ?? null, 0, hop);
  },
  search: (t) => frame(IDLE, t % 6 >= 4 ? EMOTE.ASK : null, LOOK_AROUND[t % 4] ?? 0),
  sleep: (t) => frame(SLEEP, t % 4 < 2 ? EMOTE.ZZZ : null, 0, (Math.floor(t / 2) % 2) * 2),
  happy: (t) => frame(DONE, EMOTE.DONE, 0, t % 2 === 0 ? -8 : 0),
  oops: (t) => frame(OOPS, EMOTE.OOPS, t % 2 === 0 ? -3 : 3),
};

// 멈췄을 때도 장면의 뜻(점검 중이면 물음표, 다 고쳤으면 하트)은 남긴다
const STILL: Record<PetMode, PetFrame> = {
  [PET_MODE.IDLE]: frame(IDLE),
  [PET_MODE.LOOP]: frame(IDLE),
  [PET_MODE.SEARCH]: frame(IDLE, EMOTE.ASK),
  [PET_MODE.SLEEP]: frame(SLEEP, EMOTE.ZZZ),
  [PET_MODE.HAPPY]: frame(DONE, EMOTE.DONE),
  [PET_MODE.OOPS]: frame(OOPS, EMOTE.OOPS),
};

export function toPetFrame(mode: PetMode, tick: number, paused: boolean): PetFrame {
  if (paused) return STILL[mode];
  return MOVING[mode](tick);
}

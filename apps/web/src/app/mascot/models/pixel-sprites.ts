import type { PetKind } from '../constants/pet';

export type PixelRows = readonly string[];
export type PixelOverlay = Readonly<Record<number, string>>;
export type PixelPalette = Readonly<Record<string, string>>;

export const PET_FACE = {
  IDLE: 'idle',
  BLINK: 'blink',
  SLEEP: 'sleep',
  OOPS: 'oops',
  DONE: 'done',
} as const;
export type PetFace = (typeof PET_FACE)[keyof typeof PET_FACE];

export const EMOTE = { OOPS: 'oops', DONE: 'done', ZZZ: 'zzz', ASK: 'ask' } as const;
export type Emote = (typeof EMOTE)[keyof typeof EMOTE];

// o 테두리 · b 몸 · l 밝은 면 · d 그림자
export const BODY: PixelRows = [
  '....................', '....................', '....................', '....................', '....................',
  '....................', '......oooooooo......', '....oobbbbbbbboo....', '...obbllbbbbbbbbo...', '..obblllbbbbbbbbbo..',
  '..obbllbbbbbbbbbbo..', '.obbbbbbbbbbbbbbbbo.', '.obbbbbbbbbbbbbbbbo.', '.obbbbbbbbbbbbbbbbo.', '.obbbbbbbbbbbbbbbbo.',
  '.obbbbbbbbbbbbbbbbo.', '..obbbbbbbbbbbbbbo..', '..oddbbbbbbbbbbddo..', '...oddddddddddddo...', '....oooooooooooo....',
];

// w 귀 안쪽 · x 늘어진 귀
export const EARS: Record<PetKind, PixelOverlay> = {
  rabbit: {
    0: '.....ooo....ooo.....', 1: '....obwbo..obwbo....', 2: '....obwbo..obwbo....', 3: '....obwbo..obwbo....',
    4: '....obwbo..obwbo....', 5: '....obbbo..obbbo....', 6: '....obbboooobbbo....',
  },
  bear: { 4: '...ooo........ooo...', 5: '..obwbo......obwbo..', 6: '..obbboooooooobbbo..', 7: '..oobbbbbbbbbbbboo..' },
  cat: { 3: '...o............o...', 4: '...oo..........oo...', 5: '...owo........owo...', 6: '...owboooooooobwo...', 7: '...obbbbbbbbbbbbo...' },
  dog: { 8: '.ooo............ooo.', 9: 'oxx..............xxo', 10: 'oxx..............xxo', 11: 'oxx..............xxo', 12: '.oo..............oo.' },
};

export const SNOUT: Record<PetKind, PixelOverlay> = {
  rabbit: { 13: '.........nn.........' },
  bear: { 13: '.........nn.........' },
  cat: { 13: '.........nn.........', 14: '........e..e........' },
  dog: { 13: '.........nn.........' },
};

export const BLUSH: PixelOverlay = { 14: '...pp..........pp...' };

export const FACE: Record<PetFace, PixelOverlay> = {
  idle: { 12: '.....eee....eee.....' },
  blink: {},
  sleep: { 12: '.....e.e....e.e.....', 13: '......e......e......' },
  oops: { 11: '......we....we......', 12: '......ee....ee......', 15: '.........ee.........' },
  done: { 11: '......e......e......', 12: '.....e.e....e.e.....', 14: '........e..e........', 15: '.........ee.........' },
};

// 누룽이는 꼬질해 보이지 않게 얼굴은 크림, 귀만 노릇하게
export const PET_PALETTE: Record<PetKind, PixelPalette> = {
  rabbit: { o: '#7d3f5c', b: '#ffc4d8', l: '#ffe4ee', d: '#ef9fbe', w: '#fff3f7', e: '#3a2431', p: '#ff7fa6', n: '#e0608c' },
  bear: { o: '#3c6a5c', b: '#bfe6d6', l: '#e2f6ee', d: '#92cbb5', w: '#eaf8f2', e: '#22352f', p: '#ffab9a', n: '#3c6a5c' },
  cat: { o: '#56468a', b: '#d6c7f5', l: '#eee6ff', d: '#b29be6', w: '#f7f2ff', e: '#2c2443', p: '#ffadc6', n: '#e584ab' },
  dog: { o: '#b07636', b: '#fde9c8', l: '#fff7ea', d: '#f6d9a8', w: '#fff8ea', e: '#3a2612', p: '#ffb3a0', n: '#8a5a2a', x: '#f0bf78' },
};

// r 느낌표·하트 · k 글자
// 속 칸을 7×7로 두고 그림은 5줄로 그려 위아래·양옆에 한 칸씩 비운다(꽉 차거나 한쪽으로 쏠려 보이지 않게)
const BUBBLE_TOP = ['.ooooooo.', 'owwwwwwwo'];
const BUBBLE_BOTTOM = ['owwwwwwwo', '.ooooooo.', '..oo.....'];

export const EMOTE_ROWS: Record<Emote, PixelRows> = {
  oops: [...BUBBLE_TOP, 'owwwrwwwo', 'owwwrwwwo', 'owwwrwwwo', 'owwwwwwwo', 'owwwrwwwo', ...BUBBLE_BOTTOM],
  done: [...BUBBLE_TOP, 'owrrwrrwo', 'owrrrrrwo', 'owrrrrrwo', 'owwrrrwwo', 'owwwrwwwo', ...BUBBLE_BOTTOM],
  zzz: [...BUBBLE_TOP, 'owkkkkkwo', 'owwwwkwwo', 'owwwkwwwo', 'owwkwwwwo', 'owkkkkkwo', ...BUBBLE_BOTTOM],
  ask: [...BUBBLE_TOP, 'owwkkkwwo', 'owwwwwkwo', 'owwwkkwwo', 'owwwwwwwo', 'owwwkwwwo', ...BUBBLE_BOTTOM],
};

export const EMOTE_PALETTE: PixelPalette = { o: '#6b4a2b', w: '#fffaf0', r: '#ff6f61', k: '#6b4a2b' };

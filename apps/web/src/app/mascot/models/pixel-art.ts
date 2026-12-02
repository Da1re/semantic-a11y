import type { PetKind } from '../constants/pet';
import {
  BLUSH,
  BODY,
  EARS,
  EMOTE_PALETTE,
  EMOTE_ROWS,
  FACE,
  PET_PALETTE,
  SNOUT,
  type Emote,
  type PetFace,
  type PixelOverlay,
  type PixelPalette,
  type PixelRows,
} from './pixel-sprites';

/** 가로로 이어지는 같은 색 칸을 사각형 하나로 그려 SVG 요소 수를 줄인다 */
export interface PixelRun {
  x: number;
  y: number;
  width: number;
  color: string;
}

export interface PixelImage {
  width: number;
  height: number;
  runs: PixelRun[];
}

function mergeRows(rows: PixelRows, overlay: PixelOverlay): PixelRows {
  return rows.map((row, y) => {
    const over = overlay[y];
    if (!over) return row;
    return [...row].map((cell, x) => (over[x] && over[x] !== '.' ? over[x] : cell)).join('');
  });
}

export function toPixelImage(rows: PixelRows, palette: PixelPalette): PixelImage {
  const runs = rows.flatMap((row, y) =>
    [...row.matchAll(/(.)\1*/g)].flatMap((match) => {
      const color = palette[match[1] ?? ''];
      return color ? [{ x: match.index, y, width: match[0].length, color }] : [];
    }),
  );
  return { width: rows[0]?.length ?? 0, height: rows.length, runs };
}

// 0.45초마다 같은 그림을 다시 계산하지 않도록
const cache = new Map<string, PixelImage>();
function remember(key: string, make: () => PixelImage): PixelImage {
  const hit = cache.get(key);
  if (hit) return hit;
  const image = make();
  cache.set(key, image);
  return image;
}

export function petImage(kind: PetKind, face: PetFace): PixelImage {
  return remember(`${kind}:${face}`, () =>
    toPixelImage([EARS[kind], SNOUT[kind], BLUSH, FACE[face]].reduce(mergeRows, BODY), PET_PALETTE[kind]),
  );
}

export function emoteImage(emote: Emote): PixelImage {
  return remember(`emote:${emote}`, () => toPixelImage(EMOTE_ROWS[emote], EMOTE_PALETTE));
}

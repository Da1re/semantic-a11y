import type { PetKind } from '../constants/pet';
import { petImage, type PixelImage } from './pixel-art';
import { PIXEL_ICON_IMAGE, type PixelIconName } from './pixel-icons';
import { PET_FACE } from './pixel-sprites';

// 인쇄 창처럼 React 밖의 HTML 문서에 친구·아이콘을 그릴 때 쓴다. 뜻은 늘 옆 글자로 전하므로 화면낭독기에서 숨긴다
function toPixelSvgMarkup(image: PixelImage): string {
  const rects = image.runs.map((run) => `<rect x="${run.x}" y="${run.y}" width="${run.width}" height="1" fill="${run.color}"/>`);
  return `<svg viewBox="0 0 ${image.width} ${image.height}" shape-rendering="crispEdges" aria-hidden="true" focusable="false">${rects.join('')}</svg>`;
}

export function petSvgMarkup(kind: PetKind): string {
  return toPixelSvgMarkup(petImage(kind, PET_FACE.IDLE));
}

export function pixelIconSvgMarkup(name: PixelIconName): string {
  return toPixelSvgMarkup(PIXEL_ICON_IMAGE[name]);
}

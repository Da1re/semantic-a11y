import { toPixelImage, type PixelImage } from './pixel-art';

export const PIXEL_ICON = {
  SHIRT: 'shirt',
  CLOUD: 'cloud',
  BAG: 'bag',
  FORM: 'form',
  CHART: 'chart',
} as const;
export type PixelIconName = (typeof PIXEL_ICON)[keyof typeof PIXEL_ICON];

export const PIXEL_ICON_IMAGE: Record<PixelIconName, PixelImage> = {
  shirt: toPixelImage(
    [
      '....oooooooo....', '..ooLLLooLLLoo..', '.oLLLLLooLLLLLo.', 'oLLLLLLLLLLLLLLo', 'oLLoLLLLLLLLoLLo', 'oLLooLLLLLLooLLo',
      'oLo.oLLLdLLo.oLo', 'oo..oLLLLLLo..oo', '....oLLLdLLo....', '....oLLLLLLo....', '....oLLLdLLo....', '....oLLLLLLo....',
      '....oooooooo....',
    ],
    { o: '#8a7a5c', L: '#f8f1e3', d: '#c9b78f' },
  ),
  cloud: toPixelImage(['....oooo....', '..oowwwwo...', '.owwwwwwwoo.', 'owwwwwwwwwwo', '.oooooooooo.'], { o: '#9bb39b', w: '#f4f8f2' }),
  bag: toPixelImage(
    ['....oooo....', '...o....o...', '...o....o...', '.oooooooooo.', '.oBBBBBBBBo.', '.oBBBBBBBBo.', '.oBBBBBBBBo.', '.oBBBBBBBBo.', '.oooooooooo.'],
    { o: '#7d3f5c', B: '#ffeef4' },
  ),
  form: toPixelImage(
    ['.oooooooooo.', '.oWWWWWWWWo.', '.oWkkkWWWWo.', '.oWBBBBBBWo.', '.oWWWWWWWWo.', '.oWkkkWWWWo.', '.oWBBBBBBWo.', '.oWWWWWWWWo.', '.oooooooooo.'],
    { o: '#4b3c80', W: '#ffffff', k: '#4b3c80', B: '#d6c7f5' },
  ),
  chart: toPixelImage(
    ['o...........', 'o.......BB..', 'o.......BB..', 'o....BB.BB..', 'o....BB.BB..', 'o.BB.BB.BB..', 'o.BB.BB.BB..', 'oooooooooooo'],
    { o: '#2f5c4f', B: '#5fae92' },
  ),
};

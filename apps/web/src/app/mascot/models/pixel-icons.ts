import { toPixelImage, type PixelImage } from './pixel-art';

export const PIXEL_ICON = {
  SHIRT: 'shirt',
  CLOUD: 'cloud',
  BAG: 'bag',
  FORM: 'form',
  CHART: 'chart',
  SEV_CRITICAL: 'sev-critical',
  SEV_SERIOUS: 'sev-serious',
  SEV_MODERATE: 'sev-moderate',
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
  // 심각도는 색만으로 구분하지 않게 모양을 다르게 둔다: 치명 정지 팔각형 · 심각 경고 삼각형 · 보통 안내 동그라미
  'sev-critical': toPixelImage(
    ['..ooooo..', '.ooooooo.', 'oooowoooo', 'oooowoooo', 'oooowoooo', 'ooooooooo', 'oooowoooo', '.ooooooo.', '..ooooo..'],
    { o: '#9e1f3f', w: '#ffffff' },
  ),
  'sev-serious': toPixelImage(
    ['....o....', '...ooo...', '...owo...', '..oowoo..', '..oowoo..', '.ooooooo.', '.ooowooo.', 'ooooooooo'],
    { o: '#8a4a00', w: '#ffffff' },
  ),
  'sev-moderate': toPixelImage(
    ['..ooooo..', '.ooowooo.', 'ooooooooo', 'oooowoooo', 'oooowoooo', 'oooowoooo', 'ooooooooo', '.ooooooo.', '..ooooo..'],
    { o: '#2f5d73', w: '#ffffff' },
  ),
};

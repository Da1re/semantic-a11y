import { PIXEL_ICON_IMAGE, type PixelIconName } from '@semantic-a11y/core';
import { PixelSvg } from './pixel-svg';

interface PixelIconProps {
  name: PixelIconName;
  className?: string;
}

export function PixelIcon({ name, className }: PixelIconProps) {
  return <PixelSvg image={PIXEL_ICON_IMAGE[name]} className={className} />;
}

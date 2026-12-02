import { PIXEL_ICON_IMAGE, type PixelIconName } from '../models/pixel-icons';
import { PixelSvg } from './pixel-svg';

interface PixelIconProps {
  name: PixelIconName;
  className?: string;
}

export function PixelIcon({ name, className }: PixelIconProps) {
  return <PixelSvg image={PIXEL_ICON_IMAGE[name]} className={className} />;
}

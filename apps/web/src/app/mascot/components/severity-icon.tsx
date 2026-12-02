import type { Severity } from '@semantic-a11y/core';
import { PIXEL_ICON, type PixelIconName } from '../models/pixel-icons';
import { PixelIcon } from './pixel-icon';

const ICON: Record<Severity, PixelIconName> = {
  critical: PIXEL_ICON.SEV_CRITICAL,
  serious: PIXEL_ICON.SEV_SERIOUS,
  moderate: PIXEL_ICON.SEV_MODERATE,
};

interface SeverityIconProps {
  severity: Severity;
  className?: string;
}

export function SeverityIcon({ severity, className = 'w-3' }: SeverityIconProps) {
  return <PixelIcon name={ICON[severity]} className={className} />;
}

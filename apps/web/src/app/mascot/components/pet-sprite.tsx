import { PET_MODE, type PetKind, type PetMode } from '../constants/pet';
import { emoteImage, petImage } from '../models/pixel-art';
import { toPetFrame } from '../models/pet-frame';
import { useMotionStore } from '../store/use-motion-store';
import { PixelSvg } from './pixel-svg';

interface PetSpriteProps {
  kind: PetKind;
  mode?: PetMode;
  /** 여럿이 나란히 있을 때 똑같이 움직이지 않도록 박자를 엇갈린다 */
  offset?: number;
  className?: string;
}

export function PetSprite({ kind, mode = PET_MODE.IDLE, offset = 0, className = '' }: PetSpriteProps) {
  const tick = useMotionStore((state) => state.tick);
  const paused = useMotionStore((state) => state.paused);
  const frame = toPetFrame(mode, tick + offset * 3, paused);

  return (
    <span aria-hidden="true" className={`relative block aspect-square ${className}`}>
      <PixelSvg
        image={petImage(kind, frame.face)}
        className="absolute inset-0 size-full"
        style={{ transform: `translate(${frame.x}%, ${frame.y}%)` }}
      />
      {frame.emote && (
        <PixelSvg image={emoteImage(frame.emote)} className="absolute -top-[24%] -right-[16%] w-[46%]" />
      )}
    </span>
  );
}

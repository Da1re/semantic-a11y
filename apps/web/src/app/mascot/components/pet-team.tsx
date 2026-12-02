import { PET_KINDS, PET_MODE, type PetMode } from '../constants/pet';
import { PetSprite } from './pet-sprite';

interface PetTeamProps {
  mode?: PetMode;
  className?: string;
  petClassName?: string;
}

export function PetTeam({ mode = PET_MODE.IDLE, className = 'flex', petClassName = '' }: PetTeamProps) {
  return (
    <span aria-hidden="true" className={className}>
      {PET_KINDS.map((kind, index) => (
        <PetSprite key={kind} kind={kind} mode={mode} offset={index} className={petClassName} />
      ))}
    </span>
  );
}

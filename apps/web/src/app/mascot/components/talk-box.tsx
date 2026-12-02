import type { ReactNode } from 'react';
import { PET_NAME, type PetKind } from '../constants/pet';

interface TalkBoxProps {
  speaker: PetKind;
  children: ReactNode;
  className?: string;
}

export function TalkBox({ speaker, children, className = '' }: TalkBoxProps) {
  return (
    <p className={`talk-box m-1.5 px-3.5 py-3 text-[15px] leading-relaxed ${className}`}>
      <span className="block text-[13px] font-bold text-wood">{PET_NAME[speaker].ko}</span>
      {children}
    </p>
  );
}

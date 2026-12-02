import { PetTeam, type PetMode } from '@/app/mascot';

interface StateScreenProps {
  mode: PetMode;
}

export function StateScreen({ mode }: StateScreenProps) {
  return (
    <PetTeam
      mode={mode}
      className="lcd-screen grid aspect-[3/1] grid-cols-4 items-end rounded-2xl px-[6%] pb-[6%]"
      petClassName="mx-auto w-[62%]"
    />
  );
}

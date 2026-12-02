import type { ReactNode } from 'react';

interface CheckChipProps {
  children: ReactNode;
}

// input은 react-hook-form 등록을 그대로 쓰도록 부르는 쪽에서 넣는다
export function CheckChip({ children }: CheckChipProps) {
  return (
    <label className="flex cursor-pointer items-center gap-2 font-display rounded-full bg-surface px-3 py-1.5 text-sm font-semibold inset-ring-2 inset-ring-line-strong has-checked:bg-primary-soft has-checked:text-primary has-checked:inset-ring-primary [&_input]:size-[18px] [&_input]:cursor-pointer [&_input]:accent-primary">
      {children}
    </label>
  );
}

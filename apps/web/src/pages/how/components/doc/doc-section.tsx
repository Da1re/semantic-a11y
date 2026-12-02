import type { ReactNode } from 'react';

interface DocSectionProps {
  id: string;
  number: number;
  title: string;
  children: ReactNode;
}

export function DocSection({ id, number, title, children }: DocSectionProps) {
  const titleId = `${id}-title`;

  return (
    <section id={id} aria-labelledby={titleId} className="scroll-mt-6 border-t-2 border-line pt-10 first:border-t-0 first:pt-0">
      <h2 id={titleId} className="flex items-center gap-3 text-[clamp(22px,2.6vw,28px)] leading-[1.35] font-bold">
        {/* 순서는 차례 목록의 번호로 이미 읽히므로 숫자 칸은 꾸밈으로 둔다 */}
        <span aria-hidden="true" className="grid size-9 flex-none place-items-center rounded-xl bg-primary-soft text-lg text-primary">
          {number}
        </span>
        {title}
      </h2>
      <div className="mt-5 space-y-4 leading-[1.8]">{children}</div>
    </section>
  );
}

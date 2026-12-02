import type { ReactNode } from 'react';

export interface Fact {
  term: string;
  detail: ReactNode;
}

interface FactCardProps {
  title: string;
  /** 제목 옆에 붙는 짧은 꼬리표(기본값 표시 등) */
  tagSlot?: ReactNode;
  facts: readonly Fact[];
}

// 폰 폭에서 칸이 다섯 개인 표는 글자가 세로로 쌓여 읽기 어려워서, 항목마다 카드 하나에 용어-설명 목록으로 둔다
export function FactCard({ title, tagSlot, facts }: FactCardProps) {
  return (
    <div className="rounded-2xl bg-surface px-5 py-4 inset-ring-2 inset-ring-line">
      <h3 className="flex flex-wrap items-center gap-2 text-lg leading-snug font-bold">
        {title}
        {tagSlot}
      </h3>
      <dl className="mt-3 space-y-3">
        {facts.map((fact) => (
          <div key={fact.term} className="grid gap-0.5 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:gap-4">
            <dt className="text-sm font-semibold text-sub sm:pt-0.5">{fact.term}</dt>
            <dd className="leading-[1.75]">{fact.detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

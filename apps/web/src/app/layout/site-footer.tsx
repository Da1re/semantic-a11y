import { PetTeam } from '@/app/mascot';

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-6 text-sm text-sub sm:px-6">
        <PetTeam className="flex pl-2" petClassName="-ml-2 w-7" />
        <p>semantic-a11y · KWCAG 2.2 · WCAG 기반 접근성 의미 판정 · 샘플 페이지와 수치는 모두 가상이에요.</p>
      </div>
    </footer>
  );
}

import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { useMessages, type SiteLocale } from '@/app/i18n';
import { PET_KINDS, PET_NAME } from '@/app/mascot';

const MESSAGES: Record<SiteLocale, { eyebrow: string; title: ReactNode; lead: string; try: string; start: string }> = {
  ko: {
    eyebrow: 'KWCAG 2.2 · WCAG 기반 접근성 의미 판정',
    // 폰에서 "못 읽는 / 걸"로 끊기지 않게 주어 뒤에서 줄을 바꾼다
    title: (
      <>
        검사기는
        <br className="sm:hidden" /> 못 읽는 걸 읽어요
      </>
    ),
    lead: `대체 텍스트가 사진과 맞는지, '여기'가 어디로 가는 링크인지. ${PET_KINDS.map((kind) => PET_NAME[kind].ko).join('·')}가 화면을 읽어 보고 고칠 코드까지 알려 줘요.`,
    try: '샘플로 점검해 보기',
    start: 'CLI · MCP로 쓰기',
  },
  en: {
    eyebrow: 'Semantic checks on KWCAG 2.2 · WCAG',
    title: "We read what checkers can't",
    lead: `Does the alt text match the photo? Where does that "here" link actually go? ${new Intl.ListFormat('en', { type: 'conjunction' }).format(PET_KINDS.map((kind) => PET_NAME[kind].en))} read the page and hand you the code to fix it.`,
    try: 'Try with samples',
    start: 'Use with CLI · MCP',
  },
};

export function HeroCopy() {
  const messages = useMessages(MESSAGES);

  return (
    <div className="text-center">
      <p className="inline-flex rounded-full bg-surface px-3.5 py-1.5 text-sm font-bold text-sub inset-ring-2 inset-ring-line">
        {messages.eyebrow}
      </p>
      <h1
        id="hero-title"
        className="mx-auto mt-4.5 max-w-[15em] text-[clamp(34px,5.4vw,64px)] leading-[1.32] font-bold tracking-tight text-balance"
      >
        {messages.title}
      </h1>
      <p className="mx-auto mt-4.5 max-w-[40em] text-[clamp(16px,1.6vw,18px)] text-sub">{messages.lead}</p>
      <div className="mt-7 flex flex-wrap justify-center gap-3.5">
        <Link to="/try" className="btn-primary min-h-14 px-8 py-3 text-lg">
          {messages.try}
        </Link>
        <Link to="/start" className="btn-secondary min-h-14 px-8 py-3 text-lg">
          {messages.start}
        </Link>
      </div>
    </div>
  );
}

import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { useMessages, type SiteLocale } from '@/app/i18n';
import { PET_KINDS, PET_NAME } from '@/app/mascot';

const EM = 'font-bold text-ink not-italic';

const MESSAGES: Record<SiteLocale, { eyebrow: string; title: ReactNode; lead: ReactNode; try: string; start: string }> = {
  ko: {
    eyebrow: 'KWCAG 2.2 · WCAG 기반 접근성 의미 판정',
    title: '있는지 말고, 맞는지',
    lead: (
      <>
        자동 검사는 대체 텍스트가 <em className={EM}>있는지</em>만 봐요. {PET_KINDS.map((kind) => PET_NAME[kind].ko).join('·')}는
        그 설명이 <em className={EM}>맞는지</em> 보고, 고칠 코드까지 알려 줘요.
      </>
    ),
    try: '샘플로 점검해 보기',
    start: 'CLI · MCP로 쓰기',
  },
  en: {
    eyebrow: 'Semantic accessibility checks on KWCAG 2.2 · WCAG',
    title: (
      <>
        Not just present.
        <br />
        Actually right.
      </>
    ),
    lead: (
      <>
        Rule engines only check that alt text <em className={EM}>exists</em>.{' '}
        {new Intl.ListFormat('en', { type: 'conjunction' }).format(PET_KINDS.map((kind) => PET_NAME[kind].en))}{' '}
        check whether it is <em className={EM}>right</em>, and hand you the code to fix it.
      </>
    ),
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
        className="mx-auto mt-4.5 max-w-[15em] text-[clamp(34px,5.4vw,64px)] leading-[1.32] font-bold tracking-tight"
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

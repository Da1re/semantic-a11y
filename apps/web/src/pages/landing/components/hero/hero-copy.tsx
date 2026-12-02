import { Link } from 'react-router';
import { PET_KINDS, PET_NAME } from '@/app/mascot';

export function HeroCopy() {
  return (
    <div className="text-center">
      <p className="inline-flex rounded-full bg-surface px-3.5 py-1.5 text-sm font-bold text-sub inset-ring-2 inset-ring-line">
        KWCAG 2.2 · WCAG 기반 접근성 의미 판정
      </p>
      <h1
        id="hero-title"
        className="mx-auto mt-4.5 max-w-[15em] text-[clamp(34px,5.4vw,64px)] leading-[1.32] font-bold tracking-tight"
      >
        검사기가 통과시킨 문제,
        <br />
        넷이서 다시 봐요
      </h1>
      <p className="mx-auto mt-4.5 max-w-[40em] text-[clamp(16px,1.6vw,18px)] text-sub">
        규칙 엔진(axe-core)은 대체 텍스트가 <em className="font-bold text-ink not-italic">있는지</em>만 봐요.{' '}
        {PET_KINDS.map((kind) => PET_NAME[kind].ko).join('·')}는 그 설명이 사진과 <em className="font-bold text-ink not-italic">맞는지</em>, 링크가 어디로 가는지
        알려 주는지, 색으로만 말하고 있지 않은지, 키보드로 닿는지를 나눠 맡아 다시 보고 고칠 코드까지 알려 줘요.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3.5">
        <Link to="/playground" className="btn-primary min-h-14 px-8 py-3 text-lg">
          샘플로 점검해 보기
        </Link>
        <a href="#cli" className="btn-secondary min-h-14 px-8 py-3 text-lg">
          CLI · MCP로 쓰기
        </a>
      </div>
    </div>
  );
}

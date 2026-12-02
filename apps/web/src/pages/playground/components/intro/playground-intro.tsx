import { TryNav } from '../try-nav/try-nav';

export function PlaygroundIntro() {
  return (
    <>
      <h1 className="text-[clamp(28px,3.4vw,40px)] leading-[1.3] font-bold tracking-[-0.02em]">체험하기</h1>
      <TryNav />
      <p className="mt-4 max-w-[42em] text-sub">
        샘플을 고르고 점검하기를 누르면, 규칙 엔진(axe-core)이 찾은 위반과 친구 넷이 의미로 다시 본 위반을 미리보기 위에
        표시해요.
      </p>
      <details className="mt-2.5 max-w-[46em] text-[15px] text-sub">
        <summary className="cursor-pointer font-bold text-primary">AI 판정은 어떻게 하나요?</summary>
        <p className="mt-2">
          axe-core는 브라우저에서 실제로 실행해요. AI 판정은 "내 AI로 판정"(내가 쓰는 AI에 요청을 붙여 넣고 답을 가져오기)이나
          Claude API 키로 실제 모델이 하고, 둘 다 쓰지 않으면 샘플마다 미리 준비한 결과(mock)를 써요. 직접 붙여 넣은 HTML은
          실제 모델로 판정할 때만 AI 판정을 해요.
        </p>
      </details>
    </>
  );
}

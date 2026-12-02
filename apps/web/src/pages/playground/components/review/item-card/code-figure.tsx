interface CodeFigureProps {
  label: string;
  code: string;
  /** 색만으로 나누지 않게 라벨 글자가 먼저 구분한다 */
  toneClassName: string;
}

export function CodeFigure({ label, code, toneClassName }: CodeFigureProps) {
  // 샘플 페이지가 한국어라 코드 속 글자도 한국어다. 영어 화면에서도 화면낭독기가 한국어로 읽도록 언어를 단다(KWCAG 7.1.1)
  const lang = /[가-힣]/.test(code) ? 'ko' : undefined;

  return (
    <figure>
      <figcaption className="text-[13px] font-bold text-sub">{label}</figcaption>
      {/* 좁은 화면에서 가로 스크롤이 생기면 키보드로 내용을 읽기 어려워서 줄바꿈한다 */}
      <pre
        lang={lang}
        className={`mt-1 rounded-[10px] px-3 py-2.5 text-[13px] leading-relaxed whitespace-pre-wrap wrap-anywhere ${toneClassName}`}
      >
        <code>{code}</code>
      </pre>
    </figure>
  );
}

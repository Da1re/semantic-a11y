interface CodeFigureProps {
  label: string;
  code: string;
  /** 색만으로 나누지 않게 라벨 글자가 먼저 구분한다 */
  toneClassName: string;
}

export function CodeFigure({ label, code, toneClassName }: CodeFigureProps) {
  return (
    <figure>
      <figcaption className="text-[13px] font-bold text-sub">{label}</figcaption>
      {/* 좁은 화면에서 가로 스크롤이 생기면 키보드로 내용을 읽기 어려워서 줄바꿈한다 */}
      <pre
        className={`mt-1 rounded-[10px] px-3 py-2.5 text-[13px] leading-relaxed whitespace-pre-wrap wrap-anywhere ${toneClassName}`}
      >
        <code>{code}</code>
      </pre>
    </figure>
  );
}

interface CodeBlockProps {
  label: string;
  code: string;
}

export function CodeBlock({ label, code }: CodeBlockProps) {
  return (
    <figure>
      <figcaption className="text-[13px] font-bold text-sub">{label}</figcaption>
      {/* 좁은 결과 패널에서 가로 스크롤이 생기면 키보드로 내용을 읽기 어려워서 줄바꿈한다 */}
      <pre className="mt-1 rounded-[10px] bg-paper px-3 py-2.5 text-xs leading-relaxed break-all whitespace-pre-wrap inset-ring-2 inset-ring-line">
        <code>{code}</code>
      </pre>
    </figure>
  );
}

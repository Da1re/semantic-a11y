export function PreviewPlaceholder() {
  return (
    <section aria-labelledby="preview-title" className="min-w-0">
      <h2 id="preview-title" className="text-[19px] font-bold">
        미리보기
      </h2>
      <div className="mt-3 flex min-h-[480px] items-center justify-center rounded-[20px] border-2 border-dashed border-line-strong bg-surface p-8 text-center text-sub">
        <p>HTML을 붙여 넣고 점검하기를 누르면, 스크립트를 정리한 HTML을 여기에 보여 주고 위반 위치를 표시해요.</p>
      </div>
    </section>
  );
}

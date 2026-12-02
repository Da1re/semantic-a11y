import { useEffect, useRef, useState, type RefObject } from 'react';
import { Compartment } from '@codemirror/state';
import { EditorView, placeholder as placeholderText } from '@codemirror/view';
import { HTML_EDITOR_EXTENSIONS } from './editor-extensions';
import type { HtmlEditorProps } from './html-editor';

type AttrOptions = Pick<HtmlEditorProps, 'contentId' | 'labelId' | 'describedBy' | 'invalid'>;

// 편집 영역(contenteditable)이 실제 입력칸이라 라벨·설명·오류 상태를 여기에 단다
function toContentAttributes({ contentId, labelId, describedBy, invalid }: AttrOptions) {
  return EditorView.contentAttributes.of({
    id: contentId,
    'aria-labelledby': labelId,
    'aria-describedby': describedBy,
    ...(invalid ? { 'aria-invalid': 'true' } : {}),
  });
}

export function useHtmlEditor(parentRef: RefObject<HTMLDivElement | null>, options: HtmlEditorProps) {
  const { value, onChange, onBlur, fieldRef, contentId, labelId, describedBy, invalid, placeholder } = options;
  const [attrs] = useState(() => new Compartment());
  const [hint] = useState(() => new Compartment());
  const viewRef = useRef<EditorView | null>(null);
  // 편집기는 한 번만 만들고, 바뀌는 처리기·값은 ref로 넘겨 다시 만들지 않는다(다시 만들면 커서·되돌리기 기록이 사라진다)
  const latest = useRef({ value, onChange, onBlur, placeholder, attrOptions: { contentId, labelId, describedBy, invalid } });
  const emitted = useRef(value);

  useEffect(() => {
    latest.current = { value, onChange, onBlur, placeholder, attrOptions: { contentId, labelId, describedBy, invalid } };
  });

  useEffect(() => {
    const parent = parentRef.current;
    if (!parent) return;
    const view = new EditorView({
      parent,
      doc: latest.current.value,
      extensions: [
        HTML_EDITOR_EXTENSIONS,
        attrs.of(toContentAttributes(latest.current.attrOptions)),
        hint.of(placeholderText(latest.current.placeholder)),
        EditorView.updateListener.of((update) => {
          if (!update.docChanged) return;
          emitted.current = update.state.doc.toString();
          latest.current.onChange(emitted.current);
        }),
        EditorView.domEventHandlers({ blur: () => latest.current.onBlur() }),
      ],
    });
    viewRef.current = view;
    return () => {
      view.destroy();
      viewRef.current = null;
    };
  }, [attrs, hint, parentRef]);

  // 제출할 때 오류가 있으면 react-hook-form이 이 칸으로 초점을 옮길 수 있게 편집 영역을 알려 준다
  useEffect(() => {
    fieldRef(viewRef.current?.contentDOM ?? null);
  }, [fieldRef]);

  useEffect(() => {
    viewRef.current?.dispatch({ effects: attrs.reconfigure(toContentAttributes({ contentId, labelId, describedBy, invalid })) });
  }, [attrs, contentId, labelId, describedBy, invalid]);

  useEffect(() => {
    viewRef.current?.dispatch({ effects: hint.reconfigure(placeholderText(placeholder)) });
  }, [hint, placeholder]);

  // 폼 쪽에서 값을 바꾼 경우(초기화 등)에만 편집기 내용을 맞춘다. 방금 편집기가 보낸 값이면 건너뛴다
  useEffect(() => {
    const view = viewRef.current;
    if (!view || value === emitted.current) return;
    emitted.current = value;
    view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: value } });
  }, [value]);
}

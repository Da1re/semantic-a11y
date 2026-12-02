import { useRef } from 'react';
import type { RefCallBack } from 'react-hook-form';
import { useHtmlEditor } from './use-html-editor';

export interface HtmlEditorProps {
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  fieldRef: RefCallBack;
  contentId: string;
  labelId: string;
  describedBy: string;
  invalid: boolean;
  /** 빈 편집기에 보이는 안내 글. 화면 언어가 바뀌면 편집기를 다시 만들지 않고 이것만 바꾼다 */
  placeholder: string;
}

export function HtmlEditor(props: HtmlEditorProps) {
  const parentRef = useRef<HTMLDivElement>(null);
  useHtmlEditor(parentRef, props);
  return <div ref={parentRef} />;
}

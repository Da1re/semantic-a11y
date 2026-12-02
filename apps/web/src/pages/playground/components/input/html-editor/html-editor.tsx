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
}

export function HtmlEditor(props: HtmlEditorProps) {
  const parentRef = useRef<HTMLDivElement>(null);
  useHtmlEditor(parentRef, props);
  return <div ref={parentRef} />;
}

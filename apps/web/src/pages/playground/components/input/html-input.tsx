import { lazy, Suspense, useId, useRef } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { useMessages, type SiteLocale } from '@/app/i18n';
import { useLabelFocus } from '../../hooks/use-label-focus';
import type { AuditFormValues } from '../../models/audit-form';

// 편집기와 HTML 문법 묶음이 크고 샘플만 보는 사람은 쓰지 않아서, HTML 붙여넣기를 골랐을 때만 불러온다
const HtmlEditor = lazy(() => import('./html-editor/html-editor').then((module) => ({ default: module.HtmlEditor })));

const MESSAGES: Record<
  SiteLocale,
  { label: string; required: string; hint: string; placeholder: string; empty: string; tooLong: string; loading: string }
> = {
  ko: {
    label: '점검할 HTML',
    required: '(필수)',
    hint: '페이지 소스 전체나 일부를 붙여 넣어 주세요. 스크립트와 이벤트 처리기는 실행되지 않게 정리한 뒤 점검하고, 50만 자까지 받아요. AI를 연결하지 않으면 규칙(axe) 결과만 보여 줘요.',
    placeholder: '여기에 HTML을 붙여 넣어 주세요. 예: <main>…</main>',
    empty: 'HTML을 붙여 넣어 주세요.',
    tooLong: 'HTML은 50만 자까지 붙여 넣을 수 있어요.',
    loading: '편집기를 불러오고 있어요…',
  },
  en: {
    label: 'HTML to check',
    required: '(required)',
    hint: "Paste all or part of a page's source. Scripts and event handlers are cleaned out so they can't run before the check. Up to 500,000 characters. Without an AI connection, you'll see rule (axe) results only.",
    placeholder: 'Paste your HTML here. Example: <main>…</main>',
    empty: 'Paste some HTML.',
    tooLong: 'You can paste up to 500,000 characters of HTML.',
    loading: 'Loading the editor…',
  },
};

export function HtmlInput() {
  const {
    control,
    formState: { errors },
  } = useFormContext<AuditFormValues>();
  const messages = useMessages(MESSAGES);
  const labelId = useId();
  const editorId = useId();
  const hintId = useId();
  const errorId = useId();
  // 검사 때 문장을 남기면 그 뒤 언어를 바꿔도 예전 언어로 남아서, 어떤 검사에 걸렸는지만 보고 문장은 지금 언어로 고른다
  const error = errors.html && (errors.html.type === 'tooLong' ? messages.tooLong : messages.empty);
  const describedBy = error ? `${hintId} ${errorId}` : hintId;
  const labelRef = useRef<HTMLLabelElement>(null);
  useLabelFocus(labelRef, editorId);

  return (
    <div>
      <label ref={labelRef} id={labelId} htmlFor={editorId} className="block text-[17px] font-bold">
        {messages.label} <span className="text-sm font-normal text-sub">{messages.required}</span>
      </label>
      <p id={hintId} className="mt-1 text-sm text-sub">
        {messages.hint}
      </p>
      <div className="mt-3">
        <Controller
          control={control}
          name="html"
          rules={{
            // 샘플을 고른 상태에서는 이 칸이 화면에 없으므로 HTML을 고른 경우에만 검사한다
            validate: {
              empty: (value, { source }) => source !== 'html' || value.trim() !== '',
              tooLong: (value, { source }) => source !== 'html' || value.length <= 500_000,
            },
          }}
          render={({ field }) => (
            <Suspense fallback={<EditorFallback text={messages.loading} />}>
              <HtmlEditor
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                fieldRef={field.ref}
                contentId={editorId}
                labelId={labelId}
                describedBy={describedBy}
                invalid={Boolean(error)}
                placeholder={messages.placeholder}
              />
            </Suspense>
          )}
        />
      </div>
      {error && (
        <p id={errorId} className="mt-2 text-sm font-semibold text-crit">
          {error}
        </p>
      )}
    </div>
  );
}

interface EditorFallbackProps {
  text: string;
}

// 편집기를 불러오는 동안 같은 크기의 칸을 두어 아래 내용이 밀려 올라갔다 내려오지 않게 한다
function EditorFallback({ text }: EditorFallbackProps) {
  return (
    <div className="flex min-h-[calc(16rem+28px)] items-center justify-center rounded-2xl border-2 border-line-strong bg-surface text-sm text-sub">
      {text}
    </div>
  );
}

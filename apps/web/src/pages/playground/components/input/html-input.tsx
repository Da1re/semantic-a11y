import { lazy, Suspense, useId, useRef } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { useLabelFocus } from '../../hooks/use-label-focus';
import type { AuditFormValues } from '../../models/audit-form';

// 편집기와 HTML 문법 묶음이 크고 샘플만 보는 사람은 쓰지 않아서, HTML 붙여넣기를 골랐을 때만 불러온다
const HtmlEditor = lazy(() => import('./html-editor/html-editor').then((module) => ({ default: module.HtmlEditor })));

export function HtmlInput() {
  const {
    control,
    formState: { errors },
  } = useFormContext<AuditFormValues>();
  const labelId = useId();
  const editorId = useId();
  const hintId = useId();
  const errorId = useId();
  const error = errors.html?.message;
  const describedBy = error ? `${hintId} ${errorId}` : hintId;
  const labelRef = useRef<HTMLLabelElement>(null);
  useLabelFocus(labelRef, editorId);

  return (
    <div>
      <label ref={labelRef} id={labelId} htmlFor={editorId} className="block text-[17px] font-bold">
        점검할 HTML <span className="text-sm font-normal text-sub">(필수)</span>
      </label>
      <p id={hintId} className="mt-1 text-sm text-sub">
        페이지 소스 전체나 일부를 붙여 넣어 주세요. 스크립트와 이벤트 처리기는 실행되지 않게 정리한 뒤 점검하고, 50만 자까지
        받아요. AI를 연결하지 않으면 규칙(axe) 결과만 보여 줘요.
      </p>
      <div className="mt-3">
        <Controller
          control={control}
          name="html"
          rules={{
            // 샘플을 고른 상태에서는 이 칸이 화면에 없으므로 HTML을 고른 경우에만 검사한다
            validate: (value, { source }) => {
              if (source !== 'html') return true;
              if (value.trim() === '') return 'HTML을 붙여 넣어 주세요.';
              return value.length <= 500_000 || 'HTML은 50만 자까지 붙여 넣을 수 있어요.';
            },
          }}
          render={({ field }) => (
            <Suspense fallback={<EditorFallback />}>
              <HtmlEditor
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                fieldRef={field.ref}
                contentId={editorId}
                labelId={labelId}
                describedBy={describedBy}
                invalid={Boolean(error)}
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

// 편집기를 불러오는 동안 같은 크기의 칸을 두어 아래 내용이 밀려 올라갔다 내려오지 않게 한다
function EditorFallback() {
  return (
    <div className="flex min-h-[calc(16rem+28px)] items-center justify-center rounded-2xl border-2 border-line-strong bg-surface text-sm text-sub">
      편집기를 불러오고 있어요…
    </div>
  );
}

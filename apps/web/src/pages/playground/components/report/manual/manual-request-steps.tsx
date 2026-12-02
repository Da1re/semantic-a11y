import { useId } from 'react';
import { useLocaleStore, type SiteLocale } from '@/app/i18n';
import { useCopyText, type CopyStatus } from '../../../hooks/use-copy-text';
import { useCurrentAudit } from '../../../hooks/use-current-audit';
import { useImageSheetDownload, type SheetStatus } from '../../../hooks/use-image-sheet-download';

interface StepMessages {
  copy: Record<CopyStatus, string>;
  sheet: Record<SheetStatus, string>;
  copyTitle: string;
  copyButton: (length: string) => string;
  showPrompt: string;
  promptLabel: string;
  sheetTitle: (count: number) => string;
  sheetButton: string;
  sendTitle: string;
  send: (withImage: boolean) => string;
}

const MESSAGES: Record<SiteLocale, StepMessages> = {
  ko: {
    copy: {
      idle: '',
      copied: '복사했어요. 내 AI의 새 대화에 붙여 넣어 주세요.',
      failed: '복사하지 못했어요. 아래 "요청 전문 보기"를 펼쳐 직접 복사해 주세요.',
    },
    sheet: {
      idle: '',
      working: '이미지를 묶고 있어요.',
      done: 'semantic-a11y-images.png를 내려받았어요. 요청과 함께 첨부해 주세요.',
      failed: '이미지를 만들지 못했어요. 위 "AI 판정" 설정에서 이미지를 끄고 다시 점검해 주세요.',
    },
    copyTitle: '요청 복사',
    copyButton: (length) => `요청 복사(${length}자)`,
    showPrompt: '요청 전문 보기',
    promptLabel: '내 AI에 보낼 요청',
    sheetTitle: (count) => `이미지 ${count}장을 한 장으로 내려받기`,
    sheetButton: '이미지 내려받기',
    sendTitle: '내 AI에 보내기',
    send: (withImage) =>
      `Claude 앱 등 내가 쓰는 AI에서 새 대화를 열고, 요청을 붙여 넣고 ${withImage ? '이미지를 첨부해 ' : ''}보내요. 답으로 온 JSON을 그대로 복사해 아래에 붙여 넣어 주세요.`,
  },
  en: {
    copy: {
      idle: '',
      copied: 'Copied. Paste it into a new chat in your AI.',
      failed: 'Couldn\'t copy. Expand "Show full request" below and copy it yourself.',
    },
    sheet: {
      idle: '',
      working: 'Combining the images.',
      done: 'Downloaded semantic-a11y-images.png. Attach it with the request.',
      failed: 'Couldn\'t create the image. Turn off images in the "AI judgment" settings above and run the check again.',
    },
    copyTitle: 'Copy the request',
    copyButton: (length) => `Copy request (${length} characters)`,
    showPrompt: 'Show full request',
    promptLabel: 'Request to send to your AI',
    sheetTitle: (count) => `Download ${count} ${count === 1 ? 'image' : 'images'} as one file`,
    sheetButton: 'Download image',
    sendTitle: 'Send it to your AI',
    send: (withImage) =>
      `Open a new chat in the AI you use (such as the Claude app), paste the request, ${withImage ? 'attach the image, ' : ''}and send it. Copy the JSON it answers with as is and paste it below.`,
  },
};

export function ManualRequestSteps() {
  const { data } = useCurrentAudit();
  const { status: copyStatus, copy } = useCopyText();
  const { status: sheetStatus, download } = useImageSheetDownload();
  const locale = useLocaleStore((state) => state.locale);
  const promptId = useId();
  const request = data?.manualRequest;
  if (!request) return null;

  const messages = MESSAGES[locale];
  const imageCount = request.images.length;

  return (
    <ol className="mt-3 list-decimal space-y-3 pl-5 text-sm">
      <li>
        <p className="font-semibold">{messages.copyTitle}</p>
        <button type="button" onClick={() => void copy(request.prompt)} className="btn-secondary mt-1 min-h-[38px] px-3.5 py-1.5 text-sm">
          {messages.copyButton(request.prompt.length.toLocaleString(locale))}
        </button>
        <p role="status" className="mt-1 text-sub">
          {messages.copy[copyStatus]}
        </p>
        <details className="mt-1">
          <summary className="cursor-pointer font-bold text-primary">{messages.showPrompt}</summary>
          <label htmlFor={promptId} className="sr-only">
            {messages.promptLabel}
          </label>
          {/* 요청은 core가 한국어로 만든다. 화면 언어와 상관없이 한국어로 읽히게 언어를 표시한다 */}
          <textarea
            id={promptId}
            lang="ko"
            readOnly
            value={request.prompt}
            rows={6}
            className="mt-2 w-full rounded-xl border-2 border-line-strong bg-surface p-2 font-mono text-xs"
          />
        </details>
      </li>
      {imageCount > 0 && (
        <li>
          <p className="font-semibold">{messages.sheetTitle(imageCount)}</p>
          <button type="button" onClick={() => void download(request.images)} className="btn-secondary mt-1 min-h-[38px] px-3.5 py-1.5 text-sm">
            {messages.sheetButton}
          </button>
          <p role="status" className="mt-1 text-sub">
            {messages.sheet[sheetStatus]}
          </p>
        </li>
      )}
      <li>
        <p className="font-semibold">{messages.sendTitle}</p>
        <p className="mt-1 text-sub">{messages.send(imageCount > 0)}</p>
      </li>
    </ol>
  );
}

import type { SiteLocale } from '@/app/i18n';
import { AUDIT_ERROR_CODE, AuditRunError, type AuditErrorCode } from './audit-run-error';
import { LLM_ERROR_KIND, toLlmErrorKindByMessage } from './llm-error-kind';

/** koDetail: 영어 문장이 없는 core 오류의 원문. 화면은 lang="ko"를 달아 보여 준다 */
export interface ErrorText {
  text: string;
  koDetail: string | null;
}

/** 이 앱이 직접 만드는 실패. 한국어는 fetcher의 폴백 메시지로도 쓴다 */
export const OWN_ERROR_TEXT: Record<(typeof AUDIT_ERROR_CODE)[keyof typeof AUDIT_ERROR_CODE], Record<SiteLocale, string>> = {
  'connection-changed': {
    ko: 'AI 연결이 끊겼거나 바뀌었어요. AI 연결을 확인한 뒤 다시 점검해 주세요.',
    en: 'Your AI connection was turned off or changed. Check the AI connection, then run the check again.',
  },
  unknown: {
    ko: '점검을 실행하지 못했어요. 페이지를 새로고침한 뒤 다시 시도해 주세요.',
    en: "We couldn't run the check. Refresh the page and try again.",
  },
};

// core 오류 문장은 한국어뿐이라 영어는 종류별로 여기서 옮긴다
const LLM_TEXT_EN: Record<Exclude<AuditErrorCode, 'http' | keyof typeof OWN_ERROR_TEXT>, string> = {
  network:
    "We couldn't reach the provider. Check your network connection, and make sure a browser extension such as an ad blocker isn't blocking the request.",
  truncated: 'The AI response hit the length limit and was cut off. Try again with a smaller page.',
  refusal: 'The model declined to judge this request. Try again with a different model.',
  format: "The AI response wasn't in the expected JSON format, so it wasn't added to the results. Run the check again.",
  'manual-not-found': "We couldn't find JSON in what you pasted. Paste the AI's whole answer, from start to finish.",
  'manual-broken': "We couldn't read the JSON. If the answer was cut off, ask the AI to continue and paste the rest after it.",
  other: 'The AI judgment failed. Here is the original message (in Korean):',
};

const HTTP_TEXT_EN: Record<number, string> = {
  400: 'The request was rejected.',
  401: 'Check your API key. It is wrong or has expired.',
  402: 'Not enough credits. Top up credits in your provider account and try again.',
  403: "Your API key doesn't have access to this model. Check the key's permissions and billing status.",
  404: "We couldn't find the model. Check the model name.",
  413: 'The request is too large. Turn off sending images or try a smaller page.',
  429: "You've hit the rate limit or run out of credits. Try again shortly or check your billing status.",
};

function toHttpText(status = 0): string {
  const fallback = status >= 500 ? "The provider's server isn't responding. Try again shortly." : `The request failed (HTTP ${status}).`;
  return HTTP_TEXT_EN[status] ?? fallback;
}

function toEnglish(code: AuditErrorCode, message: string, status?: number): ErrorText {
  if (code === LLM_ERROR_KIND.HTTP) return { text: toHttpText(status), koDetail: null };
  if (code === AUDIT_ERROR_CODE.CONNECTION_CHANGED || code === AUDIT_ERROR_CODE.UNKNOWN) {
    return { text: OWN_ERROR_TEXT[code].en, koDetail: null };
  }
  return { text: LLM_TEXT_EN[code], koDetail: code === LLM_ERROR_KIND.OTHER ? message : null };
}

// 한국어 화면은 이전처럼 오류 원문(한국어 폴백)을 그대로 보여 준다
export function toAuditErrorText(error: Error, locale: SiteLocale): ErrorText {
  if (locale === 'ko') return { text: error.message, koDetail: null };
  if (!(error instanceof AuditRunError)) return { text: OWN_ERROR_TEXT.unknown.en, koDetail: null };
  return toEnglish(error.code, error.message, error.status);
}

/** 내 AI 답 입력칸 검사 결과(core의 한국어 문장)를 화면 언어로 바꾼다 */
export function toManualResponseErrorText(message: string, locale: SiteLocale): ErrorText {
  if (locale === 'ko') return { text: message, koDetail: null };
  return toEnglish(toLlmErrorKindByMessage(message), message);
}

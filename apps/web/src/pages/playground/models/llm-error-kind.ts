import {
  findManualResponseError,
  formatError,
  networkError,
  refusalError,
  truncatedError,
  type LlmError,
} from '@semantic-a11y/core';

export const LLM_ERROR_KIND = {
  HTTP: 'http',
  NETWORK: 'network',
  TRUNCATED: 'truncated',
  REFUSAL: 'refusal',
  FORMAT: 'format',
  MANUAL_NOT_FOUND: 'manual-not-found',
  MANUAL_BROKEN: 'manual-broken',
  OTHER: 'other',
} as const;

export type LlmErrorKind = (typeof LLM_ERROR_KIND)[keyof typeof LLM_ERROR_KIND];

// core 오류는 한국어 문장만 담고 종류를 따로 주지 않는다. 문장을 여기 베껴 두면 core가 고칠 때 어긋나므로,
// core가 같은 함수로 만든 기준 문장과 견주어 종류를 가린다. 빈 글은 "JSON 없음", 괄호만 맞고 깨진 글은 "읽지 못함"이 된다
const KIND_BY_MESSAGE = new Map<string, LlmErrorKind>([
  [networkError().message, LLM_ERROR_KIND.NETWORK],
  [truncatedError().message, LLM_ERROR_KIND.TRUNCATED],
  [refusalError().message, LLM_ERROR_KIND.REFUSAL],
  [formatError().message, LLM_ERROR_KIND.FORMAT],
  [findManualResponseError('') ?? '', LLM_ERROR_KIND.MANUAL_NOT_FOUND],
  [findManualResponseError('{]}') ?? '', LLM_ERROR_KIND.MANUAL_BROKEN],
]);

export function toLlmErrorKindByMessage(message: string): LlmErrorKind {
  return KIND_BY_MESSAGE.get(message) ?? LLM_ERROR_KIND.OTHER;
}

export function toLlmErrorKind(error: LlmError): LlmErrorKind {
  if (error.status !== undefined) return LLM_ERROR_KIND.HTTP;
  return toLlmErrorKindByMessage(error.message);
}

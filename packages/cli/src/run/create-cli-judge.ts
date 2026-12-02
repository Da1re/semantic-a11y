import { createDisconnectedJudge, LlmError, type Judge } from '@semantic-a11y/core';
import { createLlmJudge } from '@semantic-a11y/core/llm-judge';
import type { CliOptions } from '../types';

function isUnauthorized(error: unknown): boolean {
  return error instanceof LlmError && error.status === 401;
}

/**
 * --judge api면 ANTHROPIC_API_KEY로 직접 판정한다. 후보를 40개씩 나눠 보내고, 요청 한도(429)면 2초·5초 기다려 두 번 더 보낸다.
 * 키가 한 번 거절되면(401) 같은 키로 다시 보내도 거절되므로 남은 페이지는 보내지 않는다
 */
export function createCliJudge(options: CliOptions): Judge {
  if (options.judge === 'none') return createDisconnectedJudge();
  const llm = createLlmJudge({
    provider: 'anthropic',
    model: options.model,
    apiKey: process.env.ANTHROPIC_API_KEY ?? '',
    // CLI는 페이지를 직접 열어 이미지를 찍을 수 있어서 늘 이미지를 보낸다
    vision: true,
    batchSize: 40,
    maxCandidates: options.maxCandidates,
    baseUrl: process.env.ANTHROPIC_BASE_URL || undefined,
    retryDelaysMs: [2000, 5000],
  });
  let keyRejected = false;
  return {
    mode: 'llm',
    judge: (input) => {
      if (keyRejected) return Promise.reject(new LlmError('앞 페이지에서 API 키가 거절되어 AI 판정을 멈췄습니다.', 401));
      return llm.judge(input).catch((error: unknown) => {
        keyRejected ||= isUnauthorized(error);
        throw error;
      });
    },
  };
}

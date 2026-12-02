import type { Judge, JudgeOutput } from './judge';

/** 판정을 다른 곳(MCP로 연결한 코딩 AI)에서 이미 받아 검증까지 마쳤을 때, 같은 리포트 경로(judgeFacts)에 넣으려고 감싼다 */
export function createPrecomputedJudge(output: JudgeOutput): Judge {
  return { mode: 'llm', judge: async () => output };
}

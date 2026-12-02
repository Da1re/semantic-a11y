import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { JudgeOutput, LocalizedText, PageFacts, Violation } from '@semantic-a11y/core';
import type { JudgeBatch } from '@semantic-a11y/core/llm-judge';
import { ensureSelfIgnore } from '../output';

export interface AuditSession {
  id: string;
  url: string;
  facts: PageFacts;
  batches: JudgeBatch[];
  /** 묶음 번호별로 검증을 마친 판정 */
  submitted: Record<number, JudgeOutput>;
  /** 키보드 실측 위반. null이면 키보드 검사를 하지 않았다(리포트에 '키보드 위반 0'으로 싣지 않으려고 구분한다) */
  keyboard: Violation[] | null;
  notes: LocalizedText[];
  /** 지금까지 낸 모든 묶음을 이미지를 보고 판정했는지 */
  imagesSeen: boolean;
}

export interface AuditStore {
  save(session: AuditSession): Promise<void>;
  get(id: string): Promise<AuditSession | undefined>;
}

// auditId는 코딩 AI가 도구 입력으로 돌려주는 값이라 파일 경로에 넣기 전에 모양을 확인한다(../ 같은 경로 조작 방지)
function isAuditId(id: string): boolean {
  return /^[0-9a-f-]{36}$/.test(id);
}

/** 판정이 여러 번의 도구 호출에 걸쳐 와서 세션을 메모리와 파일에 둔다. 코딩 AI가 MCP 서버를 다시 띄워도 이어서 낼 수 있다 */
export function createAuditStore(outDir: string): AuditStore {
  const sessions = new Map<string, AuditSession>();
  const dir = join(outDir, 'audits');
  return {
    async save(session) {
      sessions.set(session.id, session);
      await mkdir(dir, { recursive: true });
      await ensureSelfIgnore(outDir);
      await writeFile(join(dir, `${session.id}.json`), JSON.stringify(session));
    },
    async get(id) {
      if (!isAuditId(id)) return undefined;
      const cached = sessions.get(id);
      if (cached) return cached;
      const file = join(dir, `${id}.json`);
      if (!existsSync(file)) return undefined;
      const session = JSON.parse(await readFile(file, 'utf8')) as AuditSession;
      sessions.set(id, session);
      return session;
    },
  };
}

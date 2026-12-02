import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import type { AddressInfo } from 'node:net';
import { extname, join, normalize, sep } from 'node:path';

const CONTENT_TYPE: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
};

export interface StaticServer {
  url: string;
  close(): Promise<void>;
}

async function fileOrNull(path: string): Promise<string | null> {
  const info = await stat(path).catch(() => null);
  return info?.isFile() ? path : null;
}

// 폴더 밖 파일을 내주지 않는다. 확장자 없는 경로는 Next.js export·SvelteKit처럼 /about을 about.html로 내보낸 빌드를 먼저 찾고,
// 그것도 없으면 SPA 라우트로 보고 index.html을 준다
async function resolveFile(root: string, urlPath: string): Promise<string | null> {
  const relative = normalize(decodeURIComponent(urlPath.split('?')[0] ?? '/'));
  const target = join(root, relative);
  if (target !== root && !target.startsWith(root + sep)) return null;
  const info = await stat(target).catch(() => null);
  if (info?.isFile()) return target;
  if (info?.isDirectory()) return fileOrNull(join(target, 'index.html'));
  if (extname(relative) !== '') return null;
  return (await fileOrNull(`${target}.html`)) ?? fileOrNull(join(root, 'index.html'));
}

/** 빌드 결과물 폴더를 이 PC에서만 띄운다(127.0.0.1, 빈 포트). CI에서 개발 서버 없이 검사하려는 것이다 */
export async function serveStatic(root: string): Promise<StaticServer> {
  const server = createServer((req, res) => {
    resolveFile(root, req.url ?? '/')
      .then(async (file) => {
        if (!file) return void res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }).end('not found');
        const type = CONTENT_TYPE[extname(file).toLowerCase()] ?? 'application/octet-stream';
        res.writeHead(200, { 'content-type': type }).end(await readFile(file));
      })
      .catch(() => res.writeHead(500).end());
  });
  await new Promise<void>((resolveListen) => server.listen(0, '127.0.0.1', resolveListen));
  const { port } = server.address() as AddressInfo;
  return {
    url: `http://127.0.0.1:${port}/`,
    close: () => new Promise((resolveClose) => server.close(() => resolveClose())),
  };
}

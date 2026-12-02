// index.html의 <title>과 같게 둔다. 스크립트가 돌기 전과 뒤에 탭 이름이 바뀌어 보이지 않도록
const HOME_TITLE = 'semantic-a11y — AI 웹 접근성 의미 판정';

function readTitle(handle: unknown): string | undefined {
  if (typeof handle !== 'object' || handle === null || !('title' in handle)) return undefined;
  return typeof handle.title === 'string' ? handle.title : undefined;
}

/** 가장 안쪽 경로의 제목을 쓴다 */
export function toPageTitle(handles: unknown[]): string {
  const title = handles.map(readTitle).findLast(Boolean);
  if (!title) return HOME_TITLE;
  return `${title} | semantic-a11y`;
}

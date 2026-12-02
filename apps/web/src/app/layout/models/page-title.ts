import type { SiteLocale } from '@/app/i18n';

// index.html의 <title>과 같게 둔다. 스크립트가 돌기 전과 뒤에 탭 이름이 바뀌어 보이지 않도록
const HOME_TITLE: Record<SiteLocale, string> = {
  ko: 'semantic-a11y — AI 웹 접근성 의미 판정',
  en: 'semantic-a11y — AI semantic web accessibility checks',
};

function readTitle(handle: unknown, locale: SiteLocale): string | undefined {
  if (typeof handle !== 'object' || handle === null || !('title' in handle)) return undefined;
  const title: unknown = handle.title;
  if (typeof title !== 'object' || title === null) return undefined;
  const text: unknown = Object.entries(title).find(([key]) => key === locale)?.[1];
  return typeof text === 'string' ? text : undefined;
}

/** 가장 안쪽 경로의 제목을 쓴다 */
export function toPageTitle(handles: unknown[], locale: SiteLocale): string {
  const title = handles.map((handle) => readTitle(handle, locale)).findLast(Boolean);
  if (!title) return HOME_TITLE[locale];
  return `${title} | semantic-a11y`;
}

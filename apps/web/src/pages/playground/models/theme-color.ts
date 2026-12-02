// 미리보기 문서(iframe) 안에는 앱 CSS가 없어서, 바깥 문서에 정의된 색 토큰 값을 읽어 인라인 색으로 쓴다
export function readThemeColor(token: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(token).trim();
}

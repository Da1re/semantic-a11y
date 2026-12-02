/**
 * 도구 결과 글 하나의 상한(자). 한국어가 섞이면 약 2.5자가 1토큰이라 약 1만 토큰이다(Claude Code가 MCP 출력에 경고하는 선).
 * 묶음 쪼개기·check_page 합치기·마지막 결과 글이 같은 상한을 써야 한다
 */
export const TOOL_TEXT_LIMIT = 25_000;

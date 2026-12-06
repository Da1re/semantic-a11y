export const HELP_TEXT = `semantic-a11y — 규칙 엔진이 통과시킨 접근성 문제까지 찾는 검사 도구 (KWCAG 2.2·WCAG)

사용법
  npx @dalre/semantic-a11y <주소|폴더|HTML 파일> [옵션]
  npx @dalre/semantic-a11y mcp          코딩 AI(Claude Code·Copilot·Codex 등)용 MCP 서버
  (설치해 두면 명령 이름은 semantic-a11y)

옵션
  --pages "/,/list"      검사할 경로를 고정합니다(없으면 같은 사이트 링크를 따라갑니다. HTML 파일 하나는 그 페이지만)
  --max-pages 20         따라갈 페이지 상한
  --viewport pc,mobile   키보드 검사 화면 폭(pc 1440×900, mobile 390×844)
  --no-keyboard          키보드 검사를 끕니다
  --exclude <선택자>     검사에서 뺄 영역(여러 번 쓸 수 있습니다)
  --login                검사 전에 크롬 창을 띄웁니다. 직접 로그인하고 Enter를 누르면 로그인한 화면을 검사합니다(터미널에서만)
  --judge none|api       AI 판정. 기본은 ANTHROPIC_API_KEY가 있으면 api, 없으면 none
  --model <id>           AI 판정 모델(기본 claude-sonnet-5-5)
  --max-candidates 300   페이지당 AI 판정 상한(비용)
  --strict               KWCAG에 대응하지 않는 axe 권장 사항도 실패로 칩니다
  --lang ko|en           리포트 언어(기본 ko)
  --out .semantic-a11y   리포트 폴더(report.md · report.json · report.pdf)
  --no-pdf               디자인 PDF 보고서(report.pdf)를 만들지 않습니다
  --expect <파일>        정답표(expected.json)와 비교해 맞음·놓침·오탐을 출력합니다
  -h, --help             이 도움말

종료 코드
  0  확정 위반 없음
  1  확정 위반 있음('확인 필요'는 실패로 치지 않습니다)
  2  실행 오류이거나 요청한 검사를 다 하지 못함
`;

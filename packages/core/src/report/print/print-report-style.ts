// 인쇄 문서 전용 스타일. 앱의 CSS를 불러오지 않는 별도 문서라 토큰 대신 값을 직접 쓴다(밝은 화면 색).
// __FOOTER__는 만들 때 바닥글 문자열로 바꿔 넣고, 글꼴(@font-face)은 부르는 쪽이 따로 준다
export const PRINT_STYLE = `@page {
  size: A4;
  margin: 16mm 15mm 20mm;
  @bottom-left { content: __FOOTER__; font: 8.5pt 'Pretendard Variable', sans-serif; color: #5e5668; }
  @bottom-right { content: counter(page) ' / ' counter(pages); font: 8.5pt 'Pretendard Variable', sans-serif; color: #5e5668; }
}
@page :first { margin: 0; @bottom-left { content: none; } @bottom-right { content: none; } }
* { box-sizing: border-box; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin: 0; font: 10.5pt/1.55 'Pretendard Variable', Pretendard, 'Apple SD Gothic Neo', sans-serif; color: #2b2433; letter-spacing: -0.02em; word-break: keep-all; }
@media screen { body { background: #e9e2d8; padding: 10mm 0; } .cover, .flow { width: 210mm; margin: 0 auto 10mm; background: #fff; } .flow { padding: 16mm 15mm 20mm; } }
h1, h2, h3, .kicker, .num, .pc, .pin, .toc b, .stats dd, .sevs span, .petcard header b { font-family: 'HS', sans-serif; letter-spacing: 0; font-weight: 500; }
h2 { margin: 0 0 6mm; font-size: 22pt; -webkit-text-stroke: 0.03em currentColor; }
h2 small { margin-left: 3mm; font: 500 10pt 'Pretendard Variable', sans-serif; color: #5e5668; -webkit-text-stroke: 0; }
h3 { margin: 7mm 0 3mm; font-size: 13pt; color: #6b4426; }
svg { display: block; width: 100%; height: auto; }
code, pre { font-family: ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: 0; }

/* 표지 */
.cover { position: relative; height: 297mm; padding: 16mm 15mm; overflow: hidden; background: #fffaf2; break-after: page; }
.kicker { margin: 0; font-size: 11pt; color: #6b4426; }
.lcd { margin-top: 8mm; padding: 14mm 10mm 12mm; border-radius: 10mm; text-align: center; background-color: #e3eadf; background-image: linear-gradient(rgb(60 80 60 / 0.07) 1px, transparent 1px), linear-gradient(90deg, rgb(60 80 60 / 0.07) 1px, transparent 1px); background-size: 12px 12px; box-shadow: inset 0 2px 6px rgb(0 0 0 / 0.16), 0 0 0 3mm #fff, 0 0 0 3.6mm #ebe2d6; }
.pets { display: inline-flex; align-items: flex-end; }
.cover-pets span { display: block; width: 84px; }
.cover-pets span + span { margin-left: -17px; }
.lcd h1 { margin: 7mm 0 0; font-size: 32pt; line-height: 1.2; -webkit-text-stroke: 0.035em currentColor; overflow-wrap: anywhere; }
.lcd h1.long { font-size: 22pt; }
.lcd-sub { margin: 4mm 0 0; color: #5e5668; font-size: 12pt; }
.big { display: flex; align-items: center; gap: 8mm; margin-top: 14mm; }
.total { display: flex; align-items: baseline; gap: 2mm; margin: 0; font-size: 14pt; font-weight: 700; white-space: nowrap; }
.num { font-size: 54pt; line-height: 1; color: #6b4426; }
.sevs { display: grid; flex: 1; grid-template-columns: repeat(4, 1fr); gap: 3mm; margin: 0; padding: 0; list-style: none; }
.sevs li { display: grid; justify-items: center; gap: 1mm; padding: 3.5mm 2mm; border-radius: 4mm; font-size: 10pt; }
.sevs li svg { width: 5mm; }
.sevs li span { font-size: 20pt; }
.sevs .rev { background: #fff; box-shadow: inset 0 0 0 0.6mm #d8ccbb; color: #2b2433; }
.note { margin: 10mm 0 0; color: #5e5668; font-size: 10pt; }
.toc { margin: 8mm 0 0; padding: 0; list-style: none; counter-reset: toc; border-top: 0.5mm solid #ebe2d6; }
.toc li { display: flex; align-items: baseline; gap: 4mm; padding: 3.2mm 0; border-bottom: 0.3mm solid #ebe2d6; counter-increment: toc; }
.toc li::before { content: counter(toc); width: 6mm; font: 500 13pt 'HS', sans-serif; color: #6b4426; }
.toc b { font-size: 12pt; }
.toc span { flex: 1; color: #5e5668; font-size: 9.5pt; }
/* PDF 뷰어마다 줄무늬 그라데이션을 다르게 그려서 단색 + 위쪽 진한 줄로 풀밭을 만든다 */
.grass { position: absolute; left: 0; right: 0; bottom: 0; height: 5mm; background: #9cc98a; border-top: 1.2mm solid #86b874; }

/* 한눈에 보기 */
.summary { break-after: page; }
.stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(30mm, 1fr)); gap: 3mm; margin: 0; }
.stats div { padding: 3.5mm 4mm; border-radius: 4mm; background: #fffaf2; box-shadow: inset 0 0 0 0.5mm #ebe2d6; }
.stats dt { font-size: 9pt; color: #5e5668; }
.stats dd { margin: 1mm 0 0; font-size: 20pt; }
.petgrid { display: grid; grid-template-columns: 1fr 1fr; gap: 3mm; }
.petcard { padding: 3.5mm 4mm; border-radius: 4mm; background: #fffaf2; box-shadow: inset 0 0 0 0.5mm #ebe2d6; break-inside: avoid; }
.petcard header { display: flex; align-items: center; gap: 3mm; }
.petcard header div { display: grid; flex: 1; }
.petcard header b { font-size: 12pt; }
.petcard header small { color: #5e5668; font-size: 9pt; }
.pc { font-size: 20pt; }
.pc small { margin-left: 0.5mm; font-size: 9pt; }
.petcard ul { margin: 2.5mm 0 0; padding-left: 4mm; font-size: 9.5pt; }
.petcard .none { margin-left: -4mm; list-style: none; color: #5e5668; }
.first { display: grid; gap: 3mm; margin: 0; padding: 0; list-style: none; }
.first li { display: flex; gap: 3mm; padding: 3mm 4mm; border-radius: 4mm; background: #fffaf2; box-shadow: inset 0 0 0 0.5mm #ebe2d6; break-inside: avoid; }
.first .t { margin: 0; font-weight: 700; }
.first .r { margin: 1mm 0 0; color: #5e5668; font-size: 9.5pt; }
.legend { display: block; margin-top: 6mm; padding: 3mm 4mm; border-radius: 3mm; background: #fff1d9; color: #4a2e18; font-size: 9pt; }
.legend-icons svg { display: inline-block; width: 3mm; margin: 0 0.6mm; vertical-align: -0.4mm; }

/* 공통 조각 */
.tile { display: inline-grid; flex: none; place-items: center; width: 11mm; height: 11mm; padding: 1.6mm; border-radius: 3mm; }
.tile.sm { width: 10mm; height: 10mm; }
.tile.xs { width: 6mm; height: 6mm; margin-right: 1.5mm; padding: 0.8mm; border-radius: 1.6mm; vertical-align: middle; }
.pet-rabbit { background: #ffd6e4; } .pet-ink-rabbit { color: #7d3f5c; }
.pet-bear { background: #cdeee1; } .pet-ink-bear { color: #2f5c4f; }
.pet-cat { background: #e3d9fb; } .pet-ink-cat { color: #4b3c80; }
.pet-dog { background: #f6e2c0; } .pet-ink-dog { color: #7a4a14; }
.sev-critical { background: #ffe3ea; color: #9e1f3f; } .sev-critical-solid { background: #9e1f3f; }
.sev-serious { background: #ffeed2; color: #8a4a00; } .sev-serious-solid { background: #8a4a00; }
.sev-moderate { background: #e3f1f7; color: #2f5d73; } .sev-moderate-solid { background: #2f5d73; }
.pin { display: inline-grid; flex: none; place-items: center; width: 7mm; height: 7mm; color: #fffaf2; font-size: 10pt; }
.pin.rule { border-radius: 50%; }
.pin.judged { border-radius: 1.6mm; }
.chip { display: inline-flex; align-items: center; gap: 1mm; padding: 0.3mm 2mm; border-radius: 2mm; font-size: 8.5pt; font-weight: 700; vertical-align: middle; white-space: nowrap; }
.chip svg { width: 3.2mm; }
.src { display: inline-block; padding: 0.3mm 2mm; border-radius: 2mm; font-size: 8.5pt; font-weight: 700; white-space: nowrap; box-shadow: inset 0 0 0 0.4mm #d8ccbb; }
.src.review { background: #fff1d9; color: #6b4426; box-shadow: none; }

/* 위반 하나씩 */
.vcard { margin-bottom: 5mm; padding: 4.5mm 5mm; border-radius: 5mm; background: #fffaf2; box-shadow: inset 0 0 0 0.5mm #ebe2d6; break-inside: avoid; }
.vcard header { display: flex; align-items: center; gap: 3mm; }
.vcard header div { flex: 1; min-width: 0; }
.who { margin: 0; font-size: 9pt; font-weight: 700; }
.vcard h3, .vcard h4 { margin: 0.5mm 0 0; font-size: 13pt; font-weight: 500; color: #2b2433; font-family: 'HS', sans-serif; letter-spacing: 0; }
.page-head { margin: 8mm 0 3mm; padding-top: 3mm; border-top: 0.5mm solid #ebe2d6; font-size: 12pt; color: #4a2e18; overflow-wrap: anywhere; }
.page-head small { margin-left: 2mm; font: 500 9pt 'Pretendard Variable', sans-serif; color: #5e5668; }
.first .where { margin: 0.5mm 0 0; color: #6b4426; font-size: 8.5pt; overflow-wrap: anywhere; }
.tags { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 1.5mm; max-width: 45mm; }
.reason { margin: 3mm 0 0; }
.meta { display: grid; grid-template-columns: auto 1fr; gap: 0.6mm 4mm; margin: 3mm 0 0; font-size: 9pt; }
.meta div { display: contents; }
.meta dt { color: #5e5668; font-weight: 700; }
.meta dd { margin: 0; overflow-wrap: anywhere; }
.fix { display: grid; grid-template-columns: 1fr 1fr; gap: 3mm; margin-top: 3mm; }
.fix.one { grid-template-columns: 1fr; }
.fix p { margin: 0 0 1mm; color: #5e5668; font-size: 8.5pt; font-weight: 700; }
.fix pre { margin: 0; padding: 2.5mm 3mm; border-radius: 2.5mm; background: #fff; box-shadow: inset 0 0 0 0.4mm #ebe2d6; font-size: 8pt; white-space: pre-wrap; word-break: break-all; }
.fix .after pre { background: #cdeee1; box-shadow: none; }
.fix .after p { color: #2f5c4f; }
.empty { color: #5e5668; }

/* 부록 */
.appendix { break-before: page; }
.kw { width: 100%; border-collapse: collapse; font-size: 9.5pt; }
.kw th { padding: 2mm; border-bottom: 0.6mm solid #4a2e18; font-size: 9pt; text-align: left; }
.kw td { padding: 2.4mm 2mm; border-bottom: 0.3mm solid #ebe2d6; }
.kw .n { text-align: right; }
.about { margin: 0; padding-left: 5mm; }
.about li + li { margin-top: 1.5mm; }
`;

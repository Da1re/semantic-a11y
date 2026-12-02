import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { toHsFontFace, toReportPrintHtml, type ReportLocale } from '@semantic-a11y/core';
import type { Browser } from 'playwright-core';
import type { PageResult } from '../types';
import { toReportContext } from './site-report';

// 글꼴은 배포 사이트(제목 HS활공굴림)와 CDN(본문 Pretendard)에서 받는다. 오프라인이면 기본 글꼴로 만들어진다
const SITE = 'https://semantic-a11y.vercel.app';
const FONT_CSS = `@import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css');\n${toHsFontFace(SITE)}`;

interface PdfOptions {
  dirs: string[];
  title: string;
  locale: ReportLocale;
  generatedAt: Date;
  /** 페이지 이름. 로컬 폴더·파일은 임시 서버 주소 대신 경로만 보여 준다 */
  labelOf: (url: string) => string;
}

/** 웹 체험하기와 같은 디자인 PDF(report.pdf)를 쓴다. 검사한 페이지가 하나도 없으면 쓰지 않고 false */
export async function writePdfReport(browser: Browser, results: PageResult[], options: PdfOptions): Promise<boolean> {
  const { dirs, title, locale, generatedAt, labelOf } = options;
  const pages = results.flatMap((result) => (result.report ? [{ report: result.report, context: toReportContext(labelOf(result.url), locale, generatedAt) }] : []));
  if (pages.length === 0) return false;
  const html = toReportPrintHtml(pages, { title, fontCss: FONT_CSS, autoPrint: false });
  const context = await browser.newContext();
  try {
    const page = await context.newPage();
    // 글꼴을 못 받아도(오프라인·방화벽) 기다리다 멈추지 않고 기본 글꼴로 계속한다
    await page.setContent(html, { waitUntil: 'networkidle', timeout: 15_000 }).catch(() => undefined);
    await page.evaluate(() => document.fonts.ready);
    // tagged: 제목·목록·표 구조가 남아 화면낭독기로도 읽히는 PDF
    const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true, tagged: true });
    await Promise.all(dirs.map((dir) => writeFile(join(dir, 'report.pdf'), pdf)));
    return true;
  } finally {
    await context.close();
  }
}

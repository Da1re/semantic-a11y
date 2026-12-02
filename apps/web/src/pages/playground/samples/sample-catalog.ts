import type { SiteLocale } from '@/app/i18n';
import type { SampleId } from '../constants/sample';
import type { RawJudgementFile, ExpectedLabel } from '@semantic-a11y/core';

import noticeExpected from './notice/expected.json';
import noticeJudgements from './notice/judgements.json';
import noticeHtml from './notice/page.html?raw';
import shopExpected from './shop/expected.json';
import shopJudgements from './shop/judgements.json';
import shopHtml from './shop/page.html?raw';
import signupExpected from './signup/expected.json';
import signupJudgements from './signup/judgements.json';
import signupHtml from './signup/page.html?raw';

export interface SampleEntry {
  site: string;
  /** 샘플 카드에 적는 대표 문제. 샘플 HTML은 가상 한국 사이트라 그대로 두고 설명만 두 언어로 둔다 */
  summary: Record<SiteLocale, string>;
  html: string;
  judgements: RawJudgementFile;
  /** 정답 라벨. 화면에는 맞음·놓침·오탐 건수로만 보여 준다 */
  expected: ExpectedLabel[];
}

export const SAMPLE_CATALOG: Record<SampleId, SampleEntry> = {
  shop: {
    site: 'shop.example',
    summary: {
      ko: '상품 사진 대체 텍스트, 색으로만 표시한 선택 상태, 목적이 안 보이는 링크',
      en: 'Product photo alt text, selection shown only by color, links with unclear purpose',
    },
    html: shopHtml,
    judgements: shopJudgements,
    expected: shopExpected,
  },
  signup: {
    site: 'trip.example',
    summary: {
      ko: 'placeholder만 있는 입력칸, 색으로만 알리는 필수·오류, 이미지 보안문자',
      en: 'Inputs with only a placeholder, required and error states shown only by color, an image CAPTCHA',
    },
    html: signupHtml,
    judgements: signupJudgements,
    expected: signupExpected,
  },
  notice: {
    site: 'city.example',
    summary: {
      ko: '차트 대체 텍스트, 제목 셀 없는 표, 자동 재생 영상, 본문 바로가기',
      en: 'Chart alt text, tables without header cells, autoplay video, a skip-to-content link',
    },
    html: noticeHtml,
    judgements: noticeJudgements,
    expected: noticeExpected,
  },
};

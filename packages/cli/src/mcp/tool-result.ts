import type { CallToolResult } from '@modelcontextprotocol/server';
import type { ImageAttachment } from '@semantic-a11y/core';
import { toImageLabel } from '@semantic-a11y/core/llm-judge';

export type ToolResult = CallToolResult;

type ToolContent = ToolResult['content'][number];

export function textResult(text: string): ToolResult {
  return { content: [{ type: 'text', text }] };
}

export function errorResult(error: unknown): ToolResult {
  const text = error instanceof Error ? error.message : String(error);
  return { content: [{ type: 'text', text }], isError: true };
}

/** 묶음 글 뒤에 이미지를 선택자 이름표와 함께 붙인다. API 판정과 같은 이름표라 기준서 설명이 그대로 맞는다 */
export function batchResult(text: string, images: ImageAttachment[]): ToolResult {
  const blocks = images.flatMap((image): ToolContent[] => [
    { type: 'text', text: toImageLabel(image.selector) },
    { type: 'image', data: image.dataUrl.slice(image.dataUrl.indexOf(',') + 1), mimeType: 'image/png' },
  ]);
  return { content: [{ type: 'text', text }, ...blocks] };
}

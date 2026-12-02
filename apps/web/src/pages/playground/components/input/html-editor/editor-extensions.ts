import { minimalSetup } from 'codemirror';
import { html } from '@codemirror/lang-html';
import { HighlightStyle, syntaxHighlighting } from '@codemirror/language';
import { EditorView, lineNumbers, placeholder } from '@codemirror/view';
import { tags } from '@lezer/highlight';

// 흰 바탕(surface)에서 모두 4.5:1 이상인 친구 글자색으로 문법을 칠한다
const highlightStyle = HighlightStyle.define([
  { tag: [tags.tagName, tags.angleBracket, tags.keyword], color: 'var(--color-primary)' },
  { tag: [tags.attributeName, tags.propertyName], color: 'var(--color-cat-ink)' },
  { tag: [tags.attributeValue, tags.string], color: 'var(--color-bear-ink)' },
  { tag: tags.comment, color: 'var(--color-sub)', fontStyle: 'italic' },
  { tag: [tags.documentMeta, tags.processingInstruction, tags.number], color: 'var(--color-dog-ink)' },
  { tag: tags.character, color: 'var(--color-rabbit-ink)' },
  { tag: tags.invalid, color: 'var(--color-crit)' },
]);

const theme = EditorView.theme({
  '&': {
    maxHeight: '28rem',
    border: '2px solid var(--color-line-strong)',
    borderRadius: '16px',
    backgroundColor: 'var(--color-surface)',
    color: 'var(--color-ink)',
    fontSize: '14px',
  },
  '&:has([aria-invalid="true"])': { borderColor: 'var(--color-crit)' },
  // 편집 영역은 기본 테마가 outline을 지워서, 전역 포커스 표시와 같은 테두리를 편집기 바깥에 그린다
  '&.cm-focused': { outline: '3px solid var(--color-primary)', outlineOffset: '2px' },
  '.cm-scroller': { overflow: 'auto', borderRadius: '14px', fontFamily: 'var(--font-mono)', lineHeight: '1.6' },
  '.cm-content, .cm-gutter': { minHeight: '16rem' },
  '.cm-content': { padding: '12px 0', caretColor: 'var(--color-ink)' },
  '.cm-line': { padding: '0 12px' },
  '.cm-gutters': { borderRight: '2px solid var(--color-line)', backgroundColor: 'var(--color-paper)', color: 'var(--color-sub)' },
  '.cm-cursor, .cm-dropCursor': { borderLeftColor: 'var(--color-ink)' },
  '&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection': {
    backgroundColor: 'var(--color-primary-soft)',
  },
  '.cm-placeholder': { color: 'var(--color-sub)' },
});

// Tab은 일부러 붙잡지 않는다(indentWithTab 없음). 키보드 사용자가 Tab으로 편집기를 빠져나갈 수 있어야 해서다.
// 붙여 넣는 HTML은 문서 일부인 경우가 많아 닫는 태그 짝 맞춤 경고와 자동 닫기는 끈다
export const HTML_EDITOR_EXTENSIONS = [
  minimalSetup,
  lineNumbers(),
  EditorView.lineWrapping,
  html({ matchClosingTags: false, autoCloseTags: false }),
  syntaxHighlighting(highlightStyle),
  theme,
  placeholder('여기에 HTML을 붙여 넣어 주세요. 예: <main>…</main>'),
];

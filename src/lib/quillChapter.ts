import type QuillType from 'quill';

export interface ChapterEmbed {
  chapter: string;
}

let registered = false;

export function registerChapterBlot(Quill: typeof QuillType): void {
  if (registered) return;

  const Embed = Quill.import('blots/embed');

  class ChapterBlot extends Embed {
    static blotName = 'chapter';
    static tagName = 'span';
    static className = 'ql-chapter-marker';

    static create(anchor: string) {
      const node = super.create(anchor) as HTMLElement;
      node.setAttribute('data-chapter', anchor);
      node.setAttribute('contenteditable', 'false');
      node.setAttribute('title', 'Начало главы');
      return node;
    }

    static value(node: HTMLElement) {
      return node.getAttribute('data-chapter');
    }
  }

  Quill.register(ChapterBlot, true);
  registered = true;
}

export const CHAPTER_MARKER_STYLES = `
  .ql-editor .ql-chapter-marker {
    display: inline-block;
    width: 14px;
    height: 1em;
    vertical-align: text-bottom;
    background-color: rgba(232, 98, 42, 0.18);
    border-left: 2px solid #E8622A;
    border-radius: 2px;
    margin: 0 1px;
    cursor: pointer;
  }
  .ql-editor .ql-chapter-marker::after {
    content: '§';
    display: block;
    font-size: 0.7em;
    line-height: 1.4;
    text-align: center;
    color: #E8622A;
  }
`;

export function anchorsInDelta(delta: unknown): string[] {
  const ops = (delta as { ops?: { insert?: unknown }[] })?.ops;
  if (!Array.isArray(ops)) return [];

  const anchors: string[] = [];
  for (const op of ops) {
    const insert = op.insert;
    if (insert && typeof insert === 'object' && 'chapter' in insert) {
      const anchor = (insert as ChapterEmbed).chapter;
      if (typeof anchor === 'string') anchors.push(anchor);
    }
  }
  return anchors;
}

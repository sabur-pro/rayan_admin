import type QuillType from 'quill';

export const QUILL_SIZE_WHITELIST = [
  '10px', '12px', '14px', '18px', '20px', '24px', '28px', '32px', '48px',
];

export function registerQuillSizes(Quill: typeof QuillType): void {
  const SizeStyle = Quill.import('attributors/style/size');
  SizeStyle.whitelist = null;
  Quill.register(SizeStyle, true);
}

export const QUILL_SIZE_TOOLBAR_HTML = `
  <span class="ql-formats">
    <select class="ql-size">
      <option value="10px">10</option>
      <option value="12px">12</option>
      <option value="14px">14</option>
      <option selected></option>
      <option value="18px">18</option>
      <option value="20px">20</option>
      <option value="24px">24</option>
      <option value="28px">28</option>
      <option value="32px">32</option>
      <option value="48px">48</option>
    </select>
  </span>
`;

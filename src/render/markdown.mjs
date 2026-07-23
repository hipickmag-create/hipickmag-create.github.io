import { escapeHtml } from './html.mjs';

const renderInlineMarkdown = (value = '') => escapeHtml(value).replace(/`([^`]+)`/g, '<code>$1</code>');
const isTableDivider = (line) => /^\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line);
const splitTableRow = (line) => line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((cell) => cell.trim());

export const renderMarkdownBlocks = (value = '') => {
  const lines = String(value).split(/\r?\n/);
  const chunks = [];
  for (let index = 0; index < lines.length;) {
    if (lines[index]?.trim().startsWith('|') && isTableDivider(lines[index + 1] ?? '')) {
      const header = splitTableRow(lines[index]);
      index += 2;
      const rows = [];
      while (index < lines.length && lines[index].trim().startsWith('|')) rows.push(splitTableRow(lines[index++]));
      chunks.push(`<table><thead><tr>${header.map((cell) => `<th>${renderInlineMarkdown(cell)}</th>`).join('')}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${renderInlineMarkdown(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table>`);
      continue;
    }
    const paragraph = [];
    while (index < lines.length && !(lines[index]?.trim().startsWith('|') && isTableDivider(lines[index + 1] ?? ''))) paragraph.push(lines[index++]);
    const text = paragraph.join('\n').trim();
    if (text) chunks.push(`<p>${renderInlineMarkdown(text).replaceAll('\n', '<br>')}</p>`);
  }
  return chunks.join('');
};

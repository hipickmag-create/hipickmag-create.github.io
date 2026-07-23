import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const dist = resolve(root, 'dist');
const recipesDir = resolve(dist, 'recipes');
const staticFiles = ['index.html', 'styles.css'];
const data = JSON.parse(await readFile(resolve(root, 'content/recipes/recipes.json'), 'utf8'));

const esc = (value = '') => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const asciiSlugOverrides = new Map([['70', 'cheat-sheet'], ['71', 'combination-preset']]);
const slug = (recipe) => {
  const base = asciiSlugOverrides.get(recipe.number) ?? recipe.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return `${recipe.number}-${base || recipe.id}`;
};
const renderInlineMarkdown = (value = '') => esc(value).replace(/`([^`]+)`/g, '<code>$1</code>');
const isTableDivider = (line) => /^\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line);
const splitTableRow = (line) => line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((cell) => cell.trim());
const renderMarkdownTables = (value = '') => {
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
const layout = (title, body, prefix = '') => `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)} — AE Motion Recipe</title><link rel="stylesheet" href="${prefix}styles.css"></head><body><header class="site-header"><nav class="nav"><a class="brand" href="${prefix}index.html"><span class="brand-mark">AE</span> AE Motion Recipe</a><div class="nav-links"><a href="${prefix}chapter.html">Chapters</a></div></nav></header>${body}</body></html>`;

await rm(dist, { recursive: true, force: true });
await mkdir(recipesDir, { recursive: true });
await Promise.all(staticFiles.map((file) => cp(resolve(root, file), resolve(dist, file))));
await cp(resolve(root, 'content'), resolve(dist, 'content'), { recursive: true });
const chapterCards = data.chapters.map((chapter) => `<section class="chapter-section"><p class="eyebrow">Chapter ${chapter.number}</p><h2>${esc(chapter.title)}</h2><p>${esc(chapter.subtitle)}</p><div class="recipe-list">${chapter.recipes.map((item) => { const recipe = data.recipes.find((entry) => entry.id === item.id); return `<a class="recipe-row" href="recipes/${slug(recipe)}.html"><span>#${item.number}</span><strong>${esc(item.title)}</strong><em>${esc(item.description)}</em></a>`; }).join('')}</div></section>`).join('');
await writeFile(resolve(dist, 'chapter.html'), layout('Chapters', `<main><section class="hero compact"><div><p class="eyebrow">Recipe Index</p><h1>챕터별 익스프레션 레시피</h1><p class="hero-description">${data.recipes.length}개 레시피를 목적별로 탐색하고 상세 페이지에서 바로 복사하세요.</p></div></section>${chapterCards}</main>`));
await Promise.all(data.recipes.map((recipe) => writeFile(resolve(recipesDir, `${slug(recipe)}.html`), layout(recipe.title, `<main class="recipe-detail"><a class="back-link" href="../chapter.html">← Back to chapters</a><p class="eyebrow">Recipe #${recipe.number}</p><h1>${esc(recipe.title)}</h1><p class="hero-description">${esc(recipe.description || recipe.summary)}</p><dl class="recipe-meta"><div><dt>적용 속성</dt><dd>${esc(recipe.property)}</dd></div><div><dt>결과</dt><dd>${esc(recipe.result)}</dd></div></dl><h2>Expression</h2><pre><code>${esc(recipe.expression)}</code></pre><h2>조절 가능한 값</h2><div class="markdown-block">${renderMarkdownTables(recipe.controls)}</div><h2>활용 예시</h2><div class="markdown-block">${esc(recipe.examples)}</div><h2>주의사항</h2><div class="markdown-block">${esc(recipe.cautions)}</div><h2>초보 TIP</h2><div class="markdown-block">${esc(recipe.tip)}</div><h2>함께 쓰면 좋은 레시피</h2><div class="markdown-block">${esc(recipe.pairs)}</div></main>`, '../'))));
console.log(`Built ${staticFiles.length} static files, chapter index, and ${data.recipes.length} recipe pages to ${dist}`);

import { readdir, readFile, stat } from 'node:fs/promises';
import { dirname, extname, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const dist = resolve(root, 'dist');
const data = JSON.parse(await readFile(resolve(root, 'content/recipes/recipes.json'), 'utf8'));
const htmlLinks = (html) => [...html.matchAll(/\bhref=["']([^"']+)["']/g)].map((match) => match[1]).filter((href) => !/^(?:https?:|mailto:|tel:|#)/.test(href));
const strip = (href) => href.split('#')[0].split('?')[0];
const assertFile = async (path, message) => {
  const info = await stat(path).catch(() => null);
  if (!info?.isFile()) throw new Error(message);
};

const assertChapterRendering = async (base) => {
  const indexHtml = await readFile(resolve(base, 'index.html'), 'utf8');
  const chapterHtml = await readFile(resolve(base, 'chapter.html'), 'utf8');
  const chapterCardCount = [...indexHtml.matchAll(/class="chapter-card"/g)].length;
  if (chapterCardCount !== data.chapters.length) throw new Error(`${base} renders ${chapterCardCount} homepage chapter cards; expected ${data.chapters.length}`);
  for (const chapter of data.chapters) {
    const chapterDescription = chapter.description ?? chapter.summary ?? chapter.recipes[0]?.description ?? chapter.subtitle;
    if (!indexHtml.includes(chapter.subtitle)) throw new Error(`${base} homepage is missing subtitle for chapter ${chapter.number}`);
    if (!indexHtml.includes(chapterDescription)) throw new Error(`${base} homepage is missing description for chapter ${chapter.number}`);
    if (!indexHtml.includes(`href="chapter.html?id=${chapter.number}"`)) throw new Error(`${base} homepage chapter ${chapter.number} does not link to its filtered chapter page`);
    if (!chapterHtml.includes(`data-chapter-id="${chapter.number}"`)) throw new Error(`${base} chapter page is missing data hook for chapter ${chapter.number}`);
    if (!chapterHtml.includes(chapter.subtitle)) throw new Error(`${base} chapter page is missing subtitle for chapter ${chapter.number}`);
    if (!chapterHtml.includes(chapterDescription)) throw new Error(`${base} chapter page is missing description for chapter ${chapter.number}`);
    const sectionStart = chapterHtml.indexOf(`Chapter ${chapter.number}`);
    const nextChapter = String(Number(chapter.number) + 1).padStart(2, '0');
    const sectionEnd = chapterHtml.indexOf(`Chapter ${nextChapter}`, sectionStart + 1);
    const section = chapterHtml.slice(sectionStart, sectionEnd === -1 ? undefined : sectionEnd);
    for (const recipe of data.recipes) {
      const hasRecipe = section.includes(`data-recipe-id="${recipe.id}"`);
      const shouldHaveRecipe = recipe.chapter === chapter.number;
      if (hasRecipe !== shouldHaveRecipe) throw new Error(`${base} chapter ${chapter.number} recipe filtering mismatch for ${recipe.id}`);
    }
  }
};

const recipeHtmlFiles = async (base) => (await readdir(resolve(base, 'recipes'))).filter((file) => extname(file) === '.html').sort();
const assertLinksExist = async (base, file) => {
  const htmlPath = resolve(base, file);
  const html = await readFile(htmlPath, 'utf8');
  for (const href of htmlLinks(html)) {
    const target = strip(href);
    if (!target || target === './') continue;
    await assertFile(resolve(dirname(htmlPath), target), `${file} links to missing file: ${href}`);
  }
};
const expectedCount = data.recipes.length;
for (const base of [root, dist]) {
  await assertFile(resolve(base, 'index.html'), `${base} is missing index.html`);
  await assertFile(resolve(base, 'chapter.html'), `${base} is missing chapter.html`);
  const recipeFiles = await recipeHtmlFiles(base);
  if (recipeFiles.length !== expectedCount) throw new Error(`${base} has ${recipeFiles.length} recipe pages; expected ${expectedCount}`);
  await assertLinksExist(base, 'chapter.html');
  await assertLinksExist(base, 'index.html');
  await assertChapterRendering(base);
}
console.log('Verified dist/index.html and root index.html exist.');
console.log('Verified dist/chapter.html and root chapter.html exist.');
console.log(`Verified all ${expectedCount} recipe HTML pages exist under both root recipes/ and dist/recipes/.`);
console.log('Verified every chapter.html link points to an existing file.');
console.log('Verified index.html navigation targets generated pages.');
console.log('Verified homepage renders every chapter card with descriptions and filtered links.');
console.log('Verified chapter.html includes chapter descriptions and selection data hooks.');
console.log('Verified each chapter.html section only renders recipes for that chapter.');

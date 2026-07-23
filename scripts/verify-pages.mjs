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
}
console.log('Verified dist/index.html and root index.html exist.');
console.log('Verified dist/chapter.html and root chapter.html exist.');
console.log(`Verified all ${expectedCount} recipe HTML pages exist under both root recipes/ and dist/recipes/.`);
console.log('Verified every chapter.html link points to an existing file.');
console.log('Verified index.html navigation targets generated pages.');

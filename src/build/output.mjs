import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { recipeSlug } from '../routing/recipes.mjs';

const staticFiles = ['styles.css'];

export const cleanGeneratedPages = async (root, targetRoot) => {
  if (targetRoot !== root) await rm(targetRoot, { recursive: true, force: true });
  await rm(resolve(targetRoot, 'recipes'), { recursive: true, force: true });
  await mkdir(resolve(targetRoot, 'recipes'), { recursive: true });
  await mkdir(resolve(targetRoot, 'assets'), { recursive: true });
};

export const copyStaticAssets = async (root, targetRoot) => {
  if (targetRoot !== root) {
    await Promise.all(staticFiles.map((file) => cp(resolve(root, file), resolve(targetRoot, file))));
    await cp(resolve(root, 'content'), resolve(targetRoot, 'content'), { recursive: true });
  }
  await cp(resolve(root, 'src/client/search.js'), resolve(targetRoot, 'assets/search.js'));
  await cp(resolve(root, 'src/client/productivity.js'), resolve(targetRoot, 'assets/productivity.js'));
  await cp(resolve(root, 'src/search/query.mjs'), resolve(targetRoot, 'assets/search-query.js'));
};

export const writeSite = async ({ root, targetRoot, pages, searchIndex }) => {
  await cleanGeneratedPages(root, targetRoot);
  await copyStaticAssets(root, targetRoot);
  await writeFile(resolve(targetRoot, 'assets/search-index.json'), `${JSON.stringify({ recipes: searchIndex })}\n`);
  await writeFile(resolve(targetRoot, 'index.html'), pages.home);
  await writeFile(resolve(targetRoot, 'chapter.html'), pages.chapter);
  await Promise.all(pages.recipes.map(({ recipe, html }) => writeFile(resolve(targetRoot, 'recipes', `${recipeSlug(recipe)}.html`), html)));
};

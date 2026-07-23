import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

export const contentPath = (root) => resolve(root, 'content/recipes/recipes.json');

export const loadRecipeBook = async (root) => {
  const raw = await readFile(contentPath(root), 'utf8');
  return JSON.parse(raw);
};

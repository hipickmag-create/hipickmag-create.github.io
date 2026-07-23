import { resolve } from 'node:path';
import { loadContentStage, validateContentStage } from '../src/build/pipeline.mjs';

const root = resolve(import.meta.dirname, '..');

try {
  const recipeBook = await loadContentStage(root);
  validateContentStage(recipeBook);
  console.log(`Validated ${recipeBook.recipes.length} recipes across ${recipeBook.chapters.length} chapters.`);
} catch (error) {
  console.error(error.message);
  process.exit(1);
}

import { resolve } from 'node:path';
import { runBuildPipeline } from '../src/build/pipeline.mjs';

const root = resolve(import.meta.dirname, '..');
const dist = resolve(root, 'dist');

try {
  const result = await runBuildPipeline({ root, dist });
  console.log(`Built index, chapter index, and ${result.recipeCount} recipe pages to root and ${result.dist}`);
} catch (error) {
  console.error(error.message);
  process.exit(1);
}

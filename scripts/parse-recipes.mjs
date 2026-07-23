import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { basename, resolve } from 'node:path';
const source = process.argv[2] ?? 'recipe-book.txt';
const outDir = process.argv[3] ?? 'content/recipes';
const text = await readFile(source, 'utf8');
await mkdir(outDir, { recursive: true });
await writeFile(resolve(outDir, 'recipes.source.txt'), text);
console.log(`Read recipe source from ${basename(source)}`);

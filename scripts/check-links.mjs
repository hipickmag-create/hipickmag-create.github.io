import { access, readdir, readFile, stat } from 'node:fs/promises';
import { dirname, extname, resolve } from 'node:path';

const root = resolve(process.argv[2] ?? 'dist');
const htmlFiles = [];
const walk = async (dir) => {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (dir === root && ['.git', 'dist', 'node_modules'].includes(entry.name)) continue;
    const path = resolve(dir, entry.name);
    if (entry.isDirectory()) await walk(path);
    else if (entry.isFile() && extname(entry.name) === '.html') htmlFiles.push(path);
  }
};
const exists = async (path) => {
  try { await access(path); return true; } catch { return false; }
};
const strip = (value) => value.split('#')[0].split('?')[0];
await stat(root);
await walk(root);
const missing = [];
for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  const matches = html.matchAll(/\b(?:href|src)=["']([^"']+)["']/g);
  for (const [, raw] of matches) {
    if (/^(?:https?:|mailto:|tel:|#)/.test(raw)) continue;
    const target = strip(raw);
    if (!target || target === './') continue;
    const resolved = resolve(dirname(file), target);
    if (!(await exists(resolved))) missing.push(`${file.replace(root + '/', '')} -> ${raw}`);
  }
}
if (missing.length) {
  console.error(`Missing ${missing.length} internal link target(s):`);
  for (const item of missing) console.error(`- ${item}`);
  process.exit(1);
}
console.log(`Checked ${htmlFiles.length} HTML files under ${root}; all internal links resolve.`);

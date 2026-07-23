import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { readdir, stat } from 'node:fs/promises';
import { dirname, extname, relative, resolve } from 'node:path';

const root = resolve(process.argv[2] ?? 'dist');
const htmlFiles = [];
const walk = async (dir) => {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = resolve(dir, entry.name);
    if (entry.isDirectory()) await walk(path);
    else if (entry.isFile() && extname(entry.name) === '.html') htmlFiles.push(path);
  }
};
const contentType = (path) => {
  if (extname(path) === '.css') return 'text/css; charset=utf-8';
  if (extname(path) === '.js') return 'text/javascript; charset=utf-8';
  if (extname(path) === '.json') return 'application/json; charset=utf-8';
  return 'text/html; charset=utf-8';
};
const linkedAssets = async () => {
  const assets = new Set(['/content/recipes/recipes.json']);
  for (const file of htmlFiles) {
    const html = await import('node:fs/promises').then(({ readFile }) => readFile(file, 'utf8'));
    for (const [, raw] of html.matchAll(/\b(?:href|src)=["']([^"']+)["']/g)) {
      if (/^(?:https?:|mailto:|tel:|#)/.test(raw)) continue;
      const target = raw.split('#')[0].split('?')[0];
      if (!target || target === './') continue;
      assets.add(`/${relative(root, resolve(dirname(file), target)).replaceAll('\\', '/')}`);
    }
  }
  return [...assets].sort();
};
const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', 'http://127.0.0.1');
  const pathname = decodeURIComponent(url.pathname);
  const requested = pathname === '/' ? '/index.html' : pathname;
  const target = resolve(root, `.${requested}`);
  if (!target.startsWith(root)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }
  const info = await stat(target).catch(() => null);
  if (!info?.isFile()) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }
  res.writeHead(200, { 'content-type': contentType(target) });
  createReadStream(target).pipe(res);
});

await walk(root);
await new Promise((resolveListen) => server.listen(0, '127.0.0.1', resolveListen));
const { port } = server.address();
const htmlRoutes = ['/', ...htmlFiles.map((file) => `/${relative(root, file).replaceAll('\\', '/')}`)];
const assetRoutes = await linkedAssets();
const paths = [...new Set([...htmlRoutes, ...assetRoutes])];
const failures = [];
for (const path of paths) {
  const response = await fetch(`http://127.0.0.1:${port}${path}`);
  if (response.status !== 200) failures.push(`${path} returned ${response.status}`);
}
server.close();
if (failures.length) {
  console.error('Generated page status checks failed:');
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}
console.log(`Checked ${htmlRoutes.length} generated HTML routes over HTTP; no 404 responses.`);
console.log(`Checked ${assetRoutes.length} internal asset/link routes over HTTP; all returned 200.`);

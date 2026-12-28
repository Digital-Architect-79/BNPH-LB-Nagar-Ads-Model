/**
 * Serves dist/ the way the live host does: folders end in a slash, unknown addresses get 404.html with status 404,
 * and the headers come from vercel.json. Used by `pnpm preview`, the browser tests and the screenshots.
 *   node scripts/serve.mjs [port] [folder]
 */
import { readFileSync } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve } from 'node:path';
import { gzipSync } from 'node:zlib';
import { dist } from './files.mjs';

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
};
const packed = new Set(['.html', '.css', '.js', '.svg', '.xml', '.txt']);

const host = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
const headersFor = (path) =>
  Object.fromEntries(
    host.headers.filter(({ source }) => new RegExp(`^${source}$`).test(path)).flatMap(({ headers }) => headers.map(({ key, value }) => [key.toLowerCase(), value])),
  );

export function serve({ port = 0, root = dist } = {}) {
  const base = resolve(root);
  const server = createServer(async (request, response) => {
    const path = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname);
    const send = async (file, status) => {
      const type = extname(file);
      let body = await readFile(file);
      const headers = { 'content-type': types[type] ?? 'application/octet-stream', ...headersFor(path) };
      if (packed.has(type) && /\bgzip\b/.test(String(request.headers['accept-encoding']))) {
        body = gzipSync(body);
        headers['content-encoding'] = 'gzip';
      }
      response.writeHead(status, headers).end(body);
    };
    try {
      const file = join(base, normalize(path));
      if (!file.startsWith(base)) throw new Error('outside');
      const info = await stat(file);
      if (!info.isDirectory()) return await send(file, 200);
      if (!path.endsWith('/')) return void response.writeHead(308, { location: `${path}/` }).end();
      return await send(join(file, 'index.html'), 200);
    } catch {
      try {
        return await send(join(base, '404.html'), 404);
      } catch {
        return void response.writeHead(404).end('Not found');
      }
    }
  });
  return new Promise((done) => server.listen(port, '127.0.0.1', () => done({ server, url: `http://127.0.0.1:${server.address().port}` })));
}

if (import.meta.main) {
  const { url } = await serve({ port: Number(process.argv[2] ?? 4321), ...(process.argv[3] && { root: process.argv[3] }) });
  console.log(`Serving on ${url}`);
}

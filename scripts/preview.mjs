/** Serves the finished build the way a static host would, and answers the contact form. */
import { readFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve } from 'node:path';
import { Readable } from 'node:stream';
import { gzipSync } from 'node:zlib';
import { contactHandler, mailerFrom } from '../server/contact.mjs';

const ROOT = resolve('out');
const PORT = Number(process.env.PORT ?? 3000);
const TYPES = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
};
const ALREADY_COMPRESSED = new Set(['.png', '.webp', '.woff2']);

const contact = contactHandler(process.env);

/** Between Node's own request and the web standard one that the handler takes. */
async function answerForm(request, response, url) {
  const { method, headers, socket } = request;
  const body = method === 'POST' ? Readable.toWeb(request) : undefined;
  const answer = await contact(new Request(url, { method, headers, body, duplex: 'half' }), socket.remoteAddress);
  response.writeHead(answer.status, Object.fromEntries(answer.headers));
  response.end(await answer.text());
}

async function findFile(pathname) {
  const path = join(ROOT, normalize(decodeURIComponent(pathname)));
  if (path !== ROOT && !path.startsWith(`${ROOT}/`)) return null;
  const info = await stat(path).catch(() => null);
  if (info?.isFile()) return path;
  const index = join(path, 'index.html');
  return (await stat(index).catch(() => null)) ? index : null;
}

createServer(async (request, response) => {
  try {
    const url = new URL(request.url ?? '/', `http://${request.headers.host ?? 'localhost'}`);
    const { pathname } = url;
    if (pathname === '/api/contact') return await answerForm(request, response, url);
    const found = await findFile(pathname);
    const file = found ?? join(ROOT, '404.html');
    const type = extname(file);
    const body = await readFile(file);
    const compress = !ALREADY_COMPRESSED.has(type) && request.headers['accept-encoding']?.includes('gzip');

    response.writeHead(found ? 200 : 404, {
      'Content-Type': TYPES[type] ?? 'application/octet-stream',
      'Cache-Control': pathname.startsWith('/_next/static/') ? 'public, max-age=31536000, immutable' : 'no-cache',
      ...(compress && { 'Content-Encoding': 'gzip' }),
    });
    response.end(compress ? gzipSync(body) : body);
  } catch {
    response.writeHead(400).end();
  }
}).listen(PORT, '127.0.0.1', () => {
  console.log(`http://localhost:${PORT}`);
  if (!mailerFrom(process.env)) console.log('The contact form can not send yet. See "Contact form" in README.md.');
});

import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';
import { pathToFileURL } from 'node:url';

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.txt': 'text/plain',
};

export function preview(port = 0) {
  return createServer(async (req, res) => {
    const pathname = new URL(req.url, 'http://localhost').pathname;
    const path = pathname === '/' ? '/index.html' : pathname;
    if (path === '/index.html' || /^\/assets\/railway\/[\w.-]+$/.test(path)) {
      try {
        const file = await readFile(new URL('..' + path, import.meta.url));
        res.writeHead(200, { 'Content-Type': types[extname(path)] || 'application/octet-stream' });
        res.end(file);
        return;
      } catch {}
    }
    res.writeHead(404).end();
  }).listen(port, '127.0.0.1');
}
if (pathToFileURL(process.argv[1]).href === import.meta.url) {
  const server = preview(4186);
  server.on('listening', () => console.log('http://127.0.0.1:4186/'));
}

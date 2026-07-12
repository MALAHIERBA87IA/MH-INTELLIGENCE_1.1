import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');
const publicDir = join(rootDir, 'public');
const dataPath = join(rootDir, 'data', 'noticias.json');
const port = Number(process.env.PORT ?? 8787);

const mimeTypes = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
  ['.png', 'image/png']
]);

async function readNews() {
  const raw = await readFile(dataPath, 'utf-8');
  return JSON.parse(raw);
}

function noCacheHeaders() {
  return {
    'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
    Pragma: 'no-cache',
    Expires: '0',
    'Surrogate-Control': 'no-store'
  };
}

function sendJson(res, status, payload) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', ...noCacheHeaders() });
  res.end(JSON.stringify(payload));
}

async function serveStatic(pathname, res) {
  const safePath = pathname === '/' ? '/index.html' : pathname;
  const filePath = resolve(publicDir, `.${safePath}`);
  if (!filePath.startsWith(publicDir)) return sendJson(res, 403, { error: 'Ruta no permitida' });

  try {
    const fileStat = await stat(filePath);
    if (!fileStat.isFile()) throw new Error('No es archivo');
    res.writeHead(200, { 'Content-Type': mimeTypes.get(extname(filePath)) ?? 'application/octet-stream' });
    createReadStream(filePath).pipe(res);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Archivo no encontrado');
  }
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', `http://${req.headers.host ?? 'localhost'}`);

  if (req.method === 'GET' && url.pathname === '/api/news') {
    const requestId = randomUUID();
    const serverTimestamp = new Date().toISOString();
    console.log(`[MH INTELLIGENCE] GET /api/news requestId=${requestId} timestamp=${serverTimestamp}`);

    try {
      const noticias = await readNews();
      sendJson(res, 200, { noticias, serverTimestamp, requestId });
    } catch (error) {
      console.error('[MH INTELLIGENCE] Error leyendo data/noticias.json', error);
      sendJson(res, 500, { error: 'No se pudo leer la fuente local de noticias.', serverTimestamp, requestId });
    }
    return;
  }

  if (req.method === 'GET') return serveStatic(url.pathname, res);
  sendJson(res, 405, { error: 'Método no permitido' });
});

server.listen(port, () => {
  console.log(`[MH INTELLIGENCE] App y API en http://localhost:${port}`);
});

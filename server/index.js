import 'dotenv/config';
import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { sermaApiMiddleware } from './apiRouter.js';
import { runInitAndSeed } from './db/initAndSeed.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PORT = Number(process.env.PORT || 3005);
const HOST = process.env.HOST || '0.0.0.0';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

function serveStatic(req, res) {
  const urlObj = new URL(req.url || '/', 'http://127.0.0.1');
  const safePath = path.normalize(decodeURIComponent(urlObj.pathname)).replace(/^(\.\.(\/|\\|$))+/, '');
  let filePath = path.resolve(DIST_DIR, safePath === '/' ? 'index.html' : safePath.replace(/^[/\\]+/, ''));
  if (!filePath.startsWith(DIST_DIR)) {
    res.statusCode = 403;
    res.end('Forbidden');
    return;
  }

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(DIST_DIR, 'index.html');
  }
  if (!fs.existsSync(filePath)) {
    res.statusCode = 404;
    res.end('Build dist/ manquant. Lancez npm run build.');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  res.statusCode = 200;
  res.setHeader('Content-Type', MIME[ext] || 'application/octet-stream');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  fs.createReadStream(filePath).pipe(res);
}

async function start() {
  if (process.env.AUTO_DB_INIT !== 'false') {
    try {
      await runInitAndSeed();
    } catch (err) {
      console.warn('[SERMA Prod] Auto-init DB ignoré :', err?.message || err);
    }
  }

  const server = http.createServer((req, res) => {
    sermaApiMiddleware(req, res, () => serveStatic(req, res));
  });

  server.listen(PORT, HOST, () => {
    console.log(`[SERMA BTP] Serveur production actif sur http://${HOST}:${PORT}`);
  });
}

start();

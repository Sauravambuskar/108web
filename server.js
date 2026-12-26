const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = process.argv.includes('--dist') ? path.join(__dirname, 'dist') : __dirname;
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml; charset=utf-8', '.ttf': 'font/ttf', '.woff2': 'font/woff2' };
const pageRoutes = new Set(['about', 'darshan', 'facilities', 'dharamshala', 'bhojanshala', 'gallery', 'visit']);
http.createServer((req, res) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
  catch { res.writeHead(400); return res.end('Bad request'); }
  const parts = pathname.split('/').filter(Boolean);
  if (pathname.endsWith('/index.html') && (parts.length === 1 || (parts.length === 2 && pageRoutes.has(parts[0])))) {
    const destination = pathname.slice(0, -'index.html'.length);
    res.writeHead(301, { Location: destination + new URL(req.url, 'http://localhost').search });
    return res.end();
  }
  if (parts.length === 1 && pageRoutes.has(parts[0]) && !pathname.endsWith('/')) {
    res.writeHead(301, { Location: pathname + '/' + new URL(req.url, 'http://localhost').search });
    return res.end();
  }
  const routeFile = pathname === '/' ? '/index.html' : pathname.endsWith('/') && parts.length === 1 && pageRoutes.has(parts[0]) ? pathname + 'index.html' : pathname;
  const file = path.resolve(root, '.' + routeFile);
  if (!file.startsWith(root + path.sep)) { res.writeHead(403); return res.end('Forbidden'); }
  fs.readFile(file, (error, data) => {
    if (error) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream', 'X-Content-Type-Options': 'nosniff' });
    res.end(data);
  });
}).listen(3000, '127.0.0.1', () => console.log('Bhaktivihar preview: http://localhost:3000'));

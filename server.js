// Tiny static file server for the chothuexere.vn WordPress demo (exported as static HTML).
// Serves this folder: "/" → index.html, "/abc/" → abc/index.html, "/x.html" → x.html.
// No dependencies. Port from $PORT (OneDash), default 8796.
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const PORT = Number(process.env.PORT) || 8796;
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif',
  '.svg': 'image/svg+xml', '.webp': 'image/webp', '.ico': 'image/x-icon', '.woff': 'font/woff', '.woff2': 'font/woff2',
  '.ttf': 'font/ttf', '.eot': 'application/vnd.ms-fontobject', '.otf': 'font/otf',
};
const BLOCKED = new Set(['server.js', 'package.json']);

function send(res, code, file) {
  const ext = path.extname(file).toLowerCase();
  const headers = { 'Content-Type': TYPES[ext] || 'application/octet-stream', 'X-Robots-Tag': 'noindex' };
  if (ext !== '.html') headers['Cache-Control'] = 'public, max-age=604800';
  res.writeHead(code, headers);
  fs.createReadStream(file).pipe(res);
}

http.createServer((req, res) => {
  let p;
  try { p = decodeURIComponent((req.url || '/').split('?')[0]); } catch { p = '/'; }
  if (p.includes('\0')) { res.writeHead(400); return res.end(); }
  if (p === '/robots.txt') { res.writeHead(200, { 'Content-Type': 'text/plain' }); return res.end('User-agent: *\nDisallow: /\n'); }
  let file = path.normalize(path.join(ROOT, p));
  if (!file.startsWith(ROOT) || BLOCKED.has(path.basename(file)) || path.basename(file).startsWith('.')) {
    res.writeHead(404); return res.end('Not found');
  }
  fs.stat(file, (err, st) => {
    if (!err && st.isDirectory()) file = path.join(file, 'index.html');
    fs.stat(file, (err2, st2) => {
      if (err2 || !st2.isFile()) {
        // Unknown path (e.g. old dead NINA URL) → home page, like the WordPress 301s.
        res.writeHead(302, { Location: '/' }); return res.end();
      }
      send(res, 200, file);
    });
  });
}).listen(PORT, () => console.log('chothuexere demo static server on port ' + PORT));

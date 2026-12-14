// Runs the site on your computer. Vercel does not need this file.
const http = require('http');
const fs = require('fs');
const path = require('path');

const api = { '/api/config': require('./api/config'), '/api/send': require('./api/send') };

const port = process.env.PORT || 3000;

http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost').pathname;
  if (api[url]) {
    res.status = (code) => { res.statusCode = code; return res; };
    res.json = (data) => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(data)); };
    return api[url](req, res);
  }
  if (url === '/music/The%20Love%20Bug%20Has%20Bitten%20-%20Remo%20Bgm.mp3') {
    res.setHeader('Content-Type', 'audio/mpeg');
    return fs.createReadStream(path.join(__dirname, 'public', 'music', 'The Love Bug Has Bitten - Remo Bgm.mp3'))
      .on('error', () => { res.statusCode = 404; res.end('Music file not found'); })
      .pipe(res);
  }
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  fs.createReadStream(path.join(__dirname, 'public', 'index.html')).pipe(res);
}).listen(port, () => console.log(`Open http://localhost:${port}`));

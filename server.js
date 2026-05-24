const http = require('http');
const fs = require('fs');
const path = require('path');
const server = http.createServer((req, res) => {
  let p = req.url === '/' ? '/index.html' : req.url;
  p = path.join(__dirname, p);
  if (!fs.existsSync(p)) { res.writeHead(404); res.end('Not Found'); return; }
  const ext = path.extname(p);
  const types = { '.html':'text/html','.css':'text/css','.js':'application/javascript','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml' };
  res.writeHead(200, {'Content-Type': types[ext]||'text/plain'});
  res.end(fs.readFileSync(p));
});
server.listen(8080, () => console.log('http://localhost:8080'));

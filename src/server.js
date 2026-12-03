const http = require('http');
const fs = require('fs');
const path = require('path');
const { version } = require('../package.json');
http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, {'Content-Type': 'application/json'});
    return res.end(JSON.stringify({ status: 'ok', version }));
  }
  res.writeHead(200, {'Content-Type': 'text/html'});
  fs.createReadStream(path.join(__dirname, '../public/index.html')).pipe(res);
}).listen(3000);

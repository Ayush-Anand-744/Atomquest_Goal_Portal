const http = require('http');
const fs = require('fs');
const path = require('path');
const port = process.env.PORT || 5173;
const root = __dirname;
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.json':'application/json'};
http.createServer((req,res)=>{
  const clean = decodeURIComponent(req.url.split('?')[0]);
  let file = clean === '/' ? 'index.html' : clean.replace(/^\/+/, '');
  let full = path.join(root, file);
  if(!full.startsWith(root)) { res.writeHead(403); return res.end('Forbidden'); }
  fs.readFile(full,(err,data)=>{
    if(err){ res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, {'Content-Type': types[path.extname(full)] || 'application/octet-stream'});
    res.end(data);
  });
}).listen(port,()=>console.log(`AtomQuest Goal Portal running at http://localhost:${port}`));

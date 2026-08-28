import http from 'http'; import fs from 'fs'; import path from 'path';
const port=process.env.PORT||10000, root=path.resolve('dist');
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg'};
http.createServer((req,res)=>{let u=decodeURIComponent(req.url.split('?')[0]); if(u==='/')u='/index.html'; let f=path.join(root,u); if(!f.startsWith(root))return res.writeHead(403).end(); if(!fs.existsSync(f)||fs.statSync(f).isDirectory())f=path.join(root,'index.html'); res.writeHead(200,{'Content-Type':types[path.extname(f)]||'text/plain','Cache-Control':'no-cache'}); fs.createReadStream(f).pipe(res)}).listen(port,'0.0.0.0',()=>console.log(`NOVA running on ${port}`));

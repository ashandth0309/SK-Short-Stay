import {createServer} from 'node:http';
import {gzipSync} from 'node:zlib';
import {readFile,stat} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
const root=resolve('out');
const mime={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.txt':'text/plain; charset=utf-8','.xml':'application/xml; charset=utf-8','.json':'application/json','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.woff2':'font/woff2','.woff':'font/woff','.ico':'image/x-icon'};
try{await stat(resolve(root,'index.html'));}catch{console.error('Run npm run build first.');process.exit(1);}
createServer(async(req,res)=>{
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405).end();return;}
  let path;try{path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);}catch{res.writeHead(400).end();return;}
  const file=resolve(root,'.'+path);if(file!==root&&!file.startsWith(root+sep)){res.writeHead(403).end();return;}
  if(['/_headers','/_redirects'].includes(path)){res.writeHead(404).end();return;}
  const choices=path.endsWith('/')?[resolve(file,'index.html')]:[file,file+'.html',resolve(file,'index.html')];
  for(const candidate of choices){try{const data=await readFile(candidate);const type=mime[extname(candidate)]||'application/octet-stream';const headers={'Content-Type':type,'Cache-Control':'no-store','Vary':'Accept-Encoding'};const acceptsGzip=(req.headers['accept-encoding']||'').split(',').some(s=>{const [name,...params]=s.trim().split(';');return name.toLowerCase()==='gzip'&&!params.some(p=>/^\s*q\s*=\s*0(?:\.0*)?\s*$/i.test(p));});const compress=acceptsGzip&&data.length>1024&&/^(text\/|application\/(javascript|json|xml)|image\/svg\+xml)/.test(type);const body=compress?gzipSync(data):data;if(compress)headers['Content-Encoding']='gzip';headers['Content-Length']=body.length;res.writeHead(200,headers);res.end(req.method==='HEAD'?undefined:body);return;}catch{/* try next */}}
  res.writeHead(404,{'Content-Type':'text/html; charset=utf-8'});res.end(req.method==='HEAD'?undefined:await readFile(resolve(root,'404.html')).catch(()=>Buffer.from('Not found')));
}).listen(3100,'127.0.0.1',()=>console.log('Static export: http://127.0.0.1:3100'));

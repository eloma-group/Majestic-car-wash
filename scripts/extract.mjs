// Extracts every embedded data: URI / base64 blob from the original HTML into real files.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = fs.readFileSync(path.join(root,'_src/original.html'),'utf8');
const out = path.join(root,'public/assets/orig'); fs.mkdirSync(out,{recursive:true});
const ext = {'image/jpeg':'jpg','image/png':'png','image/webp':'webp','image/svg+xml':'svg','font/woff2':'woff2','video/mp4':'mp4','image/gif':'gif'};
const seen = new Map(); let n=0;
function save(mime, b64, hint){
  const buf = Buffer.from(b64,'base64');
  const h = crypto.createHash('md5').update(buf).digest('hex').slice(0,8);
  if (seen.has(h)) return seen.get(h);
  const name = `${hint||'a'}-${h}.${ext[mime]||'bin'}`;
  fs.writeFileSync(path.join(out,name),buf); n++;
  const url = `/assets/orig/${name}`; seen.set(h,url); return url;
}
let html = src.replace(/data:([a-z0-9+\/-]+);base64,([A-Za-z0-9+\/=]+)/g,(m,mime,b64)=>save(mime,b64,mime.split('/')[0]));
// IMGS / V maps already got urls for IMGS; V holds raw base64 mp4
html = html.replace(/const V=(\{.*\});/, (m,obj)=>{
  const o = JSON.parse(obj); const r={};
  for (const [k,v] of Object.entries(o)) r[k]=save('video/mp4',v,'video-'+k);
  return 'const V='+JSON.stringify(r)+';';
});
fs.writeFileSync(path.join(root,'_src/stripped.html'),html);
console.log('files',n,'size',html.length);

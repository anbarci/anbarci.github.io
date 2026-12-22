import {readFileSync} from 'fs';import {createHash} from 'crypto';
const ham=readFileSync('demolar.json');
export const veri=JSON.parse(ham);
// Git blob kimliği: panel, kaydettiği sürümün yayına çıktığını bununla anlar
export const surum=createHash('sha1').update(`blob ${ham.length}\0`).update(ham).digest('hex');
export const gorsel=o=>{const u=new URL(o.url);
 const ad=((u.host==='anbarci.github.io'?'':u.host)+u.pathname).replace(/\.html$/,'').replace(/[^a-z0-9-]+/gi,'-').replace(/^-+|-+$/g,'').toLowerCase();
 return `g/${ad||'ana'}${o.surum?'-v'+Number(o.surum):''}.webp`};
for(const b of veri.bolumler)for(const o of b.ogeler)if(!o.ad||!/^https:\/\//.test(o.url))throw Error('ad ya da https adresi eksik: '+JSON.stringify(o));

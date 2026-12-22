// Görseli olmayan demoların ekran görüntüsünü çeker, kullanılmayan görselleri siler.
import {existsSync,mkdirSync,readdirSync,unlinkSync} from 'fs';import {veri,gorsel} from './ortak.mjs';
mkdirSync('g',{recursive:true});
const hepsi=veri.bolumler.flatMap(b=>b.ogeler.map(o=>({...o,dar:b.telefon,f:gorsel(o)})));
const is=hepsi.filter(o=>!existsSync(o.f));
if(is.length){
 const {chromium}=await import('playwright-core');const sharp=(await import('sharp')).default;
 const t=await chromium.launch({channel:'chrome'});
 await Promise.all(Array.from({length:Math.min(6,is.length)},async()=>{let o;while(o=is.shift()){
  const c=await t.newContext({locale:'tr-TR',viewport:o.dar?{width:390,height:780}:{width:1280,height:800},isMobile:!!o.dar});
  // çekim, demoların ölçüm verisine ziyaret olarak yazılmasın
  await c.route(/facebook|google-analytics|googletagmanager|clarity/,r=>r.abort());
  try{const p=await c.newPage();const y=await p.goto(o.url,{waitUntil:'load',timeout:30000});if(!y.ok())throw Error('HTTP '+y.status());
   await p.waitForTimeout(3000);await sharp(await p.screenshot()).resize(o.dar?390:720).webp({quality:76}).toFile(o.f);console.log('çekildi',o.f)}
  catch(e){console.log(`::warning::${o.ad} görseli çekilemedi: ${String(e).split('\n')[0]}`)}
  await c.close()}}));
 await t.close();
}
const lazim=new Set(hepsi.map(o=>o.f));
for(const f of readdirSync('g'))if(!lazim.has('g/'+f)){unlinkSync('g/'+f);console.log('silindi',f)}

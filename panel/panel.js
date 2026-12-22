import {bul} from '../ara.js';
const $=s=>document.querySelector(s),API='https://api.github.com/repos/anbarci/anbarci.github.io/contents/demolar.json';
// Anahtar yalnız bellekte durur: aynı alan adındaki demolar depolamayı okuyabilir.
let anahtar='',veri,sha,ilk,duzen,odak;
const de=s=>$('#durum').textContent=s;
const el=(t,o={},...c)=>{const e=Object.assign(document.createElement(t),o);e.append(...c);return e};
const api=(u,o={})=>fetch(u,{cache:'no-store',...o,headers:{Accept:'application/vnd.github+json',Authorization:'Bearer '+anahtar}});
const b64=s=>{let r='';for(const b of new TextEncoder().encode(s))r+=String.fromCharCode(b);return btoa(r)};
const coz=s=>new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g,'')),c=>c.charCodeAt(0)));
const yaz=()=>JSON.stringify(veri,null,1)+'\n';
const kirli=()=>veri&&yaz()!==ilk;
const adres=u=>{try{return new URL(u).href.replace(/^https:\/\/anbarci\.github\.io/,'')}catch{return u}};

async function yukle(){
 const r=await api(API);
 if(!r.ok)throw Error(r.status===401?'Anahtar geçersiz ya da süresi dolmuş.':'GitHub yanıtı: '+r.status);
 const d=await r.json();sha=d.sha;veri=JSON.parse(coz(d.content));ilk=yaz();
 $('#baslik').value=veri.baslik;$('#aciklama').value=veri.aciklama;ciz()}

function ciz(){
 const q=$('#suz').value.trim();
 $('#liste').replaceChildren(...veri.bolumler.map((b,bi)=>{
  const r=q?bul(b.ogeler.map(o=>[o.ad,o.tur,b.ad,o.etiket].join(' ')),q):b.ogeler.map(()=>true);
  const dugme=(yazi,etiket,kapali,is,k)=>{const x=el('button',{type:'button',textContent:yazi,disabled:kapali,className:'ok'});x.setAttribute('aria-label',etiket);x.dataset.k=k;x.onclick=()=>{odak=k;is();ciz()};return x};
  const tasi=(d,i,y)=>()=>{d.splice(y,0,...d.splice(i,1))};
  const ad=el('button',{type:'button',textContent:'Yeniden adlandır',onclick(){const y=prompt('Bölüm adı',b.ad)?.trim();if(y){b.ad=y;ciz()}}});
  const s=el('section',{},el('div',{className:'bas'},el('h2',{textContent:b.ad}),ad,
   dugme('↑',b.ad+' bölümünü yukarı taşı',!bi,tasi(veri.bolumler,bi,bi-1),'b↑'+b.ad),dugme('↓',b.ad+' bölümünü aşağı taşı',bi===veri.bolumler.length-1,tasi(veri.bolumler,bi,bi+1),'b↓'+b.ad)));
  if(!b.ogeler.length)s.firstChild.append(el('button',{type:'button',className:'kirmizi',textContent:'Bölümü sil',onclick(){veri.bolumler.splice(bi,1);ciz()}}));
  s.append(el('ul',{},...b.ogeler.flatMap((o,i)=>{if(!r[i])return[];
   const p=el('p',{},el('b',{textContent:o.ad+(o.gizli?' (gizli)':'')}),el('small',{textContent:adres(o.url)}));
   const d=el('button',{type:'button',className:'duzenle',textContent:'Düzenle',onclick:()=>ac(b,o)});d.setAttribute('aria-label',o.ad+' düzenle');
   return el('li',{className:o.gizli?'gizli':''},el('img',{src:'../'+gorsel(o),alt:'',loading:'lazy',onerror(){this.onerror=null;this.src='data:image/gif;base64,R0lGODlhAQABAAAAACw='}}),p,d,
    dugme('↑',o.ad+' yukarı taşı',!!q||!i,tasi(b.ogeler,i,i-1),'↑'+o.url),dugme('↓',o.ad+' aşağı taşı',!!q||i===b.ogeler.length-1,tasi(b.ogeler,i,i+1),'↓'+o.url))})));
  s.hidden=!!q&&!r.includes(true);return s}));
 const f=[...document.querySelectorAll('[data-k]')].find(x=>x.dataset.k===odak);
 if(f)(f.disabled?f.parentElement.querySelector('.ok:not(:disabled)'):f)?.focus();
 odak=null;$('#kaydet').hidden=$('#vazgec').hidden=!kirli()}
// ortak.mjs'deki gorsel() ile aynı kural
function gorsel(o){try{const u=new URL(o.url);return `g/${((u.host==='anbarci.github.io'?'':u.host)+u.pathname).replace(/\.html$/,'').replace(/[^a-z0-9-]+/gi,'-').replace(/^-+|-+$/g,'').toLowerCase()||'ana'}${o.surum?'-v'+o.surum:''}.webp`}catch{return ''}}

function ac(b,o){
 duzen=o?{b,o}:null;const f=$('#demo');f.reset();$('#hata').textContent='';
 f.bolum.replaceChildren(...veri.bolumler.map((x,i)=>new Option(x.ad,i)));
 $('#pb').textContent=o?o.ad:'Demo ekle';$('#sil').hidden=!o;$('#secim').hidden=!!o;f.yenile.parentElement.hidden=!o;
 if(o){for(const k of ['ad','tur','url','etiket'])f[k].value=o[k]||'';f.gizli.checked=!!o.gizli;f.bolum.value=veri.bolumler.indexOf(b)}
 else depolar();
 $('#pencere').showModal()}
async function depolar(){
 const s=$('#depo');s.replaceChildren(new Option('Yükleniyor…',''));
 try{const r=await api('https://api.github.com/users/anbarci/repos?per_page=100&sort=pushed');if(!r.ok)throw 0;
  const var_=new Set(veri.bolumler.flatMap(b=>b.ogeler.map(o=>o.url)));
  const l=(await r.json()).filter(x=>x.has_pages&&!x.private&&x.name!=='anbarci.github.io').map(x=>`https://anbarci.github.io/${x.name}/`).filter(u=>!var_.has(u));
  s.replaceChildren(new Option(l.length?'Seçin':'Eklenmemiş yayın yok',''),...l.map(u=>new Option(adres(u),u)))}
 catch{s.replaceChildren(new Option('Liste alınamadı',''))}}

$('#giris').onsubmit=async e=>{e.preventDefault();anahtar=$('#anahtar').value.trim();de('Açılıyor…');
 try{await yukle();$('#giris').hidden=true;$('#alan').hidden=false;$('#anahtar').value='';de('');$('#suz').focus()}catch(x){anahtar='';de(x.message)}};
$('#suz').oninput=ciz;
$('#baslik').oninput=e=>{veri.baslik=e.target.value.trim();ciz()};
$('#aciklama').oninput=e=>{veri.aciklama=e.target.value.trim();ciz()};
$('#ekle').onclick=()=>ac();
$('#bolumekle').onclick=()=>{const ad=prompt('Bölüm adı')?.trim();if(ad){veri.bolumler.push({ad,telefon:/menü/i.test(ad),ogeler:[]});ciz()}};
$('#depo').onchange=e=>{const f=$('#demo');if(!e.target.value)return;f.url.value=e.target.value;f.ad.focus()};
$('#kapat').onclick=()=>$('#pencere').close();
$('#sil').onclick=()=>{const {b,o}=duzen;b.ogeler.splice(b.ogeler.indexOf(o),1);$('#pencere').close();ciz()};
$('#demo').onsubmit=e=>{e.preventDefault();const f=e.target,url=new URL(f.url.value.trim()).href;
 if(veri.bolumler.some(b=>b.ogeler.some(x=>x.url===url&&x!==duzen?.o)))return $('#hata').textContent='Bu adres listede var.';
 const o=duzen?.o||{};Object.assign(o,{ad:f.ad.value.trim(),tur:f.tur.value.trim(),url,etiket:f.etiket.value.trim()});
 if(!o.ad)return $('#hata').textContent='Ad boş olamaz.';
 if(f.gizli.checked)o.gizli=true;else delete o.gizli;
 if(f.yenile.checked)o.surum=(o.surum||0)+1;
 const hedef=veri.bolumler[f.bolum.value];
 if(duzen?.b!==hedef){if(duzen)duzen.b.ogeler.splice(duzen.b.ogeler.indexOf(o),1);hedef.ogeler.push(o)}
 $('#pencere').close();ciz()};
$('#vazgec').onclick=()=>{if(confirm('Kaydedilmeyen değişiklikler silinsin mi?')){veri=JSON.parse(ilk);$('#baslik').value=veri.baslik;$('#aciklama').value=veri.aciklama;ciz()}};
$('#kaydet').onclick=async()=>{
 if(!veri.baslik)return de('Sayfa başlığı boş olamaz.');
 const metin=yaz();$('#kaydet').disabled=true;de('Kaydediliyor…');
 try{const r=await api(API,{method:'PUT',body:JSON.stringify({message:'Panel: demolar güncellendi',content:b64(metin),sha})});
  if(!r.ok)throw Error({409:'Liste başka yerden değişmiş. Sayfayı yenileyip tekrar girin.',403:'Anahtarın yazma izni yok.',404:'Anahtarın yazma izni yok.',401:'Anahtarın süresi dolmuş.'}[r.status]||'GitHub yanıtı: '+r.status);
  sha=(await r.json()).content.sha;ilk=metin;ciz();yayinBekle(sha)}
 catch(x){de(x instanceof TypeError?'Bağlantı kurulamadı, değişiklikler duruyor.':x.message)}
 $('#kaydet').disabled=false};
async function yayinBekle(s){de('Kaydedildi, yayına çıkıyor…');
 for(let i=0;i<50&&s===sha;i++){await new Promise(r=>setTimeout(r,6000));
  try{if((await(await fetch('../?t='+Date.now(),{cache:'no-store'})).text()).includes(s)){if(s===sha){de('Yayında');ciz()}return}}catch{}}
 if(s===sha)de('Kaydedildi ama yayına çıkmadı. GitHub Actions sayfasına bakın.')}
addEventListener('beforeunload',e=>{if(kirli())e.preventDefault()});

// Arama: Türkçe harf farkı, ek ve tek harflik yazım hatası sonucu engellemez.
const H={ç:'c',ğ:'g',ı:'i',ö:'o',ş:'s',ü:'u',â:'a',î:'i',û:'u'};
export const sade=s=>s.toLocaleLowerCase('tr').replace(/[çğıöşüâîû]/g,h=>H[h]).replace(/[^a-z0-9]+/g,' ').trim();
const yakin=(a,b)=>{ // en çok bir harf fark
 if(Math.abs(a.length-b.length)>1)return false;
 let i=0;while(i<a.length&&a[i]===b[i])i++;
 return a.slice(i+1)===b.slice(i+1)||a.slice(i)===b.slice(i+1)||a.slice(i+1)===b.slice(i)};
const tutar=(k,s)=>k.startsWith(s)||(k.length>3&&s.startsWith(k));
export const bul=(metinler,sorgu)=>{const s=sade(sorgu).split(' ').filter(Boolean),m=metinler.map(x=>sade(x).split(' '));
 const suz=es=>m.map(k=>s.every(q=>k.some(x=>es(x,q))));
 const tam=suz(tutar);
 return tam.includes(true)?tam:suz((k,q)=>tutar(k,q)||(q.length>3&&(yakin(k,q)||yakin(k.slice(0,q.length),q))))};

const kutu=globalThis.document?.querySelector('#ara');
if(kutu){
 const kart=[...document.querySelectorAll('[data-ara]')],metin=kart.map(k=>k.dataset.ara),durum=document.querySelector('#durum'),yok=document.querySelector('#yok');
 let bekle;
 const calis=()=>{const q=kutu.value.trim(),dolu=!!sade(q),r=dolu?bul(metin,q):kart.map(()=>true);
  kart.forEach((k,i)=>k.hidden=!r[i]);
  for(const b of document.querySelectorAll('main section'))b.hidden=!b.querySelector('[data-ara]:not([hidden])');
  const n=r.filter(Boolean).length;yok.hidden=n>0;
  clearTimeout(bekle);bekle=setTimeout(()=>{durum.textContent=dolu?(n?`${n} tasarım bulundu`:'Sonuç yok'):''},300);
  const u=new URL(location);dolu?u.searchParams.set('q',q):u.searchParams.delete('q');history.replaceState(null,'',u)};
 kutu.form.hidden=false;
 kutu.addEventListener('input',calis);
 kutu.form.addEventListener('submit',e=>{e.preventDefault();calis();kutu.blur()});
 document.querySelector('#temizle').addEventListener('click',()=>{kutu.value='';calis();kutu.focus()});
 // aramadayken bölüm bağlantısı gizli bölüme gitmesin
 document.querySelector('nav').addEventListener('click',e=>{if(e.target.closest('a')&&kutu.value){kutu.value='';calis()}});
 const q=new URLSearchParams(location.search).get('q');if(q){kutu.value=q;calis()}
}

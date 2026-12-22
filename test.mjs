import assert from 'assert';import {bul,sade} from './ara.js';import {veri} from './ortak.mjs';
const o=veri.bolumler.flatMap(b=>b.ogeler.map(x=>({ad:x.ad,m:[x.ad,x.tur,b.ad,x.etiket].join(' ')})));
const a=q=>{const r=bul(o.map(x=>x.m),q);return o.filter((_,i)=>r[i]).map(x=>x.ad)};
assert.equal(sade('ÇİÇEK Işık'),'cicek isik');
for(const [q,ad] of [['cicek','Denizli Çiçek Dükkanı'],['ÇİÇEKÇİ','Denizli Çiçek Dükkanı'],['isenlik','İsenlik Estetik & Güzellik'],['dönerci','Nereye Döner'],['doner','Nereye Döner'],['tirnak','Eyyo Nails'],['elektirikçi','Ayhan Elektrik'],['masajı','Masaj salonu · Peştamal'],['güzellik','BellaWera Güzellik'],['qr menü makarna','Vera Makarna & Chicken'],['havuz','Pamukkale Havuz'],['komurcuoglu','Kömürcüoğlu Mimarlık']])assert(a(q).includes(ad),`${q} → ${a(q)}`);
assert.deepEqual(a('zzzzqq'),[]);
for(const q of ['havuz','cicek','masaj','elektrikci','makarna','tirnak','mimar'])console.log(q,'→',a(q).join(', '));
console.log('arama testi geçti');

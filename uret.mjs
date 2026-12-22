// demolar.json'dan index.html ve sitemap.xml üretir.
import {existsSync,readFileSync,writeFileSync} from 'fs';import {veri,surum,gorsel} from './ortak.mjs';import {sade} from './ara.js';
const SITE='https://anbarci.github.io/';
const k=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const id=s=>sade(s).replaceAll(' ','-');
const bolumler=veri.bolumler.map(b=>({...b,ogeler:b.ogeler.filter(o=>!o.gizli)})).filter(b=>b.ogeler.length);
let sira=0;
const kart=(o,b)=>{const f=gorsel(o),ilk=sira++<4;
 const ara=sade([o.ad,o.tur,b.ad,o.etiket].join(' '));
 const im=existsSync(f)?`<img src="${f}" width="${b.telefon?390:720}" height="${b.telefon?780:450}" alt="${k(o.ad)} ${b.telefon?'QR menü':'web sitesi'} ekran görüntüsü"${ilk?'':' loading="lazy"'} decoding="async">`:'';
 return `<li data-ara="${ara}"><a href="${k(o.url)}" aria-label="${k(o.ad+(o.tur?' '+o.tur:''))}">${im}<h3>${k(o.ad)}</h3>${o.tur?` <small>${k(o.tur)}</small>`:''}</a></li>`};
const ld={'@context':'https://schema.org','@type':'CollectionPage',name:veri.baslik,description:veri.aciklama,url:SITE,inLanguage:'tr',author:{'@type':'Person',name:'Hikmet Anbarcı'},
 mainEntity:{'@type':'ItemList',itemListElement:bolumler.flatMap(b=>b.ogeler).map((o,i)=>({'@type':'ListItem',position:i+1,name:o.ad,url:o.url}))}};
writeFileSync('index.html',`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${k(veri.baslik)} | Hikmet Anbarcı</title>
<meta name="description" content="${k(veri.aciklama)}">
<meta name="surum" content="${surum}">
<link rel="canonical" href="${SITE}">
<meta property="og:type" content="website">
<meta property="og:locale" content="tr_TR">
<meta property="og:url" content="${SITE}">
<meta property="og:title" content="${k(veri.baslik)}">
<meta property="og:description" content="${k(veri.aciklama)}">
<meta property="og:image" content="${SITE}og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Crect width='16' height='16' rx='3' fill='%23b4441f'/%3E%3Cpath d='M3 4h10v3H3zM3 9h4v3H3zM9 9h4v3H9z' fill='%23fff'/%3E%3C/svg%3E">
<script type="application/ld+json">${JSON.stringify(ld).replaceAll('<','\\u003c')}</script>
<style>${readFileSync('sayfa.css','utf8')}</style>
</head>
<body>
<a class="atla" href="#demolar">Tasarımlara geç</a>
<header><h1>${k(veri.baslik)}</h1></header>
<div class="ust"><div>
<form role="search" hidden><label class="gor" for="ara">Tasarım ara</label><input id="ara" type="search" name="q" placeholder="Çiçekçi, masaj, döner…" autocomplete="off" enterkeyhint="search"></form>
<nav aria-label="Bölümler">${bolumler.map(b=>`<a href="#${id(b.ad)}">${k(b.ad)}</a>`).join('')}</nav>
</div></div>
<main id="demolar" tabindex="-1">
<p id="durum" role="status"></p>
<div id="yok" hidden><p>Sonuç yok.</p><button type="button" id="temizle">Aramayı temizle</button></div>
${bolumler.map(b=>`<section id="${id(b.ad)}"${b.telefon?' class="dar"':''} aria-labelledby="${id(b.ad)}-b">
<h2 id="${id(b.ad)}-b">${k(b.ad)}</h2>
<ul role="list">
${b.ogeler.map(o=>kart(o,b)).join('\n')}
</ul>
</section>`).join('\n')}
</main>
<footer>Tasarım: Hikmet Anbarcı</footer>
<script type="module" src="ara.js"></script>
</body>
</html>
`);
writeFileSync('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${SITE}</loc></url></urlset>
`);
console.log(sira+' demo yazıldı');

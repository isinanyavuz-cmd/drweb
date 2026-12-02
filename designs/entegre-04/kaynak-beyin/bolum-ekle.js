const fs=require('fs');const [,, src, outRepo, outArt]=process.argv;
let h=fs.readFileSync(src,'utf8');
const BRN=JSON.parse(fs.readFileSync(__dirname+'/beyin-cizgi.json','utf8')).d,VES=JSON.parse(fs.readFileSync(__dirname+'/damar-iz.json','utf8')).paths;
const rep=(a,b)=>{if(!h.includes(a))throw new Error('yok: '+a.slice(0,60));h=h.replace(a,b);};
/* CSS */
rep(`@media(max-width:480px){.brand{display:none}`,
`/* ---------- çalışma başlıkları: kartlara bağlı beyin + omurga figürü ---------- */
.rgrid{display:grid;grid-template-columns:184px minmax(0,1fr);gap:28px}
.rfig{position:relative;min-width:0;margin-top:-30px}
.rfig svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.rfig .geo{color:#bfb49d;stroke-width:1.3;transition:color .3s}
.rfig .geo .ctx{opacity:.4}
.rfig .brain{fill:none;stroke:#a89c83;stroke-width:1;stroke-linecap:round;stroke-linejoin:round;transition:stroke .3s}
.rfig .rcord{fill:none;stroke:#dccba6;stroke-width:2.4;stroke-linecap:round;transition:stroke .3s,stroke-width .3s}
.rfig .sdot,.rfig .adot{opacity:0;pointer-events:none}
.rfig .o-ai .adot circle{stroke:none;fill:url(#sgl)}
.rfig .o-ai .adot .c{fill:#fff}
.rfig .sdot .c{fill:#fff}
.rfig .ov{opacity:0;transition:opacity .3s}
.rfig .o-vessel{fill:none;stroke:var(--navy);stroke-linecap:round;stroke-linejoin:round}
.rfig .o-ar{fill:none;stroke:var(--navy);stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.rfig .o-ai path{fill:none;stroke:var(--accent);stroke-width:1.1}
.rfig .o-ai circle{fill:var(--card);stroke:var(--navy);stroke-width:1.4}
.rfig[data-f=spine] .geo{color:var(--navy)}
.rfig[data-f=brain] .brain{stroke:var(--navy)}
.rfig[data-f=brain] .rcord,.rfig[data-f=cord] .rcord{stroke:var(--accent);stroke-width:3.2}
.rfig[data-f=ar] .geo{color:var(--bone-done)}
.rfig[data-f=vessel] .o-vessel,.rfig[data-f=ar] .o-ar,.rfig[data-f=ai] .o-ai{opacity:1}
#arastirma .card.on{border-color:var(--accent);box-shadow:0 12px 30px rgba(14,26,43,.08)}
@media(max-width:800px){.rgrid{grid-template-columns:minmax(0,1fr) 92px;gap:12px}.rfig{order:2;position:sticky;top:72px;height:216px;align-self:start;margin-top:0}#arastirma .grid{grid-template-columns:1fr}}
@media(max-width:480px){.brand{display:none}`);
rep(`.halo{animation:none}`,`.halo{animation:none}.rfig .sdot,.rfig .adot{display:none}.rfig *{transition:none!important}`);
/* HTML: figür + kart sırası (Nörotravma üstte, Omurga hastalıkları altta) */
{const a=h.indexOf('<section id="arastirma"'),b=h.indexOf('</section>',a);let s=h.slice(a,b);
 const cards=s.match(/<div class="card">.*?<\/div>\n?/g);if(!cards||cards.length!==6)throw new Error('kart sayısı');
 const iO=cards.findIndex(c=>c.includes('Omurga hastalıkları')),iN=cards.findIndex(c=>c.includes('Nörotravma'));if(iO<0||iN<0)throw new Error('kart yok');
 const KEY=c=>c.includes('Omurga hast')?'spine':c.includes('damar')?'vessel':c.includes('Çocuk')?'cord':c.includes('Nörotravma')?'brain':c.includes('teknoloji')?'ar':'ai';
 const ord=cards.slice();[ord[iO],ord[iN]]=[ord[iN],ord[iO]];
 const nl=c=>c.endsWith('\n')?c:c+'\n';
 const out=ord.map(c=>nl(c).replace('<div class="card">',`<div class="card" data-f="${KEY(c)}">`)).join('');
 const i0=s.indexOf(cards[0]),i1=s.lastIndexOf(cards[5])+cards[5].length;
 s=s.slice(0,i0)+out+s.slice(i1);
 s=s.replace('<div class="grid">','<div class="rgrid"><div class="rfig" id="rfig" aria-hidden="true"></div>\n<div class="grid">').replace(/<\/div><\/div>$/,'</div></div></div>');
 if(!/<\/div><\/div><\/div>$/.test(s))throw new Error('arastirma kapanışı');
 h=h.slice(0,a)+s+h.slice(b);}
/* JS */
rep(`/* ---------- kariyer omurgası ---------- */`,
`/* ---------- çalışma başlıkları figürü: gerçekçi beyin çizimi + aynı omurganın üst bölümü ---------- */
{const host=$('rfig');if(host){
 const BRN="${BRN}",VES=${JSON.stringify(VES)};
 const S=1.14,TX=13.6-S*117.4,TY=-25-S*139.6,bx=(x,y)=>[TX+S*x,TY+S*y],L=GEO.levels,NV=L.slice(0,12);
 /* omurga beynin altında dik dursun diye C1 kanal noktası çevresinde hafifçe döndürülür */
 const ROT=${process.env.ROT||7},P0=L[0].canal,ra=ROT*Math.PI/180,R=p=>[P0[0]+(p[0]-P0[0])*Math.cos(ra)-(p[1]-P0[1])*Math.sin(ra),P0[1]+(p[0]-P0[0])*Math.sin(ra)+(p[1]-P0[1])*Math.cos(ra)];
 const keep=new Set(NV.map(l=>l.id));NV.slice(1,-1).forEach((l,j)=>keep.add(\`disc-\${l.id}-\${NV[j+2].id}\`));
 const cn=NV.map(l=>R(l.canal)),z=cn[cn.length-1],y=cn[cn.length-2],tail=[z[0]+(z[0]-y[0])*.7,z[1]+(z[1]-y[1])*.7];
 const stem=[bx(112.4,118),bx(113.4,121.5),bx(115.2,127),bx(116.6,133),bx(117.5,139.6)];
 const cord=smooth([...stem,...cn,tail]);
 const sig=smooth([bx(96,74),bx(100,92),bx(105.5,106),...stem,...cn,tail]);
 const g0=bx(0,118.5)[1],g1=bx(0,129)[1];
 const neck=smooth([bx(116.2,133),bx(117,139),...cn.slice(0,9)]);
 const cz=L.slice(2,8).map(l=>R(l.canal)),x0=Math.min(...cz.map(p=>p[0]))-26,x1=Math.max(...cz.map(p=>p[0]))+44,y0=cz[0][1]-12,y1=cz[cz.length-1][1]+14,k=9,mx=(x0+x1)/2,my=(y0+y1)/2;
 const C=[[52,58],[84,34],[120,34],[152,66],[96,84],[133.6,105.6]].map(p=>bx(p[0],p[1]).map(f1)),net=[[0,1],[1,2],[2,3],[0,4],[1,4],[2,4],[4,3],[4,5],[3,5]];
 const tf=\`translate(\${f1(TX)} \${f1(TY)}) scale(\${S})\`;
 host.innerHTML=\`<svg viewBox="-94 -178 176 402" preserveAspectRatio="xMidYMin meet" xmlns="\${NS}">\`+
  \`<g class="geo" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" transform="rotate(\${ROT} \${P0[0]} \${P0[1]})">\${GEO_SVG}</g>\`+
  \`<defs><linearGradient id="cmg" gradientUnits="userSpaceOnUse" x1="0" y1="\${f1(g0)}" x2="0" y2="\${f1(g1)}"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="cm" maskUnits="userSpaceOnUse" x="-94" y="-178" width="176" height="402"><rect x="-94" y="-178" width="176" height="402" fill="url(#cmg)"/></mask></defs><g mask="url(#cm)"><path class="rcord" d="\${cord}"/></g>\`+
  \`<g class="brain" transform="\${tf}"><path d="\${BRN}"/></g>\`+
  \`<defs><radialGradient id="sgl"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#fff"/><stop offset=".6" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><path id="sigp" d="\${sig}" fill="none" stroke="none"/><g class="sdot"><circle r="4.2" fill="url(#sgl)"/></g>\`+
  \`<g class="ov o-vessel"><path stroke-width="1.5" d="\${neck}"/><g transform="\${tf}">\${VES.map(v=>\`<path stroke-width="\${v[0]}" d="\${v[1]}"/>\`).join('')}</g></g>\`+
  \`<g class="ov o-ar"><path d="M\${f1(x0)} \${f1(y0+k)}V\${f1(y0)}H\${f1(x0+k)}M\${f1(x1-k)} \${f1(y0)}H\${f1(x1)}V\${f1(y0+k)}M\${f1(x1)} \${f1(y1-k)}V\${f1(y1)}H\${f1(x1-k)}M\${f1(x0+k)} \${f1(y1)}H\${f1(x0)}V\${f1(y1-k)}"/><path stroke-dasharray="3 4" d="M\${f1(x0)} \${f1(my)}H\${f1(x1)}M\${f1(mx)} \${f1(y0)}V\${f1(y1)}"/><circle cx="\${f1(mx)}" cy="\${f1(my)}" r="6"/></g>\`+
  \`<g class="ov o-ai">\${net.map(([a,b])=>\`<path d="M\${C[a][0]} \${C[a][1]}L\${C[b][0]} \${C[b][1]}"/>\`).join('')}\${C.map(c=>\`<circle cx="\${c[0]}" cy="\${c[1]}" r="3.2"/>\`).join('')}\${[0,1,2,3].map(()=>\`<g class="adot"><circle r="4.2" fill="url(#sgl)" stroke="none"/></g>\`).join('')}</g></svg>\`;
 const lastId=NV[NV.length-1].id;
 [...host.querySelector('.geo').children].forEach(g=>{if(!keep.has(g.id))g.remove();else{if(g.id===lastId||g.id.endsWith('-'+lastId))g.classList.add('ctx');g.removeAttribute('id');}});
 /* sinir sinyali: tek parlak nokta, 5–10 sn arası rastgele aralıkla beyinden omuriliğe iner */
 if(!still){const sp=host.querySelector('#sigp'),dot=host.querySelector('.sdot'),SL=sp.getTotalLength(),DUR=420;let seen=0,tm=0;
  const fire=()=>{const t0=performance.now();
   const step=now=>{const t=Math.min(1,(now-t0)/DUR),p=sp.getPointAtLength(SL*t);
    dot.setAttribute('transform',\`translate(\${f1(p.x)} \${f1(p.y)})\`);dot.style.opacity=Math.min(1,t*8,(1-t)*6).toFixed(2);
    if(t<1)requestAnimationFrame(step);else{dot.style.opacity=0;tm=setTimeout(fire,5000+Math.random()*5000);}};
   requestAnimationFrame(step);};
  new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!seen){seen=1;tm=setTimeout(fire,700);}}),{threshold:.3}).observe(host);}
 /* yapay zekâ ağı: 4 sinyal noktası bağlantılar üzerinde ~0,3 sn dolaşıp söner, 3–6 sn sonra yinelenir */
 const ad=[...host.querySelectorAll('.adot')],NB=C.map((_,i)=>net.filter(e=>e.includes(i)).map(e=>e[0]===i?e[1]:e[0]));let aiT=0,aiOn=0;
 const aiBurst=()=>{if(!aiOn)return;const HOPS=4,DUR=320,st=C.map((_,i)=>i).sort(()=>Math.random()-.5),t0=performance.now();
  const routes=ad.map((_,k)=>{const r=[st[k]];for(let n=0;n<HOPS;n++){const c=r[r.length-1],o=NB[c].filter(v=>v!==r[r.length-2]);r.push(o[Math.floor(Math.random()*o.length)]);}return r;});
  const step=now=>{const t=Math.min(1,(now-t0)/DUR);
   ad.forEach((d,k)=>{const u=t*HOPS,i=Math.min(HOPS-1,Math.floor(u)),f=u-i,a=C[routes[k][i]],b=C[routes[k][i+1]];
    d.setAttribute('transform',\`translate(\${f1(+a[0]+(b[0]-a[0])*f)} \${f1(+a[1]+(b[1]-a[1])*f)})\`);d.style.opacity=aiOn?Math.min(1,t*10,(1-t)*5).toFixed(2):0;});
   if(t<1&&aiOn)requestAnimationFrame(step);else{ad.forEach(d=>d.style.opacity=0);if(aiOn)aiT=setTimeout(aiBurst,3000+Math.random()*3000);}};
  requestAnimationFrame(step);};
 const aiSet=on=>{if(still||on===aiOn)return;aiOn=on;clearTimeout(aiT);if(on)aiT=setTimeout(aiBurst,250);};
 const cards=[...document.querySelectorAll('#arastirma .card')];
 const setF=i=>{host.dataset.f=i<0?'':cards[i].dataset.f;cards.forEach((c,j)=>c.classList.toggle('on',j===i));aiSet(host.dataset.f==='ai'?1:0);};
 cards.forEach((c,i)=>{c.addEventListener('pointerenter',ev=>{if(ev.pointerType==='mouse')setF(i);});c.addEventListener('pointerleave',ev=>{if(ev.pointerType==='mouse')setF(-1);});});
 if(matchMedia('(hover:none)').matches)addEventListener('scroll',()=>{if(!host.offsetParent)return;const m=innerHeight*.42;let b=-1,bd=1e9;
  cards.forEach((c,i)=>{const r=c.getBoundingClientRect(),d=Math.abs((r.top+r.bottom)/2-m);if(r.bottom>90&&r.top<innerHeight-60&&d<bd){bd=d;b=i;}});setF(b);},{passive:true});
}}

/* ---------- kariyer omurgası ---------- */`);
fs.mkdirSync(require('path').dirname(outRepo),{recursive:true});fs.writeFileSync(outRepo,h);
let a=h.replace(/^<!doctype html>\s*<html[^>]*>\s*<head>\s*/i,'').replace(/<\/head>\s*<body>/i,'').replace(/<\/body>\s*<\/html>\s*$/i,'');
a=a.replace(/<meta charset[^>]*>\s*/,'').replace(/<meta name="viewport"[^>]*>\s*/,'').replace(/<title>[^<]*<\/title>/,'<title>Adıyaman Sitesi Beyin Figürü</title>');
fs.mkdirSync(require('path').dirname(outArt),{recursive:true});fs.writeFileSync(outArt,a);
console.log(h.length,a.length);

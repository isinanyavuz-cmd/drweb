// Omurga SVG'sini bir kez üretir (statik); sayfada çalışma anında geometri hesabı yok.
// Kullanım: node build-spine.js <geo-data.js> > spine.svg
// geo-data.js: designs/onizleme-geometrik/index.html içindeki GEO_VB/GEO_SVG/GEO satırı.
const fs=require('fs'),{chromium}=require('playwright');
const YEARS=['2009','2015','2016','2021','2022','2023','2024','2025','2026','2027'];
(async()=>{
 const data=fs.readFileSync(process.argv[2],'utf8');
 const b=await chromium.launch();const p=await b.newPage();
 await p.setContent('<svg id="s" xmlns="http://www.w3.org/2000/svg" width="1000" height="1000"></svg>');
 const out=await p.evaluate(({data,YEARS})=>{
  eval(data.replace(/^const /,'var '));
  const H=600,LV=[9,10,11,12,13,14,15,16,17,18],CTX=[8,20],f=v=>(+v).toFixed(1);
  const VIS=[];for(let j=CTX[0];j<=CTX[1];j++)VIS.push(j);
  const keep=new Set(VIS.map(j=>GEO.levels[j].id));VIS.slice(0,-1).forEach(j=>keep.add(`disc-${GEO.levels[j].id}-${GEO.levels[j+1].id}`));
  const s=document.getElementById('s');s.innerHTML=`<g class="geo">${GEO_SVG}</g>`;
  const g=s.querySelector('.geo');[...g.children].forEach(e=>{if(!keep.has(e.id))e.remove();});
  const bb=g.getBBox(),k=(H-16)/bb.height,ox=6-bb.x*k,oy=8-bb.y*k,G=q=>[ox+q[0]*k,oy+q[1]*k];
  g.setAttribute('transform',`translate(${f(ox)} ${f(oy)}) scale(${k.toFixed(4)})`);
  // sınıflar: kariyer omurları v0..v9, bağlam omurları ctx
  [...g.children].forEach(e=>{const li=GEO.levels.findIndex(l=>l.id===e.id);
   if(e.classList.contains('disc'))e.setAttribute('class','disc');
   else{const i=LV.indexOf(li);e.setAttribute('class',i<0?'vertebra ctx':'vertebra v v'+i);}
   e.removeAttribute('id');});
  const sr=s.getBoundingClientRect();
  const right=li=>{const el=g.querySelector('.v'+LV.indexOf(li));return el.getBoundingClientRect().right-sr.left;};
  const colX=Math.max(...LV.map(right))+20,W=Math.ceil(colX+40);
  // omurilik: kanal noktalarından geçen düzgün eğri, parçalara bölünmüş
  const cn=VIS.map(j=>GEO.levels[j].canal),a0=cn[0],a1=cn[1],z0=cn[cn.length-1],z1=cn[cn.length-2];
  const P=[[a0[0]-(a1[0]-a0[0])*.6,a0[1]-(a1[1]-a0[1])*.6],...cn,[z0[0]+(z0[0]-z1[0])*.6,z0[1]+(z0[1]-z1[1])*.6]].map(G);
  const seg=i=>{const p0=P[i-1]||P[i],p1=P[i],p2=P[i+1],p3=P[i+2]||p2;return `C${f(p1[0]+(p2[0]-p0[0])/6)} ${f(p1[1]+(p2[1]-p0[1])/6)} ${f(p2[0]-(p3[0]-p1[0])/6)} ${f(p2[1]-(p3[1]-p1[1])/6)} ${f(p2[0])} ${f(p2[1])}`;};
  const M=i=>`M${f(P[i][0])} ${f(P[i][1])}`;
  const full=M(0)+P.slice(0,-1).map((_,i)=>seg(i)).join('');
  // P[1]=T2, P[2]=T3 … P[11]=T12
  const pre=M(0)+seg(0)+seg(1);
  let o=`<path class="cord-bg" d="${full}"/><path class="cord-pre" d="${pre}"/>`;
  for(let j=0;j<9;j++)o+=`<path class="cs c${j}" pathLength="1" d="${M(2+j)+seg(2+j)}"/>`;
  LV.forEach((li,i)=>{const c=G(GEO.levels[li].canal);o+=`<circle class="dot d${i}" cx="${f(c[0])}" cy="${f(c[1])}" r="4"/>`;});
  LV.forEach((li,i)=>{const y=G(GEO.levels[li].c)[1],x1=right(li)+6;
   o+=`<a class="yl y${i}" href="#k${i}"><line x1="${f(x1)}" y1="${f(y)}" x2="${f(colX-6)}" y2="${f(y)}"/><text x="${f(colX)}" y="${f(y)}" dy=".35em">${YEARS[i]}</text></a>`;});
  return {W,H,svg:`<svg class="spine" viewBox="0 0 ${W} ${H}" role="img" aria-label="Kariyer omurgası: 2009'dan 2027'ye on bölüm, her omur bir bölüm">${g.outerHTML.replace(/ xmlns="[^"]*"/,'')}${o}</svg>`};
 },{data,YEARS});
 process.stdout.write(out.svg);await b.close();
})();

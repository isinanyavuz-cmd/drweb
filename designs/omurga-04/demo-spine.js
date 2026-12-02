/* ---------- kariyer omurgası · Omurga 04 (gravür tarama) ----------
   Çizim spine.svg dosyasının kendisi; burada yalnızca yerleştirilir, etiketlenir ve kaydırmaya bağlanır. */
let cur=0,P=0,SPN=null;
const sp=$("spine");
const drawSpine=()=>{
 const W=sp.clientWidth,H=sp.clientHeight;if(!W||!H){SPN=null;return;}
 const vb=SPINE_SVG.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/),VW=+vb[1],VH=+vb[2];
 const full=W>=330,labW=full?Math.min(180,W*.44):56,lx=W-labW,room=lx-24;
 const s=Math.min(H/VH,room/VW),sw=VW*s,sh=VH*s,ox=Math.max(0,(room-sw)/2),oy=(H-sh)/2;
 const inner=SPINE_SVG.replace('<svg class="sp" ',`<svg class="sp" x="${f1(ox)}" y="${f1(oy)}" width="${f1(sw)}" height="${f1(sh)}" style="width:${f1(sw)}px;height:${f1(sh)}px" `);
 sp.innerHTML=`<svg viewBox="0 0 ${W} ${H}" xmlns="${NS}">${inner}<g class="labs"></g></svg>`;
 const q=c=>[...sp.querySelectorAll(c)],vs=q('.sp-v'),labs=sp.querySelector('.labs');
 let t='';
 vs.forEach((g,i)=>{const ax=ox+(+g.dataset.x)*s,ay=oy+(+g.dataset.y)*s;
  t+=`<g class="vl" data-i="${i}"><line class="lead-l" x1="${f1(ax+4)}" y1="${f1(ay)}" x2="${f1(lx-10)}" y2="${f1(ay)}" stroke-width="1" stroke-dasharray="1 3"/>`+
   `<text class="lbl" x="${f1(lx)}" y="${f1(ay+5)}" font-size="14"><tspan class="yy" font-size="14">${CH[i].y}</tspan>${full?`<tspan class="tt" dx="10" font-size="14">${SH[i]}</tspan>`:''}</text></g>`;});
 labs.innerHTML=t;
 const cord=sp.querySelector('#sp-cord');
 SPN={cord,len:cord.getTotalLength(),stops:cord.dataset.stops.split(' ').map(Number),dots:q('#sp-tip,#sp-halo'),roots:q('.sp-root-on'),vs,lbls:q('.lbl'),leads:q('.lead-l')};
 const go=i=>$('b'+(i+1)).scrollIntoView({behavior:still?'auto':'smooth',block:'start'});
 vs.forEach((g,i)=>g.addEventListener('click',()=>go(i)));
 q('.vl').forEach(g=>g.addEventListener('click',()=>go(+g.dataset.i)));
 painted=-1;paint();place();
};
const place=()=>{
 $("mcord").style.transform=`scaleX(${(P/(N-1)).toFixed(4)})`;
 if(!SPN)return;
 const i=Math.min(N-1,Math.floor(P)),fr=P-i,L=i<N-1?SPN.stops[i]+(SPN.stops[i+1]-SPN.stops[i])*fr:SPN.stops[N-1];
 SPN.cord.setAttribute('stroke-dashoffset',(1-L).toFixed(4));
 const pt=SPN.cord.getPointAtLength(Math.max(.01,L*SPN.len));
 SPN.dots.forEach(e=>{e.setAttribute('cx',f1(pt.x));e.setAttribute('cy',f1(pt.y));});
 for(let j=0;j<N;j++)SPN.roots[j].setAttribute('stroke-dashoffset',(1-cl((P-j+.35)*2.2)).toFixed(3));
};
let painted=-1;
const paint=()=>{
 if(painted===cur)return;painted=cur;
 if(SPN){const k=i=>i===cur?' on':i<cur?' done':'';
  SPN.lbls.forEach((t,i)=>t.setAttribute('class','lbl'+k(i)));SPN.leads.forEach((t,i)=>t.setAttribute('class','lead-l'+k(i)));
  SPN.vs.forEach((g,i)=>{g.classList.toggle('is-on',i===cur);g.classList.toggle('is-done',i<cur);});}
 $("yr").textContent=$("yr2").textContent=CH[cur].y;
 $("yrk").textContent=`Bölüm ${pad(cur)} / ${pad(N-1)}`;
 $("yrt").textContent=CH[cur].h;
 $("yrt2").innerHTML=`<small>${pad(cur)} / ${pad(N-1)}</small>${esc(CH[cur].h)}`;
 [...$("segs").children].forEach((l,i)=>l.className=i===cur?'cur':i<cur?'done':'');
 document.querySelectorAll('.ch').forEach((c,i)=>{c.classList.toggle('is-on',i===cur);c.classList.toggle('done',i<cur);});
};
new ResizeObserver(drawSpine).observe(sp);

#!/usr/bin/env python3
"""Build designs/omurga-02/demo.html from the final design (09-hikaye-final),
swapping its canvas-drawn spine for the blueprint spine.svg (inlined)."""
import re, sys
src, svgf, out = sys.argv[1:4]
h = open(src, encoding='utf-8').read()
svg = open(svgf, encoding='utf-8').read().strip()

def sub(old, new, count=1):
    global h
    assert h.count(old) >= 1, old[:60]
    h = h.replace(old, new, count)

# ---- CSS: spine block (from .spine{ … through @keyframes halo) ----
a = h.index('.spine{position:relative;min-height:320px}')
b = h.index('@keyframes halo')
b = h.index('\n', b) + 1
CSS = r'''.spine{position:relative;min-height:320px;
 /* blueprint çizimi: tek renk çizgi + vurgu; sitenin değişkenlerine bağlı */
 --bp-ink:var(--bone-on);--bp-accent:var(--accent);--bp-grid:var(--bone-on);--bp-halo:var(--paper);--bp-grid-o:.06}
.spine svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.spine .vert{cursor:pointer}
.spine .vert:hover{opacity:1}
.splb{position:absolute;inset:0;pointer-events:none;margin:0;padding:0;list-style:none}
.splb li{position:absolute;left:0;top:0;display:flex;align-items:baseline;gap:10px;white-space:nowrap;transform:translateY(-50%);font:500 13.5px/1 var(--sans);color:var(--mute);opacity:.7;transition:color .4s,opacity .4s}
.splb li b{font:500 13px/1 var(--mono);letter-spacing:.02em;font-variant-numeric:tabular-nums}
.splb li.done{color:var(--ink-2);opacity:1}
.splb li.done b{color:var(--bone-on)}
.splb li.on{color:var(--accent);opacity:1}
.splb li.on span{font-weight:600}
.splb.narrow span{display:none}
'''
h = h[:a] + CSS + h[b:]

# ---- markup ----
sub('<div class="spine" id="spine"></div>',
    '<div class="spine" id="spine">\n' + svg + '\n<ol class="splb" id="splb"></ol></div>')

# ---- JS: replace the canvas spine (drawSpine/place/paint) ----
a = h.index('/* ---------- kariyer omurgası: anatomik omurlar')
b = h.index('new ResizeObserver(drawSpine).observe(sp);')
b = h.index('\n', b) + 1
JS = r'''/* ---------- kariyer omurgası: blueprint SVG (spine.svg), omurilik kaydırdıkça dolar ---------- */
const SH=['Tıp eğitimi','Hekim','Uzmanlık eğitimi','AO Spine desteği','Tez ve yurt dışı','Anevrizma serisi','Doktora','Öğretim üyeliği','Çapa Tıp'];
const f1=v=>(+v).toFixed(1),cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
let cur=0,P=0;
const sp=$("spine"),svg=sp.querySelector('svg'),cord=svg.querySelector('#cord'),tip=svg.querySelector('#cord-tip');
const VS=[...svg.querySelectorAll('.vert')],stops=VS.map(g=>+g.dataset.cord);
const clen=cord.getTotalLength();
/* pathLength=1 bazı tarayıcılarda getPointAtLength'i ölçekler; gerçek uzunluğa çevir */
const at=fr=>{const p=cord.getPointAtLength(clen<2?fr:fr*clen);return p;};
const lb=$("splb");
lb.innerHTML=VS.map((_,i)=>`<li><b>${esc(CH[i].y)}</b><span>${esc(SH[i])}</span></li>`).join('');
const LB=[...lb.children];
const layout=()=>{
 const r=sp.getBoundingClientRect();if(!r.width)return;
 let maxR=0;
 VS.forEach((g,i)=>{const a=g.querySelector('.anchor').getBoundingClientRect();const x=a.left-r.left+8;LB[i].style.left=f1(x)+'px';LB[i].style.top=f1(a.top-r.top)+'px';maxR=Math.max(maxR,x);});
 lb.classList.toggle('narrow',r.width-maxR<150);
};
VS.forEach(g=>g.addEventListener('click',()=>$('b'+(+g.dataset.index+1)).scrollIntoView({behavior:still?'auto':'smooth',block:'start'})));
const place=()=>{
 $("mcord").style.transform=`scaleX(${(P/(N-1)).toFixed(4)})`;
 const i=Math.min(N-1,Math.floor(P)),f=P-i,L=i<N-1?stops[i]+(stops[i+1]-stops[i])*f:stops[N-1];
 cord.setAttribute('stroke-dashoffset',(1-L).toFixed(4));
 const pt=at(Math.max(.0005,L));tip.setAttribute('transform',`translate(${f1(pt.x)} ${f1(pt.y)})`);
};
let painted=-1;
const paint=()=>{
 if(painted===cur)return;painted=cur;
 VS.forEach((g,i)=>{g.classList.toggle('is-on',i===cur);g.classList.toggle('is-done',i<cur);});
 LB.forEach((l,i)=>l.className=i===cur?'on':i<cur?'done':'');
 $("yr").textContent=$("yr2").textContent=CH[cur].y;
 $("yrk").textContent=`Bölüm ${pad(cur)} / ${pad(N-1)}`;
 $("yrt").textContent=CH[cur].h;
 $("yrt2").innerHTML=`<small>${pad(cur)} / ${pad(N-1)}</small>${esc(CH[cur].h)}`;
 [...$("segs").children].forEach((l,i)=>l.className=i===cur?'cur':i<cur?'done':'');
 document.querySelectorAll('.ch').forEach((c,i)=>{c.classList.toggle('is-on',i===cur);c.classList.toggle('done',i<cur);});
};
new ResizeObserver(layout).observe(sp);
if(document.fonts)document.fonts.ready.then(layout);
'''
h = h[:a] + JS + h[b:]

# ---- page meta: mark as demo, drop og image that lives in the final folder ----
h = h.replace('<meta property="og:image" content="og-kart.jpg">\n', '')
h = re.sub(r'<title>(.*?)</title>', r'<title>Omurga 02 · Blueprint</title>', h, count=1)
h = h.replace('/* Hikâye v9 · bütünsel cila',
              '/* Omurga 02 · Blueprint demo: 09-hikaye-final sayfası, omurga bölümü spine.svg ile.\n   Hikâye v9 · bütünsel cila', 1)
open(out, 'w', encoding='utf-8').write(h)
print('ok', len(h))

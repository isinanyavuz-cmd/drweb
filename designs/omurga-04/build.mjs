// Omurga 04 · Gravür tarama
// spine.svg ve demo.html dosyalarını üretir:  node designs/omurga-04/build.mjs [final.html]
// Çizim tamamen elle hesaplanan yollardan oluşur; metin ve raster yok.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const f = v => +v.toFixed(2);
const N = 9;

/* ---------- omur yerel geometrisi (ön taraf solda, x sağa arkaya) ---------- */
const BW = 60, BH = 34, CX = 41;
const w = BW / 2, h = BH / 2, r = 5;
const BODY = `M${-w + r} ${-h}Q0 ${-h + 1.6} ${w - r} ${-h}Q${w} ${-h} ${w} ${-h + r}Q${w - 1.6} 0 ${w} ${h - r}Q${w} ${h} ${w - r} ${h}Q0 ${h - 1.6} ${-w + r} ${h}Q${-w} ${h} ${-w} ${h - r}Q${-w + 4} 0 ${-w} ${-h + r}Q${-w} ${-h} ${-w + r} ${-h}Z`;
// pedikül, lamina, eklem çıkıntıları ve dikensi çıkıntı tek bir dış hat
const ARCH = 'M28 -14C36 -15 41 -17 45 -23L49 -29Q53 -31.5 55.5 -27.5L58 -13C67 -11 81 -8 93 -2Q100 1.5 97 8C88 12 73 13.5 63 15.5L59 22Q56 30 50.5 29L46.5 19C45 10 41 -1 36 -3L28 -3Z';

/* ---------- tarama çizgileri (yerel koordinatta, kırpma yoluyla sınırlanır) ---------- */
const lines = [];
// gövde: silindir biçimini izleyen dikey kontur taraması, sağa (gölgeye) doğru sıklaşır
const bodyHatch = (() => {
  const g = ['', '', ''];
  let x = -9;
  while (x < w + 1) {
    const t = (x + 9) / (w + 9);                 // 0 ışık · 1 gölge
    const bow = 1.8 * (x / w);                    // belin kavsini izle
    const y0 = -h + 0.5 - t * 1.2, y1 = h + 0.5;
    g[t < .35 ? 0 : t < .72 ? 1 : 2] += `M${f(x)} ${f(y0)}Q${f(x - bow)} 0 ${f(x)} ${f(y1)}`;
    x += 3.8 - 2.3 * Math.pow(t, 0.8);
  }
  return g;
})();
// gövde: gölge yüzünde çapraz tarama
const bodyCross = (() => {
  let s = '';
  for (let c = -40; c < 60; c += 2.1) s += `M${f(c)} ${-h - 2}L${f(c - 22)} ${h + 2}`;
  return s;
})();
// gövde: alt uç plağın altında yatay gölge kuşağı
const bodyBase = (() => {
  let s = '';
  [h - 1.6, h - 3.4, h - 5.4].forEach((y, i) => { s += `M${f(-w + 6 + i * 7)} ${f(y)}Q0 ${f(y - 1.3)} ${f(w - 2)} ${f(y)}`; });
  return s;
})();
// kemer: iki yönde eğik tarama; ikinci yön yalnız alt yarıda
const archHatch = (() => {
  let s = '';
  for (let c = 0; c < 140; c += 2.9) s += `M${f(c)} -34L${f(c - 40)} 34`;
  return s;
})();
const archCross = (() => {
  let s = '';
  for (let c = -10; c < 130; c += 2.6) s += `M${f(c)} -34L${f(c + 26)} 34`;
  return s;
})();
// enine çıkıntı: elips içinde eğrisel tarama
const tpHatch = (() => {
  let s = '';
  for (let k = 0; k < 5; k++) { const yy = -8 + 1.4 + k * 2.2; s += `M${f(36 + k * .6)} ${f(yy)}Q45 ${f(yy + 1.6)} ${f(54 - k * .6)} ${f(yy)}`; }
  return s;
})();

/* ---------- omurganın gidişi: hafif S eğrisi, omurlar aşağı doğru büyür ---------- */
const sc = i => .8 + .2 * i / (N - 1);
const unit = i => (BH + 12) * sc(i);
const total = Array.from({ length: N }, (_, i) => unit(i)).reduce((a, b) => a + b, 0);
const PADT = 30, PADB = 34, VBH = Math.round(total + PADT + PADB), VBW = 176;
const amp = 11, x0 = 52;
const F = [];
{ let y = PADT; for (let i = 0; i < N; i++) { const u = unit(i); y += u / 2; F.push(y); y += u / 2; } }
const fr = F.map((y, i) => {
  const t = y / VBH, W2 = Math.PI * 1.9;
  const off = Math.sin(t * W2 - .25) * amp, d = Math.cos(t * W2 - .25) * amp * W2 / VBH;
  return { x: x0 + off, y, a: -Math.atan(d), s: sc(i) };
});
const T = (q, x, y) => { const c = Math.cos(q.a), s = Math.sin(q.a); return [q.x + (x * c - y * s) * q.s, q.y + (x * s + y * c) * q.s]; };
const tf = q => `translate(${f(q.x)} ${f(q.y)}) rotate(${f(q.a * 180 / Math.PI)}) scale(${f(q.s)})`;

/* omurilik yolu: Catmull-Rom → kübik Bézier; durakların yay uzunluğu da hesaplanır */
const cp = fr.map(q => T(q, CX, 0));
const pts = [T(fr[0], CX, -(BH / 2 + 18)), ...cp, T(fr[N - 1], CX, BH / 2 + 22)];
let cordD = `M${f(pts[0][0])} ${f(pts[0][1])}`;
const segLen = [];
for (let i = 0; i < pts.length - 1; i++) {
  const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
  const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
  cordD += `C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
  let L = 0, prev = p1;
  for (let k = 1; k <= 64; k++) {
    const t = k / 64, m = 1 - t;
    const p = [m * m * m * p1[0] + 3 * m * m * t * c1[0] + 3 * m * t * t * c2[0] + t * t * t * p2[0], m * m * m * p1[1] + 3 * m * m * t * c1[1] + 3 * m * t * t * c2[1] + t * t * t * p2[1]];
    L += Math.hypot(p[0] - prev[0], p[1] - prev[1]); prev = p;
  }
  segLen.push(L);
}
const cordLen = segLen.reduce((a, b) => a + b, 0);
const stops = cp.map((_, i) => segLen.slice(0, i + 1).reduce((a, b) => a + b, 0) / cordLen);

/* disk: iki omur arasında, lifli halka (anulus) çizgileriyle */
const disc = (A, B, i) => {
  const a = T(A, 0, BH / 2), b = T(B, 0, -BH / 2), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
  const q = { x: mx, y: my, a: (A.a + B.a) / 2, s: (A.s + B.s) / 2 };
  const dh = Math.hypot(b[0] - a[0], b[1] - a[1]) / q.s, hh = dh / 2;
  const out = `M${-w + 3} ${f(-hh)}L${w - 3} ${f(-hh)}Q${w + 1.5} 0 ${w - 3} ${f(hh)}L${-w + 3} ${f(hh)}Q${-w - 2} 0 ${-w + 3} ${f(-hh)}Z`;
  let lam = '';
  [-.42, 0, .42].forEach(k => { const yy = hh * k; lam += `M${-w + 5} ${f(yy)}Q${-6} ${f(yy + hh * .25)} ${w - 6} ${f(yy)}`; });
  let sh = '';
  for (let x = w - 14; x < w; x += 1.6) sh += `M${f(x)} ${f(-hh)}L${f(x + 1.2)} ${f(hh)}`;
  return `<g class="sp-disc" data-index="${i}" transform="${tf(q)}"><path class="sp-disc-out" d="${out}"/><path class="sp-lam" d="${lam}"/><g clip-path="url(#sp-clip-disc-${i})"><path class="sp-lam" d="${sh}"/></g><clipPath id="sp-clip-disc-${i}"><path d="${out}"/></clipPath></g>`;
};

/* ---------- çıktı ---------- */
const STYLE = `
.sp{--_ink:var(--sp-ink,#24352f);--_hatch:var(--sp-hatch,#5f716b);--_paper:var(--sp-paper,#fbfaf7);--_disc:var(--sp-disc,#eef3f0);--_track:var(--sp-track,#cfd6d0);--_done:var(--sp-done,#0c4d43);--_accent:var(--sp-accent,#c0313c)}
@media (prefers-color-scheme:dark){.sp{--_ink:var(--sp-ink,#d3e0db);--_hatch:var(--sp-hatch,#8fa49d);--_paper:var(--sp-paper,#0a1512);--_disc:var(--sp-disc,#10231e);--_track:var(--sp-track,#2a403a);--_done:var(--sp-done,#5fc2a8);--_accent:var(--sp-accent,#ff7a80)}}
.sp-v{color:var(--_hatch);transition:color .5s cubic-bezier(.2,.7,.2,1)}
.sp-v.is-done{color:var(--_done)}
.sp-v.is-on{color:var(--_accent)}
.sp-fill{fill:var(--_paper);stroke:none}
.sp-out{fill:none;stroke:var(--_ink);stroke-width:1.15;stroke-linejoin:round;transition:stroke .5s}
.sp-v.is-on .sp-out{stroke:var(--_accent)}
.sp-h{fill:none;stroke:currentColor;stroke-width:.5;stroke-linecap:round}
.sp-h.l{stroke-width:.38}
.sp-h.b{stroke-width:.62}
.sp-ct{fill:none;stroke:currentColor;stroke-width:.45}
.sp-h.xl{stroke-width:.3;opacity:.85}
.sp-rim{fill:none;stroke:var(--_ink);stroke-width:.55;opacity:.7}
.sp-disc-out{fill:var(--_disc);stroke:var(--_ink);stroke-width:.8}
.sp-lam{fill:none;stroke:var(--_hatch);stroke-width:.35;opacity:.75}
.sp-dura{fill:none;stroke:var(--_ink);stroke-linecap:round}
.sp-dura-in{fill:none;stroke:var(--_paper);stroke-linecap:round}
.sp-root{fill:none;stroke:var(--_hatch);stroke-width:.7;stroke-linecap:round}
.sp-root-on{fill:none;stroke:var(--_accent);stroke-width:1.1;stroke-linecap:round;transition:stroke-dashoffset .4s}
.sp-track{fill:none;stroke:var(--_track);stroke-width:1;stroke-dasharray:1 2.2}
.sp-cord{fill:none;stroke:var(--_accent);stroke-width:2.2;stroke-linecap:round}
.sp-axis{fill:none;stroke:var(--_hatch);stroke-width:.5;stroke-dasharray:7 2 1 2;opacity:.55}
.sp-tick{fill:none;stroke:var(--_ink);stroke-width:.6}
.sp-tip{fill:var(--_accent);stroke:var(--_paper);stroke-width:1.2}
.sp-halo{fill:none;stroke:var(--_accent);stroke-width:1;transform-box:fill-box;transform-origin:center;animation:sp-halo 1.8s ease-out infinite}
@keyframes sp-halo{0%{opacity:.6;transform:scale(.6)}100%{opacity:0;transform:scale(2.6)}}
@media (prefers-reduced-motion:reduce){.sp-halo{animation:none;opacity:0}}`;

const DEFS = `<defs>
<path id="sp-body" d="${BODY}"/>
<path id="sp-arch" d="${ARCH}"/>
<clipPath id="sp-clip-body"><use href="#sp-body"/></clipPath>
<clipPath id="sp-clip-arch"><use href="#sp-arch"/></clipPath>
<clipPath id="sp-clip-shade"><path d="M14 -20H40V20H-40V9Q0 13 14 6Z"/></clipPath>
<clipPath id="sp-clip-archlow"><path d="M30 2C50 4 70 2 104 -2V36H30Z"/></clipPath>
<clipPath id="sp-clip-tp"><ellipse cx="45" cy="-8" rx="9" ry="5.6"/></clipPath>
<g id="sp-vert">
 <ellipse class="sp-fill" cx="45" cy="-8" rx="9" ry="5.6"/>
 <g clip-path="url(#sp-clip-tp)"><path class="sp-h l" d="${tpHatch}"/></g>
 <ellipse class="sp-out" cx="45" cy="-8" rx="9" ry="5.6" style="stroke-width:.75"/>
 <use class="sp-fill" href="#sp-arch"/>
 <g clip-path="url(#sp-clip-arch)"><path class="sp-h l" d="${archHatch}"/><g clip-path="url(#sp-clip-archlow)"><path class="sp-h xl" d="${archCross}"/><use class="sp-ct" href="#sp-arch" transform="translate(5 1.2) scale(.92)"/><use class="sp-ct" href="#sp-arch" transform="translate(9.6 2.4) scale(.85)"/></g></g>
 <path class="sp-rim" d="M50.5 -26L54 -14M53 18L55.5 25M60 -11C70 -8 82 -5 92 0"/>
 <use class="sp-out" href="#sp-arch"/>
 <use class="sp-fill" href="#sp-body"/>
 <g clip-path="url(#sp-clip-body)">
  <path class="sp-h xl" d="${bodyHatch[0]}"/><path class="sp-h" d="${bodyHatch[1]}"/><path class="sp-h b" d="${bodyHatch[2]}"/>
  <g clip-path="url(#sp-clip-shade)"><use class="sp-ct" href="#sp-body" transform="translate(2.4 .3) scale(.88 .84)"/></g>
  <g clip-path="url(#sp-clip-shade)"><path class="sp-h xl" d="${bodyCross}"/></g>
  <path class="sp-h l" d="${bodyBase}"/>
 </g>
 <path class="sp-rim" d="M${-w + 5} ${-h + 2.2}Q0 ${-h + 3.6} ${w - 5} ${-h + 2.2}M${-w + 5} ${h - 2.2}Q0 ${h - 3.6} ${w - 5} ${h - 2.2}"/>
 <use class="sp-out" href="#sp-body"/>
</g>
</defs>`;

const cw = 6.5; // dura kılıfı genişliği
let body = '';
// orta eksen (teknik çizim zinciri) ve dura kılıfı: çift çizgi
body += `<path class="sp-axis" d="${cordD}"/>`;
body += `<path class="sp-dura" d="${cordD}" stroke-width="${cw + 1.6}"/><path class="sp-dura-in" d="${cordD}" stroke-width="${cw}"/>`;
// diskler
for (let i = 0; i < N - 1; i++) body += disc(fr[i], fr[i + 1], i);
// sinir kökleri: her seviyede foramenden öne-aşağı çıkar
const ROOT = `M${CX} 4C${CX - 1} 12 ${CX - 5} 18 ${CX - 12} 24`;
// omurlar
fr.forEach((q, i) => {
  const lab = T(q, 101, 4);
  body += `<g class="sp-v" id="sp-v${i + 1}" data-index="${i}" data-x="${f(lab[0])}" data-y="${f(lab[1])}" transform="${tf(q)}">` +
    `<path class="sp-root" d="${ROOT}"/><path class="sp-root-on" d="${ROOT}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1"/>` +
    `<use href="#sp-vert"/><path class="sp-tick" d="M99 4h5"/></g>`;
});
// izlek ve omurilik çizgisi (kaydırma ile ilerler)
body += `<path class="sp-track" d="${cordD}"/>`;
body += `<path class="sp-cord" id="sp-cord" d="${cordD}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1" data-stops="${stops.map(s => s.toFixed(4)).join(' ')}"/>`;
const p0 = pts[0];
body += `<circle class="sp-halo" id="sp-halo" cx="${f(p0[0])}" cy="${f(p0[1])}" r="3.4"/><circle class="sp-tip" id="sp-tip" cx="${f(p0[0])}" cy="${f(p0[1])}" r="2.6"/>`;

const svg = `<svg class="sp" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${VBW} ${VBH}" role="img" aria-labelledby="sp-title">
<title id="sp-title">Omurganın yandan gravür çizimi: dokuz omur, aralarında diskler ve omurilik</title>
<style>${STYLE}
</style>
${DEFS}
${body}
</svg>
`;
writeFileSync(join(here, 'spine.svg'), svg);
console.log('spine.svg', svg.length, 'bytes, viewBox', VBW, VBH);

/* ---------- demo: final sürümün omurga bölümüne yerleştir ---------- */
const src = process.argv[2];
if (src) {
  let html = readFileSync(src, 'utf8');
  const tpl = readFileSync(join(here, 'demo-spine.js'), 'utf8');
  const a = html.indexOf('let cur=0,P=0,SPN=null;');
  const b = html.indexOf('/* ---------- bel omurgası yakın plan ---------- */');
  if (a < 0 || b < 0) throw new Error('omurga bloğu bulunamadı');
  const inline = svg.replace(/<title[^>]*>.*?<\/title>\n/, '').replace(/`/g, '\\`');
  html = html.slice(0, a) + 'const SPINE_SVG=`' + inline + '`;\n' + tpl + '\n' + html.slice(b);
  html = html.replace('</style>', readFileSync(join(here, 'demo-spine.css'), 'utf8') + '\n</style>');
  html = html.replace(/<title>.*?<\/title>/, '<title>Omurga 04 · Gravür</title>');
  html = html.replace('<meta property="og:image" content="og-kart.jpg">\n', '');
  writeFileSync(join(here, 'demo.html'), html);
  console.log('demo.html', html.length, 'bytes');
}

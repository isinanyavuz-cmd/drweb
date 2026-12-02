#!/usr/bin/env python3
"""Generate designs/omurga-02/spine.svg : blueprint / technical-drawing career spine.
Lateral view, anterior left. 9 vertebrae (<g class="vert" id="v1..v9" data-index>),
separate cord path (#cord, pathLength=1, stroke-dasharray). No text, no raster."""
import math, sys

N = 9
W, H = 620, 960
BW, BH, CX = 60, 34, 41          # body width/height, canal centre (local units)
K = 2.0                          # local -> viewBox scale (bottom vertebra)
X0 = 128                         # spine axis x
Y0 = 104                         # first unit top
AMP = 13                         # S-curve amplitude (viewBox units)
DIMX = 34                        # dimension chain x
LX = 372                         # label anchor x

f1 = lambda v: f"{v:.1f}".rstrip('0').rstrip('.') if abs(v - round(v)) > 1e-9 else str(int(round(v)))
def f2(v):
    s = f"{v:.2f}".rstrip('0').rstrip('.')
    return "0" if s in ("-0", "") else s

sc = lambda i: .8 + .2 * i / (N - 1)
unit = lambda i: (BH + 12) * sc(i) * K
total = sum(unit(i) for i in range(N))

# frames along a gentle S curve (lordosis)
F = []
y = Y0
for i in range(N):
    u = unit(i); y += u / 2
    t = (y - Y0) / total
    w = math.pi * 1.55
    off = math.sin(t * w - .35) * AMP
    d = math.cos(t * w - .35) * AMP * w / total
    F.append(dict(x=X0 + off, y=y, a=-math.atan(d), s=sc(i) * K))
    y += u / 2
Y_END = y

def T(f, x, yy):
    c, s = math.cos(f['a']), math.sin(f['a'])
    return (f['x'] + (x * c - yy * s) * f['s'], f['y'] + (x * s + yy * c) * f['s'])

def tf(f):
    return f"translate({f2(f['x'])} {f2(f['y'])}) rotate({f2(math.degrees(f['a']))}) scale({f2(f['s'])})"

# ---- local shapes (from the final design's anatomy, redrawn as line work) ----
def body_path():
    w, h, r = BW / 2, BH / 2, 4.5
    return (f"M{-w+r} {-h}Q0 {-h+1.6} {w-r} {-h}Q{w} {-h} {w} {-h+r}Q{w-1.6} 0 {w} {h-r}"
            f"Q{w} {h} {w-r} {h}Q0 {h-1.6} {-w+r} {h}Q{-w} {h} {-w} {h-r}Q{-w+3.5} 0 {-w} {-h+r}Q{-w} {-h} {-w+r} {-h}Z")
BODY = body_path()
ARCH = ("M30 -14C36 -15 41 -17 45 -23L49 -29Q53 -31.5 55.5 -27.5L58 -13C67 -11 81 -8 93 -2"
        "Q100 1.5 97 8C88 12 73 13.5 63 15.5L59 22Q56 30 50.5 29L46.5 19C45 10 41 -1 36 -3L30 -3")
# endplate rims, cortical inner contour, pedicle hidden, transverse process (hidden, behind)
RIMS = (f"M{-BW/2+4} {-BH/2+3}Q0 {-BH/2+4.4} {BW/2-4} {-BH/2+3}"
        f"M{-BW/2+4} {BH/2-3}Q0 {BH/2-4.4} {BW/2-4} {BH/2-3}")
PEDICLE_H = "M30 -9.5C36 -10 39 -9 41 -6M30 -4.5C34 -4.2 37 -3.6 39 -2"
TRANS_H = "M47 -6.5C55 -9.5 66 -9 70 -5.5Q72 -2 66 -.5C58 1 51 .5 47 -1"
FACET = "M49 -29L51.5 -21M53 20L55.5 27"
CENTRE = f"M-4 0H4M0 -4V4"                       # centre mark
CL_H = f"M{-BW/2-7} 0H{BW/2+5}"                  # horizontal centre line through body

def disc(A, B):
    a, b = T(A, 0, BH / 2), T(B, 0, -BH / 2)
    mx, my = (a[0] + b[0]) / 2, (a[1] + b[1]) / 2
    ang, s = (A['a'] + B['a']) / 2, (A['s'] + B['s']) / 2
    h = math.hypot(b[0] - a[0], b[1] - a[1]) / s
    fr = dict(x=mx, y=my, a=ang, s=s)
    d = (f"M{f2(-BW/2+3)} {f2(-h/2)}L{f2(BW/2-3)} {f2(-h/2)}Q{f2(BW/2+1.8)} 0 {f2(BW/2-3)} {f2(h/2)}"
         f"L{f2(-BW/2+3)} {f2(h/2)}Q{f2(-BW/2-2.4)} 0 {f2(-BW/2+3)} {f2(-h/2)}Z")
    return fr, h, d

def arrow(x, y, dirn, size=5.2):
    """filled arrowhead with tip at (x,y) pointing dirn (+1 down / -1 up)"""
    b = y - dirn * size
    return f"M{f2(x)} {f2(y)}L{f2(x-1.7)} {f2(b)}L{f2(x+1.7)} {f2(b)}Z"

def harrow(x, y, dirn, size=5.2):
    b = x - dirn * size
    return f"M{f2(x)} {f2(y)}L{f2(b)} {f2(y-1.7)}L{f2(b)} {f2(y+1.7)}Z"

# ---- cord: offset curve through canal centres, densely sampled ----
def frame_at(yy):
    """interpolated frame for arbitrary y (for the smooth cord)"""
    t = (yy - Y0) / total
    w = math.pi * 1.55
    off = math.sin(t * w - .35) * AMP
    d = math.cos(t * w - .35) * AMP * w / total
    # scale interpolated from unit index
    idx = min(N - 1, max(0, t * N - .5))
    s = sc(idx) * K
    return dict(x=X0 + off, y=yy, a=-math.atan(d), s=s)

cord_pts = []
ytop, ybot = Y0 - 46, Y_END + 40
M = 120
for j in range(M + 1):
    yy = ytop + (ybot - ytop) * j / M
    cord_pts.append(T(frame_at(yy), CX, 0))

def smooth(pts):
    d = f"M{f2(pts[0][0])} {f2(pts[0][1])}"
    for i in range(len(pts) - 1):
        p0 = pts[i - 1] if i else pts[i]; p1 = pts[i]; p2 = pts[i + 1]
        p3 = pts[i + 2] if i + 2 < len(pts) else p2
        d += (f"C{f2(p1[0]+(p2[0]-p0[0])/6)} {f2(p1[1]+(p2[1]-p0[1])/6)} "
              f"{f2(p2[0]-(p3[0]-p1[0])/6)} {f2(p2[1]-(p3[1]-p1[1])/6)} {f2(p2[0])} {f2(p2[1])}")
    return d

# use every 4th point for a light path, arc length from dense samples
cp = cord_pts[::4]
if cp[-1] != cord_pts[-1]: cp.append(cord_pts[-1])
CORD = smooth(cp)
cum = [0.0]
for i in range(1, len(cord_pts)):
    cum.append(cum[-1] + math.dist(cord_pts[i - 1], cord_pts[i]))
L = cum[-1]
def frac_at(p):
    best = min(range(len(cord_pts)), key=lambda k: math.dist(cord_pts[k], p))
    return cum[best] / L

# canal walls (hidden lines): offset ±canal half width
def offset_curve(dx):
    pts = []
    for j in range(M + 1):
        yy = ytop + 10 + (ybot - 10 - ytop - 10) * j / M
        f = frame_at(yy)
        pts.append(T(f, CX + dx, 0))
    return smooth(pts[::4] + ([pts[-1]] if M % 4 else []))

out = []
P = out.append
P(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" class="bp-spine" '
  f'preserveAspectRatio="xMinYMid meet" role="img" aria-labelledby="bp-t">')
P('<!-- Omurga 02 · Blueprint. Yan görünüm, önü solda. Metin ve raster yok.\n'
  '  Renk değişkenleri (başlarında iki tire): bp-ink (çizgi), bp-accent (omurilik/etkin omur), bp-grid, bp-grid-o, bp-halo, bp-idle-o.\n'
  '  Omurlar: g.vert#v1..#v9[data-index][data-cord]; .is-on / .is-done sınıfları durum verir.\n'
  '  data-cord: omurun omurilik üzerindeki konumu (0-1). Etiket için her omurda circle.anchor var.\n'
  '  Omurilik: path#cord pathLength=1, stroke-dasharray="1 2"; ilerleme p için stroke-dashoffset = 1-p.\n'
  '  Uç: g#cord-tip, transform ile taşınır. -->')
P('<title id="bp-t">Kariyer omurgası, teknik çizim: dokuz omur ve omurilik</title>')
P('''<style>
.bp-spine{--_ink:var(--bp-ink,#0c4d43);--_acc:var(--bp-accent,#c0313c);--_grid:var(--bp-grid,var(--_ink));--_halo:var(--bp-halo,transparent);overflow:visible}
.bp-spine *{vector-effect:non-scaling-stroke}
.bp-spine .grid{stroke:var(--_grid);stroke-width:.5;opacity:var(--bp-grid-o,.07);fill:none}
.bp-spine .grid .maj{stroke-width:1}
.bp-spine .o{fill:none;stroke:var(--_ink);stroke-width:var(--bp-w-o,1.35);stroke-linejoin:round;stroke-linecap:round}
.bp-spine .t{fill:none;stroke:var(--_ink);stroke-width:var(--bp-w-t,.6);stroke-linecap:round}
.bp-spine .hd{fill:none;stroke:var(--_ink);stroke-width:.75;stroke-dasharray:4 2.5}
.bp-spine .c{fill:none;stroke:var(--_ink);stroke-width:.6;stroke-dasharray:14 3 2 3}
.bp-spine .x{fill:url(#bp-hatch)}
.bp-spine .ah{fill:var(--_ink);stroke:none}
.bp-spine .pt{fill:var(--_ink);stroke:none}
.bp-spine .faint{opacity:.55}
.bp-spine .vert{opacity:var(--bp-idle-o,.5);transition:opacity .45s}
.bp-spine .vert .o,.bp-spine .vert .t,.bp-spine .vert .hd,.bp-spine .vert .c{transition:stroke .35s}
.bp-spine .vert .ah,.bp-spine .vert .pt{transition:fill .35s}
.bp-spine .vert .hl{fill:var(--_acc);opacity:0;transition:opacity .35s}
.bp-spine .vert.is-done{opacity:1}
.bp-spine .vert.is-on{opacity:1}
.bp-spine .vert.is-on .o,.bp-spine .vert.is-on .t,.bp-spine .vert.is-on .hd,.bp-spine .vert.is-on .c{stroke:var(--_acc)}
.bp-spine .vert.is-on .ah,.bp-spine .vert.is-on .pt{fill:var(--_acc)}
.bp-spine .vert.is-on .hl{opacity:.08}
.bp-spine .vert.is-on .x{fill:url(#bp-hatch-acc)}
.bp-spine .cord-track{fill:none;stroke:var(--_ink);stroke-width:.75;stroke-dasharray:4 2.5;opacity:.6}
.bp-spine #cord{vector-effect:none;fill:none;stroke:var(--_acc);stroke-width:var(--bp-w-cord,3.6);stroke-linecap:round}
.bp-spine .tip .ring{fill:none;stroke:var(--_acc);stroke-width:.9}
.bp-spine .tip .hair{stroke:var(--_acc);stroke-width:.75}
.bp-spine .tip .dot{fill:var(--_acc);stroke:var(--_halo);stroke-width:2}
.bp-spine .tip .pulse{fill:none;stroke:var(--_acc);stroke-width:1;transform-box:fill-box;transform-origin:center;animation:bp-pulse 2s ease-out infinite}
@keyframes bp-pulse{0%{opacity:.6;transform:scale(.5)}100%{opacity:0;transform:scale(2.2)}}
@media (prefers-reduced-motion:reduce){.bp-spine .tip .pulse{animation:none;opacity:0}.bp-spine .vert,.bp-spine .vert *{transition:none}}
</style>''')
P('<defs>'
  '<pattern id="bp-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">'
  '<path d="M0 0V6" stroke="var(--bp-ink,#0c4d43)" stroke-width=".5" opacity=".55"/></pattern>'
  '<pattern id="bp-hatch-acc" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">'
  '<path d="M0 0V6" stroke="var(--bp-accent,#c0313c)" stroke-width=".5" opacity=".7"/></pattern>'
  '</defs>')

# grid
g = ['<g class="grid" aria-hidden="true">']
for x in range(0, W + 1, 24):
    g.append(f'<path d="M{x} 0V{H}"{" class=\"maj\"" if x % 120 == 0 else ""}/>')
for yy in range(0, H + 1, 24):
    g.append(f'<path d="M0 {yy}H{W}"{" class=\"maj\"" if yy % 120 == 0 else ""}/>')
g.append('</g>')
P(''.join(g))

# frame: corner registration marks + border ticks
fr = ['<g class="frame" aria-hidden="true">']
m, k = 8, 22
for (cx, cy, sx, sy) in [(m, m, 1, 1), (W - m, m, -1, 1), (m, H - m, 1, -1), (W - m, H - m, -1, -1)]:
    fr.append(f'<path class="t" d="M{cx} {cy + sy*k}V{cy}H{cx + sx*k}"/>')
for yy in range(48, H - 40, 48):
    fr.append(f'<path class="t faint" d="M{m} {yy}h5M{W-m} {yy}h-5"/>')
for x in range(48, W - 40, 48):
    fr.append(f'<path class="t faint" d="M{x} {m}v5M{x} {H-m}v-5"/>')
fr.append('</g>')
P(''.join(fr))

# axis centre line through body centres (global)
axis = [(f['x'], f['y']) for f in F]
axis = [T(F[0], 0, -BH / 2 - 30)] + axis + [T(F[-1], 0, BH / 2 + 30)]
P(f'<path class="c axis" d="{smooth(axis)}" aria-hidden="true"/>')

# discs (static)
dg = ['<g class="discs" aria-hidden="true">']
for i in range(N - 1):
    fr_, h, d = disc(F[i], F[i + 1])
    dg.append(f'<g transform="{tf(fr_)}"><path class="t" d="{d}"/>'
              f'<ellipse class="hd" cx="3" cy="0" rx="{f2(BW*.2)}" ry="{f2(h*.28)}"/></g>')
dg.append('</g>')
P(''.join(dg))

# canal walls + cord track (hidden lines)
P(f'<g class="canal" aria-hidden="true"><path class="hd faint" d="{offset_curve(-6.5)}"/>'
  f'<path class="hd faint" d="{offset_curve(6.5)}"/></g>')

# vertebrae
stops = []
dimtops = [T(f, -BW / 2, -BH / 2) for f in F]
dimbot = T(F[-1], -BW / 2, BH / 2)
for i, f in enumerate(F):
    canal = T(f, CX, 0)
    fc = frac_at(canal); stops.append(fc)
    spx = T(f, 99, 5)
    top = dimtops[i]
    nxt = dimtops[i + 1] if i < N - 1 else dimbot
    yA, yB = top[1], nxt[1]
    gp = [f'<g class="vert" id="v{i+1}" data-index="{i}" data-cord="{fc:.4f}">']
    # local drawing
    gp.append(f'<g transform="{tf(f)}">'
              f'<path class="hl" d="{BODY} {ARCH}Z"/>'
              f'<path class="x" d="{BODY}"/>'
              f'<path class="hd" d="{TRANS_H}"/>'
              f'<path class="o" d="{ARCH}"/>'
              f'<path class="o" d="{BODY}"/>'
              f'<path class="t" d="{RIMS} {FACET}"/>'
              f'<path class="hd" d="{PEDICLE_H}"/>'
              f'<path class="t" d="{CENTRE}"/>'
              f'<path class="c" d="{CL_H}"/>'
              '</g>')
    # dimension: extension line from anterior-top corner, dim line with arrows
    gp.append(f'<path class="t faint" d="M{f2(top[0]-4)} {f2(top[1])}H{DIMX-6}"/>')
    if i == N - 1:
        gp.append(f'<path class="t faint" d="M{f2(nxt[0]-4)} {f2(nxt[1])}H{DIMX-6}"/>')
    gp.append(f'<path class="t" d="M{DIMX} {f2(yA+1)}V{f2(yB-1)}"/>'
              f'<path class="ah" d="{arrow(DIMX, yA, -1)} {arrow(DIMX, yB, 1)}"/>')
    # leader to label anchor: dot at spinous tip, oblique then horizontal shelf
    kx = LX - 30
    gp.append(f'<circle class="pt" cx="{f2(spx[0])}" cy="{f2(spx[1])}" r="1.8"/>'
              f'<path class="t" d="M{f2(spx[0])} {f2(spx[1])}L{f2(kx)} {f2(f["y"])}H{LX-4}"/>'
              f'<path class="ah" d="{harrow(LX, f["y"], 1, 4.6)}"/>'
              f'<circle class="anchor" cx="{LX}" cy="{f2(f["y"])}" r="0" fill="none"/>')
    gp.append('</g>')
    P(''.join(gp))

# detail callout around L4-L5 analogue (disc between v8 and v9): dash-dot circle + leader
fr_, h, _ = disc(F[7], F[8])
dc = T(fr_, 6, 0)
r = 46
P(f'<g class="detail" aria-hidden="true"><circle class="c" cx="{f2(dc[0])}" cy="{f2(dc[1])}" r="{r}"/>'
  f'<path class="t faint" d="M{f2(dc[0]-r*.71)} {f2(dc[1]+r*.71)}l-22 22h-14"/></g>')

# section-plane marker A–A at vertebra 5 level (thick ends, arrows pointing up)
f5 = F[4]
ya = f5['y']
xl, xr = DIMX + 18, LX - 44
P(f'<g class="section" aria-hidden="true">'
  f'<path class="c faint" d="M{xl} {f2(ya)}H{xr}"/>'
  f'<path class="o" d="M{xl} {f2(ya)}h14M{xr} {f2(ya)}h-14"/>'
  f'<path class="t" d="M{xl+4} {f2(ya)}v-14M{xr-4} {f2(ya)}v-14"/>'
  f'<path class="ah" d="M{xl+4} {f2(ya-20)}l-1.8 6h3.6zM{xr-4} {f2(ya-20)}l-1.8 6h3.6z"/>'
  '</g>')

# scale bar bottom
sy = H - 46
sx0 = 60
seg = 24
sb = [f'<g class="scale" aria-hidden="true"><path class="t" d="M{sx0} {sy}H{sx0+seg*5}"/>']
for j in range(6):
    sb.append(f'<path class="t" d="M{sx0+seg*j} {sy-(6 if j%5==0 else 3.5)}v{(12 if j%5==0 else 7)}"/>')
for j in range(0, 5, 2):
    sb.append(f'<rect class="pt faint" x="{sx0+seg*j}" y="{sy-1.6}" width="{seg}" height="3.2"/>')
sb.append('</g>')
P(''.join(sb))

# cord: track (hidden), progress (solid, dasharray), tip reticle
cs = T(frame_at(ytop), CX, 0)
P(f'<path class="cord-track" d="{CORD}" aria-hidden="true"/>')
P(f'<path id="cord" d="{CORD}" pathLength="1" stroke-dasharray="1 2" stroke-dashoffset="1" aria-hidden="true"/>')
P(f'<g class="tip" id="cord-tip" transform="translate({f2(cord_pts[0][0])} {f2(cord_pts[0][1])})" aria-hidden="true">'
  '<circle class="pulse" r="7"/><circle class="ring" r="9"/>'
  '<path class="hair" d="M-15 0h-0M-15 0H-11M11 0H15M0 -15V-11M0 11V15"/>'
  '<circle class="dot" r="3.4"/></g>')
P('</svg>')

open(sys.argv[1], 'w').write('\n'.join(out) + '\n')
print('stops', [round(s, 3) for s in stops], 'len', round(L, 1), 'yend', round(Y_END, 1))

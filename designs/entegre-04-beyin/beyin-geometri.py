import json, re, sys
import numpy as np
from shapely.geometry import Polygon, LineString, MultiPolygon
from shapely.ops import unary_union
from shapely import affinity

def cr(pts, closed=True, n=24):
    P=np.array(pts,float); out=[]; N=len(P)
    rng=range(N) if closed else range(N-1)
    for i in rng:
        if closed: p0,p1,p2,p3=P[(i-1)%N],P[i],P[(i+1)%N],P[(i+2)%N]
        else: p0,p1,p2,p3=P[max(i-1,0)],P[i],P[i+1],P[min(i+2,N-1)]
        for t in np.linspace(0,1,n,endpoint=False):
            out.append(0.5*((2*p1)+(-p0+p2)*t+(2*p0-5*p1+4*p2-p3)*t*t+(-p0+3*p1-3*p2+p3)*t**3))
    if not closed: out.append(P[-1])
    return [tuple(p) for p in out]

G=3.4   # parçalar arası boşluk
R=5.0   # köşe yuvarlama
def rnd(p,r=R,r2=2.0):
    p=p.buffer(-r,resolution=24).buffer(r,resolution=24)
    p=p.buffer(r2,resolution=24).buffer(-r2,resolution=24)
    if isinstance(p,MultiPolygon): p=max(p.geoms,key=lambda g:g.area)
    return p

cerebrum=Polygon(cr([(8,80),(11,58),(24,36),(46,18),(74,8),(104,5),(134,9),(160,21),(179,40),(189,62),(190,82),(182,98),(166,106),(148,108),(130,116),(108,124),(84,125),(64,119),(52,108),(50,98),(40,95),(24,94),(12,90)]))
sylvian=LineString(cr([(36,106),(60,96),(92,86),(122,76),(146,76),(172,84)],closed=False))
central=LineString(cr([(118,-6),(112,20),(104,48),(100,70),(94,88)],closed=False))
po=LineString(cr([(172,10),(166,40),(160,70),(158,96),(152,120)],closed=False))
from shapely.ops import substring
def trim(l,other):
    p=l.intersection(other)
    if p.is_empty: return l
    if p.geom_type!='Point': p=list(p.geoms)[0]
    return substring(l,0,l.project(p))
central=trim(central,sylvian); sylvian=trim(sylvian,po)
cuts=unary_union([l.buffer(G/2,resolution=16) for l in (sylvian,central,po)])
parts=list(cerebrum.difference(cuts).geoms)
def name(p):
    c=p.centroid
    if c.x>162: return 'oksipital'
    if c.y>90: return 'temporal'
    return 'frontal' if c.x<95 else 'parietal'
lobes={name(p):rnd(p) for p in parts if p.area>200}
stem=Polygon(cr([(98,100),(94,118),(92,130),(96,141),(104,150),(108,158),(110,168),(122,168),(122,156),(123,142),(124,126),(122,100)]))
stem=rnd(stem.difference(cerebrum.buffer(G,resolution=24)),3.5)
cbl=Polygon(cr([(120,112),(140,102),(166,100),(184,108),(190,122),(182,138),(164,148),(144,149),(130,142),(122,128)]))
cbl=rnd(cbl.difference(cerebrum.buffer(G,resolution=24)).difference(stem.buffer(G,resolution=24)),4.5)
lobes['beyincik']=cbl; lobes['beyinsapi']=stem
# beyincik yaprakları: paralel yaylar
from shapely.ops import linemerge
def clip(line,poly,inset):
    seg=line.intersection(poly.buffer(-inset,resolution=16))
    if seg.is_empty: return None
    if seg.geom_type=='MultiLineString':
        seg=linemerge(seg)
        if seg.geom_type=='MultiLineString': seg=max(seg.geoms,key=lambda g:g.length)
    return seg
fol=[]
for dy in (0,9,18):
    l=LineString(cr([(118,112+dy),(140,117+dy),(165,118+dy),(196,110+dy)],closed=False))
    c=clip(l,cbl,4.2)
    if c is not None and c.length>10: fol.append(c)
sul=[]
for lobe,pts in [('frontal',[(100,8),(94,32),(87,56),(83,76)]),('frontal',[(28,48),(50,37),(76,34)]),('frontal',[(28,74),(50,66),(74,66)]),
                 ('parietal',[(133,10),(127,32),(120,52),(116,68)]),('parietal',[(134,42),(148,46),(160,58)]),
                 ('temporal',[(60,112),(88,104),(116,96),(146,94)]),('oksipital',[(173,50),(179,66),(177,84)])]:
    c=clip(LineString(cr(pts,closed=False)),lobes[lobe],6.0)
    if c is not None: sul.append(c)

S=float(sys.argv[1]) if len(sys.argv)>1 else 0.9
ax,ay=116,168   # beyin sapı alt ucu
tx,ty=13.6,-25.0
def tr(g): return affinity.translate(affinity.scale(g,S,S,origin=(ax,ay)),tx-ax,ty-ay)
def d(g,close=True):
    g=tr(g).simplify(0.06)
    c=list(g.exterior.coords)[:-1] if close else list(g.coords)
    s='M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in c)
    return s+('Z' if close else '')
out={k:d(v) for k,v in lobes.items()}
out['fol']=[d(f,False) for f in fol]
out['sul']=[d(f,False) for f in sul]
b=tr(unary_union(list(lobes.values()))).bounds
out['cent']=[[round(tr(lobes[k]).centroid.x,1),round(tr(lobes[k]).centroid.y,1)] for k in ('frontal','parietal','oksipital','temporal','beyincik')]
out['bounds']=[round(v,1) for v in b]
out['stemEnd']=[tx,ty]
json.dump(out,open('brain.json','w'))
print({k:len(v) for k,v in out.items() if isinstance(v,str)}, out['bounds'])

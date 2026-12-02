import numpy as np, sys, json
from PIL import Image, ImageFilter
from skimage.morphology import skeletonize, remove_small_objects, binary_closing, disk
from skimage.filters import threshold_local
from scipy import ndimage as ndi
K=6
src=sys.argv[1]; off=float(sys.argv[2]) if len(sys.argv)>2 else 14
im=Image.open(src).convert('L'); W,H=im.size
big=im.resize((W*K,H*K),Image.BICUBIC).filter(ImageFilter.GaussianBlur(K*0.3))
a=np.array(big).astype(float)
loc=threshold_local(a,block_size=K*9|1,method='gaussian',offset=off)
bw=(a<loc)&(a<235)
bw=binary_closing(bw,disk(2))
bw=remove_small_objects(bw,K*K*6)
sk=skeletonize(bw)
Image.fromarray((~bw*255).astype(np.uint8)).save('bw.png')
# iskelet -> çizgi zincirleri
ys,xs=np.nonzero(sk); pts=set(zip(xs.tolist(),ys.tolist()))
N8=[(-1,-1),(0,-1),(1,-1),(-1,0),(1,0),(-1,1),(0,1),(1,1)]
nb=lambda p:[(p[0]+dx,p[1]+dy) for dx,dy in N8 if (p[0]+dx,p[1]+dy) in pts]
deg={p:len(nb(p)) for p in pts}
nodes={p for p in pts if deg[p]!=2}
seen=set(); chains=[]
def walk(a,b):
    ch=[a,b]; seen.add((a,b)); seen.add((b,a))
    prev,cur=a,b
    while cur not in nodes:
        nx=[q for q in nb(cur) if q!=prev]
        nx=[q for q in nx if (cur,q) not in seen]
        if not nx: break
        q=nx[0]; seen.add((cur,q)); seen.add((q,cur)); ch.append(q); prev,cur=cur,q
    return ch
for n in nodes:
    for q in nb(n):
        if (n,q) not in seen: chains.append(walk(n,q))
left=[p for p in pts if p not in nodes and all((p,q) not in seen for q in nb(p))]
while left:
    p=left[0]; q=nb(p)
    if not q: left.pop(0); continue
    ch=walk(p,q[0]); 
    for q2 in nb(p):
        if (p,q2) not in seen:
            ch=walk(p,q2)[::-1][:-1]+ch
    chains.append(ch); s=set(ch); left=[x for x in left if x not in s]
def rdp(P,eps):
    if len(P)<3: return P
    a,b=np.array(P[0],float),np.array(P[-1],float); ab=b-a; L=np.hypot(*ab)
    A=np.array(P,float)
    d=np.abs(ab[0]*(A[:,1]-a[1])-ab[1]*(A[:,0]-a[0]))/L if L>0 else np.hypot(A[:,0]-a[0],A[:,1]-a[1])
    i=int(d.argmax())
    if d[i]>eps: return rdp(P[:i+1],eps)[:-1]+rdp(P[i:],eps)
    return [P[0],P[-1]]
def smooth(P):
    P=[(x/K,y/K) for x,y in P]
    if len(P)<3: return 'M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in P)
    d=f'M{P[0][0]:.1f} {P[0][1]:.1f}'
    for i in range(len(P)-1):
        p0=P[i-1] if i>0 else P[i]; p1=P[i]; p2=P[i+1]; p3=P[i+2] if i+2<len(P) else p2
        d+=f'C{p1[0]+(p2[0]-p0[0])/6:.1f} {p1[1]+(p2[1]-p0[1])/6:.1f} {p2[0]-(p3[0]-p1[0])/6:.1f} {p2[1]-(p3[1]-p1[1])/6:.1f} {p2[0]:.1f} {p2[1]:.1f}'
    return d
minlen=K*2.2
out=[]
for ch in chains:
    L=sum(np.hypot(ch[i+1][0]-ch[i][0],ch[i+1][1]-ch[i][1]) for i in range(len(ch)-1))
    ends=(deg.get(ch[0],0)==1)+(deg.get(ch[-1],0)==1)
    if L<minlen and ends>=1: continue   # kısa çıkıntıları at
    out.append(smooth(rdp(ch,K*0.22)))
d=''.join(out)
json.dump({'d':d,'w':W,'h':H},open('skel.json','w'))
open('skel.html','w').write(f'<body style="margin:0;background:#efebe1"><svg viewBox="0 0 {W} {H}" width="{W*5}" height="{H*5}"><path d="{d}" fill="none" stroke="#0b2545" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/></svg><svg viewBox="0 0 {W} {H}" width="{int(W*.9)}" height="{int(H*.9)}"><path d="{d}" fill="none" stroke="#8a7f68" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg></body>')
print(len(d),len(out))

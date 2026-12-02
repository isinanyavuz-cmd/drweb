import numpy as np, potrace, sys, json
from PIL import Image, ImageFilter
from skimage.morphology import remove_small_objects
K=8; thr=float(sys.argv[1]) if len(sys.argv)>1 else 38
im=Image.open('brain2.png').convert('RGB'); W,H=im.size
big=im.resize((W*K,H*K),Image.BICUBIC).filter(ImageFilter.GaussianBlur(K*0.28))
a=np.array(big).astype(float)
blue=a[:,:,2]-(a[:,:,0]+a[:,:,1])/2
bw=remove_small_objects(blue>thr,K*K*3)
pl=potrace.Bitmap(~bw).trace(turdsize=K*K*5,alphamax=1.3,opttolerance=0.5)
parts=[]
for c in pl:
    s=c.start_point; d=f'M{s.x/K:.1f} {s.y/K:.1f}'
    for seg in c.segments:
        if seg.is_corner: d+=f'L{seg.c.x/K:.1f} {seg.c.y/K:.1f}L{seg.end_point.x/K:.1f} {seg.end_point.y/K:.1f}'
        else: d+=f'C{seg.c1.x/K:.1f} {seg.c1.y/K:.1f} {seg.c2.x/K:.1f} {seg.c2.y/K:.1f} {seg.end_point.x/K:.1f} {seg.end_point.y/K:.1f}'
    parts.append(d+'Z')
d=''.join(parts); json.dump({'d':d},open('ves.json','w'))
B=json.load(open('skel.json'))
open('ves.html','w').write(f'<body style="margin:0;background:#efebe1"><svg viewBox="0 0 {W} 150" width="{W*5}" height="750"><path d="{B["d"]}" fill="none" stroke="#b5aa92" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="{d}" fill="#0b2545" fill-rule="evenodd"/></svg><svg viewBox="0 0 {W} 150" width="{int(W*.9)}" height="135"><path d="{B["d"]}" fill="none" stroke="#b5aa92" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="{d}" fill="#0b2545" fill-rule="evenodd"/></svg></body>')
print(len(d))

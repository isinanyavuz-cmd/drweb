# Yalnızca beyinciği küçültür: beyin sapına bağlı sol kenar sabit kalır, arkaya ve aşağıya doğru daralır
import json,re
SX,SY=0.20,0.18
def warp(x,y):
    t=min(1,max(0,(x-118)/16)); t=t*t*(3-2*t)
    return x-(x-116)*SX*t, y-(y-103.5)*SY*t
num=re.compile(r'-?\d+\.?\d*')
def pts(s):
    n=list(map(float,num.findall(s))); return list(zip(n[0::2],n[1::2]))
def wsub(s):
    it=iter(num.findall(s)); out=[]; 
    def r(m):
        return m.group(0)
    toks=re.findall(r'[MCLZ]|-?\d+\.?\d*',s); res='';buf=[]
    for tk in toks:
        if tk in 'MCLZ':
            res+=tk
        else:
            buf.append(float(tk))
            if len(buf)==2:
                x,y=warp(*buf); res+=f'{x:.1f} {y:.1f} '; buf=[]
    return res.replace(' C','C').replace(' L','L').replace(' M','M').strip()
d=json.load(open('skel.json'));subs=['M'+s for s in d['d'].split('M') if s]
CB={265,307,193,280,83,47,281,84,85,192,194,260,410}
out=[];corner=None
for i,s in enumerate(subs): out.append(wsub(s) if i in CB else s)
# oksipital alt kenarın ucu yeni beyincik köşesine bağlanır
c0=(156.3,93.8);c1=warp(*c0);best=None
for i,s in enumerate(subs):
    if i in CB: continue
    p=pts(s)
    for e in (p[0],p[-1]):
        dd=(e[0]-c0[0])**2+(e[1]-c0[1])**2
        if dd<6 and (best is None or dd<best[0]): best=(dd,e)
print('köşe',c0,'->',[round(v,1) for v in c1],'gri uç',best)
if best: out.append(f'M{best[1][0]:.1f} {best[1][1]:.1f}L{c1[0]:.1f} {c1[1]:.1f}')
json.dump({'d':''.join(out),'w':d['w'],'h':d['h']},open('skel2.json','w'))
v=json.load(open('ves2.json'));res=[];n=0
for w,dd in v['paths']:
    o=''
    for s in ['M'+q for q in dd.split('M') if q]:
        p=pts(s);ys=[q[1] for q in p];xs=[q[0] for q in p]
        if min(ys)>88 and max(ys)<122 and min(xs)>104: o+=wsub(s);n+=1
        else: o+=s
    res.append([w,o])
json.dump({'paths':res},open('ves3.json','w'));print('damar zinciri',n)

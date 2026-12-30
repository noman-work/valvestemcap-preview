"""Makes the web images. Needs Pillow + numpy.  python3 tools/build_images.py
In:  research/raw/full (full-size originals, see fetch_originals.py), or research/raw/img where there is no original.
     research/cutouts-full, or research/cutouts (made with cutout.swift).
Out: src/img/p/<id>.webp (up to 800px, product page), src/img/m/<id>.webp (up to 680px, cards) and src/img/t/<id>.webp (360px, small pictures).
     m and t are trimmed or cut out so every product fills its tile.
     src/data/white.json lists photos on a white background: the CSS blends these into the tile. It is only made when missing."""
import json,glob,os,concurrent.futures as F
import numpy as np
from PIL import Image
for d in 'pmt': os.makedirs('src/img/'+d,exist_ok=True)
# these photos have white products or long shadows, so all sizes use the cut-out
FIRST=set(json.load(open('src/data/cutfirst.json')))
WHITE=set(json.load(open('src/data/white.json'))) if os.path.exists('src/data/white.json') else None
FULL={os.path.basename(f).split('.')[0]:f for f in glob.glob('research/raw/full/*')}
BELT='11258'  # seat belt pads: the cut-out loses 2 of the 5 pads, keep the photo
def out(im,k,d,n,q):
    im=im.copy(); im.thumbnail((n,n),Image.LANCZOS); im.save(f'src/img/{d}/{k}.webp',quality=q,method=4)
def lift(im): # near-white to pure white, so blending leaves no visible box
    return Image.fromarray(np.clip(np.asarray(im).astype(float)*255/246,0,255).astype('uint8'))
def one(f):
    k=os.path.basename(f).split('.')[0]
    im=Image.open(FULL.get(k,f)).convert('RGBA'); bg=Image.new('RGBA',im.size,'white'); bg.alpha_composite(im); im=bg.convert('RGB')
    a=np.asarray(im).astype(int); h,w,_=a.shape
    b=max(3,w//60); edge=np.concatenate([a[:b].reshape(-1,3),a[-b:].reshape(-1,3),a[:,:b].reshape(-1,3),a[:,-b:].reshape(-1,3)])
    white=int(k) in WHITE if WHITE is not None else bool((edge.min(1)>228).mean()>.90)
    t=big=im; cut=next((c for c in (f'research/cutouts-full/{k}.png',f'research/cutouts/{k}.png') if os.path.exists(c)),None)
    if (not white or int(k) in FIRST) and cut and k!=BELT:
        c=Image.open(cut).convert('RGBA'); s=int(max(c.size)*1.04); t=Image.new('RGBA',(s,s),(0,0,0,0)); t.paste(c,((s-c.width)//2,(s-c.height)//2))
        if int(k) in FIRST: big=t
    elif white:
        ys,xs=np.where(a.min(2)<232)
        if len(xs)>200:
            x0,x1,y0,y1=xs.min(),xs.max(),ys.min(),ys.max(); s=int(max(x1-x0,y1-y0)*1.06); cx,cy=(x0+x1)//2,(y0+y1)//2
            t=Image.new('RGB',(s,s),'white'); t.paste(im,(s//2-cx,s//2-cy))
        t=lift(t); big=lift(big)
    out(big,k,'p',800,84); out(t,k,'m',680,84); out(t,k,'t',360,82)
    return int(k),white
if __name__=='__main__':
    with F.ProcessPoolExecutor(6) as e: r=list(e.map(one,sorted(glob.glob('research/raw/img/*')),chunksize=20))
    if WHITE is None: json.dump(sorted(k for k,w in r if w),open('src/data/white.json','w'))
    print(len(r),sum(w for _,w in r))

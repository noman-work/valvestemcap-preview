"""Makes the web images. Needs Pillow + numpy.  python3 tools/build_images.py
Out: src/img/p/<id>.webp (600px, product page) and src/img/t/<id>.webp (360px, cards; white margin trimmed).
     src/data/white.json lists photos on a white background: the CSS blends these into the tile so the product looks cut out."""
import json,glob,os,concurrent.futures as F
import numpy as np
from PIL import Image
os.makedirs('src/img/p',exist_ok=True); os.makedirs('src/img/t',exist_ok=True)
# these photos have white products or long shadows, so both sizes use the cut-out
FIRST=set(json.load(open('src/data/cutfirst.json')))
BELT='11258'  # seat belt pads: the cut-out loses 2 of the 5 pads, keep the photo
def one(f):
    k=os.path.basename(f).split('.')[0]
    im=Image.open(f).convert('RGBA'); bg=Image.new('RGBA',im.size,'white'); bg.alpha_composite(im); im=bg.convert('RGB')
    a=np.asarray(im).astype(int); h,w,_=a.shape
    b=max(3,w//60); edge=np.concatenate([a[:b].reshape(-1,3),a[-b:].reshape(-1,3),a[:,:b].reshape(-1,3),a[:,-b:].reshape(-1,3)])
    white=bool((edge.min(1)>228).mean()>.90)
    big=im.copy(); big.thumbnail((600,600),Image.LANCZOS); big.save(f'src/img/p/{k}.webp',quality=78,method=4)
    t=im; cut=f'research/cutouts/{k}.png'
    if (not white or int(k) in FIRST) and os.path.exists(cut) and k!=BELT:
        c=Image.open(cut).convert('RGBA'); s=int(max(c.size)*1.04); t=Image.new('RGBA',(s,s),(0,0,0,0)); t.paste(c,((s-c.width)//2,(s-c.height)//2))
        if int(k) in FIRST: big=t.copy(); big.thumbnail((600,600),Image.LANCZOS)
        t.thumbnail((360,360),Image.LANCZOS); t.save(f'src/img/t/{k}.webp',quality=78,method=4); big.save(f'src/img/p/{k}.webp',quality=78,method=4); return int(k),white
    if white:
        m=(a.min(2)<232); ys,xs=np.where(m)
        if len(xs)>200:
            x0,x1,y0,y1=xs.min(),xs.max(),ys.min(),ys.max(); s=int(max(x1-x0,y1-y0)*1.06); cx,cy=(x0+x1)//2,(y0+y1)//2
            t=Image.new('RGB',(s,s),'white'); t.paste(im,(s//2-cx,s//2-cy))
        # lift near-white to pure white so blending leaves no visible box
        t=Image.fromarray(np.clip((np.asarray(t).astype(float))*255/246,0,255).astype('uint8'))
        big=Image.fromarray(np.clip((np.asarray(big).astype(float))*255/246,0,255).astype('uint8')); big.save(f'src/img/p/{k}.webp',quality=78,method=4)
    t=t.copy(); t.thumbnail((360,360),Image.LANCZOS); t.save(f'src/img/t/{k}.webp',quality=76,method=4)
    return int(k),white
if __name__=='__main__':
    with F.ProcessPoolExecutor(6) as e: r=list(e.map(one,sorted(glob.glob('research/raw/img/*')),chunksize=20))
    json.dump(sorted(k for k,w in r if w),open('src/data/white.json','w')); print(len(r),sum(w for _,w in r))

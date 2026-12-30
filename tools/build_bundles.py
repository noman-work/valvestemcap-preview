"""Bundle pictures: the live bundle photos show unrelated items, so each picture is put together from the photos of the items in it."""
import json
from PIL import Image
P=json.load(open('src/data/products.json'))
one=lambda c,mk='bmw',f=None,n=0:[p for p in P if p['c']==c and mk in p['m'] and (not f or p['f']==f)][n]
def im(p):
    i=Image.open(f"src/img/{'p' if p['c']=='frames' else 't'}/{p['card']}.webp").convert('RGBA'); b=Image.new('RGBA',i.size,'white'); b.alpha_composite(i); return b.convert('RGB')
A={'caps':im(one('caps',f='black-badge')),'caps2':im(one('caps',f='chrome')),'keys':im(one('keys',f='carbon-metal')),'keys2':im(one('keys',f='carbon-metal',n=1)),'frames':im(one('frames')),'bolts':im(one('bolts')),
 'clips':im(one('clips',f='clip-plastic')),'clips2':im(one('clips','audi','clip-plastic')),'ashtrays':im(one('ashtrays')),'ashtrays2':im(one('ashtrays','porsche','ashtray-alu')),'fresh':im(one('fresh')),'fresh2':im(one('fresh','audi'))}
C={'2-sets-of-tire-valve-caps-bundle-brand-matched':['caps','caps2'],'2-sets-of-keychains-bundle-brand-matched':['keys','keys2'],'2-sunglasses-holders-bundle-brand-matched':['clips','clips2'],'2-ashtrays-bundle-brand-matched':['ashtrays','ashtrays2'],'2-air-fresheners-bundle-brand-matched':['fresh','fresh2'],
'tire-valve-caps-keychain-bundle-brand-matched-set':['caps','keys'],'license-plate-frame-bolts-bundle-brand-matched':['frames','bolts'],'license-plate-frame-tire-valve-caps-bundle-brand-matched':['frames','caps'],'license-plate-frame-keychain-bundle-brand-matched':['frames','keys'],
'license-plate-frame-valve-caps-keychain-bundle-brand-matched':['frames','caps','keys'],'license-plate-frame-valve-caps-bolts-bundle-brand-matched':['frames','caps','bolts'],'license-plate-frame-keychain-bolts-bundle-brand-matched':['frames','keys','bolts']}
def fitw(i,w):
    from PIL import ImageChops
    bb=ImageChops.difference(i,Image.new('RGB',i.size,'white')).point(lambda v:255 if v>14 else 0).getbbox(); i=i.crop(bb); i.thumbnail((w,w),Image.LANCZOS); return i
for p in P:
    if p['s'] not in C: continue
    k=C[p['s']]; c=Image.new('RGB',(600,600),'white')
    if 'frames' in k:
        f=fitw(A['frames'],560); c.paste(f,(300-f.width//2,40)); r=k[1:]; w=270 if len(r)==1 else 230
        for n,x in enumerate(r): i=fitw(A[x],w); cx=300 if len(r)==1 else 165+270*n; c.paste(i,(cx-i.width//2,455-i.height//2))
    else:
        for n,x in enumerate(k): i=fitw(A[x],280); c.paste(i,(155+290*n-i.width//2,300-i.height//2))
    c.save(f"src/img/p/b{p['id']}.webp",quality=82); c.save(f"src/img/m/b{p['id']}.webp",quality=82); c.resize((360,360),Image.LANCZOS).save(f"src/img/t/b{p['id']}.webp",quality=82)

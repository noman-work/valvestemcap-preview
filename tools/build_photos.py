"""Photos for page sections, all from the live site. python3 tools/build_photos.py (needs Pillow)"""
import glob,json
from PIL import Image
P={p['id']:p for p in json.load(open('src/data/products.json'))}
R=lambda i:glob.glob(f'research/raw/img/{i}.*')[0]
W='research/raw/site/'
O=lambda n:glob.glob(f'research/raw/orig/{n}.*')[0]
J={'valve':(W+'123.jpg',None),'plates':(O('frame2'),None),'emblem':(O('emblem'),(0,0,1,.66)),'visor':(O('clip2'),(.0,.0,1,1)),'vent':(O('vent'),(0,.02,1,.93)),'vent-parts':(O('vent2'),None),
'ashtray':(O('ashtray2'),None),'hanger':(O('hanger'),None),'belt':(O('belt'),(0,0,1,.63)),'keys':(O('keys2'),(0,.12,1,.86)),'keys-side':(O('keys3'),(0,.05,1,.8)),'bolts':(W+'5_750x800_crop_center-1.webp',None),'bolts-close':(O('bolts2'),(0,.16,1,.84)),'carbon':(O('frame3'),None)}
for k,(f,c) in J.items():
    i=Image.open(f).convert('RGB')
    if c: w,h=i.size; i=i.crop((int(c[0]*w),int(c[1]*h),int(c[2]*w),int(c[3]*h)))
    i.thumbnail((900,900),Image.LANCZOS); i.save(f'src/photos/{k}.webp',quality=82); print(k,i.size)
l=Image.open('research/raw/logo.png').convert('RGB'); print(l.size); l.save('src/photos/logo.webp',quality=92)
Image.open(W+'android-chrome-512x512-1-300x300.png').resize((64,64)).save('src/photos/icon.png')

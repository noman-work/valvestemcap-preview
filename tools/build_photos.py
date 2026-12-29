"""Photos for page sections, all from the live site. python3 tools/build_photos.py (needs Pillow)"""
import glob,json
from PIL import Image
P={p['id']:p for p in json.load(open('src/data/products.json'))}
R=lambda i:glob.glob(f'research/raw/img/{i}.*')[0]
W='research/raw/site/'
J={'valve':(W+'123.jpg',None),'plates':(W+'licensceplate.jpg',None),'emblem':(R(P[8488]['img'][1]),(0,0,1,.66)),'visor':(R(P[3836]['img'][0]),(0,0,1,.60)),'vent':(R(P[12265]['img'][2]),(0,.1,1,.93)),
'ashtray':(R(P[18843]['img'][1]),None),'hanger':(R(P[17974]['img'][0]),None),'belt':(W+'01-2.jpg',(0,0,1,.63)),'keys':(R(P[19869]['img'][2]),None),'bolts':(W+'5_750x800_crop_center-1.webp',None)}
for k,(f,c) in J.items():
    i=Image.open(f).convert('RGB')
    if c: w,h=i.size; i=i.crop((int(c[0]*w),int(c[1]*h),int(c[2]*w),int(c[3]*h)))
    i.thumbnail((900,900),Image.LANCZOS); i.save(f'src/photos/{k}.webp',quality=82); print(k,i.size)
l=Image.open('research/raw/logo.png').convert('RGB'); print(l.size); l.save('src/photos/logo.webp',quality=92)
Image.open(W+'android-chrome-512x512-1-300x300.png').resize((64,64)).save('src/photos/icon.png')

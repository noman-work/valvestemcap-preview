"""Turns the raw research export into clean data for the site.
Run from the project folder:  python3 tools/build_data.py
In:  research/raw/valvestemcap-research.json, valvestemcap-variations.json
Out: src/data/products.json, src/data/makes.json, src/data/pages.json"""
import json, re, html, collections
R='research/raw/'
D=json.load(open(R+'valvestemcap-research.json'))
RAW=[p for i in range(1,21) for p in json.loads(D[f'prod_{i}'])]
VAR=collections.defaultdict(list)
for v in json.load(open(R+'valvestemcap-variations.json')): VAR[v['parent']].append(v)
CATS={c['slug']:c['id'] for c in json.loads(D['cats'])}
u=html.unescape

# product-type rules: (pattern on the live name, new title, category key, finish/material key, base colours)
T=[
(r'^Black 5pcs Chrome Metal Tire Valve Caps','Chrome valve caps with black badge','chrome',['Chrome']),
(r'^5pcs Neo Chrome','Neo chrome valve caps','neo-chrome',['Neo chrome']),
(r'^5pcs Chrome Metal','Chrome valve caps','chrome',['Chrome']),
(r'^5pcs Silver Metal','Silver metal valve caps','silver',['Silver']),
(r'^Skull Style (\w+)','{0} skull valve caps','skull',None),
(r'Laser Engraving Tire Valve Caps Carbon Fiber Pattern','Black valve caps, carbon fiber pattern','black-engraved',['Black']),
(r'^Aluminium Laser Engraving|^Moto Metal Black Laser','Engraved black valve caps','black-engraved',['Black']),
(r'^(?:Metal )?Laser Engraving (Black|Grey|Red|Blue)','Engraved ringed {0} valve caps','ringed',None),
(r'^Metal Grey','Grey metal valve caps','grey-metal',['Grey']),
(r'^(White|Yellow|Red) Aluminium Tire','Black valve caps with {0} badge','black-badge',['Black']),
(r'^Aluminium Tire Valve Caps|^Black Aluminium|^Lincoln Black|^Land Rover Black','Black valve caps','black-badge',['Black']),
(r'^Red Carbon Fiber Key|^Mercedes Benz Real Carbon','Carbon fiber keychain with red leather','carbon',['Red']),
(r'^Black Carbon Fiber Key','Carbon fiber keychain with black leather','carbon',['Black']),
(r'^Carbon Fiber (?:Metal )?Red Leather','Carbon and metal keychain with red leather','carbon-metal',['Red']),
(r'^Carbon Fiber (?:Metal )?Black Leather','Carbon and metal keychain with black leather','carbon-metal',['Black']),
(r'^Red Leather Metal','Red braided leather keychain','braided',['Red']),
(r'^Black Leather Metal','Black braided leather keychain','braided',['Black']),
(r'^Chrome Metal Leather|^Ferrari Leather Chrome','Chrome and leather keychain','chrome-leather',['Black']),
(r'^Zinc','Zinc alloy keychain','metal',['Silver']),
(r'^Metal Alloy Key','Metal alloy keychain','metal',['Silver']),
(r'^Key Fob','Key fob cover','cover',[]),
(r'^Leather Key Card','Leather key card cover','cover',[]),
(r'^Carbon Fiber License','Carbon fiber plate frame','frame',['Black']),
(r'^2Pcs Orange Metal','Orange plate bolts','bolts-color',['Orange']),
(r'^Silver 5pcs','Black plate bolts','bolts-black',['Black']),
(r'^Green 4pcs Black','Black plate bolts with green badge','bolts-black',['Black']),
(r'^Green 4pcs Silver','Silver plate bolts with green badge','bolts-silver',['Silver']),
(r'^Black Silver Metal License','Silver plate bolts with black badge','bolts-silver',['Silver']),
(r'^(?:4pcs )?Black Metal License','Black plate bolts','bolts-black',['Black']),
(r'^(?:4pcs )?Silver Metal License','Silver plate bolts','bolts-silver',['Silver']),
(r'^Chrome Alloy Car Visor','Chrome alloy sunglasses holder','clip-chrome',['Chrome']),
(r'^Metal Car Visor','Metal sunglasses holder','clip-metal',['Black']),
(r'^Plastic Car Visor','Plastic sunglasses holder','clip-plastic',[]),
(r'^Car Ashtray','Aluminum LED ashtray','ashtray-alu',['Black']),
(r'^Elegant Led','ABS and metal LED ashtray','ashtray-abs',[]),
(r'^Car Headrest','Headrest hanger hook','hanger',[]),
(r'^Car Air freshener','Magnetic vent air freshener','freshener',[]),
(r'^Air Freshener Diffuser','Air freshener refills, 10 packs','refill',[]),
(r'^7x Emblem','7-piece emblem set','emblem',[]),
(r'^5 Colors','Seat belt pads, carbon fiber pattern, pair','belt',[]),
(r'^2 x Advan','Advan vinyl stickers, pair','sticker',[]),
]
FIX={'Trimuph':'Triumph','Masersati':'Maserati','Masertati':'Maserati','Rotifrom':'Rotiform','Auid':'Audi','Corvetter':'Corvette','Sicon':'Scion','Aprilla':'Aprilia','aprilia':'Aprilia','Mclaren':'McLaren','Rav4':'RAV4','F150':'F-150','AMG Benz':'Mercedes-AMG','Mercedes Benz':'Mercedes-Benz','Rolls Royce RR':'Rolls-Royce RR','Rolls Royce':'Rolls-Royce','Harley Davidson':'Harley-Davidson','Citroen':'Citroën','URUS':'Urus','New Kawasaki':'Kawasaki','Transformer Autobots':'Transformers Autobots','Transformer Decepticon':'Transformers Decepticons','Fuel-Off':'Fuel Off-Road','Spiderman':'Spider-Man'}
def fit(n):
    m=re.split(r'(?i)\s+(?:fit for|for|fit)\s+',n,maxsplit=1)
    f=m[1] if len(m)>1 else ''
    f=re.sub(r'(?i)\s*models?$','',f).strip(); f=re.sub(r'\s+',' ',f)
    if n.startswith('Ferrari Leather'): f='Ferrari'
    if n.startswith('Mercedes Benz Real'): f='Mercedes Benz'
    if n.startswith('Lincoln Black'): f='Lincoln'
    if n.startswith('Land Rover Black'): f='Land Rover, green badge'
    if n.startswith('Moto Metal'): f='Moto Metal'
    if 'Radioactive' in n: return 'Radioactive sign'
    f=f.replace('Year 2022 or up','2022 and newer')
    for a,b in FIX.items(): f=re.sub(r'(?<![\w-])'+re.escape(a)+r'(?![\w-])',b,f)
    return re.sub(r'^(NBA|NFL|NHL) (.*) Fans$',r'\2 fans',f)
CK={'tire-valve-caps':'caps','keychains':'keys','license-plate-frames':'frames','license-plate-bolts':'bolts','sunglasses-clip-holder':'clips','led-ashtray':'ashtrays','headrest-hanger':'hangers','car-air-freshener':'fresh','badges':'badges','seat-belt-pad':'belt','stickers':'stickers','bundles':'bundles'}
SKIP={'car-brands','new-arrival','other-brands','badges','stickers'}|set(CK)
NAME={'jaguar':'Jaguar','harley-davison':'Harley-Davidson','mercedes-benz':'Mercedes-Benz','rolls-royce':'Rolls-Royce','citroen':'Citroën','misubishi':'Mitsubishi','tis':'TIS','fuel':'Fuel Off-Road'}
ALIAS={'misubishi':'mitsubishi','mustang':'ford'}
BIKE='yamaha kawasaki harley-davison triumph ktm ducati aprilia vespa benelli indian buell'.split()
WHEEL='bbs momo ssr rotiform abt advan forgiato oz-racing carlsson vision volk-racing ultra-motorsports rohana ac-schnitzer f1r bc-forged ccw avid1 rennen pro-comp tis techart mrr-design mugen lexani work rbp forgestar novitec moto-metal dick-cepek konig black-rhino anrky voxx pirelli fuel vossen michelin mayhem hre continental enkei vorsteiner breyton hankook goodyear tsw rays toyo brabus trd'.split()
# the live tag names the wrong make on these; the product name, address and photo agree on the make below
OVERRIDE={3905:['harley-davison'],7958:['dodge'],18938:['bmw'],20029:['harley-davison'],20132:['land-rover'],20136:['mclaren']}
DESIGN={'Skull':'skull','Pirate':'pirate','USA':'USA flag','Canada':'Canada flag','Union Jack':'Union Jack','Radioactive sign':'radioactive sign'}
FULL={'F Sport':'Lexus F Sport','Cobra':'Ford Cobra','Mustang':'Ford Mustang','Mustang GT':'Ford Mustang GT','Mustang Cobra':'Ford Mustang Cobra','Mustang Shelby':'Ford Mustang Shelby','Shelby Mustang':'Ford Mustang Shelby','SRT':'Dodge SRT','SRT Hellcat':'Dodge SRT Hellcat','Viper':'Dodge Viper','Abarth':'Fiat Abarth','F-150':'Ford F-150'}
out=[]; makes=collections.defaultdict(lambda:{'n':0,'c':collections.Counter()}); tagall={}
for p in RAW:
    n=u(p['name']).strip()
    if p['slug']=='build-your-bundle': continue
    slugs=[c['slug'] for c in p['categories']]
    ck=CK[slugs[0]] if slugs else 'stickers'
    for t in p['tags']: tagall[t['slug']]=u(t['name'])
    mk=[]; 
    for t in p['tags']:
        if t['slug'] in SKIP: continue
        s=ALIAS.get(t['slug'],t['slug'])
        if s not in mk: mk.append(s)
    mk=OVERRIDE.get(p['id'],mk)
    if ck=='bundles':
        title=re.sub(r'\s*\(.*\)','',n).replace(' Bundle','')+' bundle'; title=title[0]+title[1:].lower(); f='';fin='bundle';col=[]
    else:
        for pat,tt,fin,col in T:
            m=re.search(pat,n,re.I)
            if m: break
        else: raise SystemExit('no rule: '+n)
        f=fit(n) if ck!='stickers' and fin not in('refill','belt') else ''
        tt=tt.format(*[g.lower() if not tt.startswith('{0}') else g for g in m.groups()]) if m.groups() else tt
        if col is None: col=[m.group(1).capitalize()]
        if n.startswith('Silver 5pcs'): f='Audi S Line'
        f=FULL.get(f,f)
        title=tt+(', '+DESIGN[f]+' design' if f in DESIGN else ' for '+f if f else '')
    pr=p['prices']; attrs=[]
    for a in p['attributes']:
        if not a['has_variations'] or len(a['terms'])<2: continue
        attrs.append({'n':{'brands':'Make','Styles':'Style'}.get(a['name'],a['name']),'o':[u(t['name']) for t in a['terms']]})
        if a['name']=='Color': col=[{'Milky White':'White','Dark Grey':'Grey','Light Silver':'Silver','Burgundy Red':'Red','Dark Brown':'Brown','Light Brown':'Brown'}.get(u(t['name']),u(t['name'])) for t in a['terms']]
    vs=[]
    for v in VAR.get(p['id'],[]):
        vals={}
        names=[a['name'] for a in p['attributes']]
        rest=v['variation']
        for x in re.split(r', (?=(?:'+'|'.join(map(re.escape,names))+r'): )',rest):
            k,_,val=x.partition(': '); vals[{'brands':'Make','Styles':'Style'}.get(k,k)]=u(val)
        vs.append({'id':v['id'],'a':vals,'p':int(v['price']),'r':int(v['regular']),'i':v['img'],'s':v['stock']})
    vs.sort(key=lambda v:v['id'])
    lo,hi=(min(v['p'] for v in vs),max(v['p'] for v in vs)) if vs else (int(pr['price']),int(pr['price']))
    out.append({'id':p['id'],'s':p['slug'],'t':title,'src':n,'c':ck,'m':mk,'f':fin,'fit':f,'col':sorted(set(col)),'p':lo,'hi':hi,'r':int(pr['regular_price']),
      'sale':bool(p['on_sale']),'new':any(t['slug']=='new-arrival' for t in p['tags']),'other':any(t['slug']=='other-brands' for t in p['tags']) or (not mk and ck not in('bundles','belt','fresh','stickers')),
      'sku':p['sku'],'img':[i['id'] for i in p['images']],'attrs':attrs,'vars':vs,'tags':[t['slug'] for t in p['tags']]})
    for m in mk: makes[m]['n']+=1; makes[m]['c'][ck]+=1
# headrest hangers: four live galleries show Range Rover photos; their option photos are right, so use those.
import glob
HAVE={int(f.split('/')[-1].split('.')[0]) for f in glob.glob('research/raw/img/*')}
WRONG={'gmc','mini-cooper','bentley','chevrolet'}
for p in out:
    p['card']=p['img'][0] if p['img'] else None
    if p['c']=='hangers':
        vi=list(dict.fromkeys(v['i'] for v in p['vars'])); k=p['m'][0]
        p['card']=p['img'][1] if k=='land-rover' else vi[3] if k in WRONG else p['img'][3]
        if k in WRONG: p['img']=vi
    p['img']=[i for i in p['img'] if i in HAVE][:6]
# two live products can share one name: number the later ones by SKU so people can tell them apart
cnt=collections.Counter(p['t'] for p in out)
for p in out:
    if cnt[p['t']]>1: p['dup']=True
mk=[]
for s,v in makes.items():
    mk.append({'s':s,'n':NAME.get(s,tagall.get(s,s)),'g':'bike' if s in BIKE else 'wheel' if s in WHEEL else 'car','count':v['n'],'c':dict(v['c'])})
mk.sort(key=lambda m:m['n'].lower())
import os
WH=set(json.load(open('src/data/white.json'))) if os.path.exists('src/data/white.json') else set()
CUT={int(f.split('/')[-1][:-4]) for f in glob.glob('research/cutouts/*.png')}
FIRST=set(json.load(open('src/data/cutfirst.json')))&CUT
kind=lambda i:'c' if i in FIRST else 'b' if i in WH else 'x'
for p in out:
    if p['c']=='bundles': p['card']=f"b{p['id']}"; p['img']=[p['card']]
    p['vk']={str(v['i']):kind(v['i']) for v in p['vars'] if v['i']}
    p['gk']=['b' if str(i)[0]=='b' else kind(i) for i in p['img']]
    p['k']='b' if p['c']=='bundles' else 'c' if p['card'] in FIRST else 'b' if p['card'] in WH else 'c' if os.path.exists(f"research/cutouts/{p['card']}.png") and p['c']!='belt' else 'x'
json.dump(out,open('src/data/products.json','w'),ensure_ascii=False,separators=(',',':'))
json.dump({'makes':mk,'tags':tagall},open('src/data/makes.json','w'),ensure_ascii=False,indent=0)
json.dump({p['slug']:{'title':u(p['title']['rendered']),'html':p['content']['rendered']} for p in json.loads(D['pages']) if re.match(r'(shipping|return|refund|billing|terms|privacy|faqs|about|contact)',p['slug'])},open('src/data/pages.json','w'),ensure_ascii=False)
print(len(out),len(mk),'dups',[k for k,v in cnt.items() if v>1]); 
import random; random.seed(3)
for p in random.sample(out,25): print(p['t'],'|',p['src'],'|',p['m'],p['p'],p['hi'],p['r'],p['sale'])
bad=[(p['t'],p['vars'][0]['a'],p['attrs']) for p in out if p['vars'] and any(set(v['a'])!={a['n'] for a in p['attrs']} for v in p['vars'])]; print('badvars',bad[:3],len(bad))

"""Downloads the full-size product photos the shop already shows (public files) to research/raw/full/<id>.<ext>.
python3 tools/fetch_originals.py [how many]"""
import json,os,re,sys,time,subprocess,concurrent.futures as F
R=json.load(open('research/raw/valvestemcap-research.json')); os.makedirs('research/raw/full',exist_ok=True)
have={f.split('.')[0] for f in os.listdir('research/raw/img')}; url={}
def walk(o):
    if isinstance(o,dict):
        if isinstance(o.get('id'),int) and isinstance(o.get('src'),str) and '/uploads/' in o['src']: url[str(o['id'])]=re.sub(r'-\d{2,4}x\d{2,4}(?=\.\w+$)','',o['src'])
        for v in o.values(): walk(v)
    elif isinstance(o,list):
        for v in o: walk(v)
for f in ['valvestemcap-variations.json','varimages.json']:
    try: walk(json.load(open('research/raw/'+f)))
    except Exception as e: print(f,e)
for k,v in R.items():
    if k.startswith('prod'): walk(json.loads(v) if isinstance(v,str) else v)
todo=sorted((k for k in have if k in url),key=int); print(len(have),'photos,',len(todo),'with an address'); todo=todo[:int(sys.argv[1])] if len(sys.argv)>1 else todo
def get(k):
    o=f"research/raw/full/{k}.{url[k].rsplit('.',1)[1].lower()}"
    if os.path.exists(o): return 'have'
    r=subprocess.run(['curl','-sf','--max-time','40','-o',o+'.part','-w','%{http_code} %{content_type}',url[k]],capture_output=True,text=True).stdout
    if r.startswith('200 image'): os.rename(o+'.part',o); time.sleep(.1); return 'ok'
    if os.path.exists(o+'.part'): os.remove(o+'.part')
    return r
with F.ThreadPoolExecutor(4) as e: r=list(e.map(get,todo))
print({x:r.count(x) for x in set(r)})

import base64, io, json, os, pathlib, re, urllib.request
from PIL import Image
root=pathlib.Path('.')
out=root/'images/products'
out.mkdir(parents=True,exist_ok=True)
limit=int(os.environ.get('LIMIT','5'))
if not 1<=limit<=25: raise SystemExit('Batch limit must be 1–25')
dry=os.environ.get('DRY_RUN','true')=='true'
retailer=os.environ.get('RETAILER','').strip().casefold()
sku=os.environ.get('SKU','').strip()
items={}
for file in sorted((root/'js/retail/data').glob('*.js')):
    if file.name=='manifest.js': continue
    data=json.loads(file.read_text().strip().removeprefix('export default ').rstrip(';'))
    for p in data:
        if p['id'] in items: raise ValueError('Duplicate SKU')
        if not re.fullmatch(r'[A-Za-z0-9_-]+',p['id']): raise ValueError('Unsafe SKU')
        items[p['id']]=p
selected=[p for p in items.values() if (not retailer or p['retailer'].casefold()==retailer) and (not sku or p['id']==sku) and not (out/(p['id']+'.webp')).exists() and not p.get('image')][:limit]
print('Selected:', [p['id'] for p in selected])
if not dry:
    key=os.environ['OPENAI_API_KEY']
    if not key: raise SystemExit('Missing OPENAI_API_KEY secret')
    for p in selected:
        prompt='Square ecommerce studio photograph of one fictional retail product, accurately representing the supplied product identity and package. Pure white backdrop, soft even lighting, centered object, generous margins, no price overlays, no real brand marks. Product: '+str(p['name'])+'. Manufacturer: '+str(p.get('manufacturer',''))+'. Package: '+str(p.get('package',''))
        payload=dict(model='gpt-image-2.5-flare',prompt=prompt,size='1024x1024',quality='medium',n=1,output_format='webp')
        req=urllib.request.Request('https://api.openai.com/v1/images/generations',data=json.dumps(payload).encode(),headers={'Authorization':'Bearer '+key,'Content-Type':'application/json'})
        with urllib.request.urlopen(req,timeout=240) as response: data=json.load(response)
        with Image.open(io.BytesIO(base64.b64decode(data['data'][0]['b64_json']))) as im:
            im.load()
            im.convert('RGB').save(out/(p['id']+'.webp'),'WEBP',quality=85)
        print('Generated',p['id'],flush=True)
    manifest={s:'../images/products/'+s+'.webp' for s in sorted(items) if (out/(s+'.webp')).is_file()}
    (out/'manifest.json').write_text(json.dumps(manifest,indent=2)+'\n')

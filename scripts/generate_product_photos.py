import json, pathlib, re
from PIL import Image
root=pathlib.Path('.')
out=root/'images/products'
inbox=root/'images/product-sheets'
items={}
for f in sorted((root/'js/retail/data').glob('*.js')):
    if f.name=='manifest.js': continue
    for p in json.loads(f.read_text().strip().removeprefix('export default ').rstrip(';')):
        if p['id'] in items: raise ValueError('Duplicate SKU')
        items[p['id']]=p
plans=[]
seen=set()
for f in sorted(inbox.glob('*.json')):
    spec=json.loads(f.read_text())
    skus=spec['skus']
    if len(skus)!=36: raise ValueError(f'{f}: expected 36 row-major cells')
    sheet=inbox/spec['image']
    if sheet.parent!=inbox or not sheet.is_file(): raise ValueError(f'{f}: missing or invalid sheet')
    with Image.open(sheet) as im:
        w,h=im.size
        if min(w,h)<1800 or abs(w/h-1)>0.03: raise ValueError(f'{sheet}: expected square sheet at least 1800px')
    for i,sku in enumerate(skus):
        if sku is None: continue
        if sku not in items or not re.fullmatch(r'[A-Za-z0-9_-]+',sku) or sku in seen: raise ValueError(f'Invalid or repeated SKU: {sku}')
        seen.add(sku)
        plans.append((sheet,i,sku))
out.mkdir(parents=True,exist_ok=True)
for sheet,i,sku in plans:
    target=out/(sku+'.webp')
    if target.exists(): continue
    with Image.open(sheet) as im:
        w,h=im.size
        x,y=i%6,i//6
        crop=im.crop((round(x*w/6),round(y*h/6),round((x+1)*w/6),round((y+1)*h/6))).convert('RGB')
        crop.thumbnail((768,768),Image.Resampling.LANCZOS)
        crop.save(target,'WEBP',quality=88)
    print('Imported',sku)
manifest={s:'../images/products/'+s+'.webp' for s in sorted(items) if (out/(s+'.webp')).is_file()}
(out/'manifest.json').write_text(json.dumps(manifest,indent=2)+'\n')
print('Total images:',len(manifest))

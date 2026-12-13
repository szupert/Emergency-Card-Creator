"""v1.6 offline rendering and QR read-back; all data is fictitious."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw,ImageFont
import cv2,numpy as np,io,os,base64,json
ROOT=Path(__file__).resolve().parents[1]
cv2.setNumThreads(1)
if hasattr(cv2,"setLogLevel"):cv2.setLogLevel(0)
scanner=cv2.QRCodeDetector()
SHAPES={'circle':(65,65),'square':(60,60),'rectangle':(70,45),'large':(80,80)}
def decode(data):
 return scanner.detectAndDecode(np.asarray(Image.open(io.BytesIO(data)).convert('RGB')))[0]
def inline_html():
 s=(ROOT/'index.html').read_text(encoding='utf-8').replace('<link rel="stylesheet" href="assets/style.css">','<style>'+(ROOT/'assets/style.css').read_text(encoding='utf-8')+'</style>')
 for name in ['qrcode.min.js','i18n.js','nfc.js','nfc-ui.js','extensions.js','sticker-templates.js','sticker-collection.js','sticker-extreme.js','sticker-characters.js','app.js','project-tools.js']:
  s=s.replace('<script src="assets/'+name+'"></script>','<script>'+(ROOT/'assets'/name).read_text(encoding='utf-8')+'</script>')
 return s

def catalogue(groups,thumbs,where,indices):
 where.mkdir(exist_ok=True,parents=True)
 f='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf';bold='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
 title=ImageFont.truetype(bold,36);normal=ImageFont.truetype(f,20);small=ImageFont.truetype(f,16)
 for i in indices:
  g=groups[i]
  sheet=Image.new('RGB',(1800,1020),'#e9edf0');d=ImageDraw.Draw(sheet)
  d.rectangle((0,0,1800,113),fill='#142130');d.text((35,19),f'{i+1:02d}  {g["labels"][0]}',font=title,fill='#fff');d.text((37,69),'Emergency Card Creator · 100 új motívum · 40 mm QR · fiktív mintaadatok',font=normal,fill='#dce5eb')
  for j,row in enumerate(g['themes']):
   x=28+(j%5)*350;y=137+(j//5)*425;d.rounded_rectangle((x,y,x+340,y+400),radius=15,fill='#fff',outline='#c6d0d5',width=2)
   im=thumbs[row[0]].copy();im.thumbnail((316,313),Image.Resampling.LANCZOS);sheet.paste(im,(x+(340-im.width)//2,y+9+(313-im.height)//2));name=row[1];fs=19
   while fs>12 and d.textlength(name,font=ImageFont.truetype(bold,fs))>316:fs-=1
   d.text((x+12,y+337),name,font=ImageFont.truetype(bold,fs),fill='#17252e');d.text((x+12,y+368),f'{i*10+j+1:03d}  •  {row[0][3:]}',font=small,fill='#526570')
  d.text((35,985),'Saját vektorgrafika · A játék- és szolgálati témák nem hivatalos termékek · Powered by Kisstontour',font=small,fill='#526570')
  sheet.save(where/f'{i+1:02d}_kollekcio.png')

with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
 ctx=browser.new_context(accept_downloads=True,offline=True,viewport={'width':1360,'height':1000})
 page=ctx.new_page();errors=[];requests=[]
 page.on('pageerror',lambda e: errors.append(str(e)));page.on('request',lambda r: requests.append(r.url))
 page.set_content(inline_html());page.locator('#demoBtn').click();page.wait_for_selector('#card-preview > svg')
 assert page.locator('#style option').count()==20
 page.locator('#format').select_option('sticker');page.wait_for_function("document.querySelectorAll('#style option').length===508")
 groups=page.evaluate('ECC_STICKER_COLLECTION.groups');rows=[r for g in groups for r in g['themes']];assert len(rows)==len(set(r[0] for r in rows))==100 and len(set(r[11] for r in rows))==100
 page.locator('#name').fill('Minta Őri Árpád');page.locator('#allergy').fill('Nem ismert');page.locator('#blood').select_option('B+')
 page.evaluate('ECC_APP.render()');expected=page.locator('#payload').inner_text();nfc_before=page.locator('#nfc-preview').inner_text();thumbs={};ok=0;bad=[];retry=0
 # All 400 layouts: validate actual dimensions, one unchanged QR and full-image decode.
 indices=[int(x)-1 for x in os.environ['ECC_GROUPS'].split(',')] if os.getenv('ECC_GROUPS') else list(range(10))
 assert indices and len(set(indices))==len(indices) and all(0<=i<10 for i in indices)
 for gi in indices:
  g=groups[gi]
  for row in g['themes']:
   for shape,(w,h) in SHAPES.items():
    out=page.evaluate('''async ([id,shape,w,h])=>{document.getElementById('style').value=id;document.getElementById('sticker-shape').value=shape;if(!ECC_APP.render())throw Error('render');const root=document.querySelector('#card-preview > svg'),q=root.querySelector('svg'),icon=root.querySelector('[data-ecc-collection-icon]');if(!icon||root.querySelectorAll('svg').length!==1||q.getAttribute('width')!=='400'||q.getAttribute('height')!=='400'||q.querySelector('rect').getAttribute('fill')!=='#fff'||q.querySelector('path').getAttribute('fill')!=='#000'||root.getAttribute('width')!==w+'mm'||root.getAttribute('height')!==h+'mm')throw Error('geometry');const svg=new XMLSerializer().serializeToString(root);const b=await ECC_APP.pngFromSVG(svg,900,Math.round(900*h/w));return await new Promise((ok,fail)=>{const reader=new FileReader();reader.onload=()=>ok(reader.result);reader.onerror=fail;reader.readAsDataURL(b)})}''',[row[0],shape,w,h])
    data=base64.b64decode(out.split(',',1)[1]);got=decode(data)
    if got!=expected:
     retry+=1
     data2=page.evaluate('''async ([w,h])=>{const svg=new XMLSerializer().serializeToString(document.querySelector('#card-preview > svg'));const b=await ECC_APP.pngFromSVG(svg,1400,Math.round(1400*h/w));return await new Promise((ok,fail)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=fail;r.readAsDataURL(b)})}''',[w,h])
     got=decode(base64.b64decode(data2.split(',',1)[1]))
    if got==expected:ok+=1
    else:bad.append((row[0],shape))
    if shape==row[10]:thumbs[row[0]]=Image.open(io.BytesIO(data)).convert('RGB')
  print('Collection',gi+1,'/10:',ok,'full sticker decodes; failures',len(bad),flush=True)
 print('Full sticker decode result:',ok,'/'+str(40*len(indices))+'; higher resolution rechecks:',retry,'; failures:',bad,flush=True)
 if os.getenv('ECC_CATALOGUE'):catalogue(groups,thumbs,Path(os.environ['ECC_CATALOGUE']),indices)
 assert ok==40*len(indices),(ok,bad)
 if os.getenv('ECC_GROUPS') and 9 not in indices:
  assert not errors,errors;assert not [r for r in requests if r.startswith(('http://','https://'))],requests
  browser.close();raise SystemExit(0)
 assert page.locator('#nfc-preview').inner_text()==nfc_before
 for loc in ['hu','en','de','zh-CN']:
  page.locator('#locale').select_option(loc);page.evaluate("document.getElementById('style').value='cx-zone';ECC_APP.render()")
  assert page.locator('#style option').count()==508 and page.locator('#style').input_value()=='cx-zone';assert decode(page.locator('#card-preview > svg svg').screenshot())==page.locator('#payload').inner_text()
 print('Four locales PASS',flush=True)
 page.locator('#locale').select_option('hu');page.locator('#style').select_option('cx-wheelie');page.locator('#sticker-shape').select_option('rectangle')
 bg=Image.new('RGB',(1000,700),'#8492aa');ImageDraw.Draw(bg).rectangle((0,0,500,700),fill='#fce271');buf=io.BytesIO();bg.save(buf,format='PNG');page.locator('#bg-file').set_input_files({'name':'test.png','mimeType':'image/png','buffer':buf.getvalue()});page.wait_for_selector('#card-preview image');page.locator('#bg-opacity').fill('100');page.evaluate('ECC_APP.render()')
 with page.expect_download() as di:page.locator('#pngBtn').click()
 b=di.value.path().read_bytes();im=Image.open(io.BytesIO(b));assert im.size==(1654,1063) and abs(im.info['dpi'][0]-600)<.1;assert decode(b)==expected
 with page.expect_download() as di:page.locator('#svgBtn').click()
 s=di.value.path().read_text();assert 'width="70mm"' in s and 'data:image/jpeg;base64,' in s
 with page.expect_download() as di:page.locator('#projectSave').click()
 saved=di.value.path().read_bytes();assert json.loads(saved)['values']['style']=='cx-wheelie'
 page.locator('#format').select_option('card');page.wait_for_function("document.querySelectorAll('#style option').length===20");assert page.locator('#style').input_value()=='classic'
 page.locator('#projectFile').set_input_files({'name':'synthetic.ecc','mimeType':'application/json','buffer':saved});page.wait_for_function("document.getElementById('style').value==='cx-wheelie'");page.wait_for_selector('#card-preview image');assert page.locator('#format').input_value()=='sticker' and page.locator('#style option').count()==508;assert page.locator('#payload').inner_text()==expected
 print('Custom background, SVG/600 DPI PNG, new-style project restore and card isolation PASS',flush=True)
 assert not errors,errors;assert not [r for r in requests if r.startswith(('http://','https://'))],requests
 print('No JS runtime errors or HTTP requests PASS',flush=True)
 browser.close()

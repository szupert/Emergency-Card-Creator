"""Synthetic offline sticker renderer regression; no network or private data."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw, ImageFont
import cv2, numpy as np, io, os, json
ROOT=Path(__file__).resolve().parents[1]
cv2.setNumThreads(1)
scanner=cv2.QRCodeDetector()
def scan(data):
 return scanner.detectAndDecode(np.asarray(Image.open(io.BytesIO(data)).convert('RGB')))[0]
def inline_html():
 s=(ROOT/'index.html').read_text(encoding='utf-8').replace('<link rel="stylesheet" href="assets/style.css">','<style>'+(ROOT/'assets/style.css').read_text(encoding='utf-8')+'</style>')
 for f in ['qrcode.min.js','i18n.js','nfc.js','nfc-ui.js','extensions.js','sticker-templates.js','sticker-collection.js','sticker-extreme.js','sticker-characters.js','app.js','project-tools.js']:
  s=s.replace('<script src="assets/'+f+'"></script>','<script>'+(ROOT/'assets'/f).read_text(encoding='utf-8')+'</script>')
 return s
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
 ctx=browser.new_context(accept_downloads=True,offline=True,viewport={'width':1360,'height':1000})
 page=ctx.new_page();errors=[];requests=[]
 page.on('pageerror',lambda e: errors.append(str(e)));page.on('request',lambda r: requests.append(r.url))
 page.set_content(inline_html());page.locator('#demoBtn').click();page.wait_for_selector('#card-preview > svg')
 assert page.locator('#style option').count()==20
 page.locator('#format').select_option('sticker');page.wait_for_function("document.querySelectorAll('#style option').length===508")
 page.locator('#name').fill('Minta Őri Árpád');page.locator('#allergy').fill('Unknown');page.locator('#blood').select_option('B+')
 styles=page.locator('#style option').evaluate_all('(o)=>o.map(x=>({id:x.value,label:x.textContent})).filter(x=>x.id.startsWith("st-"))');assert len(styles)==20
 thumbs=[];num=0;full_ok=0;full_fail=[]
 for style in styles:
  page.locator('#sticker-shape').select_option('auto');page.locator('#style').select_option(style['id']);page.wait_for_timeout(40)
  art=page.locator('#card-preview > svg');qr=art.locator('svg');assert qr.count()==1
  expected=page.locator('#payload').inner_text();assert 'Minta Őri Árpád' in expected
  shot=art.screenshot();thumbs.append((style['label'],Image.open(io.BytesIO(shot)).convert('RGB')))
  for shape in ['circle','square','rectangle','large']:
   page.locator('#sticker-shape').select_option(shape);page.wait_for_timeout(30)
   assert qr.get_attribute('width')=='400' and qr.get_attribute('height')=='400'
   assert art.get_attribute('width')=={'circle':'65mm','square':'60mm','rectangle':'70mm','large':'80mm'}[shape]
   assert art.get_attribute('height')=={'circle':'65mm','square':'60mm','rectangle':'45mm','large':'80mm'}[shape]
   assert qr.locator('rect').get_attribute('fill')=='#fff' and qr.locator('path').get_attribute('fill')=='#000'
   assert scan(qr.screenshot())==expected,(style['id'],shape)
   num+=1
   data=art.screenshot();got=scan(data)
   if got!=expected:
    # Resolution-sensitive decoders get one controlled higher-resolution render.
    svg=art.evaluate('(e)=>new XMLSerializer().serializeToString(e)')
    png=page.evaluate('''async (s)=>{const b=await ECC_APP.pngFromSVG(s,1200,Math.round(1200*Number(/height="([0-9.]+)mm"/.exec(s)[1])/Number(/width="([0-9.]+)mm"/.exec(s)[1])));return Array.from(new Uint8Array(await b.arrayBuffer()))}''',svg)
    got=scan(bytes(png))
   if got==expected:full_ok+=1
   else:full_fail.append((style['id'],shape))
 print('20 new sticker styles x 4 shapes: cropped 40 mm QR decode PASS',num,flush=True)
 print('Whole sticker decode:',full_ok,'/80; failed:',full_fail,flush=True)
 assert num==80 and full_ok==80,full_fail
 page.locator('#sticker-shape').select_option('auto');page.locator('#style').select_option('st-medical')
 for language in ['hu','en','de','zh-CN']:
  page.locator('#locale').select_option(language);page.wait_for_timeout(50)
  assert page.locator('#style option').count()==508 and page.locator('#style').input_value()=='st-medical'
  assert scan(page.locator('#card-preview > svg svg').screenshot())==page.locator('#payload').inner_text()
 print('Four locales: new style selection and QR PASS',flush=True)
 page.locator('#locale').select_option('hu')
 bg=Image.new('RGB',(1400,800),'#4381a8');draw=ImageDraw.Draw(bg);draw.rectangle((300,0,1200,800),fill='#e1c133');buf=io.BytesIO();bg.save(buf,format='PNG')
 page.locator('#bg-file').set_input_files({'name':'test.png','mimeType':'image/png','buffer':buf.getvalue()});page.wait_for_selector('#card-preview image');page.locator('#bg-opacity').fill('100');page.locator('#style').select_option('st-touring');page.locator('#sticker-shape').select_option('rectangle');page.wait_for_timeout(50)
 qr=page.locator('#card-preview > svg svg');art=page.locator('#card-preview > svg');assert scan(qr.screenshot())==page.locator('#payload').inner_text();assert art.locator('image').get_attribute('opacity')=='1';assert scan(art.screenshot())==page.locator('#payload').inner_text()
 with page.expect_download() as di:page.locator('#svgBtn').click()
 svg=di.value.path().read_text();assert 'width="70mm"' in svg and 'height="45mm"' in svg and 'data:image/jpeg;base64,' in svg
 with page.expect_download() as di:page.locator('#pngBtn').click()
 png=di.value.path().read_bytes();img=Image.open(io.BytesIO(png));assert img.size==(1654,1063) and abs(img.info['dpi'][0]-600)<.1;assert scan(png)==page.locator('#payload').inner_text()
 print('Custom artwork (100% opacity), SVG and actual 600 dpi PNG PASS',flush=True)
 before=page.locator('#payload').inner_text();nfc=page.locator('#nfc-preview').inner_text()
 with page.expect_download() as di:page.locator('#projectSave').click()
 saved=di.value.path().read_bytes();assert json.loads(saved)['values']['style']=='st-touring'
 page.locator('#format').select_option('card');page.wait_for_function("document.querySelectorAll('#style option').length===20");assert page.locator('#style').input_value()=='classic'
 page.locator('#projectFile').set_input_files({'name':'synthetic.ecc','mimeType':'application/json','buffer':saved});page.wait_for_function("document.getElementById('style').value==='st-touring'");page.wait_for_selector('#card-preview image')
 assert page.locator('#format').input_value()=='sticker' and page.locator('#style option').count()==508 and page.locator('#sticker-shape').input_value()=='rectangle';assert page.locator('#payload').inner_text()==before and page.locator('#nfc-preview').inner_text()==nfc
 broken=json.loads(saved);broken['values']['format']='card';page.locator('#projectFile').set_input_files({'name':'invalid.ecc','mimeType':'application/json','buffer':json.dumps(broken).encode()});page.wait_for_timeout(150)
 assert page.locator('#style').input_value()=='st-touring' and page.locator('#format').input_value()=='sticker'
 print('Project round-trip, 20/508 option counts, invalid format/style rejection, NFC unchanged PASS',flush=True)
 assert not errors,errors;assert not [r for r in requests if r.startswith(('http://','https://'))],requests
 if os.getenv('ECC_CATALOGUE'):
  sheet=Image.new('RGB',(1600,1810),'#f2f3f5');d=ImageDraw.Draw(sheet);f='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf';bold='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
  d.text((40,26),'Emergency Card Creator · 20 új matrica',fill='#111820',font=ImageFont.truetype(bold,36));d.text((42,76),'Működő generátorból · fiktív mintaadatok · 40 mm QR (a fizikai nyomaton)',fill='#4c5961',font=ImageFont.truetype(f,20))
  for k,(label,im) in enumerate(thumbs):
   x=40+(k%4)*385;y=126+(k//4)*332;d.rounded_rectangle((x,y,x+365,y+315),radius=15,fill='#ffffff',outline='#d5dadf',width=2)
   im.thumbnail((330,264),Image.Resampling.LANCZOS);sheet.paste(im,(x+(365-im.width)//2,y+12+(264-im.height)//2));fs=20
   while d.textlength(label,font=ImageFont.truetype(bold,fs))>345 and fs>12:fs-=1
   d.text((x+12,y+282),label,fill='#20252a',font=ImageFont.truetype(bold,fs))
  sheet.save(os.getenv('ECC_CATALOGUE'))
 browser.close();print('No network requests or JS runtime errors PASS',flush=True)

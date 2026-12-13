"""ECC v1.8: offline browser test of actual character artwork and QR exports.
All payloads are fictional. Full repository is required by default; set
ECC_SCOPED_QA=1 only for local testing without the unchanged v1.6 collection.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw, ImageFont
import cv2, numpy as np, io, os, re, json, base64
ROOT=Path(__file__).resolve().parents[1]
cv2.setNumThreads(1)
scanner=cv2.QRCodeDetector()
def decode(im):
 if im.mode=='RGBA':
  back=Image.new('RGBA',im.size,'white');back.alpha_composite(im);im=back.convert('RGB')
 return scanner.detectAndDecode(np.asarray(im.convert('RGB')))[0]
def inline_html():
 s=(ROOT/'index.html').read_text(encoding='utf-8').replace('<link rel="stylesheet" href="assets/style.css">','<style>'+(ROOT/'assets/style.css').read_text(encoding='utf-8')+'</style>')
 def script(m):
  p=ROOT/m[1]
  if not p.exists() and os.environ.get('ECC_SCOPED_QA')=='1' and p.name=='sticker-collection.js':
   print('SCOPED QA: unchanged v1.6 collection omitted locally',flush=True);return ''
  return '<script>'+p.read_text(encoding='utf-8')+'</script>'
 return re.sub(r'<script src="(assets/[^"<>]+)"></script>',script,s)
def raster(page,svg,w,h):
 b=page.evaluate('''async ([svg,w,h])=>{const blob=await ECC_APP.pngFromSVG(svg,w,h,true);return await new Promise((ok,fail)=>{let r=new FileReader();r.onload=()=>ok(r.result.split(',')[1]);r.onerror=fail;r.readAsDataURL(blob)})}''',[svg,w,h])
 return Image.open(io.BytesIO(base64.b64decode(b))).convert('RGBA')
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
 ctx=browser.new_context(accept_downloads=True,offline=True,viewport={'width':1360,'height':1000})
 page=ctx.new_page();errors=[];requests=[]
 page.on('pageerror',lambda e: errors.append(str(e)));page.on('request',lambda r: requests.append(r.url))
 page.set_content(inline_html());page.locator('#demoBtn').click();page.wait_for_selector('#card-preview > svg')
 assert page.locator('#style option').count()==20
 page.locator('#format').select_option('sticker');page.evaluate('ECC_APP.render()')
 expect_total=508 if (ROOT/'assets/sticker-collection.js').exists() else 408
 assert page.locator('#style option').count()==expect_total
 page.locator('#name').fill('Minta Őri Árpád');page.locator('#allergy').fill('Nem ismert');page.locator('#blood').select_option('B+')
 page.evaluate('ECC_APP.render()');expected=page.locator('#payload').inner_text();assert 'Minta Őri Árpád' in expected
 before_nfc=page.locator('#nfc-preview').inner_text()
 styles=page.locator('#style option').evaluate_all('(o)=>o.map(x=>({id:x.value,label:x.textContent})).filter(x=>x.id.startsWith("dc-"))');assert len(styles)==8
 thumbs=[];dims=[];outlines=set()
 for style in styles:
  page.locator('#style').select_option(style['id']);page.evaluate('ECC_APP.render()');art=page.locator('#card-preview > svg');qr=art.locator('svg');assert qr.count()==1
  assert qr.get_attribute('width')=='400' and qr.get_attribute('height')=='400'
  assert page.locator('#sticker-shape').is_disabled() and page.locator('#diecut-hint').is_visible()
  geometry=art.evaluate('''e=>{const q=e.querySelector('svg'),cut=e.querySelector('[data-ecc-cut-outline]'),x=+q.getAttribute('x'),y=+q.getAttribute('y');return {contained:[[x-3,y-3],[x+403,y-3],[x-3,y+403],[x+403,y+403]].every(([x,y])=>cut.isPointInFill(new DOMPoint(x,y))),path:cut.getAttribute('d'),w:parseFloat(e.getAttribute('width')),h:parseFloat(e.getAttribute('height'))}}''')
  assert geometry['contained'],(style['id'],'QR outside contour')
  outlines.add(geometry['path']);dims.append((geometry['w'],geometry['h']))
  assert qr.locator('rect').get_attribute('fill')=='#fff' and qr.locator('path').get_attribute('fill')=='#000'
  svg=art.evaluate('(e)=>new XMLSerializer().serializeToString(e)')
  w,h=geometry['w'],geometry['h'];im=raster(page,svg,1600,round(1600*h/w));assert im.getpixel((0,0))[3]==0
  got=decode(im);assert got==expected,(style['id'],got,expected)
  assert page.locator('#nfc-preview').inner_text()==before_nfc
  thumbs.append((style['label'],im.copy(),w,h));print(style['id'],f'{w}x{h} mm','whole-art QR and contour PASS',flush=True)
 assert len(outlines)==8 and len(set(dims))==8
 page.locator('#style').select_option('dc-robot-hold');page.evaluate('ECC_APP.render()')
 with page.expect_download() as di:page.locator('#pngBtn').click()
 im=Image.open(di.value.path());assert im.mode=='RGBA' and im.getpixel((0,0))[3]==0 and abs(im.info['dpi'][0]-600)<.1
 assert im.size==(round(105*600/25.4),round(79*600/25.4));assert decode(im)==expected
 with page.expect_download() as di:page.locator('#svgBtn').click()
 txt=di.value.path().read_text();assert 'width="105mm"' in txt and 'data-ecc-cut-outline' in txt
 print('Actual transparent 600 DPI PNG + SVG export PASS',flush=True)
 bg=Image.new('RGB',(800,600),'#b32c70');draw=ImageDraw.Draw(bg);draw.rectangle((300,0,800,600),fill='#42d7d0');buf=io.BytesIO();bg.save(buf,format='PNG')
 page.locator('#bg-file').set_input_files({'name':'test.png','mimeType':'image/png','buffer':buf.getvalue()});page.wait_for_selector('#card-preview image');page.locator('#bg-opacity').fill('100');page.evaluate('ECC_APP.render()')
 art=page.locator('#card-preview > svg');svg=art.evaluate('(e)=>new XMLSerializer().serializeToString(e)');assert 'data:image/jpeg;base64,' in svg and art.locator('image').get_attribute('opacity')=='1';assert decode(raster(page,svg,1600,round(1600*79/105)))==expected
 print('Local custom background at 100% opacity, QR protected PASS',flush=True)
 with page.expect_download() as di:page.locator('#projectSave').click()
 saved=di.value.path().read_bytes();assert json.loads(saved)['values']['style']=='dc-robot-hold'
 page.locator('#format').select_option('card');page.evaluate('ECC_APP.render()');assert page.locator('#style option').count()==20
 page.locator('#projectFile').set_input_files({'name':'test.ecc','mimeType':'application/json','buffer':saved});page.wait_for_function("document.getElementById('style').value==='dc-robot-hold'")
 assert page.locator('#sticker-shape').is_disabled() and page.locator('#payload').inner_text()==expected
 page.wait_for_selector('#card-preview image')
 for language in ['en','de','zh-CN','hu']:
  page.locator('#locale').select_option(language);page.evaluate('ECC_APP.render()');assert page.locator('#style').input_value()=='dc-robot-hold' and page.locator('#diecut-hint').inner_text()
  assert decode(Image.open(io.BytesIO(page.locator('#card-preview > svg svg').screenshot())))==page.locator('#payload').inner_text()
 print('Four locales and .ecc restore PASS',flush=True)
 page.locator('#style').select_option('classic');page.evaluate('ECC_APP.render()');assert not page.locator('#sticker-shape').is_disabled() and not page.locator('#diecut-hint').is_visible()
 assert decode(Image.open(io.BytesIO(page.locator('#card-preview > svg svg').screenshot())))==expected
 print('Return to legacy style and QR PASS',flush=True)
 assert not errors,errors;assert not [r for r in requests if r.startswith(('http://','https://'))],requests
 print('Offline browser; no network or JS errors PASS',flush=True)
 if os.getenv('ECC_CATALOGUE'):
  sheet=Image.new('RGB',(1800,1890),'#e9edf0');draw=ImageDraw.Draw(sheet);font='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf';bold='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
  draw.text((40,27),'Emergency Card Creator · karakteres matricák',font=ImageFont.truetype(bold,43),fill='#17252e')
  draw.text((43,85),'Valódi, 40 mm-es QR · egyedi körvonal · saját vektoros illusztráció · fiktív mintaadat',font=ImageFont.truetype(font,24),fill='#4c6069')
  for i,(label,im,w,h) in enumerate(thumbs):
   x=38+(i%4)*435;y=145+(i//4)*860
   draw.rounded_rectangle((x,y,x+413,y+830),radius=22,fill='#fdfdfd',outline='#d1d8dd',width=2)
   im.thumbnail((380,715),Image.Resampling.LANCZOS);sheet.paste(im,(x+(413-im.width)//2,y+20+(715-im.height)//2),im)
   # wrap the long Hungarian labels using measured text width
   words=label.split();lines=[];line='';f=ImageFont.truetype(bold,23)
   for word in words:
    test=(line+' '+word).strip()
    if draw.textlength(test,font=f)>380 and line:lines.append(line);line=word
    else:line=test
   if line:lines.append(line)
   for j,l in enumerate(lines[:2]):draw.text((x+15,y+743+j*27),l,font=f,fill='#1d2c37')
   draw.text((x+15,y+802),f'{w:g} × {h:g} mm',font=ImageFont.truetype(font,19),fill='#536875')
  sheet.save(os.getenv('ECC_CATALOGUE'))
 browser.close()

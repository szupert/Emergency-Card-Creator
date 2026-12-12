"""Local, network-free Chromium regression. Uses fictitious data only."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image
import cv2,numpy as np,io,os,re,json
root=Path(__file__).parent
scanner=cv2.QRCodeDetector()
def scan_png(data):
 return scanner.detectAndDecode(np.asarray(Image.open(io.BytesIO(data)).convert('RGB')))[0]
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
 ctx=browser.new_context(accept_downloads=True,offline=True,viewport={'width':1360,'height':1000})
 page=ctx.new_page(); errors=[]; requests=[]
 page.on('pageerror',lambda e: errors.append(str(e)));page.on('request',lambda r: requests.append(r.url))
 html=(root/'index.html').read_text()
 html=html.replace('<link rel="stylesheet" href="assets/style.css">','<style>'+(root/'assets/style.css').read_text()+'</style>')
 for name in ['qrcode.min.js','i18n.js','nfc.js','extensions.js','app.js']:
  html=html.replace('<script src="assets/'+name+'"></script>','<script>'+(root/'assets'/name).read_text()+'</script>')
 page.set_content(html);assert page.locator('#pngBtn').is_disabled();page.locator('#demoBtn').click();page.wait_for_selector('#card-preview svg')
 assert page.locator('#locale').input_value()=='hu'
 assert page.locator('#style option').count()==20
 page.locator('#name').fill('Minta Őri Árpád');page.locator('#allergy').fill('Nem ismert');page.locator('#blood').select_option('B+')
 results=[]
 for lang in ['hu','en','de','zh-CN']:
  page.locator('#locale').select_option(lang);page.wait_for_timeout(70)
  if lang=='zh-CN':page.locator('#name').fill('示例姓名');page.locator('#allergy').fill('未知')
  else:page.locator('#name').fill('Minta Őri Árpád');page.locator('#allergy').fill('Unknown')
  page.wait_for_timeout(70); expected=page.locator('#payload').inner_text(); assert expected and 'https://' not in expected
  with page.expect_download() as di:page.locator('#qrBtn').click()
  data=di.value.path().read_bytes(); assert scan_png(data)==expected,(lang,scan_png(data),expected)
  results.append(lang)
 print('Four-language QR PNG round-trip:',results)
 page.locator('#locale').select_option('hu');page.locator('#name').fill('Minta Őri Árpád');page.locator('#allergy').fill('Nem ismert');page.wait_for_timeout(70)
 styles=page.locator('#style option').evaluate_all('(o)=>o.map(x=>x.value)');count=0
 # Generate all 40 variants, render each card SVG and decode cropped QR with exact quiet zone.
 for fmt in ['card','sticker']:
  page.locator('#format').select_option(fmt)
  for style in styles:
   page.locator('#style').select_option(style);page.wait_for_timeout(45)
   svg=page.locator('#card-preview > svg'); assert svg.count()==1
   qr=svg.locator('svg');assert qr.get_attribute('width')=='400';assert qr.get_attribute('height')=='400'
   assert scan_png(qr.screenshot())==page.locator('#payload').inner_text(),(fmt,style)
   assert svg.get_attribute('width') in ['85.6mm','65mm','60mm','70mm']
   count+=1
 print('40 style variants: QR render/scan PASS',count)
 page.locator('#format').select_option('card');page.locator('#style').select_option('classic');page.wait_for_timeout(70)
 with page.expect_download() as di:page.locator('#pngBtn').click()
 img=Image.open(di.value.path());assert img.size==(2022,1275);assert abs(img.info['dpi'][0]-600)<.1
 print('PNG 600 dpi metadata and card dimensions PASS',img.size,img.info['dpi'])
 with page.expect_download() as di:page.locator('#svgBtn').click()
 txt=di.value.path().read_text();assert 'width="85.6mm"' in txt and 'height="53.98mm"' in txt
 with page.expect_download() as di:page.locator('#txtBtn').click()
 assert di.value.path().read_text().rstrip('\n')==page.locator('#payload').inner_text()
 print('SVG/TXT export PASS')
 page.locator('#name').fill('');page.wait_for_timeout(70);assert page.locator('#pngBtn').is_disabled();assert page.locator('#payload').inner_text()==''
 page.locator('#name').fill('中'*65);page.locator('#allergy').fill('中'*90);page.wait_for_timeout(70);assert page.locator('#svgBtn').is_disabled();assert page.locator('#card-preview svg').count()==0
 print('Required-field and byte-overflow fail-closed PASS')
 page.locator('#name').fill('Minta Őri Árpád');page.locator('#allergy').fill('A'*90);page.wait_for_timeout(70);assert 'Lásd a QR-kódot' in page.locator('#card-preview').inner_text();assert 'A'*90 in page.locator('#payload').inner_text()
 print('Long allergy not silently truncated PASS')
 page.locator('#allergy').fill('Nem ismert');page.wait_for_timeout(70)
 # v1.2: independent QR/NFC field selection and byte-exact writer outputs.
 page.locator('#extra-title').click()
 page.locator('#taj').fill('000000000');page.locator('#qr-core-taj').uncheck()
 page.locator('#ext-ice1').fill('DEMO CONTACT +36000000000');page.locator('#ext-meds').fill('TEST ONLY');page.locator('#qr-ice1').check();page.locator('#nfc-meds').uncheck()
 page.locator('#nfc-url').fill('https://example.com/p/demo');page.wait_for_timeout(120)
 qrtext=page.locator('#payload').inner_text();nfctext=page.locator('#nfc-preview').inner_text()
 assert not any(line.startswith('TAJ:') for line in qrtext.splitlines()) and '000 000 000' not in page.locator('#card-preview').inner_text()
 assert 'TAJ: 000000000' in nfctext and 'DEMO CONTACT' in qrtext and 'DEMO CONTACT' in nfctext
 assert 'TEST ONLY' not in nfctext and 'https://' not in qrtext and 'https://example.com/p/demo' in nfctext
 with page.expect_download() as di:page.locator('#jobBtn').click()
 job=json.loads(di.value.path().read_text()); assert job['schema']=='ecc-nfc-job/v1' and job['tag']=='NTAG216' and job['capacity_bytes']==872
 with page.expect_download() as di:page.locator('#ndefBtn').click()
 ndef=di.value.path().read_bytes();assert ndef==bytes.fromhex(job['ndef_hex'])
 with page.expect_download() as di:page.locator('#tlvBtn').click()
 tlv=di.value.path().read_bytes();assert tlv==bytes.fromhex(job['type2_tlv_hex']) and tlv[0]==3 and tlv[-1]==254 and len(tlv)==job['used_bytes']
 start=4 if tlv[1]==255 else 2;assert tlv[start:-1]==ndef
 with page.expect_download() as di:page.locator('#hexBtn').click()
 assert job['ndef_hex'] in di.value.path().read_text()
 # Independently parse NDEF binary; no reliance on JavaScript's own manifest.
 def decode_ndef(data):
  p=0;out=[]
  while p<len(data):
   flag=data[p];typelen=data[p+1];p+=2;size=1 if flag&16 else 4;n=int.from_bytes(data[p:p+size],'big');p+=size;typ=data[p:p+typelen];p+=typelen;pl=data[p:p+n];p+=n
   assert (flag&7)==1 and bool(flag&128)==(not out) and bool(flag&64)==(p==len(data)) and len(pl)==n
   if typ==b'T':
    z=pl[0]&63;out.append({'type':'text','language':pl[1:1+z].decode(),'encoding':'utf-8','text':pl[1+z:].decode()})
   elif typ==b'U':out.append({'type':'uri','uri':['','http://www.','https://www.','http://','https://'][pl[0]]+pl[1:].decode()})
   else:raise AssertionError(typ)
  return out
 assert decode_ndef(ndef)==job['records']
 page.locator('#nfc-mode').select_option('url-first');page.wait_for_timeout(60)
 with page.expect_download() as di:page.locator('#ndefBtn').click()
 assert decode_ndef(di.value.path().read_bytes())[0]['type']=='uri'
 page.locator('#nfc-chip').select_option('NTAG213');page.wait_for_timeout(60);assert page.locator('#ndefBtn').is_disabled();assert not page.locator('#svgBtn').is_disabled()
 page.locator('#nfc-chip').select_option('NTAG216');page.locator('#nfc-mode').select_option('text-only');page.wait_for_timeout(60)
 with page.expect_download() as di:page.locator('#ndefBtn').click()
 assert len(decode_ndef(di.value.path().read_bytes()))==1
 print('NFC exports, independent decode, record order, selection, capacity separation PASS')
 # Local background, independent sticker shape, 40 mm QR and wallpaper.
 bg=Image.new('RGB',(1800,900),'#274c80');from PIL import ImageDraw
 dr=ImageDraw.Draw(bg);dr.rectangle((800,0,1800,900),fill='#e8a23c');buf=io.BytesIO();bg.save(buf,format='PNG')
 page.locator('#bg-file').set_input_files({'name':'test-background.png','mimeType':'image/png','buffer':buf.getvalue()})
 page.wait_for_selector('#card-preview image');assert page.locator('#card-preview image').get_attribute('href').startswith('data:image/jpeg;base64,')
 assert '1600 × 800' in page.locator('#bg-status').inner_text()
 page.locator('#format').select_option('sticker')
 for shape in ['circle','square','rectangle','large']:
  page.locator('#sticker-shape').select_option(shape);page.wait_for_timeout(90)
  qr=page.locator('#card-preview > svg svg');assert qr.get_attribute('width')=='400';assert scan_png(qr.screenshot())==page.locator('#payload').inner_text()
  with page.expect_download() as di:page.locator('#svgBtn').click()
  content=di.value.path().read_text();assert 'data:image/jpeg;base64,' in content
  with page.expect_download() as di:page.locator('#pngBtn').click()
  im=Image.open(di.value.path());assert im.info['dpi'][0]>599
  assert scan_png(qr.screenshot())==page.locator('#payload').inner_text()
 page.locator('#bg-opacity').fill('80');page.locator('#bg-fit').select_option('contain');page.wait_for_timeout(60)
 assert page.locator('#card-preview image').get_attribute('opacity')=='0.8'
 with page.expect_download() as di:page.locator('#wallpaperBtn').click()
 wall=Image.open(di.value.path());assert wall.size==(1080,1920)
 assert scanner.detectAndDecode(np.asarray(wall.crop((200,737,880,1417)).convert('RGB')))[0]==page.locator('#payload').inner_text()
 print('Custom local artwork, 4 shapes, SVG/PNG export, wallpaper QR PASS')
 page.locator('#bg-clear').click();assert page.locator('#card-preview image').count()==0
 page.locator('#clearBtn').click();assert page.locator('#ndefBtn').is_disabled() and page.locator('#svgBtn').is_disabled()
 page.locator('#demoBtn').click();page.locator('#format').select_option('card');page.locator('#style').select_option('classic');page.locator('#nfc-mode').select_option('text-first');page.wait_for_timeout(100)
 print('Clear resets personal data and export state PASS')
 page.screenshot(path=str(root/'preview.png'),full_page=True)
 page.emulate_media(media='print');page.pdf(path=str(root/'print-test.pdf'),prefer_css_page_size=True,print_background=True)
 assert not errors,errors
 assert not [r for r in requests if r.startswith(('http://','https://'))],requests
 print('No JS errors or HTTP requests; offline inlined static source PASS')
 browser.close()

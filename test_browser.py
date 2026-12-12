"""Local, network-free Chromium regression. Uses fictitious data only."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image
import cv2,numpy as np,io,os,re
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
 for name in ['qrcode.min.js','i18n.js','app.js']:
  html=html.replace('<script src="assets/'+name+'"></script>','<script>'+(root/'assets'/name).read_text()+'</script>')
 page.set_content(html);page.wait_for_selector('#card-preview svg')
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
 page.screenshot(path=str(root/'preview.png'),full_page=True)
 page.emulate_media(media='print');page.pdf(path=str(root/'print-test.pdf'),prefer_css_page_size=True,print_background=True)
 assert not errors,errors
 assert not [r for r in requests if r.startswith(('http://','https://'))],requests
 print('No JS errors or HTTP requests; offline inlined static source PASS')
 browser.close()

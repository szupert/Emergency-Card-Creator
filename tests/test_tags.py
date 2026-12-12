"""Offline Chromium QA: all dimensions, languages, exports and chip selector."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image
import os, io, re, json, cv2, numpy as np
ROOT=Path(__file__).resolve().parents[1]

def inline(name):
 s=(ROOT/name).read_text()
 s=re.sub(r'<link rel="stylesheet" href="(assets/[^"\n]+)">', lambda m:'<style>'+(ROOT/m[1]).read_text()+'</style>',s)
 return re.sub(r'<script src="(assets/[^"\n]+)"></script>',lambda m:'<script>'+(ROOT/m[1]).read_text()+'</script>',s)
def scan(p): return cv2.QRCodeDetector().detectAndDecode(np.asarray(Image.open(io.BytesIO(p)).convert('RGB')))[0]

def ndef_text(data):
 f,tl=data[:2]; assert f&0xc0==0xc0 and f&7==1 and tl==1
 nlen=1 if f&16 else 4;p=2+nlen;n=int.from_bytes(data[2:p],'big');assert data[p]==84;p+=1;assert len(data[p:])==n
 k=data[p]&63; return data[p+1:p+1+k].decode(),data[p+1+k:].decode()

with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox']);ctx=b.new_context(offline=True,accept_downloads=True,viewport={'width':1360,'height':1000});page=ctx.new_page();page.set_default_timeout(5000);errors=[];requests=[];page.on('pageerror',lambda e: errors.append(str(e)));page.on('request',lambda r:requests.append(r.url));page.set_content(inline('tags.html'));assert page.locator('#tag-svg').is_disabled()
 page.locator('#tag-demo').click();assert page.locator('#tag-chip option').count()==48
 for lang in ['hu','en','de','zh-CN']:
  page.locator('#tag-lang').select_option(lang);page.locator('#tag-kind').select_option('pet');page.locator('#tag-owner').fill('示例姓名' if lang=='zh-CN' else 'Minta Őri');page.locator('#tag-pet').fill('示例犬' if lang=='zh-CN' else 'Morzsi');page.locator('#tag-phone').fill('+36000000000');page.locator('#tag-shape').select_option('r38');assert not page.locator('#tag-svg').is_disabled(),lang
  text=page.locator('#tag-payload').inner_text();assert len(text.splitlines())==3 and 'https:' not in text
  with page.expect_download() as di:page.locator('#tag-qr-png').click()
  img=di.value.path().read_bytes();assert scan(img)==text,(lang,scan(img),text)
  with page.expect_download() as di:page.locator('#tag-ndef').click()
  assert ndef_text(di.value.path().read_bytes())==(lang,text)
 print('Four locales: QR and offline NFC text roundtrip PASS')
 # Each physical size gets a fresh page/context: avoid Chromium repeated-download throttling.
 dims={'pet':{'r30':(30,30),'r38':(38,38),'b38':(38,25),'b50':(50,36)},'luggage':{'l75':(75,30),'l80':(80,40),'l90':(90,50)}}
 ctx.close()
 def open_tag():
  c=b.new_context(offline=True,accept_downloads=True,viewport={'width':1360,'height':1000});p=c.new_page();p.set_default_timeout(5000);p.on('pageerror',lambda e: errors.append(str(e)));p.on('request',lambda r:requests.append(r.url));p.set_content(inline('tags.html'));p.locator('#tag-demo').click();return c,p
 for kind,formats in dims.items():
  for fmt,(width,height) in formats.items():
   ctx,page=open_tag();page.locator('#tag-kind').select_option(kind);page.locator('#tag-shape').select_option(fmt);page.locator('#tag-style').select_option('engrave');assert not page.locator('#tag-svg').is_disabled(),(fmt,page.locator('#tag-status').inner_text())
   with page.expect_download() as di:page.locator('#tag-svg').click()
   data=di.value.path().read_text();assert f'width="{width}mm" height="{height}mm"' in data and '<circle' not in data and '<path' not in data
   assert 'Morzsi' in data if kind=='pet' else 'Morzsi' not in data
   assert '+36000000000' in data and 'Minta Elek' in data
   bounds=page.locator('#tag-preview text').evaluate_all('(xs)=>xs.map(x=>{let b=x.getBBox();return [b.x,b.y,b.width,b.height]})')
   safe={'r30':(4,8,22,15),'r38':(5,9,28,21),'b38':(8,7.5,23,10),'b50':(10,10,31,16),'l75':(12,3,59,24),'l80':(17,7,50,26),'l90':(12,5,74,40)}[fmt]
   sx,sy,sw,sh=safe
   assert all(x>=sx-.15 and y>=sy-.15 and x+ww<=sx+sw+.15 and y+hh<=sy+sh+.15 for x,y,ww,hh in bounds),(fmt,bounds,safe)
   with page.expect_download() as di:page.locator('#tag-png').click()
   img=Image.open(di.value.path());assert img.size==(round(width*600/25.4),round(height*600/25.4)) and abs(img.info['dpi'][0]-600)<.1
   print(fmt, 'SVG / PNG PASS');ctx.close()
 print('7 blank sizes, actual SVG bounding boxes, engraving without cut/holes, 600dpi PNG PASS')
 ctx,page=open_tag();page.locator('#tag-kind').select_option('luggage')
 assert len(page.locator('#tag-payload').inner_text().splitlines())==2
 page.locator('#tag-kind').select_option('pet');page.locator('#tag-shape').select_option('r30');page.locator('#tag-owner').fill('W'*65);assert page.locator('#tag-svg').is_disabled();assert page.locator('#tag-preview svg').count()==0
 page.locator('#tag-demo').click();page.locator('#tag-phone').fill('bad');assert page.locator('#tag-ndef').is_disabled() and page.locator('#tag-svg').is_disabled();page.locator('#tag-demo').click()
 page.locator('#tag-chip').select_option('NTAG210');assert page.locator('#tag-ndef').is_disabled();page.locator('#tag-nfc-size').fill('40');assert page.locator('#tag-ndef').is_disabled()
 page.locator('#tag-chip').select_option('DESFire-EV3-2K');assert page.locator('#tag-ndef').is_disabled();page.locator('#tag-nfc-size').fill('1024');assert not page.locator('#tag-raw').is_disabled()
 with page.expect_download() as di:page.locator('#tag-job').click()
 job=json.loads(di.value.path().read_text());assert job['schema']=='ecc-nfc-job/v2' and job['family']=='type4';assert job['capacity_bytes']==1024 and 'type2_start_page' not in job
 with page.expect_download() as di:page.locator('#tag-raw').click()
 data=di.value.path().read_bytes();assert int.from_bytes(data[:2],'big')==len(data)-2 and data[2:]==bytes.fromhex(job['ndef_hex'])
 page.locator('#tag-chip').select_option('ICODE-SLIX2');page.locator('#tag-nfc-size').fill('280');assert not page.locator('#tag-ndef').is_disabled() and page.locator('#tag-raw').is_disabled()
 with page.expect_download() as di:page.locator('#tag-job').click()
 job=json.loads(di.value.path().read_text());assert job['family']=='type5' and 'type2_tlv_hex' not in job
 print('Missing capacity, overflow, Type4 NLEN, Type5 logical only, invalid phone, long name PASS')
 # Print with no real printer: inspect CSS units and trigger print root.
 page.locator('#tag-shape').select_option('r38');page.locator('#tag-style').select_option('gold');page.evaluate('window.print=()=>{}');page.locator('#tag-print').click();assert page.locator('#tag-print-root svg').get_attribute('width')=='38mm';page.evaluate("window.dispatchEvent(new Event('afterprint'))");assert page.locator('#tag-print-root').is_hidden()
 page.locator('#tag-chip').select_option('NTAG213');page.screenshot(path=str(ROOT/'tags-preview.png'),full_page=True)
 page.set_content(inline('index.html'));page.locator('#demoBtn').click();assert page.locator('#nfc-chip option').count()==48;page.locator('#nfc-chip').select_option('DESFire-EV3-2K');assert page.locator('#ndefBtn').is_disabled();page.locator('#nfc-size').fill('1000');assert not page.locator('#ndefBtn').is_disabled()
 with page.expect_download() as di:page.locator('#jobBtn').click()
 job=json.loads(di.value.path().read_text());assert job['family']=='type4' and job['capacity_bytes']==1000
 with page.expect_download() as di:page.locator('#projectSave').click()
 project=json.loads(di.value.path().read_text());assert project['values']['nfc-size']=='1000'
 page.locator('#nfc-chip').select_option('NTAG216');page.locator('#projectFile').set_input_files({'name':'test.ecc','mimeType':'application/json','buffer':json.dumps(project).encode()});page.wait_for_function("document.getElementById('nfc-size').value==='1000'");assert page.locator('#nfc-chip').input_value()=='DESFire-EV3-2K' and not page.locator('#ndefBtn').is_disabled()
 # Legacy project files lack the new optional setting.
 project['values']['nfc-chip']='NTAG216';del project['values']['nfc-size'];page.locator('#projectFile').set_input_files({'name':'old.ecc','mimeType':'application/json','buffer':json.dumps(project).encode()});page.wait_for_function("document.getElementById('nfc-chip').value==='NTAG216'");assert not page.locator('#ndefBtn').is_disabled()
 print('Main editor new chip selection and v1.3 project compatibility PASS')
 assert not errors,errors;assert not [r for r in requests if r.startswith(('http://','https://'))],requests
 print('No JS errors or HTTP requests (inlined offline sources) PASS');b.close()

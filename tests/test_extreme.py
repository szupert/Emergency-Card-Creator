"""Independent v1.7 render/QR regression with fictitious data, no network.
All 1440 SVG size and structure combinations, 360 whole-image QR scans.
ECC_ALL_SHAPES=1 optionally decodes all shapes. ECC_CATALOGUE=/path.png makes a sample sheet.
"""
from pathlib import Path
import io, os, base64
import cv2,numpy as np
from PIL import Image,ImageDraw,ImageFont
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
cv2.setNumThreads(1)
scanner=cv2.QRCodeDetector()
payload='EMERGENCY CARD\nNév: Minta Elek\nSzületés: 1990-01-01\nOrszág: HU'
html='<meta charset="utf-8"><div id="qr"></div>'
for f in ['qrcode.min.js','sticker-extreme.js']:
    html+='<script>'+(root/'assets'/f).read_text(encoding='utf-8')+'</script>'
js=r'''(payload)=>{
 const qr=new QRCode(document.getElementById('qr'),{text:payload,width:400,height:400,correctLevel:QRCode.CorrectLevel.M})._oQRCode,n=qr.getModuleCount();
 let path='';for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(qr.isDark(r,c))path+=`M${c+4} ${r+4}h1v1h-1z`;
 const qrSvg=(q,x,y,size)=>`<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 ${n+8} ${n+8}" shape-rendering="crispEdges"><rect width="${n+8}" height="${n+8}" fill="#fff"/><path fill="#000" d="${path}"/></svg>`;
 const m=document.createElement('canvas').getContext('2d'),font='Arial, Helvetica, sans-serif';
 const xml=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
 function textLine(text,x,y,maxWidth,initial,color,min=18,anchor='start'){let z=initial;for(;z>=min;z--){m.font=`700 ${z}px ${font}`;if(m.measureText(text).width<=maxWidth)break;}if(z<min){text='Lásd a QR-kódot';z=min;}return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${z}" font-weight="700" fill="${color}">${xml(text)}</text>`;}
 window.drawECC=(id,shape,scan='OLVASD BE!',artwork='')=>{const a=ECC_EXTREME.themes.find(t=>t[0]===id);const o=ECC_EXTREME.render({},null,a,{qrSvg,textLine,shape,scan,artwork,fit:'cover',opacity:1});const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${o.mmw}mm" height="${o.mmh}mm" viewBox="0 0 ${o.w} ${o.h}"><g font-family="${font}">${o.s}</g></svg>`;return {...o,svg};};
 window.rasterECC=async (id,shape,scan,artwork)=>{const o=drawECC(id,shape,scan,artwork),blob=new Blob([o.svg],{type:'image/svg+xml'}),url=URL.createObjectURL(blob);try{const i=new Image();await new Promise((ok,fail)=>{i.onload=ok;i.onerror=fail;i.src=url});const c=document.createElement('canvas');c.width=o.w;c.height=o.h;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(i,0,0,c.width,c.height);return c.toDataURL('image/png').split(',')[1]}finally{URL.revokeObjectURL(url)}};
 return ECC_EXTREME.groups.map(g=>({label:g.labels[0],items:g.themes.map(t=>[t[0],t[1],t[10]])}));}'''
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
    page=browser.new_context(offline=True).new_page();errors=[];requests=[]
    page.on('pageerror',lambda e: errors.append(str(e)));page.on('request',lambda r:requests.append(r.url));page.set_content(html)
    groups=page.evaluate(js,payload);assert len(groups)==18 and all(len(g['items'])==20 for g in groups)
    all_items=[i for g in groups for i in g['items']];assert len({i[0] for i in all_items})==360
    geometry=page.evaluate('''()=>{let count=0;const paths=new Set(),sizes={circle:[65,65],square:[60,60],rectangle:[70,45],large:[80,80]};for(const t of ECC_EXTREME.themes)for(const sh of Object.keys(sizes)){const o=drawECC(t[0],sh);const doc=new DOMParser().parseFromString(o.svg,'image/svg+xml');if(doc.querySelector('parsererror'))throw Error('XML '+t[0]);const qr=doc.querySelector('svg svg');if(!qr||qr.getAttribute('width')!=='400'||qr.getAttribute('height')!=='400'||qr.querySelector('rect').getAttribute('fill')!=='#fff'||qr.querySelector('path').getAttribute('fill')!=='#000'||o.mmw!==sizes[sh][0]||o.mmh!==sizes[sh][1])throw Error('QR geometry '+t[0]);const art=doc.querySelector('[data-ecc-extreme-motif] path');if(!art||!art.getAttribute('d').startsWith('M'))throw Error('motif '+t[0]);paths.add(art.getAttribute('d'));count++;}return {count,motifs:paths.size};}''')
    assert geometry=={'count':1440,'motifs':90},geometry
    print('1440 SVG geometry checks PASS; 90 unique paths',flush=True)
    thumbs=[];failed=[];passed=0
    shapes=['circle','square','rectangle','large'];all_shapes=os.getenv('ECC_ALL_SHAPES')=='1'
    start=int(os.getenv('ECC_START','0')); end=int(os.getenv('ECC_END','18'))
    sample=os.getenv('ECC_SAMPLE')=='1'
    for k,g in enumerate(groups):
        if not start<=k<end:continue
        jobs=[(id,label,sh,recommended,j) for j,(id,label,recommended) in enumerate(g['items']) for sh in (shapes if all_shapes else [recommended]) if not sample or j in (0,5,10,15)]
        images=page.evaluate('async (jobs)=>{let o=[];for(const j of jobs)o.push(await rasterECC(j[0],j[2]));return o}',jobs)
        for (id,label,sh,recommended,j),data in zip(jobs,images):
            im=Image.open(io.BytesIO(base64.b64decode(data))).convert('RGB');got=scanner.detectAndDecode(np.asarray(im))[0]
            if got!=payload:got=scanner.detectAndDecode(np.asarray(im.resize((im.width*2,im.height*2),Image.Resampling.NEAREST)))[0]
            if got!=payload:
                failed.append([id,sh]);print('FAIL',id,sh,flush=True)
            else:passed+=1
            if sh==recommended and j in [0,5,10,15]:thumbs.append((label,im.copy()))
        print('Category',k+1,'/18, full QR scans passed',passed,'failed',len(failed),flush=True)
    img=Image.new('RGB',(90,60),'#e73b65');d=ImageDraw.Draw(img);d.rectangle((0,0,45,60),fill='#1d89bf');b=io.BytesIO();img.save(b,format='JPEG');art='data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode()
    for sh,label in zip(shapes,['OLVASD BE!','SCAN ME!','JETZT SCANNEN!','请扫描']):
        data=page.evaluate('async(a)=>rasterECC(...a)',[all_items[0][0],sh,label,art]);im=Image.open(io.BytesIO(base64.b64decode(data))).convert('RGB');assert scanner.detectAndDecode(np.asarray(im))[0]==payload
    print('Custom artwork 100% and four scan labels: PASS',flush=True)
    print('Full image decode:',passed,'/',((end-start)*16 if all_shapes else (end-start)*4) if sample else ((end-start)*80 if all_shapes else (end-start)*20),'failed:',failed,flush=True)
    assert not errors,errors;assert not [r for r in requests if r.startswith(('http://','https://'))],requests
    if os.getenv('ECC_CATALOGUE'):
        W=1800;cols=4;cw=424;ch=310;rows=(len(thumbs)+cols-1)//cols;sheet=Image.new('RGB',(W,130+rows*ch),'#eff1f3');draw=ImageDraw.Draw(sheet);font='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf';bold='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
        draw.text((36,22),'Emergency Card Creator · v1.7',fill='#111820',font=ImageFont.truetype(bold,38));draw.text((38,76),f'{len(thumbs)} válogatott minta a 360 új változatból · fiktív adatok · 40 mm QR',fill='#46515a',font=ImageFont.truetype(font,24))
        for k,(label,im) in enumerate(thumbs):
            x=36+k%cols*440;y=122+k//cols*ch;draw.rounded_rectangle((x,y,x+cw,y+300),radius=14,fill='white',outline='#d5dadf',width=2);im.thumbnail((cw-24,250),Image.Resampling.LANCZOS);sheet.paste(im,(x+(cw-im.width)//2,y+7+(250-im.height)//2));z=18
            while draw.textlength(label,font=ImageFont.truetype(font,z))>cw-18 and z>10:z-=1
            draw.text((x+10,y+267),label,fill='#222a30',font=ImageFont.truetype(font,z))
        sheet.save(os.getenv('ECC_CATALOGUE'))
    assert not failed,failed
    browser.close()

'use strict';
window.Production=(()=>{
const $=id=>document.getElementById(id),{section,el,input,button,status,save,fail}=Studio
const logoBox=section('logoBox',$('code-tools'),'QR-logó és ellenőrzés|QR logo and check|QR-Logo und Prüfung|二维码标志及验证|Логотип и проверка QR|Логотип і перевірка QR')
const file=input(logoBox,'logoFile','file','Középső logó · PNG, JPG, WebP|Centre logo · PNG, JPG, WebP|Mittiges Logo · PNG, JPG, WebP|中心图标 · PNG、JPG、WebP|Логотип в центре · PNG, JPG, WebP|Логотип у центрі · PNG, JPG, WebP')
file.accept='image/png,image/jpeg,image/webp'
let logo='',tested='',accepted=false,ticket=0,upload=0
const check=status(logoBox)
function reset(){logo='';tested='';accepted=false;ticket++;upload++;file.value='';check.textContent=''}
button(logoBox,'logoClear','Logó törlése|Remove logo|Logo entfernen|删除图标|Удалить логотип|Видалити логотип',()=>{reset();ECC_APP.render()})
file.onchange=async()=>{
 const f=file.files[0],key=++upload;if(!f)return
 try{
 if(!['image/png','image/jpeg','image/webp'].includes(f.type)||f.size>5000000)throw Error()
 const im=await createImageBitmap(f),c=document.createElement('canvas');c.width=c.height=160;const g=c.getContext('2d'),k=160/Math.max(im.width,im.height)
 g.drawImage(im,(160-im.width*k)/2,(160-im.height*k)/2,im.width*k,im.height*k);im.close()
 if(key===upload){logo=c.toDataURL();tested='';ECC_APP.render()}
 }catch{if(key===upload)check.textContent=fail()}
}
function decorate(s){return s.replace(/<\/svg>$/,'<rect x="43" y="43" width="14" height="14" rx="1" fill="white"/><image x="44" y="44" width="12" height="12" href="'+logo+'"/></svg>')}
function withLogo(q,text){
 if(!logo)return
 const k=JSON.stringify([text,q.type,q.dot,q.ink,q.paper,q.transparency,ECC_I18N.language])
 const message=()=>accepted?W('A logós QR visszaolvasható. Teszteld a nyomatot is.|Logo QR verified. Test the print too.|Logo-QR geprüft. Auch Ausdruck testen.|带标志的二维码已验证，请测试打印件。|QR проверен. Проверьте печать.|QR перевірено. Перевірте друк.'):W('A logó nélkül készül a kód. Próbálj négyzetes QR-t.|Using a plain code. Try square QR.|Code ohne Logo. Quadratischen QR versuchen.|使用无标志码。请尝试方形二维码。|Код без логотипа. Выберите квадрат.|Код без логотипа. Виберіть квадрат.')
 if(tested!==k){
 tested=k;accepted=false;const id=++ticket
 if(['micro','rmqr'].includes(q.type)){check.textContent=message();return}
 check.textContent='…'
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="700" height="700" viewBox="0 0 100 100">'+decorate(ECC_CODES.svg(q,0,0,100))+'</svg>'
 ;(async()=>{try{const b=await ECC_APP.pngFromSVG(svg,700,700),im=await createImageBitmap(b),r=await ECCOffline.decode(im);im.close();if(id===ticket)accepted=r.length===1&&r[0].rawValue===text}catch{}if(id===ticket){check.textContent=message();ECC_APP.render()}})()
 }
 if(accepted)q.logo=logo
}
const sticker=section('stickerTools',$('design-options'),'Matricaméret és vágókontúr|Sticker size and cut path|Größe und Schnittpfad|贴纸尺寸和切割路径|Размер и контур наклейки|Розмір і контур наліпки')
const width=input(sticker,'stickerMM','number','Szélesség mm-ben · üresen eredeti|Width in mm · blank for original|Breite in mm · leer für Original|宽度毫米，留空为原尺寸|Ширина в мм · пусто для исходной|Ширина в мм · порожньо для початкової')
Object.assign(width,{min:25,max:180,step:.1})
const info=status(sticker)
width.oninput=()=>ECC_APP.render()
function resize(o,d){
 sticker.hidden=d.format!=='sticker';if(sticker.hidden)return
 info.textContent=''
 if(width.value&&width.checkValidity()){
 const scale=+width.value/o.mmw;o.mmw=+width.value;o.mmh=+(o.mmh*scale).toFixed(3);o.codeMM=+((o.codeMM||40)*scale).toFixed(2)
 if(o.codeMM<20)info.textContent=W('Kis QR. Ellenőrizd a nyomatot.|Small QR. Test the print.|Kleiner QR. Druck testen.|码较小，请试印。|Малый QR. Проверьте печать.|Малий QR. Перевірте друк.')
 }else if(width.value||width.validity.badInput){info.textContent='25–180 mm';throw Error()}
}
button(sticker,'contour','Külső vágókontúr · SVG|Outer cut path · SVG|Außenkontur · SVG|外轮廓 · SVG|Внешний контур · SVG|Зовнішній контур · SVG',async()=>{
 try{
 if(!ECC_APP.render()||$('format').value!=='sticker')throw Error()
 const svg=$('card-preview').firstElementChild,w=parseFloat(svg.getAttribute('width')),h=parseFloat(svg.getAttribute('height')),k=900/Math.max(w,h),x=Math.round(w*k),y=Math.round(h*k)
 const pic=await createImageBitmap(await ECC_APP.pngFromSVG(svg.outerHTML,x,y,true))
 const c=document.createElement('canvas');c.width=x;c.height=y;const g=c.getContext('2d');g.drawImage(pic,0,0);pic.close();const a=g.getImageData(0,0,x,y).data
 const on=(i,j)=>i>=0&&j>=0&&i<x&&j<y&&a[(j*x+i)*4+3]>100
 const edges=new Map(),len=x+1
 function edge(p,q){if(!edges.has(p))edges.set(p,[]);edges.get(p).push(q)}
 for(let j=0;j<y;j++)for(let i=0;i<x;i++)if(on(i,j)){
 const p=j*len+i;if(!on(i,j-1))edge(p,p+1);if(!on(i+1,j))edge(p+1,p+1+len);if(!on(i,j+1))edge(p+1+len,p+len);if(!on(i-1,j))edge(p+len,p)}
 let best=[],max=0
 while(edges.size){
 let p=edges.keys().next().value,first=p,pts=[],area=0
 do{const t=edges.get(p),q=t.pop();if(!t.length)edges.delete(p)
 const u=p%len,v=Math.floor(p/len);pts.push([u,v]);area+=u*Math.floor(q/len)-v*(q%len);p=q}while(p!==first)
 if(area>max){best=pts;max=area}}
 if(!max)throw Error()
 function simplify(arr){const [x0,y0]=arr[0],[x1,y1]=arr.at(-1),dx=x1-x0,dy=y1-y0;let idx=0,dist=1.1*Math.hypot(dx,dy)
 arr.forEach(([u,v],i)=>{const d=Math.abs((u-x0)*dy-(v-y0)*dx);if(d>dist){idx=i;dist=d}})
 return idx?simplify(arr.slice(0,idx+1)).slice(0,-1).concat(simplify(arr.slice(idx))):[arr[0],arr.at(-1)]}
 const half=Math.floor(best.length/2),points=simplify(best.slice(0,half+1)).slice(0,-1).concat(simplify(best.slice(half).concat([best[0]])))
 save('ECC-cut.svg',new Blob(['<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'mm" height="'+h+'mm" viewBox="0 0 '+x+' '+y+'"><path id="CutContour" d="M'+points.join(' L')+' Z" fill="none" stroke="#ff00ff" stroke-width=".6"/></svg>'],{type:'image/svg+xml'}))
 }catch{info.textContent=fail()}
})
el(sticker,'small','','A legnagyobb összefüggő alak külső széle. Vágás előtt ellenőrizd.|Largest connected outline. Check before cutting.|Größte Außenkontur. Vor Schnitt prüfen.|最大连续轮廓，切割前请检查。|Наибольший контур. Проверьте перед резкой.|Найбільший контур. Перевірте перед різанням.')
const bar=section('barcodeTools',$('logoBox'),'Vonalkódok|Barcodes|Strichcodes|条形码|Штрихкоды|Штрихкоди')
const kind=el(bar,'select','linearType');for(const k of ['code128','code39','ean13'])kind.add(new Option(k.toUpperCase(),k))
const value=input(bar,'linearValue','text','Külön azonosító|Separate identifier|Separate Kennung|单独编号|Отдельный код|Окремий код');value.maxLength=80
const preview=el(bar,'div','linearPreview'),note=status(bar)
let code=''
function renderBar(){code='';preview.replaceChildren();note.textContent=''
 if(!value.value)return
 try{
 if(!/^[\x20-\x7e]+$/.test(value.value))throw Error()
 const r=bwipjs.raw({bcid:kind.value,text:value.value})[0];let x=12,marks=''
 r.sbs.forEach((v,i)=>{if(i%2===0&&v)marks+='M'+x+' 0h'+v+'v60h-'+v+'Z';x+=v});x+=12
 code='<svg xmlns="http://www.w3.org/2000/svg" width="'+(x*.33).toFixed(2)+'mm" height="19.8mm" viewBox="0 0 '+x+' 60"><rect width="100%" height="100%" fill="white"/><path d="'+marks+'"/></svg>'
 preview.innerHTML=code;note.textContent=(x*.33).toFixed(2)+' × 19.8 mm'
 }catch{note.textContent=fail()}}
kind.onchange=value.oninput=renderBar
button(bar,'barSave','SVG',()=>{if(code)save(kind.value+'.svg',new Blob([code],{type:'image/svg+xml'}));else note.textContent=fail()})
const surfaceBox=el($('sticker-style-hint').parentNode,'label','stickerSurfaceBox')
$('sticker-style-hint').after(surfaceBox)
el(surfaceBox,'span','','Matrica és QR-kód|Sticker and QR|Aufkleber und QR|贴纸和二维码|Наклейка и QR|Наліпка та QR')
const surface=el(surfaceBox,'select','stickerSurface')
for(const [id,title] of [
 ['auto','Képbe illesztett QR|Integrated QR|Integrierter QR-Code|融入画面的二维码|QR в рисунке|QR у зображенні'],
 ['manual','Új kép · saját QR-stílus|New art · custom QR|Neues Motiv · eigener QR|新图 · 自定义二维码|Новый рисунок · свой QR|Новий малюнок · власний QR'],
 ['classic','Korábbi változat|Previous version|Frühere Version|旧版本|Прежняя версия|Попередня версія']
])el(surface,'option','',title).value=id
surface.onchange=()=>ECC_APP.render()
const stickerFiles={
 "2": "assets/sticker-art/01.js",
 "3": "assets/sticker-art/01.js",
 "4": "assets/sticker-art/01.js",
 "6": "assets/sticker-art/02.js",
 "8": "assets/sticker-art/02.js",
 "9": "assets/sticker-art/02.js",
 "11": "assets/sticker-art/03.js",
 "12": "assets/sticker-art/03.js",
 "13": "assets/sticker-art/03.js",
 "14": "assets/sticker-art/04.js",
 "15": "assets/sticker-art/04.js",
 "16": "assets/sticker-art/04.js",
 "18": "assets/sticker-art/05.js",
 "19": "assets/sticker-art/05.js",
 "20": "assets/sticker-art/05.js",
 "21": "assets/sticker-art/06.js",
 "22": "assets/sticker-art/06.js",
 "23": "assets/sticker-art/06.js",
 "24": "assets/sticker-art/07.js",
 "25": "assets/sticker-art/07.js",
 "26": "assets/sticker-art/07.js",
 "27": "assets/sticker-art/08.js",
 "28": "assets/sticker-art/08.js",
 "29": "assets/sticker-art/08.js",
 "30": "assets/sticker-art/09.js",
 "31": "assets/sticker-art/09.js",
 "32": "assets/sticker-art/09.js",
 "33": "assets/sticker-art/10.js",
 "34": "assets/sticker-art/10.js",
 "35": "assets/sticker-art/10.js",
 "36": "assets/sticker-art/11.js",
 "37": "assets/sticker-art/11.js",
 "38": "assets/sticker-art/11.js",
 "39": "assets/sticker-art/12.js",
 "40": "assets/sticker-art/12.js",
 "41": "assets/sticker-art/12.js",
 "42": "assets/sticker-art/13.js",
 "43": "assets/sticker-art/13.js",
 "44": "assets/sticker-art/13.js",
 "45": "assets/sticker-art/14.js",
 "46": "assets/sticker-art/14.js",
 "47": "assets/sticker-art/14.js",
 "48": "assets/sticker-art/15.js"
}
const pendingStickers=new Map()
function loadSticker(id){
 const file=stickerFiles[id]
 if(!file)return Promise.reject(Error('Unknown sticker'))
 if(!pendingStickers.has(file)){
  const request=new Promise((resolve,reject)=>{
   const script=document.createElement('script')
   script.onload=()=>{script.remove();resolve()}
   script.onerror=()=>{script.remove();reject(Error('Sticker unavailable'))}
   script.src=file
   document.head.append(script)
  })
  pendingStickers.set(file,request.finally(()=>pendingStickers.delete(file)))
 }
 return pendingStickers.get(file).then(()=>{
  if(!window.ECCStickerArt[id])throw Error('Missing sticker')
 })
}
const photoFits={
 "1": [
  617,
  889,
  478,
  "bullseye"
 ],
 "2": [
  624,
  839,
  444,
  "bullseye"
 ],
 "3": [
  626,
  867,
  421,
  "bullseye"
 ],
 "5": [
  622,
  790,
  438,
  "square"
 ],
 "6": [
  627,
  792,
  415,
  "square"
 ],
 "7": [
  626,
  890,
  421,
  "bullseye"
 ],
 "9": [
  628,
  845,
  554,
  "bullseye"
 ],
 "10": [
  637,
  871,
  478,
  "bullseye"
 ],
 "11": [
  622,
  832,
  536,
  "bullseye"
 ],
 "17": [
  610,
  926,
  426,
  "square"
 ]
}
function stickerLook(d){
 const i=Number(d.style.slice(6))
 const photo=d.style.startsWith('photo-')
 const added=photo&&i>ECC_PHOTOS.length
 const isSticker=d.format==='sticker'&&photo
 surfaceBox.hidden=!isSticker
 surfaceBox.style.display=surfaceBox.hidden?'none':''
 surface.querySelector('option[value="classic"]').disabled=added
 if(isSticker&&added&&surface.value==='classic')surface.value='auto'
 if(!isSticker&&!(d.format==='card'&&added))return
 if(isSticker&&surface.value==='classic')return
 const source=window.ECCStickerArt[i]
 if(!source)return {load:()=>loadSticker(i)}
 const fit=photoFits[i]
 const art=fit?[[...source[0].slice(0,2),...fit.slice(0,3)],source[1],fit[3],source[3]]:source
 if(d.format==='card'&&!$('photoData').checked)return {art}
 if(isSticker&&surface.value==='manual')return {art}
 const kind=['rim','bullseye','disk'].includes(art[2])?'bullseye':art[2]
 return {art,kind,dot:'block',tone:{ink:art[3],paper:'#ffffff',transparency:100,tight:kind==='bullseye'}}
}
// Editing the QR explicitly switches to the editable variant without changing the character.
for(const id of ['code-kind','code-dot','frontQrInk','frontPaper','frontGuard','frontTransparency']){
 $(id).addEventListener('input',()=>{
  if(!surfaceBox.hidden&&surface.value==='auto')surface.value='manual'
 })
}
stickerLook({format:$('format').value,style:$('style').value})
function restore(d){surface.value=d?.surface??(d?"classic":"auto");reset();width.value=d?.width||'';logo=d?.logo||'';value.value='';renderBar()}
function validate(d){if(d?.surface!==undefined&&!['classic','auto','manual'].includes(d.surface))throw Error('surface');if(d===undefined)return;if(!d||typeof d.width!=='string'||d.width!==''&&(!/^\d+(\.\d)?$/.test(d.width)||+d.width<25||+d.width>180)||typeof d.logo!=='string'||d.logo.length>180000||d.logo&&!/^data:image\/png;base64,[A-Za-z0-9+/]+=*$/.test(d.logo))throw Error('artwork')}
for(const id of ['clearBtn','demoBtn'])$(id).addEventListener('click',()=>{restore();ECC_APP.render()})
return {setLogo(v){reset();logo=v;ECC_APP.render()},resize,withLogo,validate,stickerLook,data:()=>({width:width.value,logo,surface:surface.value}),restore}
})();

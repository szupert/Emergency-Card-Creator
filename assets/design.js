'use strict';
window.Design=(()=>{
const $=id=>document.getElementById(id),{section,el,input,button,status,save}=Studio
const panel=section('library',$('logoBox'),'Műhely és saját minták|Design and library|Werkstatt und Bibliothek|设计与模板|Дизайн и библиотека|Дизайн та бібліотека')
const snapOn=input(panel,'snapping','checkbox','Mágnes · 1 mm|Snap · 1 mm|Einrasten · 1 mm|吸附 · 1 mm|Привязка · 1 мм|Прив’язка · 1 мм')
const grid=input(panel,'showGrid','checkbox','Rács · 5 mm / vágásbiztonság · 3 mm|Grid · 5 mm / safe area · 3 mm|Raster 5 mm / Schutzrand 3 mm|网格 5 mm / 安全边距 3 mm|Сетка 5 мм / поля 3 мм|Сітка 5 мм / поля 3 мм')
const round=input(panel,'roundView','checkbox','Lekerekített előnézet|Rounded preview|Runde Vorschau|圆角预览|Скруглить углы|Заокруглити кути')
const high=input(panel,'highUI','checkbox','Nagy kontraszt|High contrast|Hoher Kontrast|高对比度|Высокий контраст|Високий контраст')
const ruler=input(panel,'ruler','number','50 mm · képernyőn mért hossz (mm)|50 mm · measured on screen (mm)|50 mm · gemessen (mm)|50 mm · 屏幕测量 (mm)|50 мм · измерено (мм)|50 мм · виміряно (мм)')
ruler.value=50;ruler.min=10;ruler.max=200
const bar=el(panel,'div','calLine');bar.textContent='50 mm'
const real=input(panel,'realSize','checkbox','Kalibrált nézet|Calibrated size|Kalibrierte Größe|校准尺寸|Калиброванный размер|Калібрований розмір')
const favorites=el(panel,'select','favorites')
button(panel,'star','★ Kedvenc hozzáadása|★ Add favourite|★ Favorit|★ 添加收藏|★ В избранное|★ В обране',()=>{
 const e=$('style');if(!Array.from(favorites.options).some(o=>o.value===e.value))favorites.add(new Option(e.selectedOptions[0].textContent,e.value))
})
button(panel,'useStar','Minta alkalmazása|Apply style|Stil anwenden|应用样式|Применить|Застосувати',()=>{if(favorites.value&&Array.from($('style').options).some(o=>o.value===favorites.value&&!o.closest('[hidden]'))){$('style').value=favorites.value;$('style').dispatchEvent(new Event('change',{bubbles:true}))}})

let templates=[]
const designs=el(panel,'select','savedLooks')
function listTemplates(){designs.replaceChildren(...templates.map((t,i)=>new Option((i+1)+' · '+styleName(t.style),i)))}
button(panel,'saveLook','Előlapi elrendezés mentése a projektbe|Keep front layout in project|Layout im Projekt merken|保存正面布局|Сохранить макет в проект|Зберегти макет у проєкті',()=>{
 if(templates.length>=20||$('format').value!=='card'){feedback.textContent='⚠ '+templates.length+'/20 · '+W('Előlap|Front|Vorderseite|正面|Лицевая сторона|Лицьовий бік');return}
 templates.push({qr:qrLook(),style:$('style').value,enabled:$('frontCanvas').checked,poses:ECCFront.snapshot(),ink:structuredClone(styles[1])});listTemplates();designs.selectedIndex=templates.length-1
})
button(panel,'useLook','Elrendezés betöltése|Load layout|Layout laden|载入布局|Загрузить макет|Завантажити макет',()=>{
 const t=templates[designs.selectedIndex];if(!t||$('format').value!=='card'||!ECC_APP.isStyleAllowed('card',t.style))return
 $('style').value=t.style;$('style').dispatchEvent(new Event('change'))
 if(t.qr)applyQr(t.qr);$('frontCanvas').checked=t.enabled;ECCFront.resetAll(structuredClone(t.poses));styles[1]=structuredClone(t.ink);ECC_APP.render()
})
button(panel,'deleteLook','Elrendezés eltávolítása|Remove layout|Layout entfernen|移除布局|Удалить макет|Вилучити макет',()=>{if(designs.selectedIndex>=0){templates.splice(designs.selectedIndex,1);listTemplates()}})
// Portable designs include only built-in IDs, geometry, paint and QR controls.
const qrFields=['frontQrInk','frontPaper','frontGuard','frontTransparency','frontQr','frontQX','frontQY','code-kind','code-dot']
const qrLook=()=>Object.fromEntries(qrFields.map(k=>[k,$(k).value]))
function cleanQr(q){
 const out={}
 for(const k of qrFields){
  const v=q?.[k],node=$(k).cloneNode(true)
  if(typeof v!=='string'||v.length>20)continue
  node.value=v
  if(v&&node.value===v&&node.checkValidity())out[k]=v
 }
 return out
}
function applyQr(q){for(const [k,v] of Object.entries(cleanQr(q)))$(k).value=v;ECCLayout.sync()}
function cleanLook(t){
 if(typeof t?.style!=='string'||!ECC_APP.isStyleAllowed('card',t.style)||typeof t.enabled!=='boolean'||!t.poses)throw Error()
 ECCFront.check(t.poses)
 const poses={},ink={}
 for(const [k,p] of Object.entries(t.poses)){
  if(!/^(text\d{1,3}|photo2?|qr0|copy\d{1,3})$/.test(k))continue
  const {x,y,s,r,z,copy}=p
  poses[k]={x,y,s,r,z,copy}
 }
 for(const [k,v] of Object.entries(t.ink||{})){
  if(!/^(text\d{1,3}|photo2?|qr0|copy\d{1,3})$/.test(k)||!v)continue
  ink[k]={lock:!!v.lock,outline:!!v.outline,shadow:!!v.shadow}
  if(typeof v.color==='string'&&/^#[a-f0-9]{6}$/i.test(v.color))ink[k].color=v.color
  if(Number.isFinite(v.alpha)&&v.alpha>=.15&&v.alpha<=1)ink[k].alpha=v.alpha
 }
 return {style:t.style,enabled:t.enabled,poses,ink,qr:cleanQr(t.qr)}
}
function validStyle(v){return typeof v==='string'&&(ECC_APP.isStyleAllowed('card',v)||ECC_APP.isStyleAllowed('sticker',v))}
const removeStar=button(panel,'removeStar','★ Eltávolítás|★ Remove|★ Entfernen|★ 移除|★ Удалить|★ Видалити',()=>{if(favorites.selectedIndex>=0)favorites.remove(favorites.selectedIndex)})
$('useStar').after(removeStar)
const hint=el(panel,'small','','A mintatár a kedvenceket és legfeljebb 20 mentett elrendezést tartalmaz. Saját képet és személyes mezőket nem tartalmaz.|The library holds favourites and up to 20 saved layouts. It excludes custom images and personal fields.|Favoriten und bis zu 20 Layouts, ohne eigene Bilder und persönliche Felder.|收藏与最多20个布局，不含自定义图片和个人资料。|Избранное и до 20 макетов без своих фото и личных полей.|Обране й до 20 макетів без власних фото й особистих полів.')
const feedback=status(panel)
button(panel,'exportLooks','Mintatár mentése|Save library|Bibliothek speichern|保存模板库|Сохранить библиотеку|Зберегти бібліотеку',()=>{
 try{
 const lib={schema:'ecc-looks/1',favs:data().favs.filter(validStyle),templates:templates.map(cleanLook)}
 save('ECC-mintatar.json',new Blob([JSON.stringify(lib)],{type:'application/json'}))
 feedback.textContent='✓ '+lib.favs.length+' ★ · '+lib.templates.length+'/20'
 }catch{feedback.textContent='⚠ JSON'}
})
const readLooks=input(panel,'importLooks','file','Mintatár hozzáadása|Merge library|Bibliothek ergänzen|合并模板库|Добавить библиотеку|Додати бібліотеку')
readLooks.accept='.json'
readLooks.onchange=async()=>{
 try{
 const f=readLooks.files[0];if(!f)return
 if(f.size>1000000)throw Error()
 const lib=JSON.parse(await f.text())
 if(lib?.schema!=='ecc-looks/1'||!Array.isArray(lib.favs)||lib.favs.length>2000||!Array.isArray(lib.templates)||lib.templates.length>20||!lib.favs.every(validStyle))throw Error()
 const known=new Set(templates.map(t=>JSON.stringify(cleanLook(t))))
 const add=lib.templates.map(cleanLook).filter(t=>{const key=JSON.stringify(t);if(known.has(key))return false;known.add(key);return true})
 if(templates.length+add.length>20){feedback.textContent='⚠ '+(templates.length+add.length)+'/20';return}
 templates.push(...add);listTemplates()
 const ids=new Set(data().favs)
 for(const id of lib.favs)if(!ids.has(id)){ids.add(id);favorites.add(new Option(styleName(id),id))}
 feedback.textContent='✓ '+ids.size+' ★ · '+templates.length+'/20'
 }catch{feedback.textContent='⚠ JSON'}finally{readLooks.value=''}
}
function styleName(id){return Array.from($('style').options).find(o=>o.value===id)?.textContent||id}
window.addEventListener('ecc:languagechange',()=>{listTemplates();for(const o of favorites.options)o.textContent=styleName(o.value)})
const logoList=el(panel,'select','logoList')
button(panel,'keepLogo','QR-logó megjegyzése|Keep QR logo|QR-Logo merken|保留标志|Сохранить логотип|Зберегти логотип',()=>{const v=Production.data().logo;if(v&&logoList.length<12)logoList.add(new Option('★ '+(logoList.length+1),v))})
button(panel,'applyLogo','QR-logó alkalmazása|Use QR logo|QR-Logo anwenden|应用标志|Применить логотип|Застосувати логотип',()=>{if(logoList.value)Production.setLogo(logoList.value)})
const svg=input(panel,'svgImport','file','SVG → PNG · QR');svg.accept='.svg'
const info=status(panel)
svg.onchange=async()=>{
 try{
 const f=svg.files[0];if(!f||f.size>500000)throw Error()
 const doc=new DOMParser().parseFromString(await f.text(),'image/svg+xml')
 if(doc.documentElement.localName!=='svg'||doc.doctype||doc.querySelector('parsererror')||doc.childNodes.length!==1)throw Error()
 for(const n of doc.querySelectorAll('*')){
 if(!/^(svg|g|circle|ellipse|path|rect|line|polygon|polyline|text|title|desc)$/.test(n.localName)||n.namespaceURI!=='http://www.w3.org/2000/svg')throw Error()
 for(const a of n.attributes)if(!/^(xmlns|viewBox|width|height|x|y|cx|cy|r|rx|ry|x1|y1|x2|y2|points|d|transform|opacity|fill|stroke|stroke-width|fill-rule|font-size|text-anchor|stroke-linecap|stroke-linejoin|id)$/.test(a.name)||/url|[\\<>]/i.test(a.value))throw Error()
 }
 const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(doc.documentElement));await img.decode()
 const c=document.createElement('canvas');c.width=c.height=160;const k=160/Math.max(img.naturalWidth,img.naturalHeight);c.getContext('2d').drawImage(img,(160-img.naturalWidth*k)/2,(160-img.naturalHeight*k)/2,img.naturalWidth*k,img.naturalHeight*k)
 Production.setLogo(c.toDataURL());info.textContent='✓ SVG'
 }catch{info.textContent='⚠ SVG'}finally{svg.value=''}
}
let selected=[new Set(),new Set()],styles=[{},{}],clip
const locked=(k,f)=>!!styles[+f][k]?.lock
function group(a,b,f){const s=selected[+f];return s.has(a)&&s.has(b)&&!locked(b,f)}
function snap(a,p,items){
 if(!snapOn.checked||p.x===undefined)return p
 function align(axis,dim){const v=p[axis],w=a[dim]*(p.s??a.pos.s)
 const mid=((axis==="x"?856:539.8)-w)/2;if(Math.abs(v-mid)<=6)return mid
 let best=Math.round(v/10)*10
 for(const x of items){if(x===a)continue;const start=x.pos[axis],end=start+x[dim]*x.pos.s;for(const m of [start,end-w,(start+end-w)/2])if(Math.abs(m-v)<Math.abs(best-v))best=m}
 return best}
 return {...p,x:align('x','w'),y:align('y','h')}
}
function paint(a,f){
 const v=styles[+f][a.key];if(!v||a.key.startsWith('qr'))return
 for(const t of a.node.querySelectorAll('text')){
 if(/^#[\da-f]{6}$/i.test(v.color))t.setAttribute('fill',v.color)
 if(v.outline){t.setAttribute('stroke',v.color==='#000000'?'white':'black');t.setAttribute('paint-order','stroke');t.setAttribute('stroke-width','2')}
 if(v.shadow)t.style.filter='drop-shadow(1px 2px 2px #000)'
 }
 if(Number.isFinite(v.alpha)&&v.alpha>=.15&&v.alpha<=1)a.node.setAttribute('opacity',v.alpha)
}
function view(){
 document.body.classList.toggle('strongUI',high.checked)
 for(const c of [ECCFront,ECCCanvas]){
 c.host.classList.toggle('ruled',grid.checked);c.stage.classList.toggle('roundedPreview',round.checked)
 c.stage.style.width=real.checked&&ruler.checkValidity()&&ruler.value?'min(100%, '+(85.6*50/ruler.value)+'mm)':'';c.update()
 }}
for(const x of [grid,round,high,ruler,real])x.oninput=view
for(const [i,c] of [ECCCanvas,ECCFront].entries()){
 const a=el(c.panel,'details','edit'+i);a.className='studio';c.host.before(a);el(a,'summary','','Rétegeszközök|Layer tools|Ebenen|图层工具|Слои|Шари')
 const report=status(a)
 function act(id,title,fn){button(a,id+i,title,()=>{const v=c.current();if(v)fn(v)})}
 act('lock','🔒 / 🔓',v=>{const s=styles[i][v.key]??={};s.lock=!s.lock;report.textContent=(s.lock?'🔒 ':'🔓 ')+v.key})
 act('multi','± Csoport|± Group|± Gruppe|± 组合|± Группа|± Група',v=>{const set=selected[i];if(set.has(v.key))set.delete(v.key);else set.add(v.key);report.textContent=[...set].join(' + ')})
 const color=input(a,'ink'+i,'color','Szín|Colour|Farbe|颜色|Цвет|Колір');color.value='#ffffff'
 const alpha=input(a,'opacity'+i,'range','Fedettség|Opacity|Deckkraft|不透明度|Непрозрачность|Непрозорість');alpha.min=15;alpha.max=100;alpha.value=100
 const outline=input(a,'outline'+i,'checkbox','Körvonal|Outline|Kontur|描边|Контур|Контур')
 const shadow=input(a,'shadow'+i,'checkbox','Árnyék|Shadow|Schatten|阴影|Тень|Тінь')
 if(window.EyeDropper)button(a,'sample'+i,'Pipetta|Eyedropper|Pipette|取色|Пипетка|Піпетка',async()=>{try{color.value=(await new EyeDropper().open()).sRGBHex}catch{}})
 act('applyInk','Alkalmaz|Apply|Anwenden|应用|Применить|Застосувати',v=>{if(locked(v.key,i)||v.key.startsWith('qr'))return;styles[i][v.key]={color:color.value,alpha:+alpha.value/100,outline:outline.checked,shadow:shadow.checked};c.redraw()})
 act('copyLook','Stílus másolása|Copy style|Stil kopieren|复制样式|Копировать стиль|Копіювати стиль',v=>{clip={...styles[i][v.key],lock:false};report.textContent='✓ '+v.key})
 act('pasteLook','Beillesztés|Paste|Einfügen|粘贴|Вставить|Вставити',v=>{if(clip&&!locked(v.key,i)){styles[i][v.key]={...clip};c.redraw()}})

 act('contrast','Automatikus kontraszt|Auto contrast|Automatischer Kontrast|自动对比度|Автоконтраст|Автоконтраст',async v=>{
 if(locked(v.key,i)||!v.node.querySelector('text'))return
 const root=c.stage.querySelector('svg'),clone=root.cloneNode(true)
 for(const e of clone.querySelectorAll('text'))e.remove()
 const r=v.node.getBoundingClientRect(),s=root.getBoundingClientRect()
 const im=await createImageBitmap(await ECC_APP.pngFromSVG(clone.outerHTML,856,540))
 const canvas=document.createElement('canvas');canvas.width=856;canvas.height=540;const g=canvas.getContext('2d');g.drawImage(im,0,0);im.close()
 const data=g.getImageData((r.left-s.left)*856/s.width,(r.top-s.top)*540/s.height,Math.max(1,r.width*856/s.width),Math.max(1,r.height*540/s.height)).data
 let y=0;for(let j=0;j<data.length;j+=4)y+=data[j]*.299+data[j+1]*.587+data[j+2]*.114
 if(!v.node.isConnected)return
 color.value=y*4/data.length>140?'#000000':'#ffffff';outline.checked=true;$('applyInk'+i).click()
 })
 act('copyText','Szöveg a másik oldalra|Copy text to other side|Text auf andere Seite|复制到另一面|Текст на другую сторону|Текст на інший бік',v=>{
 const value=Array.from(v.node.querySelectorAll('text'),t=>t.textContent).join(' ')
 if(!value||v.key.startsWith('qr'))return
 const e=i?$('backDetail'):$('ext-notes')
 const joined=[e.value,value].filter(Boolean).join(' · ')
 if(joined.length>e.maxLength){report.textContent='⚠ '+joined.length+'/'+e.maxLength;return}
 if(!confirm((i?'→ ':'← ')+value+'?'))return
 e.value=joined;e.dispatchEvent(new Event('input',{bubbles:true}))
 if(!i){$('print-notes').checked=true;$('printCustom').checked=true;$('printCustom').dispatchEvent(new Event('input',{bubbles:true}))}
 ECC_APP.render();ECCBack();report.textContent='✓'
 })
 button(a,'full'+i,'⛶',()=>document.fullscreenElement?document.exitFullscreen():c.panel.requestFullscreen?.())
}
function data(){return {templates,styles,favs:Array.from(favorites.options,o=>o.value),logos:Array.from(logoList.options,o=>o.value)}}
function restore(d){
 templates=[];if(Array.isArray(d?.templates))for(const t of d.templates.slice(0,20)){if(!t||typeof t.style!=='string'||typeof t.enabled!=='boolean'||!t.poses||!t.ink||typeof t.ink!=='object')continue;try{ECCFront.check(t.poses);templates.push(t)}catch{}}listTemplates();styles=[{},{}];selected=[new Set(),new Set()];clip=null;favorites.replaceChildren();logoList.replaceChildren()
 for(const i of [0,1])for(const [k,v] of Object.entries(d?.styles?.[i]||{}))if(/^(text\d+|photo2?|title|warning|info|extra|third|qr[012]|copy\d+)$/.test(k)&&v&&typeof v==='object')styles[i][k]=v
 if(Array.isArray(d?.favs))for(const id of new Set(d.favs.slice(0,2000)))if(validStyle(id))favorites.add(new Option(styleName(id),id))
 if(Array.isArray(d?.logos))for(const v of d.logos.slice(0,12))if(typeof v==='string'&&v.length<180000&&/^data:image\/png;base64,[\w+/=]+$/.test(v))logoList.add(new Option('★ '+(logoList.length+1),v))
}
for(const id of ['clearBtn','demoBtn'])$(id).addEventListener('click',()=>{restore();ECC_APP.render();ECCBack()})
// Use a separate, scrollable proof so a narrow display never shrinks the artwork.
const proof=el(document.body,'dialog','sizeProof')
const proofHead=el(proof,'div','proofHead')
const closeProof=button(proofHead,'closeProof','Bezárás|Close|Schließen|关闭|Закрыть|Закрити',()=>proof.close())
const caption=el(proofHead,'strong','proofCaption','Nyomtatási előnézet|Print preview|Druckvorschau|打印预览|Предпросмотр печати|Перегляд друку')
proof.setAttribute('aria-labelledby',caption.id)
el(proof,'p','','Mérd le a vonalat, és írd be a mért hosszt. A nyomtatásnál válassz 100%-os méretet.|Measure the line and enter its length. Print at 100%.|Linie messen und Länge eintragen. Mit 100 % drucken.|测量线段并输入长度。按 100% 打印。|Измерьте линию и укажите длину. Печать 100 %.|Виміряйте лінію та введіть довжину. Друк 100 %.')
const ref=el(proof,'div','proofBar');ref.textContent='50 mm'
const measured=input(proof,'proofLength','number','Mért hossz (mm)|Measured length (mm)|Gemessen (mm)|实测长度 (mm)|Длина (мм)|Довжина (мм)')
measured.min=10;measured.max=200;measured.step=ruler.step='0.1'
const proofPages=el(proof,'div','proofPages')
function calibrate(){
 if(!measured.value||!measured.checkValidity())return
 ruler.value=measured.value
 for(const img of proofPages.querySelectorAll('img')){
  img.style.width=img.dataset.w*50/ruler.value+'mm'
  img.style.height=img.dataset.h*50/ruler.value+'mm'
 }
}
measured.oninput=calibrate
function proofSide(svg,w,h,title){
 const frame=el(proofPages,'figure'),label=el(frame,'figcaption')
 label.textContent=title+' · '+w+' × '+h+' mm'
 if(!svg){label.textContent='⚠ '+title;return}
 const img=el(frame,'img');img.alt=title;img.dataset.w=w;img.dataset.h=h
 img.src=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}))
}
proof.onclose=()=>{
 for(const img of proofPages.querySelectorAll('img'))URL.revokeObjectURL(img.src)
 proofPages.replaceChildren();view()
}
const show=button(panel,'showProof','Nyomtatási előnézet · 1:1|Print preview · 1:1|Druckvorschau · 1:1|打印预览 · 1:1|Предпросмотр · 1:1|Перегляд друку · 1:1',()=>{
 if(!ECC_APP.render())return
 const {svg,mmw,mmh}=ECC_APP.current(),card=$('format').value==='card'
 measured.value=ruler.value&&ruler.checkValidity()?ruler.value:50
 proofSide(svg,mmw,mmh,card?W('Előlap|Front|Vorderseite|正面|Лицевая сторона|Лицьовий бік'):W('Matrica|Sticker|Aufkleber|贴纸|Наклейка|Наліпка'))
 if(card)proofSide(ECCBack(),85.6,53.98,W('Hátlap|Back|Rückseite|背面|Оборот|Зворот'))
 calibrate();proof.showModal()
})
ECCFront.panel.after(show)
Studio.local()
return {snap,locked,group,paint,data,restore}
})();
ECC_APP.render()


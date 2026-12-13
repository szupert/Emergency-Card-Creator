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
function listTemplates(){designs.replaceChildren(...templates.map((t,i)=>new Option((i+1)+' · '+Array.from($('style').options).find(o=>o.value===t.style)?.textContent,i)))}
button(panel,'saveLook','Előlapi elrendezés mentése a projektbe|Keep front layout in project|Layout im Projekt merken|保存正面布局|Сохранить макет в проект|Зберегти макет у проєкті',()=>{
 if(templates.length>=20||$('format').value!=='card')return
 templates.push({style:$('style').value,enabled:$('frontCanvas').checked,poses:ECCFront.snapshot(),ink:structuredClone(styles[1])});listTemplates();designs.selectedIndex=templates.length-1
})
button(panel,'useLook','Elrendezés betöltése|Load layout|Layout laden|载入布局|Загрузить макет|Завантажити макет',()=>{
 const t=templates[designs.selectedIndex];if(!t||$('format').value!=='card'||!ECC_APP.isStyleAllowed('card',t.style))return
 $('style').value=t.style;$('style').dispatchEvent(new Event('change'))
 $('frontCanvas').checked=t.enabled;ECCFront.resetAll(structuredClone(t.poses));styles[1]=structuredClone(t.ink);ECC_APP.render()
})
button(panel,'deleteLook','Elrendezés eltávolítása|Remove layout|Layout entfernen|移除布局|Удалить макет|Вилучити макет',()=>{if(designs.selectedIndex>=0){templates.splice(designs.selectedIndex,1);listTemplates()}})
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
 function align(axis,dim){const v=p[axis],w=a[dim]*a.pos.s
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
 c.stage.style.width=real.checked&&ruler.checkValidity()&&ruler.value?'min(100%, '+(85.6*50/ruler.value)+'mm)':''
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
 if(Array.isArray(d?.favs))for(const o of $('style').options)if(d.favs.includes(o.value))favorites.add(new Option(o.textContent,o.value))
 if(Array.isArray(d?.logos))for(const v of d.logos.slice(0,12))if(typeof v==='string'&&v.length<180000&&/^data:image\/png;base64,[\w+/=]+$/.test(v))logoList.add(new Option('★ '+(logoList.length+1),v))
}
for(const id of ['clearBtn','demoBtn'])$(id).addEventListener('click',()=>{restore();ECC_APP.render();ECCBack()})
Studio.local()
return {snap,locked,group,paint,data,restore}
})();
ECC_APP.render()


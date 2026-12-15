'use strict';
function createCardCanvas(front){
let toggle;
const $=id=>document.getElementById(id),stage=$(front?'card-preview':'backPreview'),panel=document.createElement('div');
panel.id=front?'front-paint':'paint-panel';panel.className='paint-panel';stage.before(panel);
const tr=(s)=>s.split('|')[['hu','en','de','zh-CN','ru','uk'].indexOf(ECC_I18N.language)]||s.split('|')[0];
const names={photo2:'Saját kép|Custom image|Eigenes Bild|自定义图片|Своё фото|Власне фото',photo:'Kép|Image|Bild|图片|Фото|Фото',title:'Felirat|Title|Titel|标题|Заголовок|Заголовок',warning:'Figyelmeztetés|Warning|Hinweis|警告|Предупреждение|Попередження',info:'Szöveg 1|Text 1|Text 1|文字 1|Текст 1|Текст 1',extra:'Szöveg 2|Text 2|Text 2|文字 2|Текст 2|Текст 2',third:'Szöveg 3|Text 3|Text 3|文字 3|Текст 3|Текст 3',qr0:'QR 1',qr1:'QR 2',qr2:'QR 3'};
function el(parent,tag,id){const e=document.createElement(tag);e.id=front?'front-'+id:id;e.className=id;if(tag==='button')e.type='button';parent.append(e);return e}
const hint=el(panel,'p','paint-hint'),tools=el(panel,'div','paint-tools'),choose=el(tools,'select','paint-layer'),zoom=el(tools,'input','paint-zoom'),out=el(tools,'output','paint-scale'),reset=el(tools,'button','paint-reset');
zoom.type='range';zoom.step='.01';
const host=el(panel,'div','paint-host');host.append(stage);
const box=el(host,'div','paint-box'),handle=el(box,'button','paint-resize');
handle.textContent='⤡';stage.tabIndex=0;
const note=el(panel,'p','paint-note');note.setAttribute('role','status');
if(!front){const buttons=$('backSvg').parentElement;panel.append(buttons,$('backStatus'));}
const W=856,H=539.8,limit=(s,a,b)=>Math.max(a,Math.min(s,b));
let poses={},active='',drag=null,items=[],undoStack=[];
const current=()=>items.find(a=>a.key===active);
function localize(){for(const [e,v] of buttons)e.textContent=tr(v);
 hint.textContent=tr('Kattints egy elemre, majd húzd a helyére. A sarkával méretezheted. A nyílbillentyűkkel finomíthatsz.|Select and drag an item. Resize with its corner. Use arrow keys for small moves.|Element ziehen, an der Ecke skalieren. Pfeiltasten zur Feinabstimmung.|拖动元素，拉动角点缩放，用方向键微调。|Выберите элемент и перетащите. Тяните за угол для изменения размера. Стрелки для точной настройки.|Виберіть елемент і перетягніть. Тягніть за кут для зміни розміру. Стрілки для точного налаштування.');
 reset.textContent=tr('Visszaállítás|Reset item|Zurücksetzen|重置元素|Сбросить|Скинути');
 choose.setAttribute('aria-label',tr('Kijelölt elem|Selection|Auswahl|选择元素|Выбранный элемент|Вибраний елемент'));zoom.setAttribute('aria-label',tr('Méret|Scale|Größe|大小|Размер|Розмір'));handle.setAttribute('aria-label',zoom.getAttribute('aria-label'));
 hint.textContent+=' '+tr('Nagyítás görgővel vagy két ujjal.|Zoom with the wheel or pinch.|Mit Mausrad oder zwei Fingern zoomen.|滚轮或双指缩放。|Масштаб колёсиком или двумя пальцами.|Масштаб коліщатком або двома пальцями.');stage.setAttribute('aria-label',hint.textContent);
}
function range(a){
 if(a.key.startsWith('photo'))return [.1,5];
 const max=Math.min((W-12)/a.w,(H-12)/a.h,6);
 return [a.key.startsWith('qr')?Math.min(max,a.min):Math.min(max,.25),max]
}
function apply(a,p){
 window.Design?.paint(a,front);
 const photo=a.key.startsWith('photo'),[lo,hi]=range(a),s=limit(p.s,lo,hi),w=s*a.w,h=s*a.h;
 const x=limit(p.x,photo?20-w:5,photo?W-20:W-w-5),y=limit(p.y,photo?20-h:5,photo?H-20:H-h-5);
 const angle=Number(p.r||0);a.pos={...p,x,y,s,r:angle};a.node.setAttribute('transform','translate('+x+' '+y+') rotate('+angle+' '+w/2+' '+h/2+') scale('+s+') translate('+(-a.x)+' '+(-a.y)+')')
}
function warn(){
 const overlap=items.some(a=>a.key.startsWith('qr')&&items.some(b=>{
 if(a===b||b.key.startsWith('photo'))return false;
 const A=a.pos,B=b.pos;return A.x<B.x+b.w*B.s&&B.x<A.x+a.w*A.s&&A.y<B.y+b.h*B.s&&B.y<A.y+a.h*A.s
 }));
 note.textContent=overlap?tr('Egy QR-kód másik elemet takarhat. Húzd távolabb, és próbáld beolvasni.|Possible QR overlap. Move it and test scanning.|QR-Überlappung prüfen.|检查二维码重叠。|QR может перекрывать другой элемент. Переместите и проверьте сканирование.|QR може перекривати інший елемент. Перемістіть і перевірте сканування.'):'';
}
function measure(){if(!front)return;const q=items.find(a=>a.key==='qr0'),hint=document.querySelector('.preview-panel .hint');if(q&&hint)hint.textContent=hint.textContent.replace(/· [0-9.]+ mm$/,'· '+Number((q.w*q.pos.s/10).toFixed(1))+' mm')}
function update(){window.eccDensity?.(front);window.eccProof?.(front);measure();syncActions();
 const a=current();reset.title=a?.pos.copy?tr('Másolat törlése|Remove copy|Kopie löschen|删除副本|Удалить копию|Видалити копію'):'';if(a?.pos.copy)reset.textContent=reset.title;else reset.textContent=tr('Alaphelyzet|Reset|Zurücksetzen|重置|Сброс|Скинути');box.hidden=!a;reset.disabled=zoom.disabled=!a;choose.value=active;warn();
 if(!a){out.textContent='';return}
 const {x,y,s}=a.pos,w=a.w*s,h=a.h*s;
 const left=Math.max(x,0),top=Math.max(y,0);
 const wRatio=stage.offsetWidth/(host.clientWidth||1),hRatio=stage.offsetHeight/(host.clientHeight||1);Object.assign(box.style,{left:left/W*wRatio*100+'%',top:top/H*hRatio*100+'%',width:(Math.min(W,x+w)-left)/W*wRatio*100+'%',height:(Math.min(H,y+h)-top)/H*hRatio*100+'%'});
 const [lo,hi]=range(a);zoom.min=lo;zoom.max=hi;zoom.value=s;out.textContent=Math.round(100*s)+'%';
}
function prepFront(){
 if(!front)return;
 const on=toggle.checked&&$('format').value==='card';
 toggle.parentNode.hidden=$('format').value!=='card';
 panel.classList.toggle('editing',on);
 if(!on)return;
 const main=stage.querySelector(':scope > svg > g');if(!main||main.querySelector('[data-piece]'))return;
 let ti=0;
 const kind=$('style').value.startsWith('zone-');
 for(let e of [...main.children]){
  if(e.matches('g[clip-path]')&&e.querySelector('image'))e=e.querySelector('image');
  if(e.hasAttribute('data-brand'))continue;
  let id;
  if(e.localName==='text'){
   id='text'+ti++;
   names[id]=(e.textContent||'').slice(0,32).replaceAll('|','·')
  }else if(e.localName==='image'){
   id=e.getAttribute('href')===window.ECC_EXT?.getArtwork()?'photo2':'photo';
  }else if(e.localName==='svg')id='qr0';
  else if(kind&&['g','rect','path'].includes(e.localName)){
   if(e.getAttribute('fill')==='url(#shade)')e.setAttribute('pointer-events','none');
   else if(e.localName==='g'||e.getAttribute('fill')==='none'||e.localName==='path')e.remove();
   continue;
  }else continue;
  const g=document.createElementNS('http://www.w3.org/2000/svg','g');
  g.setAttribute('data-piece',id);
  if(id==='qr0')g.setAttribute('data-min',Math.min(1,125/Number(e.getAttribute('width'))));
  e.before(g);g.append(e)
 }
}
function frontRefresh(){
 if(!front)return;
 ECC_APP.render()
}
if(front){
 const label=document.createElement('label');label.id='canvas-toggle';panel.before(label);
 toggle=document.createElement('input');toggle.type='checkbox';toggle.id='frontCanvas';
 label.append(toggle,document.createElement('span'));toggle.onchange=frontRefresh;
 $('style').addEventListener('change',()=>resetAll());
 $('format').addEventListener('change',()=>resetAll());
}


let redoStack=[]
const buttons=[]
function redraw(){if(front)ECC_APP.render();else window.ECCBack?.()}
function action(id,label,callback){
 const b=el(tools,'button','layer-'+id);b.classList.add('outline');buttons.push([b,label]);b.onclick=callback
 return b
}
function undo(redo){const src=redo?redoStack:undoStack;if(!src.length)return;(redo?undoStack:redoStack).push(snapshot());poses=src.pop();if(!active)active=Object.keys(poses).at(-1)||'';redraw()}
const prev=action('undo','Vissza|Undo|Rückgängig|撤销|Отменить|Скасувати',()=>undo(false))
const next=action('redo','Mégis|Redo|Wiederholen|重做|Вернуть|Повторити',()=>undo(true))
function transform(fn){const a=current();if(!a)return;remember();change(a,fn(a,a.pos))}
action('rotate','Forgatás ↻|Rotate ↻|Drehen ↻|旋转 ↻|Поворот ↻|Поворот ↻',()=>transform((a,p)=>({r:((p.r||0)+15)%360})))
action('center','Középre ↔|Centre ↔|Mitte ↔|居中 ↔|Центр ↔|Центр ↔',()=>transform((a,p)=>({x:(W-a.w*p.s)/2})))
action('middle','Középre ↕|Centre ↕|Mitte ↕|居中 ↕|Центр ↕|Центр ↕',()=>transform((a,p)=>({y:(H-a.h*p.s)/2})))
function order(dir){
 const a=current();if(!a||Design.locked(a.key,front))return;remember();const z=items.map(e=>e.pos.z||0);poses[a.key]={...a.pos,z:dir>0?Math.max(0,...z)+1:Math.min(0,...z)-1};redraw()
}
action('raise','Előre|To front|Nach vorne|置顶|Вперёд|Наперед',()=>order(1))
action('lower','Hátra|To back|Nach hinten|置底|Назад|Назад',()=>order(-1))
action('copy','Másolat|Duplicate|Duplizieren|复制|Копия|Копія',()=>{
 const a=current();if(!a)return
 let n=1;while(poses['copy'+n])n++;if(n>20)return
 remember();active='copy'+n;poses[active]={...a.pos,copy:a.pos.copy||a.key,x:a.pos.x+18,y:a.pos.y+18};redraw()
})
function syncActions(){for(const [e] of buttons)e.disabled=e===prev?!undoStack.length:e===next?!redoStack.length:!current()}
function arrange(svg){
 const originals=[...svg.querySelectorAll('[data-piece]')]
 if(!originals.length)return
 const layer=front?originals[0].parentNode:svg
 for(const node of originals)if(node.parentNode!==layer){
 const face=node.parentNode.getAttribute('font-family');if(face)node.setAttribute('font-family',face)
 }
 const copies=[]
 for(const [id,p] of Object.entries(poses))if(/^copy\d+$/.test(id)&&p.copy){
 const source=originals.find(e=>e.dataset.piece===p.copy);if(!source)continue
 const node=source.cloneNode(true);node.dataset.piece=id;copies.push(node);names[id]='⧉ '+tr(names[p.copy]||p.copy)+' '+id.slice(4)
 }
 if(copies.length||originals.some(e=>poses[e.dataset.piece]?.z)){
 const nodes=originals.concat(copies).sort((a,b)=>(poses[a.dataset.piece]?.z||0)-(poses[b.dataset.piece]?.z||0))
 const baseline=document.createComment('layers');layer.append(baseline)
 for(const node of nodes)layer.insertBefore(node,baseline);baseline.remove()
 }
}

function mount(){
 prepFront();if(front)toggle.nextElementSibling.textContent=tr("Előlap · Vászon bekapcsolása|Front · Enable canvas|Vorderseite · Leinwand aktivieren|正面 · 启用画布|Лицевая сторона · Включить холст|Лицьовий бік · Увімкнути полотно");
 endGesture();localize();items=[];choose.replaceChildren(new Option(tr('Elem kiválasztása|Select item|Element wählen|选择元素|Выбрать элемент|Вибрати елемент'),''));
 const svg=stage.querySelector(':scope > svg');
 host.classList.toggle('alpha',!front&&$('backBase').value==='1');
 if(svg&&(!front||toggle.checked))arrange(svg);if(svg)for(const node of svg.querySelectorAll('[data-piece]')){
 const key=node.dataset.piece,b=node.getBBox();
 if(!(b.width>0&&b.height>0))continue;
 const a={key,node,x:b.x,y:b.y,w:b.width,h:b.height,min:Number(node.dataset.min)||.25};
 items.push(a);apply(a,poses[key]||{x:a.x,y:a.y,s:1});
 choose.add(new Option(tr(names[key]||key),key))
 }
 if(svg&&!current())active='';
 update();
}
function snapshot(){return JSON.parse(JSON.stringify(poses))}
function remember(){redoStack=[];undoStack.push(snapshot());if(undoStack.length>40)undoStack.shift()}
function change(a,p,magnet=true){if(Design.locked(a.key,front))return;const old=a.pos;const next=magnet?Design.snap(a,p,items):p;apply(a,{...old,...next});poses[a.key]=a.pos;for(const b of items)if(b!==a&&Design.group(a.key,b.key,front)){apply(b,{...b.pos,x:b.pos.x+a.pos.x-old.x,y:b.pos.y+a.pos.y-old.y});poses[b.key]=b.pos}update()}
function scale(a,s){
 const p=a.pos;change(a,{x:p.x+(p.s-s)*a.w/2,y:p.y+(p.s-s)*a.h/2,s})
}
choose.onchange=()=>{active=choose.value;update()};
zoom.onpointerdown=remember;
zoom.oninput=()=>{if(current())scale(current(),Number(zoom.value))};
reset.onclick=()=>{const a=current();if(!a||Design.locked(a.key,front))return;remember();delete poses[a.key];redraw()};
const vertical=el(host,'div','axis-x'),horizontal=el(host,'div','axis-y')
let wheelAt=-Infinity,wheelItem,guideTimer
function endGesture(){drag=null;vertical.hidden=horizontal.hidden=true;wheelAt=-Infinity}
function guides(a){
 const {x,y,s}=a.pos
 const on=$('snapping')?.checked
 vertical.hidden=!on||Math.abs(x+a.w*s/2-W/2)>.1
 horizontal.hidden=!on||Math.abs(y+a.h*s/2-H/2)>.1
 vertical.style.left=stage.offsetWidth/2+'px';horizontal.style.top=stage.offsetHeight/2+'px'
 clearTimeout(guideTimer);guideTimer=setTimeout(()=>{vertical.hidden=horizontal.hidden=true},850)
}
function enabled(){return !front||panel.classList.contains('editing')}
host.addEventListener('wheel',e=>{
 const a=current()
 if(!enabled()||!a||drag||e.ctrlKey||e.metaKey||!e.deltaY||Design.locked(a.key,front))return
 e.preventDefault()
 const now=performance.now()
 if(wheelItem!==a||now-wheelAt>320)remember()
 wheelItem=a;wheelAt=now
 const step=limit(e.deltaY*(e.deltaMode===0?.0015:.04),-.2,.2)
 scale(a,limit(a.pos.s*Math.exp(-step),...range(a)));guides(a)
},{passive:false})
host.onpointerdown=e=>{
 if(!enabled()||e.button!==0)return
 if(drag){
  if(e.pointerType!=='touch'||drag.other!==undefined||drag.id===e.pointerId)return
  e.preventDefault();host.setPointerCapture(e.pointerId)
  drag.other=e.pointerId;drag.tx=e.clientX;drag.ty=e.clientY
  drag.distance=Math.max(1,Math.hypot(drag.cx-drag.tx,drag.cy-drag.ty));drag.start=drag.a.pos.s
  return
 }
 const resize=handle.contains(e.target);
 if(!resize)active=e.target.closest('[data-piece]')?.dataset.piece||'';
 update();const a=current();if(!a)return;
 e.preventDefault();stage.focus({preventScroll:true});host.setPointerCapture(e.pointerId);
 remember();drag={a,id:e.pointerId,cx:e.clientX,cy:e.clientY,x:e.clientX,y:e.clientY,p:a.pos,resize}
};
host.onpointermove=e=>{
 if(!drag)return
 if(e.pointerId===drag.id){drag.cx=e.clientX;drag.cy=e.clientY}
 else if(e.pointerId===drag.other){drag.tx=e.clientX;drag.ty=e.clientY}
 else return
 if(drag.other!==undefined){
  const k=Math.hypot(drag.cx-drag.tx,drag.cy-drag.ty)/drag.distance
  scale(drag.a,limit(drag.start*k,...range(drag.a)));guides(drag.a);return
 }
 const {a,p,x,y,resize}=drag,rect=stage.getBoundingClientRect(),dx=(e.clientX-x)*W/rect.width,dy=(e.clientY-y)*H/rect.height;
 if(resize)change(a,{...p,s:p.s+(dx*a.w+dy*a.h)/(a.w*a.w+a.h*a.h)});
 else change(a,{x:p.x+dx,y:p.y+dy,s:p.s});guides(a)
};
host.onlostpointercapture=host.onpointercancel=host.onpointerup=e=>{if(e.pointerId===drag?.id||e.pointerId===drag?.other)endGesture()};
stage.onkeydown=e=>{
 if(e.key==='Escape'){active='';update();return}
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();undo(e.shiftKey);return}
 const a=current(),offset={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!a||!offset)return;
 e.preventDefault();remember();const step=e.shiftKey?10:1;change(a,{x:a.pos.x+step*offset[0],y:a.pos.y+step*offset[1],s:a.pos.s},false)
};
function check(data){
 if(data===undefined)return;
 if(!data||typeof data!=='object'||Array.isArray(data))throw Error('pose');
 if(Object.keys(data).filter(k=>k.startsWith('copy')).length>20)throw Error('copies');for(const [key,p] of Object.entries(data))if((!/^copy[0-9]{1,3}$/.test(key)&&!Object.hasOwn(names,key)&&!(front&&/^text[0-9]{1,3}$/.test(key)))||!p||p.r!==undefined&&(!Number.isFinite(p.r)||Math.abs(p.r)>360)||p.z!==undefined&&!Number.isFinite(p.z)||p.copy!==undefined&&(typeof p.copy!=='string'||!/^(text\d{1,3}|photo2?|title|warning|info|extra|third|qr[012])$/.test(p.copy))||!Number.isFinite(p.x)||!Number.isFinite(p.y)||!Number.isFinite(p.s)||p.s<=0||p.s>10||Math.abs(p.x)>100000||Math.abs(p.y)>100000)throw Error('pose');
}
function resetAll(saved={}){check(saved);redoStack=[];poses=saved;active='';undoStack=[]}
function forget(id){
 if(front&&['frontQX','frontQY','frontQr'].includes(id))delete poses.qr0;
 if(id==='bg-file')delete poses.photo2;
 if(['backFit','backFocus','backScene','backFile'].includes(id))delete poses.photo;
 if(['backOrder','backQrAlign','backCount'].includes(id))for(let i=0;i<3;i++)delete poses['qr'+i];
 if(['backAlign','backOffset'].includes(id))for(const k of ['info','title','extra','third','warning'])delete poses[k];
}
return {update,measure,mount,snapshot,resetAll,check,forget,current,redraw,stage,host,panel,items:()=>items};
}
window.ECCCanvas=createCardCanvas(false);window.ECCFront=createCardCanvas(true);


// Effective print density of the placed image, after fitting and canvas zoom.
function resolutionMeter(inputId,front){
 const input=document.getElementById(inputId)
 const hint=document.createElement('p'),live=document.createElement('small')
 hint.className='extension-hint';hint.style.gridColumn='1/-1'
 input.closest('label').after(hint)
 live.setAttribute('role','status');live.style.cssText='display:block;margin:4px 0 10px;font-weight:600;line-height:1.4'
 document.getElementById(front?'front-paint':'paint-panel').before(live)
 let source='',image
 function update(){
 const card=!front||document.getElementById('format').value==='card'
 hint.hidden=!card
 const label=W('Teljes kártya · ajánlott minimum|Full card · recommended minimum|Volle Karte · empfohlene Mindestgröße|整张卡片 · 建议最小尺寸|На всю карту · рекомендуемый минимум|На всю картку · рекомендований мінімум')
 const guide=label+' (300 ppi) 1011 × 638 px · 600 ppi 2022 × 1275 px'
 const data=card?(front?window.ECC_EXT?.getArtwork():document.getElementById('backScene').value==='2'?window.ECCLayout?.background():''):''
 if(source!==data){
 source=data;image=null
 if(data){image=new Image();image.onload=update;image.src=data}
 }
 if(!image?.naturalWidth){hint.textContent=guide;live.textContent='';return}
 const canvas=front?window.ECCFront:window.ECCCanvas
 const placed=canvas?.items().find(a=>a.node.querySelector('image')?.getAttribute('href')===source)
 const zoom=placed?.pos.s||1,w=placed?.w||856,h=placed?.h||539.8
 const contain=front?document.getElementById('bg-fit').value==='contain':document.getElementById('backFit').value==='1'
 const factor=(contain?Math.max:Math.min)(image.naturalWidth/w,image.naturalHeight/h)/zoom
 const ppi=Math.round(254*factor)
 const low=ppi<300
 const info=(low?'⚠ ':'')+W('Saját kép|Custom image|Eigenes Bild|自定义图片|Своё фото|Власне фото')+' · '+image.naturalWidth+' × '+image.naturalHeight+' px · '+ppi+' ppi'+(low?' · '+W('Nyomtatásban életlen lehet. Kicsinyítsd vagy válassz nagyobb képet.|May print blurry. Scale down or use a larger image.|Druck evtl. unscharf. Verkleinern oder größeres Bild wählen.|打印可能模糊。请缩小或换用更大图片。|Печать может быть нечёткой. Уменьшите масштаб или выберите другое фото.|Друк може бути нечітким. Зменште масштаб або виберіть більше фото.'):'')
 live.textContent=info;live.style.color=low?'#a23216':'#27634b'
 hint.textContent=guide+' · '+info
 }
 return update
}
window.addEventListener('DOMContentLoaded',()=>{
 const front=resolutionMeter('bg-file',true),back=resolutionMeter('backFile',false)
 window.eccDensity=isFront=>isFront?front():back()
 window.addEventListener('ecc:languagechange',()=>{front();back()})
 front();back()
})

// Decode the composite, including any artwork visible through a translucent QR.
function liveProof(front){
 const $=id=>document.getElementById(id)
 const status=document.createElement('p'),side=front?'front':'back'
 status.setAttribute('role','status');status.hidden=true
 $(front?'front-paint':'paint-panel').after(status)
 let revision=0,timer
 return function schedule(){
  clearTimeout(timer);const ticket=++revision
  status.hidden=true
  const root=$(front?'card-preview':'backPreview').querySelector(':scope > svg')
  if(!root)return
  const custom=$(side+'QrInk').value!=='#000000'||$(side+'Paper').value!=='#ffffff'||+$(side+'Transparency').value>0
  if(!custom&&front&&!$('style').value.startsWith('zone-fac-')&&$('code-dot').value!=='stripe')return
  const codes=front?[root.querySelector('[data-piece="qr0"] svg')||root.querySelector(':scope > g > svg')]:Array.from(root.querySelectorAll('[data-piece^="qr"] svg'))
  if(!codes.length||!codes[0])return
  timer=setTimeout(async()=>{
   if(ticket!==revision||!root.isConnected)return
   const frame=root.getBoundingClientRect()
   if(!frame.width||!frame.height)return
   const ratio=front&&$('format').value==='sticker'?root.viewBox.baseVal.width/root.viewBox.baseVal.height:856/539.8;const width=Math.round(Math.min(2022,2022*ratio)),height=Math.round(width/ratio)
   function report(ok){
    if(revision!==ticket)return
    status.hidden=false;status.style.color=ok?'#216148':'#a23216'
    status.textContent=ok?'✓ '+W('QR visszaolvasva a képről. A nyomatot is teszteld.|QR read from preview. Test the print too.|QR im Bild lesbar. Druck prüfen.|图片扫码成功，请测试打印件。|QR считан с изображения. Проверьте печать.|QR зчитано із зображення. Перевірте друк.'):
     '⚠ '+W('Nem sikerült beolvasni. Használj világosabb, kevésbé átlátszó hátteret vagy nagyobb QR-kódot.|Scan failed. Try a lighter, more opaque background or larger QR.|QR nicht lesbar. Hintergrund heller und deckender machen oder QR vergrößern.|无法扫描，请调亮背景、降低透明度或放大二维码。|QR не считывается. Уменьшите прозрачность, осветлите фон или увеличьте код.|QR не зчитується. Зменште прозорість, освітліть тло або збільште код.')
   }
   let bitmap
   try{
    const expected=front?[ECC_APP.current()?.text]:codes.map(node=>{
     const idx=+node.closest('[data-piece]').dataset.piece.slice(2)
     return new URL($('back'+['Facebook','YouTube','Instagram'][idx]).value.trim()).href
    })
    const blob=await ECC_APP.pngFromSVG(root.outerHTML,width,height)
    if(ticket!==revision)return
    bitmap=await createImageBitmap(blob)
    if(ticket!==revision)return
    const c=document.createElement('canvas');c.width=width;c.height=height
    const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(bitmap,0,0)
    report(codes.every((node,i)=>{
     const r=node.getBoundingClientRect(),x=Math.max(0,Math.floor((r.x-frame.x)*width/frame.width)-15),y=Math.max(0,Math.floor((r.y-frame.y)*height/frame.height)-15)
     const w=Math.min(width-x,Math.ceil(r.width*width/frame.width)+30),h=Math.min(height-y,Math.ceil(r.height*height/frame.height)+30)
     const code=jsQR(g.getImageData(x,y,w,h).data,w,h)
     return !!code&&code.data===expected[i]
    }))
   }catch{report(false)}finally{bitmap?.close()}
  },420)
 }
}
window.addEventListener('DOMContentLoaded',()=>{
 const frontProof=liveProof(true),backProof=liveProof(false)
 window.eccProof=front=>front?frontProof():backProof()
 frontProof();backProof()
})

'use strict';
window.ECCLayout=(()=>{
const $=id=>document.getElementById(id),v=id=>$(id).value,num=id=>Number(v(id));
const lang=()=>['hu','en','de','zh-CN'].indexOf(ECC_I18N.language);
const t=a=>a[lang()]||a[0];
const fonts=['Arial, sans-serif','Georgia, serif','Trebuchet MS, sans-serif','Courier New, monospace','Impact, Arial Black, sans-serif','Verdana, sans-serif'];
const labels=[],defaults={},align=['Bal|Left|Links|左','Közép|Center|Mitte|中','Jobb|Right|Rechts|右'];
let photo='',ticket=0,refresh=()=>{};
function add(parent,tag,words){
 const e=document.createElement(tag);parent.append(e);
 if(words)labels.push([e,words.split('|')]);return e;
}
const front=document.createElement('details'),rear=document.createElement('div');
front.className='extension';front.id='front-layout';rear.id='back-layout';
$('design-options').before(front);$('backWarning').closest('label').before(rear);
add(front,'summary','Előlap · Betűk és elrendezés|Front · Type and layout|Vorderseite · Schrift und Layout|正面 · 字体和布局');
function control(parent,id,name,options,initial){
 const label=add(parent,'label');add(label,'span',name);
 const e=add(label,Array.isArray(options)?'select':'input');e.id=id;
 if(Array.isArray(options))options.forEach((s,i)=>{const o=add(e,'option',s);o.value=String(i)});
 else if(typeof options==='string'){e.type=options;if(options==='text')e.maxLength=130}
 else{e.type='range';e.min=options.min;e.max=options.max;e.step=options.step||1;const output=add(label,'output');output.htmlFor=id;output.dataset.unit=options.unit||'%'}
 if(initial!==undefined)defaults[id]=e.value=String(initial);
 return e;
}
const face='Betűtípus|Font|Schrift|字体',size='Betűméret|Type size|Schriftgröße|字号',pos='Szöveg helye|Text alignment|Textposition|文字位置';
const fontLabels=fonts.map(f=>f.split(',')[0]);
function grid(parent){const g=add(parent,'div');g.className='edit-grid';return g}
const f=grid(front);
control(f,'frontFont',face,fontLabels,0);
control(f,'frontSize',size,{min:75,max:125},100);
control(f,'frontX','Szöveg ↔|Text ↔|Text ↔|文字 ↔',{min:-100,max:100,unit:' mm × 0,1'},0);
control(f,'frontY','Szöveg ↕|Text ↕|Text ↕|文字 ↕',{min:-55,max:55,unit:' mm × 0,1'},0);
control(f,'frontQr','QR mérete|QR size|QR-Größe|二维码尺寸',{min:80,max:135},100);
for(const axis of ['X','Y'])control(f,'frontQ'+axis,'QR '+(axis==='X'?'↔':'↕'),{min:-400,max:400,unit:' mm × 0,1'},0);
add(front,'p','A csúszkák a kártya szélén megállítják az elemeket. Ellenőrizd, hogy a kód ne takarjon szöveget.|Elements stay inside the card. Check that the code does not cover text.|Auf überdeckten Text achten.|请检查二维码是否遮挡文字。').className='extension-hint';
const g=grid(rear);
control(g,'backScene','Háttér|Background|Hintergrund|背景',['Grafit|Graphite|Graphit|石墨','Pripjaty · Alkonyat|Prypiat · Dusk|Prypjat · Abend|普里皮亚季 · 黄昏','Saját kép|Custom image|Eigenes Bild|自定义图片'],0);
control(g,'backTitle','Felirat|Heading|Überschrift|标题',['Automatikus|Automatic|Automatisch|自动','S.T.A.L.K.E.R. 2','Felirat nélkül|No heading|Ohne Titel|无标题'],0);

const titlePanel=add(rear,'div');titlePanel.id='title-panel';
const titleSelect=control(titlePanel,'titleDesign','S.T.A.L.K.E.R. 2 · Feliratstílus|S.T.A.L.K.E.R. 2 · Title style|S.T.A.L.K.E.R. 2 · Titelstil|S.T.A.L.K.E.R. 2 · 标题样式',
  ['A hátlap betűtípusa|Use back font|Schrift der Rückseite|背面字体',...ECCTitles.map(row=>row[0])],1);
const samples=add(titlePanel,'details');
add(samples,'summary','Mind a 15 felirat megtekintése|Preview all 15 styles|Alle 15 Titel anzeigen|预览全部 15 种样式');
const list=add(samples,'div');list.id='title-tiles';
ECCTitles.forEach(([name,,src],i)=>{
 const btn=add(list,'button');btn.type='button';
 const img=add(btn,'img');img.src=src;img.alt='';
 add(btn,'span').textContent=name;
 btn.onclick=()=>{titleSelect.value=String(i+1);titleSelect.dispatchEvent(new Event('input',{bubbles:true}))};
});
const file=control(g,'backFile','Saját kép · JPG, PNG, WebP|Upload JPG, PNG, WebP|Bild hochladen|上传图片','file');file.accept='image/jpeg,image/png,image/webp';
const discard=add(g,'button','Saját kép törlése|Remove image|Bild löschen|删除图片');discard.type='button';discard.className='outline';
const status=add(rear,'p');status.setAttribute('role','status');
control(g,'backFit','Kép illesztése|Image fit|Bildanpassung|图片适配',['Kitöltés|Cover|Füllen|填充','Teljes kép|Contain|Einpassen|完整图片'],0);
control(g,'backFocus','Kép pozíciója|Image position|Bildposition|图片位置',['Közép|Center|Mitte|中','Bal felső|Top left|Oben links|左上','Jobb felső|Top right|Oben rechts|右上','Bal alsó|Bottom left|Unten links|左下','Jobb alsó|Bottom right|Unten rechts|右下'],0);
control(rear,'backDetail','Plusz információk · 130 karakter|Extra information · 130 characters|Zusatzangaben · 130 Zeichen|补充信息 · 130 字符','text','');
const b=grid(rear);
control(b,'backFont',face,fontLabels,4);
control(b,'backAlign',pos,align,1);
control(b,'backHeadingSize','Felirat mérete|Heading size|Titelgröße|标题大小',{min:26,max:74,unit:' px'},55);
control(b,'backTextSize',size,{min:18,max:32,unit:' px'},23);
control(b,'backOrder','QR-sor helye|QR row|QR-Reihe|二维码行',['Lent|Bottom|Unten|下','Fent|Top|Oben|上'],0);
control(b,'backQrAlign','QR igazítása|QR alignment|QR-Ausrichtung|二维码对齐',align,1);
control(b,'backQrSize','QR mérete|QR size|QR-Größe|二维码尺寸',{min:160,max:240,step:5,unit:' mm × 0,1'},200);
control(b,'backOffset','Szöveg ↕|Text ↕|Text ↕|文字 ↕',{min:0,max:100},0);
const info=add(rear,'p','A plusz szöveg csak a hátlapon jelenik meg. A gyorslinkekhez tölts ki 1–3 HTTPS-címet, vagy hagyd üresen mindet.|Extra text is printed only. Use zero to three HTTPS links.|Zusatztext nur im Druck. Bis zu drei HTTPS-Adressen.|补充文字仅显示在背面。可填写最多三个 HTTPS 链接。');info.className='extension-hint';
function sync(){
 titlePanel.hidden=num('backTitle')!==1;
 Array.from(list.children).forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i+1===num('titleDesign'))));
 for(const [e,a] of labels)e.textContent=t(a);
 for(const o of document.querySelectorAll('.edit-grid output'))o.textContent=o.dataset.unit.includes('mm')?(num(o.htmlFor)/10).toFixed(1)+' mm':v(o.htmlFor)+o.dataset.unit;
 discard.disabled=!photo;front.hidden=v('format')!=='card';
}
function reset(side){
 Object.keys(defaults).filter(k=>k.startsWith(side)).forEach(k=>$(k).value=defaults[k]);
 if(side==='back'){ticket++;photo='';file.value='';status.textContent=''}
 sync();
}
for(const [panel,side] of [[front,'front'],[rear,'back']]){
 const button=add(panel,'button','Alaphelyzet|Reset|Zurücksetzen|重置');button.type='button';button.className='outline';
 button.onclick=()=>{const detail=v('backDetail'),saved=photo;reset(side);photo=saved;sync();$('backDetail').value=detail;side==='front'?ECC_APP.render():refresh()};
 panel.addEventListener('input',e=>{if(e.target===file)return;sync();side==='front'?ECC_APP.render():refresh()});
}
function clearPhoto(){ticket++;file.value='';photo='';status.textContent='';if(v('backScene')==='2')$('backScene').value='0';sync();refresh()}
discard.onclick=clearPhoto;
file.onchange=async()=>{
 const source=file.files[0];if(!source)return;
 const key=++ticket;let img;status.textContent='…';
 try{
 if(!['image/jpeg','image/webp','image/png'].includes(source.type)||source.size>25e6)throw Error();
 img=await createImageBitmap(source);if(key!==ticket)return;
 const scale=Math.min(1,3200/Math.max(img.width,img.height)),canvas=document.createElement('canvas');
 canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));
 const c=canvas.getContext('2d');c.fillStyle='#15191b';c.fillRect(0,0,canvas.width,canvas.height);c.drawImage(img,0,0,canvas.width,canvas.height);
 let result=canvas.toDataURL('image/jpeg',.95);
 if(result.length>12000000)result=canvas.toDataURL('image/jpeg',.85);
 if(!result.startsWith('data:image/jpeg;base64,')||result.length>12000000)throw Error();
 photo=result;$('backScene').value='2';status.textContent=canvas.width+' × '+canvas.height+' px';sync();refresh()
 }catch{if(key===ticket)status.textContent=t(['A kép hibás vagy túl nagy (max. 25 MB).','Invalid image or over 25 MB.','Ungültiges Bild oder über 25 MB.','图片无效或超过 25 MB。'])}
 finally{img?.close();if(key===ticket)file.value=''}
};
$('format').addEventListener('change',sync);window.addEventListener('ecc:languagechange',sync);sync();
function data(){return {values:Object.fromEntries(Object.keys(defaults).map(k=>[k,v(k)])),photo}}
async function check(d){
 if(d===undefined)return;
 if(!d||!d.values||typeof d.photo!=='string')throw Error();
 if(!Object.hasOwn(d.values,'titleDesign'))d.values.titleDesign='0';
 for(const k of Object.keys(defaults)){
 const e=$(k),s=d.values[k];
 if(typeof s!=='string'||s.length>130||/[\x00-\x1f]/.test(s))throw Error();
 const clone=e.cloneNode(true);clone.value=s;if(clone.value!==s)throw Error()
 }
 if(d.photo){
 if(d.photo.length>12000000||!/^data:image\/jpeg;base64,[a-zA-Z0-9+/]+=*$/.test(d.photo))throw Error();
 const im=new Image();im.src=d.photo;await im.decode();if(im.width>3200||im.height>3200)throw Error();
 }
}
function restore(d){
 reset('front');reset('back');
 if(d){for(const k of Object.keys(defaults))$(k).value=d.values[k];photo=d.photo}
 sync();
}
const clamp=(x,min,max)=>Math.max(min,Math.min(x,max));
function qr(q,x,y,size,render){
 if(v('format')!=='card')return render(q,x,y,size);
 const width=Math.min(485,size*num('frontQr')/100);
 return render(q,clamp(x+(size-width)/2+num('frontQX'),22,834-width),clamp(y+(size-width)/2+num('frontQY'),22,517-width),width);
}
function text(x,y,max,size,anchor){
 const scaled=Math.round(size*num('frontSize')/100),half=anchor==='middle'?max/2:0;
 return [clamp(x+num('frontX'),16+half,840-max+half),clamp(y+num('frontY')*(num('frontY')>0?(520-y)/470:(y-40)/470),scaled+8,519),scaled];
}
return {sync,data,check,restore,qr,text,font:side=>fonts[num(side+'Font')],init:fn=>refresh=fn,
 background:()=>[null,window.ECC_LANDSCAPE,photo][num('backScene')],adjusted:()=>['frontQr','frontQX','frontQY','frontX','frontY'].some(k=>v(k)!==defaults[k]),hasContent:()=>!!photo||!!v('backDetail')};
})();


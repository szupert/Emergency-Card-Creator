'use strict';
window.ECCLayout=(()=>{
const $=id=>document.getElementById(id),v=id=>$(id).value,num=id=>Number(v(id));
const lang=()=>['hu','en','de','zh-CN','ru','uk'].indexOf(ECC_I18N.language);
const t=a=>a[lang()]||a[0];
const fonts=['Arial, sans-serif','Georgia, serif','Trebuchet MS, sans-serif','Courier New, monospace','Impact, Arial Black, sans-serif','Verdana, sans-serif'];
const labels=[],defaults={},align=['Bal|Left|Links|左|Слева|Ліворуч','Közép|Center|Mitte|中|По центру|По центру','Jobb|Right|Rechts|右|Справа|Праворуч'];
let ratio=1,photo='',ticket=0,refresh=()=>{};
function add(parent,tag,words){
 const e=document.createElement(tag);parent.append(e);
 if(words)labels.push([e,words.split('|')]);return e;
}
const front=document.createElement('details'),rear=document.createElement('div');
front.className='extension';front.id='front-layout';rear.id='back-layout';
$('design-options').before(front);$('backWarning').closest('label').before(rear);
add(front,'summary','Előlap · Betűk és elrendezés|Front · Type and layout|Vorderseite · Schrift und Layout|正面 · 字体和布局|Лицевая сторона · Оформление|Лицьовий бік · Оформлення');
function control(parent,id,name,options,initial){
 const label=add(parent,'label');add(label,'span',name);
 const e=add(label,Array.isArray(options)?'select':'input');e.id=id;
 if(Array.isArray(options))options.forEach((s,i)=>{const o=add(e,'option',s);o.value=String(i)});
 else if(typeof options==='string'){e.type=options;if(options==='text')e.maxLength=130}
 else{e.type='range';e.min=options.min;e.max=options.max;e.step=options.step||1;const output=add(label,'output');output.htmlFor=id;output.dataset.unit=options.unit||'%'}
 if(initial!==undefined)defaults[id]=e.value=String(initial);
 return e;
}
const face='Betűtípus|Font|Schrift|字体|Шрифт|Шрифт',size='Betűméret|Type size|Schriftgröße|字号|Размер шрифта|Розмір шрифту',pos='Szöveg helye|Text alignment|Textposition|文字位置|Положение текста|Положення тексту';
const dataBlock=document.createElement('label');dataBlock.innerHTML='<input type="checkbox" id="photoData" checked> <span></span>';document.getElementById('style').closest('label').after(dataBlock);function dataLabel(){dataBlock.lastChild.textContent=W('Figurás kártyán is látszódjanak az adatok|Show details on character cards|Daten auf Motivkarten anzeigen|角色卡显示资料|Показывать данные на картах с персонажами|Показувати дані на картках із персонажами')}dataLabel();window.addEventListener('ecc:languagechange',dataLabel);$('photoData').onchange=()=>ECC_APP.render();const fontLabels=fonts.map(f=>f.split(',')[0]);
function grid(parent){const g=add(parent,'div');g.className='edit-grid';return g}
const f=grid(front);
control(f,'frontFont',face,fontLabels,0);
control(f,'frontSize',size,{min:75,max:125},100);
control(f,'frontX','Szöveg ↔|Text ↔|Text ↔|文字 ↔|Текст ↔|Текст ↔',{min:-100,max:100,unit:' mm × 0,1'},0);
control(f,'frontY','Szöveg ↕|Text ↕|Text ↕|文字 ↕|Текст ↕|Текст ↕',{min:-55,max:55,unit:' mm × 0,1'},0);
control(f,'frontQr','QR mérete|QR size|QR-Größe|二维码尺寸|Размер QR|Розмір QR',{min:40,max:220},100);
for(const axis of ['X','Y'])control(f,'frontQ'+axis,'QR '+(axis==='X'?'↔':'↕'),{min:-400,max:400,unit:' mm × 0,1'},0);
add(front,'p','A csúszkák a kártya szélén megállítják az elemeket. Ellenőrizd, hogy a kód ne takarjon szöveget.|Elements stay inside the card. Check that the code does not cover text.|Auf überdeckten Text achten.|请检查二维码是否遮挡文字。|Ползунки удерживают элементы в пределах карты. Проверьте, не перекрывает ли QR текст.|Повзунки утримують елементи в межах картки. Перевірте, чи QR не закриває текст.').className='extension-hint';
const g=grid(rear);
control(g,'backScene','Háttér|Background|Hintergrund|背景|Фон|Тло',['Kép nélkül|No image|Ohne Bild|无图片|Без фото|Без фото','Beépített · Pripjaty · Alkonyat|Prypiat · Dusk|Prypjat · Abend|普里皮亚季 · 黄昏|Встроенное · Припять · Сумерки|Вбудоване · Прип’ять · Сутінки','Saját kép|Custom image|Eigenes Bild|自定义图片|Своё фото|Власне фото',...window.ECC_ZONES.slice(0,6).map(r=>'Beépített · '+r[1]+'|Built-in · '+r[2]+'|Integriert · '+r[3]+'|内置 · '+r[4]+'|Встроенное · '+W.scene(r,4)+'|Вбудоване · '+W.scene(r,5)),...ECCFactions.options,...ECCPairs.labels],0);
control(g,'backTitle','Felirat|Heading|Überschrift|标题|Заголовок|Заголовок',['Automatikus|Automatic|Automatisch|自动|Автоматически|Автоматично','S.T.A.L.K.E.R. 2','Felirat nélkül|No heading|Ohne Titel|无标题|Без заголовка|Без заголовка'],0);

const titlePanel=add(rear,'div');titlePanel.id='title-panel';
const titleSelect=control(titlePanel,'titleDesign','S.T.A.L.K.E.R. 2 · Feliratstílus|S.T.A.L.K.E.R. 2 · Title style|S.T.A.L.K.E.R. 2 · Titelstil|S.T.A.L.K.E.R. 2 · 标题样式|S.T.A.L.K.E.R. 2 · Стиль заголовка|S.T.A.L.K.E.R. 2 · Стиль заголовка',
  ['A hátlap betűtípusa|Use back font|Schrift der Rückseite|背面字体|Шрифт оборота|Шрифт звороту',...ECCTitles.map(row=>row[0])],1);
const samples=add(titlePanel,'details');
add(samples,'summary','Mind a 15 felirat megtekintése|Preview all 15 styles|Alle 15 Titel anzeigen|预览全部 15 种样式|Все 15 заголовков|Усі 15 заголовків');
const list=add(samples,'div');list.id='title-tiles';
ECCTitles.forEach(([name,,src],i)=>{
 const btn=add(list,'button');btn.type='button';
 const img=add(btn,'img');img.src=src;img.alt='';
 add(btn,'span').textContent=name;
 btn.onclick=()=>{titleSelect.value=String(i+1);titleSelect.dispatchEvent(new Event('input',{bubbles:true}))};
});
const file=control(g,'backFile','Saját kép · JPG, PNG, WebP|Upload JPG, PNG, WebP|Bild hochladen|上传图片|Своё фото · JPG, PNG, WebP|Власне фото · JPG, PNG, WebP','file');file.accept='image/jpeg,image/png,image/webp';
const discard=add(g,'button','Saját kép törlése|Remove image|Bild löschen|删除图片|Удалить фото|Видалити фото');discard.type='button';discard.className='outline';
const status=add(rear,'p');status.setAttribute('role','status');
control(g,'backFit','Kép illesztése|Image fit|Bildanpassung|图片适配|Размещение фото|Розташування фото',['Kitöltés|Cover|Füllen|填充|Заполнить|Заповнити','Teljes kép|Contain|Einpassen|完整图片|Всё фото|Усе фото'],0);
control(g,'backFocus','Kép pozíciója|Image position|Bildposition|图片位置|Положение фото|Положення фото',['Közép|Center|Mitte|中|По центру|По центру','Bal felső|Top left|Oben links|左上|Сверху слева|Угорі ліворуч','Jobb felső|Top right|Oben rechts|右上|Сверху справа|Угорі праворуч','Bal alsó|Bottom left|Unten links|左下|Снизу слева|Унизу ліворуч','Jobb alsó|Bottom right|Unten rechts|右下|Снизу справа|Унизу праворуч'],0);
control(rear,'backDetail','Plusz információk · 130 karakter|Extra information · 130 characters|Zusatzangaben · 130 Zeichen|补充信息 · 130 字符|Дополнительно · 130 символов|Додатково · 130 символів','text','');
const b=grid(rear);
control(b,'backFont',face,fontLabels,4);
control(b,'backAlign',pos,align,1);
control(b,'backHeadingSize','Felirat mérete|Heading size|Titelgröße|标题大小|Размер заголовка|Розмір заголовка',{min:26,max:74,unit:' px'},55);
control(b,'backTextSize',size,{min:18,max:32,unit:' px'},23);
control(b,'backOrder','QR-sor helye|QR row|QR-Reihe|二维码行|Ряд QR|Ряд QR',['Lent|Bottom|Unten|下|Внизу|Унизу','Fent|Top|Oben|上|Вверху|Угорі'],0);
control(b,'backQrAlign','QR igazítása|QR alignment|QR-Ausrichtung|二维码对齐|Выравнивание QR|Вирівнювання QR',align,1);
control(b,'backQrSize','QR mérete|QR size|QR-Größe|二维码尺寸|Размер QR|Розмір QR',{min:160,max:240,step:5,unit:' mm × 0,1'},200);
control(b,'backOffset','Szöveg ↕|Text ↕|Text ↕|文字 ↕|Текст ↕|Текст ↕',{min:0,max:100},0);
control(b,'backKind','QR formája|QR shape|QR-Form|二维码形状|Форма QR|Форма QR',[0,13,12,1].map(i=>['hu','en','de','zh-CN','ru','uk'].map(k=>ECC_CODES.labels[k].split('|')[i]).join('|')),0)
control(b,'backPattern','QR mintázata|QR pattern|QR-Muster|二维码样式|Узор QR|Візерунок QR',['Négyzetes|Square|Quadrat|方形|Квадраты|Квадрати','Lekerekített|Rounded|Gerundet|圆角|Скруглённые|Заокруглені','Pontok|Dots|Punkte|圆点|Точки|Крапки','Csíkok|Stripes|Streifen|条纹|Полосы|Смуги'],0)

const settingsGrid=grid(rear);rear.insertBefore(settingsGrid,g);
const count=control(settingsGrid,'backCount','Gyorslinkek száma|Quick links|Schnelllinks|快捷链接|Число ссылок|Кількість посилань',['Automatikus|Automatic|Automatisch|自动|Автоматически|Автоматично','0 · QR nélkül|0 · No QR|0 · Ohne QR|0 · 无二维码|0 · Без QR|0 · Без QR','1 QR','2 QR','3 QR'],0);
control(settingsGrid,'backBase','Vászon|Canvas|Leinwand|画布|Холст|Полотно',['Grafit|Graphite|Graphit|石墨|Графит|Графіт','Átlátszó · PNG / SVG|Transparent · PNG / SVG|Transparent · PNG / SVG|透明 · PNG / SVG|Прозрачный · PNG / SVG|Прозоре · PNG / SVG'],0);
control(settingsGrid,'backFinish','Keret és árnyalás|Border and shading|Rahmen und Schattierung|边框和阴影|Рамка и тени|Рамка й тіні',['Automatikus|Automatic|Automatisch|自动|Автоматически|Автоматично','Keret nélkül|No frame or shading|Ohne Rahmen|无边框和阴影|Без рамки|Без рамки'],0);
function paperControls(grid,side){
 const ink=control(grid,side+'QrInk','QR-kód színe|QR foreground|QR-Farbe|二维码前景色|Цвет кода QR|Колір QR-коду','color','#000000')
 ink.style.cssText='padding:3px;min-height:40px;width:100%;cursor:pointer'
 const guard=control(grid,side+'Guard','QR-kontraszt|QR contrast|QR-Kontrast|二维码对比度|Контраст QR|Контраст QR',['Kézi|Manual|Manuell|手动|Вручную|Вручну','Automatikus javítás|Auto correction|Automatisch korrigieren|自动校正|Автокоррекция|Автокорекція'],1)
 const note=add(guard.parentNode,'small');note.id=side+'InkNote';note.setAttribute('role','status')
 const picker=control(grid,side+'Paper','QR háttérszíne|QR background colour|QR-Hintergrundfarbe|二维码背景色|Цвет фона QR|Колір тла QR','color','#ffffff')
 picker.style.cssText='padding:3px;min-height:40px;width:100%;cursor:pointer'
 control(grid,side+'Transparency','QR-háttér átlátszósága|QR background transparency|QR-Transparenz|二维码背景透明度|Прозрачность фона QR|Прозорість тла QR',{min:0,max:100},0)
}
paperControls(f,'front')
paperControls(b,'back')

const warning=add(rear,'p','Átlátszó QR-t csak világos, egyszínű felületen használj. Nyomtatás előtt próbáld ki a beolvasást.|Use transparent QR codes only on a solid light surface. Test scanning before printing.|Transparente QR-Codes nur auf hellem, einfarbigem Grund verwenden. Vor dem Druck testen.|透明二维码仅适用于浅色纯色背景。打印前请试扫。|Прозрачный QR подходит только для однотонного светлого фона. Проверьте сканирование до печати.|Прозорий QR підходить лише для однотонного світлого тла. Перевірте сканування до друку.');warning.className='notice';
const slotNames=['Facebook','YouTube','Instagram'];
const linksBox=document.querySelector('.back-links');
for(const [i,name] of slotNames.entries()){
 const row=add(linksBox,'div');row.className='link-row';
 const label=control(row,'backLabel'+i,'QR '+(i+1)+' · Felirat|QR '+(i+1)+' · Label|QR '+(i+1)+' · Titel|二维码 '+(i+1)+' · 名称|QR '+(i+1)+' · Подпись|QR '+(i+1)+' · Підпис','text',name);
 label.maxLength=18;
 const link=$('back'+name);link.parentNode.firstChild.textContent='HTTPS';link.placeholder='https://…';row.append(link.parentNode);
}
const workarea=add(rear,'div');workarea.className='custom-text';
control(workarea,'backExtra','Második szövegdoboz|Second text box|Zweites Textfeld|第二个文本框|Второй текст|Другий текст','text','');
control(workarea,'backThird','Harmadik szövegdoboz|Third text box|Drittes Textfeld|第三个文本框|Третий текст|Третій текст','text','');
$('backDetail').closest('label').after(workarea);
const textColor=control(workarea,'backInk','Szövegszín|Text colour|Textfarbe|文字颜色|Цвет текста|Колір тексту',['Fehér|White|Weiß|白色|Белый|Біле','Fekete|Black|Schwarz|黑色|Чёрный|Чорний','Arany|Gold|Gold|金色|Золотой|Золотий'],0);
function syncCanvas(){
 const amount=num('backCount')-1;
 Array.from(linksBox.children).forEach((row,i)=>row.hidden=amount>=0&&i>=amount);
 linksBox.hidden=amount===0;
 warning.hidden=(!num('backTransparency')&&v('backPaper')==='#ffffff')||amount===0;
 for(const id of ['backOrder','backQrAlign','backQrSize','backQrInk','backGuard','backPaper','backTransparency','backKind','backPattern'])$(id).closest('label').hidden=amount===0;
 for(const id of ['backFit','backFocus'])$(id).closest('label').hidden=num('backScene')===0;
}

const info=add(rear,'p','A plusz szöveg csak a hátlapon jelenik meg. A gyorslinkekhez tölts ki 1–3 HTTPS-címet, vagy hagyd üresen mindet.|Extra text is printed only. Use zero to three HTTPS links.|Zusatztext nur im Druck. Bis zu drei HTTPS-Adressen.|补充文字仅显示在背面。可填写最多三个 HTTPS 链接。|Текст печатается только на обороте. Введите до трёх HTTPS-адресов или оставьте все пустыми.|Текст друкується лише на звороті. Введіть до трьох HTTPS-адрес або залиште всі порожніми.');info.className='extension-hint';
function sync(){
 syncCanvas();
 for(const side of ['front','back'])ECC_CODES.tone(side);
 titlePanel.hidden=num('backTitle')!==1;
 Array.from(list.children).forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i+1===num('titleDesign'))));
 for(const [e,a] of labels)e.textContent=t(a);
 for(const o of document.querySelectorAll('.edit-grid output'))o.textContent=o.dataset.unit.includes('mm')?(num(o.htmlFor)/10).toFixed(1)+' mm':v(o.htmlFor)+o.dataset.unit;
 discard.disabled=!photo;const sticker=v('format')==='sticker';
 for(const id of ['frontFont','frontSize','frontX','frontY'])$(id).closest('label').hidden=sticker;
 const isPhotoStyle=v('style').startsWith('photo-');
 for(const id of ['frontQr','frontQX','frontQY'])$(id).closest('label').hidden=sticker&&!isPhotoStyle;
 front.querySelector('p').hidden=sticker;
 if(sticker)front.querySelector('summary').textContent=W('Matrica · QR méret, hely és színek|Sticker · QR size, position and colours|Aufkleber · QR-Größe, Position und Farben|贴纸 · 二维码大小、位置与颜色|Наклейка · Размер, положение и цвет QR|Наліпка · Розмір, положення й колір QR');
}
function reset(side){
 Object.keys(defaults).filter(k=>k.startsWith(side)).forEach(k=>$(k).value=defaults[k]);
 if(side==='front'){ECCFront.resetAll();$('frontCanvas').checked=false}else ECCCanvas.resetAll();
 if(side==='back'){ticket++;photo='';file.value='';status.textContent=''}
 sync();
}
for(const [panel,side] of [[front,'front'],[rear,'back']]){
 const button=add(panel,'button','Alaphelyzet|Reset|Zurücksetzen|重置|По умолчанию|Типово');button.type='button';button.className='outline';
 button.onclick=()=>{const detail=v('backDetail'),saved=photo;reset(side);photo=saved;sync();$('backDetail').value=detail;side==='front'?ECC_APP.render():refresh()};
 panel.addEventListener('input',e=>{if(e.target===file)return;(side==='front'?ECCFront:ECCCanvas).forget(e.target.id);sync();side==='front'?ECC_APP.render():refresh()});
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
 const c=canvas.getContext('2d');c.drawImage(img,0,0,canvas.width,canvas.height);
 const mime=source.type==='image/jpeg'?'image/jpeg':'image/webp';let result=canvas.toDataURL(mime,.95);
 if(result.length>12000000)result=canvas.toDataURL(mime,.85);
 if(!result.startsWith('data:'+mime+';base64,')||result.length>12000000)throw Error();
 ratio=canvas.width/canvas.height;ECCCanvas.forget('backFile');photo=result;$('backScene').value='2';status.textContent=canvas.width+' × '+canvas.height+' px';sync();refresh()
 }catch{if(key===ticket)status.textContent=t(['A kép hibás vagy túl nagy (max. 25 MB).','Invalid image or over 25 MB.','Ungültiges Bild oder über 25 MB.','图片无效或超过 25 MB。',"Ошибка фото или размер больше 25 МБ.","Помилка фото або розмір понад 25 МБ."])}
 finally{img?.close();if(key===ticket)file.value=''}
};
$('format').addEventListener('change',sync);$('style').addEventListener('change',sync);window.addEventListener('ecc:languagechange',sync);sync();
function data(){return {photoData:$('photoData').checked,frontEnabled:$('frontCanvas').checked,backPieces:ECCCanvas.snapshot(),frontPieces:ECCFront.snapshot(),values:Object.fromEntries(Object.keys(defaults).map(k=>[k,v(k)])),photo}}
async function check(d){
 if(d===undefined)return;
 if(!d||!d.values||typeof d.photo!=='string')throw Error();
 ECCCanvas.check(d.backPieces);ECCFront.check(d.frontPieces);
 if(d.frontEnabled!==undefined&&typeof d.frontEnabled!=='boolean')throw Error();
 if(!Object.hasOwn(d.values,'backTransparency'))d.values.backTransparency=d.values.backCodePaper==='1'?'100':'0';
 for(const k of ['frontGuard','backGuard'])if(!Object.hasOwn(d.values,k))d.values[k]='0';
 for(const k of ['frontQrInk','backQrInk','frontTransparency','frontPaper','backPaper','backKind','backPattern','backCount','backBase','backFinish','backLabel0','backLabel1','backLabel2','backExtra','backThird','backInk'])if(!Object.hasOwn(d.values,k))d.values[k]=defaults[k];
 if(!Object.hasOwn(d.values,'titleDesign'))d.values.titleDesign='0';
 for(const k of Object.keys(defaults)){
 const e=$(k),s=d.values[k];
 if(typeof s!=='string'||s.length>130||/[\x00-\x1f]/.test(s))throw Error();
 const clone=e.cloneNode(true);clone.value=s;if(clone.value!==s)throw Error()
 }
 if(d.photo){
 if(d.photo.length>12000000||!/^data:image\/(?:jpeg|webp);base64,[a-zA-Z0-9+/]+=*$/.test(d.photo))throw Error();
 const im=new Image();im.src=d.photo;await im.decode();d.ratio=im.width/im.height;if(im.width>3200||im.height>3200)throw Error();
 }
}
function restore(d){
 reset('front');reset('back');
 $('photoData').checked=d?.photoData!==false;if(d){for(const k of Object.keys(defaults))$(k).value=d.values[k];photo=d.photo;ratio=d.ratio||1;ECCCanvas.resetAll(d.backPieces);ECCFront.resetAll(d.frontPieces);$('frontCanvas').checked=!!d.frontEnabled}
 sync();
}
const clamp=(x,min,max)=>Math.max(min,Math.min(x,max));
function qrBox(x,y,size,bounds){
 const limits=bounds?{left:0,top:0,right:bounds.w,bottom:bounds.h}:{left:22,top:22,right:834,bottom:517};
 const width=Math.min(bounds?Math.min(bounds.w,bounds.h):485,size*num('frontQr')/100);
 return {x:clamp(x+(size-width)/2+num('frontQX'),limits.left,limits.right-width),
  y:clamp(y+(size-width)/2+num('frontQY'),limits.top,limits.bottom-width),size:width};
}
function qr(q,x,y,size,render){
 if(v('format')!=='card')return render(q,x,y,size);
 const box=qrBox(x,y,size);
 return render(q,box.x,box.y,box.size);
}
function text(x,y,max,size,anchor){
 const scaled=Math.round(size*num('frontSize')/100),half=anchor==='middle'?max/2:0;
 return [clamp(x+num('frontX'),16+half,840-max+half),clamp(y+num('frontY')*(num('frontY')>0?(520-y)/470:(y-40)/470),scaled+8,519),scaled];
}
return {sync,data,check,restore,qr,qrBox,text,font:side=>fonts[num(side+'Font')],init:fn=>refresh=fn,
 ratio:()=>ratio,background:()=>num("backScene")>=ECCPairs.backStart?ECCPairArt[num("backScene")-ECCPairs.backStart][1]:num("backScene")>=9?ECCFactions.back(num("backScene")-9):[null,window.ECC_LANDSCAPE,photo,...window.ECC_ZONES.slice(0,6).map(r=>r[9])][num('backScene')],adjusted:()=>['frontQr','frontQX','frontQY','frontX','frontY'].some(k=>v(k)!==defaults[k]),hasContent:()=>!!photo||!!v('backDetail')||!!v('backExtra')||!!v('backThird')};
})();


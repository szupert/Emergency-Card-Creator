'use strict';
(() => {
const $=id=>document.getElementById(id);
const preview=$('card-preview'), status=$('status'), payloadNode=$('payload'), qroot=$('qr-engine');
const fields=['code-kind','code-dot','name','dob','taj','blood','allergy','country','style','format'];
const buttons=['svgBtn','pngBtn','qrBtn','txtBtn','printBtn','wallpaperBtn'];
const font='Arial, Helvetica, "Noto Sans CJK SC", "Microsoft YaHei", "PingFang SC", sans-serif';
const measure=document.createElement('canvas').getContext('2d');
const enc=new TextEncoder();
const ext=window.ECC_EXT, stickers=window.ECC_STICKERS, collection=window.ECC_STICKER_COLLECTION, extreme=window.ECC_EXTREME, diecut=window.ECC_DIECUT;
const themes=[
['classic','Fekete–arany','Black gold','Schwarz-Gold','黑金','#15191b','#fff7db','#ffd000','double',0],
['mono','Minimalista','Minimal','Minimalistisch','极简','#ffffff','#171717','#171717','minimal',1],
['medical','Orvosi piros','Medical red','Medizinrot','医疗红','#ffffff','#181818','#ad2027','band',0],
['navy','Tengerészkék–ezüst','Navy silver','Marineblau-Silber','海军蓝银','#10243c','#f3f7ff','#b8d5ef','corners',1],
['carbon','Karbon','Carbon','Carbon','碳纤维','#17191d','#f3f4f6','#b9bec8','carbon',0],
['titanium','Titán','Titanium','Titan','钛金属','#e4e6e8','#151c26','#425369','metal',1],
['aluminium','Szálcsiszolt alumínium','Brushed aluminium','Gebürstetes Aluminium','拉丝铝','#f3f1ea','#242a2c','#536268','lines',0],
['adventure','Adventure','Adventure','Adventure','探险','#24352e','#fff4d3','#e8bd6b','mountain',1],
['sport','Sportmotor','Sport rider','Sportmotorrad','运动摩托','#20212b','#ffffff','#ff6b54','speed',0],
['cruiser','Chopper','Cruiser','Chopper','巡航摩托','#302019','#fff0d9','#eab785','arch',1],
['retro','Retro','Retro','Retro','复古','#f3e7d0','#29231b','#9c492c','retro',0],
['enduro','Terepmotor','Enduro','Enduro','越野摩托','#2b2621','#fff7e2','#f4ac52','trail',1],
['cycle','Kerékpáros','Cyclist','Radfahrer','骑行','#eaf7f2','#143931','#146c55','wheel',0],
['alpine','Hegymászó','Alpine','Alpin','登山','#193d52','#ffffff','#91deec','peaks',1],
['hike','Túrázó','Hiker','Wandern','徒步','#f1f0df','#26382b','#476f43','topo',0],
['olive','Taktikai olíva','Tactical olive','Taktik-Oliv','橄榄绿','#343d2d','#f7f5e9','#d5d9a0','grid',1],
['visibility','Neonsárga','High visibility','Warn-Gelb','高可见黄','#f4ef38','#141414','#141414','hazard',0],
['orange','Biztonsági narancs','Safety orange','Warn-Orange','安全橙','#ffdfb8','#221b16','#aa3c00','stripe',1],
['ocean','Óceánkék','Ocean blue','Ozeanblau','海洋蓝','#e6f4fb','#173849','#206a90','wave',0],
['sos','Nemzetközi SOS','International SOS','International SOS','国际SOS','#7e1828','#ffffff','#ffffff','sos',1]
];
const locales={
 ru:{format:'Формат',card:'Карта',sticker:'Наклейка',scan:'СКАНИРУЙТЕ',see:'См. QR',ready:'Готово',max:'Сократите текст QR до 300 байт.',failure:'Не удалось создать код.',short:["Имя","Дата рождения","TAJ","Группа крови","Аллергия","Страна"],local:'создано локально'},
 uk:{format:'Формат',card:'Картка',sticker:'Наліпка',scan:'СКАНУЙТЕ',see:'Див. QR',ready:'Готово',max:'Скоротіть текст QR до 300 байтів.',failure:'Не вдалося створити код.',short:["Ім’я","Дата народження","TAJ","Група крові","Алергія","Країна"],local:'створено локально'},
 hu:{format:'Kivitel',card:'Bankkártya',sticker:'Matrica',scan:'OLVASD BE!',see:'Lásd a QR-kódot',ready:'Kész',max:'A QR szövege legfeljebb 300 byte lehet. Rövidítsd az adatokat.',failure:'Nem sikerült elkészíteni a kódot.',short:['Név','Születés','TAJ','Vércsoport','Allergia','Ország'],local:'helyben generálva'},
 en:{format:'Product',card:'Wallet card',sticker:'Sticker',scan:'SCAN ME!',see:'See QR code',ready:'Ready',max:'QR text may contain at most 300 bytes. Shorten the details.',failure:'Could not create the code.',short:['Name','Date of birth','TAJ','Blood type','Allergy','Country'],local:'generated locally'},
 de:{format:'Format',card:'Scheckkarte',sticker:'Aufkleber',scan:'JETZT SCANNEN!',see:'Siehe QR-Code',ready:'Fertig',max:'Der QR-Text darf höchstens 300 Byte umfassen. Bitte kürzen.',failure:'Code konnte nicht erstellt werden.',short:['Name','Geburtsdatum','TAJ','Blutgruppe','Allergien','Land'],local:'lokal erstellt'},
 'zh-CN':{format:'类型',card:'银行卡尺寸',sticker:'贴纸',scan:'请扫描',see:'请查看二维码',ready:'已生成',max:'二维码文字最多 300 字节，请缩短内容。',failure:'无法生成二维码。',short:['姓名','出生日期','TAJ','血型','过敏','国家'],local:'本地生成'}
};
const lang=()=>window.ECC_I18N?.language||'hu', t=()=>window.ECC_I18N?.messages||{}, loc=()=>locales[lang()]||locales.hu;
const xml=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
const clean=s=>String(s).normalize('NFC').replace(/[\x00-\x1f\x7f-\x9f]/g,' ').replace(/\s+/g,' ').trim();
const val=id=>$(id).value.trim();
let last=null;
const allThemes=themes.concat(stickers?stickers.themes:[],collection?collection.themes:[],extreme?extreme.themes:[],diecut?diecut.themes:[]);
const newPhotoNames=[
 "Dimenziókapu|Dimension portal|Dimensionsportal|维度传送门|Портал измерений|Портал вимірів",
 "Idegen műszer|Alien scanner|Alien-Scanner|外星扫描仪|Сканер пришельцев|Сканер прибульців",
 "Mutáns uborka|Mutant cucumber|Mutierte Gurke|变异黄瓜|Огурец-мутант|Огірок-мутант",
 "Dimenziókocka|Dimension cube|Dimensionswürfel|维度立方体|Куб измерений|Куб вимірів",
 "Multiverzum űrhajó|Multiverse spacecraft|Multiversum-Raumschiff|多元宇宙飞船|Корабль мультивселенной|Корабель мультивсесвіту",
 "Űrvadász|Space hunter|Weltraumjäger|太空猎人|Космический охотник|Космічний мисливець",
 "Űrrobot|Space robot|Weltraumroboter|太空机器人|Косморобот|Косморобот",
 "Motoros · Naplemente|Biker · Sunset|Biker · Sonnenuntergang|骑手 · 日落|Байкер · Закат|Байкер · Захід сонця",
 "Terepjáró · Iránytű|Off-road · Compass|Geländewagen · Kompass|越野车 · 指南针|Внедорожник · Компас|Позашляховик · Компас",
 "Mosómedve · Kincsvadász|Raccoon · Treasure hunter|Waschbär · Schatzsucher|浣熊 · 寻宝者|Енот · Искатель сокровищ|Єнот · Шукач скарбів"
];
const newPhotos=newPhotoNames.map((name,i)=>['photo-'+(ECC_PHOTOS.length+i+1),name.split('|')[0],name.split('|')[1],name.split('|')[2],name.split('|')[3],'#101d2c','#fff','#ffcf80','photo',ECC_PHOTOS.length+i,name]);
const photos=window.ECC_PHOTOS.map(([name],i)=>['photo-'+(i+1),name,name,name,name,'#101d2c','#fff','#ffcf80','photo',i]).concat(newPhotos);
const photoCategories=[
 [
  "Zóna és sci-fi|Zone & sci-fi|Zone und Sci-Fi|禁区与科幻|Зона и фантастика|Зона і фантастика",
  [
   1,
   2,
   5,
   6,
   15,
   44,
   45
  ]
 ],
 [
  "Rick és Morty · ihletésű|Rick and Morty · inspired|Rick und Morty · inspiriert|瑞克和莫蒂 · 灵感设计|Рик и Морти · вдохновение|Рік і Морті · натхнення",
  [
   39,
   40,
   41,
   42,
   43
  ]
 ],
 [
  "Motorosok és járművek|Motorcycles & vehicles|Motorräder und Fahrzeuge|摩托车与车辆|Мотоциклы и транспорт|Мотоцикли й транспорт",
  [
   7,
   19,
   20,
   22,
   23,
   24,
   33,
   46,
   47
  ]
 ],
 [
  "Kaland és sport|Adventure & sports|Abenteuer und Sport|探险与运动|Приключения и спорт|Пригоди й спорт",
  [
   3,
   25,
   26,
   27,
   28,
   29,
   30,
   31,
   32,
   35
  ]
 ],
 [
  "Fantasy és állatok|Fantasy & animals|Fantasy und Tiere|奇幻与动物|Фэнтези и животные|Фентезі й тварини",
  [
   4,
   8,
   9,
   10,
   11,
   12,
   13,
   14,
   18,
   48
  ]
 ],
 [
  "Mentés, munka és otthon|Rescue, work & home|Rettung, Arbeit und Zuhause|救援、工作及家庭|Спасение, работа и дом|Порятунок, робота й дім",
  [
   16,
   17,
   21,
   34,
   36,
   37,
   38
  ]
 ]
];
const zones=window.ECC_ZONES.map(([id,hu,en,de,zh,x,y,size,c],i)=>['zone-'+id,i<6?'Zónaőr · '+hu:hu,i<6?'Zone · '+en:en,i<6?'Zone · '+de:de,i<6?'区域 · '+zh:zh,'#101010','#fff',c,'orb',i]);
const styleChoices=format=>photos.concat(format==='card'?zones:[]).concat(format==='sticker'?allThemes:themes);
function isStyleAllowed(format,value){return ['card','sticker'].includes(format)&&styleChoices(format).some(a=>a[0]===value);}
let styleContext='';
function refreshStyles(force=false){
 const format=val('format'),idx={hu:1,en:2,de:3,'zh-CN':4,ru:5,uk:6}[lang()]||1,selected=$('style').value||'classic',key=format+'|'+lang();
 if(!force&&styleContext===key)return;styleContext=key;
 const list=$('style');
 function group(label,rows){const g=document.createElement('optgroup');g.label=label;for(const a of rows)g.append(new Option(W.style(a),a[0]));return g;}
 const visible=format==='card'?[...zones,...photos]:photos;
 const groups=photoCategories.map(([label,ids])=>group(W(label),ids.map(id=>photos[id-1]).filter(Boolean)));
 if(format==='card')groups.unshift(group(W('Zónaőr · eredeti|Zone guard · original|Zonenwächter · Original|禁区守卫 · 原版|Страж Зоны · оригинал|Вартовий Зони · оригінал'),zones.slice(0,6)));
 list.replaceChildren(...groups);
 if(format==='card') ECCGallery.topics.forEach((topic,i)=>list.append(group(W.topic(i),zones.slice(...ECCGallery.range(i)))));
 // Hidden values allow older .ecc files to be restored.
 const legacy=group(W('Korábbi tervek|Legacy|Frühere Designs|旧设计|Ранние стили|Попередні стилі'),format==='sticker'?allThemes:themes);
 legacy.hidden=true;
 for(const option of legacy.children)option.hidden=true;
 list.append(legacy);
 list.value=visible.some(a=>a[0]===selected)?selected:photos[0][0];
 const hint=$('sticker-style-hint');if(hint){hint.hidden=format!=='sticker';hint.textContent=photos.length+' '+W('matricastílus témakörönként|sticker designs by theme|Aufklebermotive nach Themen|种贴纸样式，按主题分类|стилей наклеек по темам|стилів наліпок за темами');}refreshStickerSearch();
}

// Search is a navigation aid only. The canonical selector always retains all
// IDs, including during .ecc restore. No search data is stored or transmitted.
const searchText={
ru:['Поиск наклеек','например, робот','Выберите результат','найдено','Нет результатов'],uk:['Пошук наліпок','наприклад, робот','Виберіть результат','знайдено','Немає результатів'],hu:['Keresés a matricák között','pl. kacsa, robot, motoros','Válassz a találatokból','találat','Nincs találat'],
en:['Search sticker designs','e.g. duck, robot, motorcycle','Choose a match','matches','No matches'],
de:['Aufkleber suchen','z. B. Ente, Roboter, Motorrad','Treffer auswählen','Treffer','Keine Treffer'],
'zh-CN':['搜索贴纸样式','例如：鸭子、机器人、摩托','选择搜索结果','个结果','无结果']
};
const searchNorm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
function refreshStickerSearch(){
 const box=$('sticker-search-box'),input=$('sticker-search'),out=$('sticker-search-results'),msg=$('sticker-search-status');if(!box||!input||!out||!msg)return;
 const visible=val('format')==='sticker',strings=searchText[lang()]||searchText.hu;box.hidden=!visible;
 $('sticker-search-label').textContent=strings[0];input.placeholder=strings[1];$('sticker-search-results-label').textContent=strings[2];
 out.replaceChildren(new Option(strings[2],''));out.disabled=true;msg.textContent='';
 if(!visible)return;
 const query=searchNorm(input.value);if(!query)return;
 const tokens=query.split(/\s+/),byId=new Map(allThemes.map(a=>[a[0],a]));
 const results=Array.from($('style').options).filter(o=>{if(o.hidden)return false;const a=byId.get(o.value),label=o.parentElement.label||'';const hay=searchNorm([label,o.textContent,...(a?a.slice(0,5):[])].join(' '));return tokens.every(t=>hay.includes(t));});
 for(const o of results)out.append(new Option(o.textContent,o.value));
 out.disabled=!results.length;msg.textContent=results.length?results.length+' '+strings[3]:strings[4];
}

function localize(){const l=loc();refreshStyles(true);$('format-label').firstChild.textContent=l.format+' ';$('format').options[0].textContent=l.card;$('format').options[1].textContent=l.sticker;}
function getData(){return {name:clean(val('name')),dob:val('dob'),taj:val('taj').replace(/\s/g,''),blood:val('blood'),allergy:clean(val('allergy')),country:val('country').toUpperCase(),style:val('style'),format:val('format')};}
function validate(d){const m=t();if(!d.name)return m.required||'A név kötelező.';const date=new Date(d.dob+'T00:00:00Z');if(!/^\d{4}-\d{2}-\d{2}$/.test(d.dob)||!Number.isFinite(date.getTime())||date.toISOString().slice(0,10)!==d.dob||date>new Date())return m.badDate||'Érvénytelen dátum.';if(d.taj&&!/^\d{9}$/.test(d.taj))return m.badTaj||'A TAJ 9 számjegy.';if(!/^[A-Z]{2}$/.test(d.country))return m.badCountry||'Kétbetűs országkód szükséges.';return '';}
function payload(d){if(window.Pro)return Pro.rows(d,'qr');const l=t().payloadLabels||loc().short;const values=ext?ext.coreValues(d,'qr'):[d.name,d.dob,d.taj,d.blood,d.allergy,d.country];return [window.W.header(),...values.flatMap((v,i)=>v?[l[i]+': '+v]:[]),...(ext?ext.lines('qr'):[])].join('\n');}
function matrix(text){qroot.innerHTML='';const q=new QRCode(qroot,{text,width:400,height:400,correctLevel:QRCode.CorrectLevel.M})._oQRCode;return {n:q.getModuleCount(),isDark:(r,c)=>q.isDark(r,c)};}
function qrSvg(q,x,y,size){return ECCLayout.qr(q,x,y,size,window.ECC_CODES.svg)}
let editing=false;function sizeFor(text,maxWidth,initial,min=18){for(let z=initial;z>=min;z--){measure.font=`700 ${z}px ${editing?ECCLayout.font('front'):font}`;if(measure.measureText(text).width<=maxWidth)return z;}return 0;}
let clipped=[];function textLine(text,x,y,maxWidth,initial,color,min=18,anchor='start'){if(editing){[x,y,initial]=ECCLayout.text(x,y,maxWidth,initial,anchor);min=Math.min(initial,min)}let s=sizeFor(text,maxWidth,initial,min);if(!s){clipped.push(text);text=loc().see;s=sizeFor(text,maxWidth,initial,min)||min;}return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${s}" font-weight="700" fill="${color}">${xml(text)}</text>`;}
function theme(d){return styleChoices(d.format).find(a=>a[0]===d.style)||themes[0];}
function decorate(w,h,a,shape){const bg=a[5],fg=a[6],c=a[7],m=a[8],circle=shape==='circle';let s=circle?`<circle cx="${w/2}" cy="${h/2}" r="${w/2-2}" fill="${bg}" stroke="${c}" stroke-width="4"/>`:`<rect x="2" y="2" width="${w-4}" height="${h-4}" rx="${shape==='card'?32:26}" fill="${bg}" stroke="${c}" stroke-width="4"/>`;
if(circle){s+=`<circle cx="${w/2}" cy="${h/2}" r="${w/2-13}" fill="none" stroke="${c}" stroke-width="${m==='double'?5:2}"/>`;return s;}
const line=(x1,y1,x2,y2,sw=3)=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${sw}" fill="none"/>`;
if(['double','arch','retro','metal'].includes(m))s+=`<rect x="12" y="12" width="${w-24}" height="${h-24}" rx="24" fill="none" stroke="${c}" stroke-width="2" ${m==='retro'?'stroke-dasharray="9 6"':''}/>`;
if(['band','sos','hazard','stripe','speed'].includes(m)){s+=`<path d="M27 8H${w-27}L${w-40} 15H40Z" fill="${c}"/>`;for(let i=0;i<5;i++)s+=line(28+i*14,h-8,38+i*14,h-17,4);}
if(['corners','minimal','grid','carbon','lines'].includes(m)){for(const [x,y,sx,sy] of [[15,15,1,1],[w-15,15,-1,1],[15,h-15,1,-1],[w-15,h-15,-1,-1]])s+=`<path d="M${x+sx*29} ${y}H${x}V${y+sy*29}" stroke="${c}" stroke-width="5" fill="none"/>`;}
if(['mountain','peaks','trail','topo','wave','wheel'].includes(m)){s+=`<path d="M25 14l22 -7 18 7 20 -7 21 7 25 -7 18 7" stroke="${c}" stroke-width="3" fill="none"/>`;s+=`<path d="M${w-145} ${h-11}q32 -8 60 0t60 0" stroke="${c}" stroke-width="3" fill="none"/>`;}
return s;}
function makeCard(d,q,a){const w=856,h=539.8,qrX=a[9]?430:25,tx=a[9]?26:451,tw=a[9]?374:378,fg=a[6],accent=a[7];let s=decorate(w,h,a,'card');if(ext)s+=ext.background(w,h,'card',a);s+=textLine(window.W.header(),28,54,800,37,fg,26);s+=textLine(t().qrNote||'OFFLINE • SCAN ME • NO INTERNET REQUIRED',29,80,797,18,accent,14);s+=qrSvg(q,qrX,96,400);s+=textLine(loc().scan,qrX+200,521,390,24,fg,17,'middle');const values=(ext?ext.coreValues(d,'qr'):[d.name,d.dob,d.taj,d.blood,d.allergy,d.country]).map(v=>v||'—');values[2]=values[2].replace(/(\d{3})(?=\d)/g,'$1 ');for(let i=0;i<values.length;i++){const y=119+i*63;s+=textLine(loc().short[i],tx,y,tw,19,accent,16);s+=textLine(values[i],tx,y+30,tw,i===3?31:28,fg,20);if(i<5)s+=`<path d="M${tx} ${y+39}h${tw}" stroke="${accent}" stroke-opacity=".35" fill="none"/>`;}s+=ECCCardMark(834,521,a[9]?39:71);return {w,h,mmw:85.6,mmh:53.98,s};}
function makeSticker(d,q,a){if(diecut&&a[8]==='diecut')return diecut.render(d,q,a,{qrSvg,textLine,scan:loc().scan,artwork:ext?ext.getArtwork():'',fit:val('bg-fit'),opacity:Number(val('bg-opacity'))/100,lang:lang()});if(extreme&&a[8]==='extreme')return extreme.render(d,q,a,{qrSvg,textLine,shape:ext?ext.shape(a[10]):a[10],scan:loc().scan,artwork:ext?ext.getArtwork():'',fit:val('bg-fit'),opacity:Number(val('bg-opacity'))/100,lang:lang()});if(collection&&a[8]==='collection')return collection.render(d,q,a,{qrSvg,textLine,shape:ext?ext.shape(a[10]):a[10],scan:loc().scan,artwork:ext?ext.getArtwork():'',fit:val('bg-fit'),opacity:Number(val('bg-opacity'))/100,lang:lang()});if(stickers&&a[8]==='sticker')return stickers.render(d,q,a,{qrSvg,textLine,shape:ext?ext.shape(a[10]):a[10],scan:loc().scan,artwork:ext?ext.getArtwork():'',fit:val('bg-fit'),opacity:Number(val('bg-opacity'))/100,lang:lang()});const idx=themes.indexOf(a),auto=idx%3===0?'circle':idx%3===1?'square':'rectangle',shape=ext?ext.shape(auto):auto,fg=a[6],accent=a[7];const w=shape==='circle'?650:shape==='square'?600:shape==='large'?800:700,h=shape==='rectangle'?450:w;let s=decorate(w,h,a,shape);if(ext)s+=ext.background(w,h,shape,a);if(shape==='rectangle'){s+=qrSvg(q,24,25,400);s+=textLine('EMERGENCY',552,99,235,34,fg,21,'middle');s+=textLine('CARD',552,137,235,34,fg,21,'middle');s+=textLine(window.W('OFFLINE|OFFLINE|OFFLINE|离线|ОФЛАЙН|ОФЛАЙН'),552,195,235,24,accent,17,'middle');s+=textLine(loc().scan,552,255,235,28,fg,17,'middle');s+=ECCMark(552,379,'middle');}else{const y=shape==='circle'?125:shape==='large'?180:100;s+=textLine(window.W.header(),w/2,shape==='circle'?88:58,shape==='circle'?430:550,32,fg,21,'middle');s+=qrSvg(q,(w-400)/2,y,400);s+=textLine(loc().scan,w/2,y+436,shape==='circle'?375:550,27,fg,17,'middle');s+=ECCMark(w/2,y+465,'middle');}return {w,h,mmw:w/10,mmh:h/10,s};}
function makePhoto(d,q,a){
 const [, [W,H,X,Y,D],uri]=q.art?[null,...q.art]:window.ECC_PHOTOS[a[9]];
 const image=(x,y,k)=>`<image x="${x}" y="${y}" width="${W*k}" height="${H*k}" href="${uri}"/>`;
 if(d.format==='sticker'){
  const k=400/D,w=W*k,h=H*k;
  const box=ECCLayout.qrBox(X*k-200,Y*k-200,400,{w,h});
  const s=image(0,0,k)+ECC_CODES.svg(q,box.x,box.y,box.size)+ECCMark(box.x+box.size/2,Math.min(h-8,box.y+box.size+18),'middle');
  return {w,h,mmw:+(w/10).toFixed(3),mmh:+(h/10).toFixed(3),codeMM:box.size/10,s};
 }
 if($('photoData').checked){
 const k=q.art?Math.min(418/W,440/H):Math.min(385/W,425/H),x=217-W*k/2,y=265-H*k/2;
 let s='<rect width="856" height="539.8" fill="#121b25"/>';
 if(ext)s+=ext.background(856,539.8,'card',a);
 s+=image(x,y,k)+'<rect x="440" y="0" width="416" height="540" fill="#101620" opacity=".62"/>';
 s+=textLine(window.Pro?.header()??window.W.header(),470,70,348,30,'#ffcf80',16);
 const rows=(window.Studio?.printed(d,payload(d))??payload(d)).split('\n').slice(1),height=375/Math.max(5,rows.length);
 rows.forEach((v,i)=>{const j=v.indexOf(':'),y=101+i*height;if(height>=48)s+=textLine(v.slice(0,j),470,y+16,340,17,'#ffcf80',13)+textLine(v.slice(j+1).trim(),470,y+height*.76,340,26,'white',13);else s+=textLine(v,470,y+height*.75,340,18,'white',12)});
 const size=q.art?D*k:Math.max(164,D*k);s+=qrSvg(q,x+X*k-size/2,y+Y*k-size/2,size)+ECCCardMark();
 return {w:856,h:539.8,mmw:85.6,mmh:53.98,s,codeMM:size/10}
}
const w=856,h=539.8,k=Math.min(380/W,369/H),x=210-W*k/2,y=270-H*k/2;
 let s='<rect width="856" height="539.8" rx="31" fill="#101d2c"/>';
 if(ext)s+=ext.background(w,h,'card',a);
 s+='<rect x="10" y="10" width="836" height="519.8" rx="24" fill="none" stroke="#ffcf80" stroke-width="2"/>';
 s+=image(x,y,k)+textLine('ICE',x+X*k,y+Y*k+D*k*.14,D*k*.9,D*k*.42,'#101d2c',18,'middle');
 s+=textLine(window.Pro?.header()??window.W.header(),210,61,370,32,'#ffcf80',18,'middle');
 s+=ECCCardMark(834,518,73);
 s+=textLine(window.W('OFFLINE|OFFLINE|OFFLINE|离线|ОФЛАЙН|ОФЛАЙН'),618,49,390,23,'#fff',16,'middle')+textLine(loc().scan,588,508,320,26,'#ffcf80',16,'middle');
 s+=qrSvg(q,418,69.9,400);
 return {w,h,mmw:85.6,mmh:53.98,s};
}
function makeOrb(d,q,a){
 const [,,,,,cx,cy,diameter,accent,bg]=window.ECC_ZONES[a[9]];
 const pair=window.ECC_ZONES[a[9]][0].startsWith('pair-');
 const size=diameter+(!pair&&q.n>49?(a[9]===1?36:20):0), gold=accent;
 let s='<image width="856" height="539.8" preserveAspectRatio="xMidYMid slice" href="'+bg+'"/>';if(ext?.getArtwork())s+='<image width="856" height="539.8" preserveAspectRatio="xMidYMid '+(val('bg-fit')==='contain'?'meet':'slice')+'" opacity="'+Number(val('bg-opacity'))/100+'" href="'+ext.getArtwork()+'"/>';
 s+='<defs><linearGradient id="shade"><stop offset=".39" stop-color="#070605" stop-opacity="0"/><stop offset=".56" stop-color="#070605" stop-opacity=".42"/><stop offset="1" stop-color="#070605" stop-opacity=".26"/></linearGradient></defs><rect width="856" height="539.8" fill="url(#shade)"/>';
 const faction=ECCFactions.title(a[9]);
 if(pair||faction||ECCLayout.adjusted())s+='';else if(a[9]>=ECCGallery.start)s+=ECCGallery.frame(a[9],size);else s+='<rect x="14" y="14" width="828" height="511.8" rx="23" stroke="'+gold+'" stroke-width="1.5" stroke-opacity=".78" fill="none"/><path d="M470 111H809M470 473H809" stroke="'+gold+'" stroke-width="2"/>';
 const tx=faction?508:470,tw=faction?300:336;
 if(faction)s+=textLine('S.T.A.L.K.E.R.   /   ICE',508,54,300,19,gold,15)+textLine(faction.toUpperCase(),508,101,300,44,'#fff',17);
 else s+=textLine('ICE   /   '+window.W('OFFLINE|OFFLINE|OFFLINE|离线|ОФЛАЙН|ОФЛАЙН'),470,59,335,19,gold,16)+textLine(window.Pro?.header()??window.W.header(),469,96,335,32,'#fff',18);
 const rows=(window.Studio?.printed(d,payload(d))??payload(d)).split('\n').slice(1),height=348/Math.max(5,rows.length);
 rows.forEach((v,i)=>{
 const j=v.search(/[:：]/),label=j<0?'':v.slice(0,j),value=v.slice(j+1).trim(),y=124+height*i;
 if(height>=48)s+=textLine(label,tx,y+16,tw,18,gold,14)+textLine(value,tx,y+height*.74,tw,Math.min(29,height*.42),'white',14);
 else s+=textLine(v,tx,y+height*.74,tw,Math.min(20,height*.75),'white',13)
 });

 s=s.replaceAll("<text ",'<text paint-order="stroke" stroke="#0a0c11" stroke-linejoin="round" stroke-width="2.7" stroke-opacity=".85" ');
 s+=ECCCardMark();
 s+=qrSvg(q,cx-size/2,cy-size/2,size);
 return {w:856,h:539.8,mmw:85.6,mmh:53.98,codeMM:size/10,s}
}

function makeSvg(d,q){editing=d.format==='card';try{const a=theme(d),o=a[8]==='orb'?makeOrb(d,q,a):a[8]==='photo'?makePhoto(d,q,a):d.format==='sticker'?makeSticker(d,q,a):makeCard(d,q,a);window.Production?.resize(o,d);return {...o,svg:`<svg xmlns="http://www.w3.org/2000/svg" width="${o.mmw}mm" height="${o.mmh}mm" viewBox="0 0 ${o.w} ${o.h}" role="img" aria-label="${window.W.header()}"><g font-family="${xml(editing?ECCLayout.font('front'):font)}">${o.s}</g></svg>`,codeMM:editing?Math.min(48.5,(o.codeMM||40)*Number(val('frontQr'))/100):o.codeMM};}finally{editing=false}}
function enable(ok){buttons.forEach(id=>$(id).disabled=!ok);}
const syncGallery=ECCGallery.mount($('style'),false);
function render(){window.Pro?.invalidate();$('photoData').parentNode.hidden=val('format')!=='card'||!val('style').startsWith('photo-');clipped=[];document.getElementById("text-overflow")?.remove();window.ECCCounts.refresh(lang());window.eccCodeHint();refreshStyles();last=null;enable(false);preview.replaceChildren();ECCFront.mount();payloadNode.textContent='';syncGallery();const d=getData(),look=window.Production?.stickerLook(d),error=validate(d);if(ext)ext.refresh(d,error);const isDiecut=d.format==='sticker'&&['diecut','photo'].includes(theme(d)[8]);if(isDiecut)$('sticker-shape').disabled=true;const dh=$('diecut-hint');if(dh){dh.hidden=!isDiecut;dh.textContent=({ru:'Контурная наклейка. QR 40 мм. Печать 100%.',uk:'Контурна наліпка. QR 40 мм. Друк 100%.',hu:'A formavágott minta saját körvonallal és mérettel rendelkezik. A QR 40 mm; nyomtatás 100%-on.',en:'Die-cut artwork has its own outline and dimensions. QR 40 mm; print at 100%.',de:'Konturaufkleber mit eigener Form und Größe. QR 40 mm; bei 100 % drucken.','zh-CN':'异形贴纸采用独立轮廓和尺寸。二维码为 40 毫米；按 100% 打印。'})[lang()];}if(error){status.textContent='⚠ '+error;status.style.color='#aa2929';return false;}if(window.Production){$('stickerTools').hidden=d.format!=='sticker';if(d.format==='sticker'&&$('stickerMM').value)dh.textContent=W('Egyedi méret · nyomtasd 100%-on|Custom size · print at 100%|Eigene Größe · 100 % drucken|自定义大小 · 按 100% 打印|Свой размер · печать 100%|Власний розмір · друк 100%')}const chosen=theme(d);
if(look?.load){
 status.textContent=W('Matrica betöltése…|Loading sticker…|Aufkleber wird geladen…|正在加载贴纸…|Загрузка наклейки…|Завантаження наліпки…');
 const current=()=>val('format')===d.format&&val('style')===d.style&&(d.format==='card'||val('stickerSurface')!=='classic');
 look.load().then(()=>{if(current())render()}).catch(()=>{if(current())status.textContent=W('A kép nem érhető el. Próbáld újra vagy válaszd a korábbi változatot.|Image unavailable. Retry or select the previous version.|Bild fehlt. Erneut versuchen oder frühere Version wählen.|无法加载图片，请重试或选择旧版本。|Изображение недоступно. Повторите или выберите прежнюю версию.|Зображення недоступне. Повторіть або виберіть попередню версію.')});
 return false;
}
if(chosen[8]==='orb'&&!window.ECC_ZONES[chosen[9]][9]){
 status.textContent='…';
 ECCGallery.load(ECCGallery.group(chosen[9])).then(()=>{if(val('style')===d.style)render()}).catch(()=>{if(val('style')===d.style)status.textContent=W('Képbetöltési hiba|Image unavailable|Bild nicht verfügbar|图片不可用|Нет изображения|Немає зображення')});
 return false;
}
try{const text=payload(d),bytes=enc.encode(text).length;if(bytes>300){status.textContent='⚠ '+loc().max+' '+(bytes-300)+' B '+W('többlet|over limit|zu viel|超出|сверх лимита|понад ліміт');status.style.color='#aa2929';return false;}const q=window.ECC_CODES.prepare(matrix(text),text,look?.kind||val('code-kind'),look?.dot||val('code-dot'));Object.assign(q,ECC_CODES.tone('front'),look?.tone,{art:look?.art});if(d.style.startsWith('zone-pair-')&&q.type==='bullseye'&&q.dot==='block')q.tight=true;window.Production?.withLogo(q,text);const o=makeSvg(d,q);last={...o,q,text,d};preview.innerHTML=o.svg;ECCFront.mount();if($('frontCanvas').checked&&d.format==='card')last.svg=preview.firstElementChild.outerHTML;preview.style.setProperty('--print-width',o.mmw+'mm');preview.style.setProperty('--print-height',o.mmh+'mm');document.querySelector('.preview-panel .hint').textContent=`${o.mmw} × ${o.mmh} mm • ${Array.from($('code-kind').options).find(option=>option.value===q.type).textContent} · ${o.codeMM||40} mm`;ECCFront.measure();payloadNode.textContent=text;status.textContent=`${loc().ready} • ${bytes}/300 B • ${q.n+'×'+(q.h||q.n)} • ${loc().local}`;status.style.color='#466054';if(clipped.length){const warning=document.createElement('p');warning.id='text-overflow';warning.setAttribute('role','alert');warning.textContent=W('Csak a QR-ban fér el|Only visible in QR|Nur im QR sichtbar|仅在二维码内显示|Только в QR|Лише в QR')+' · '+clipped.join(' · ');status.after(warning)}enable(true);return true;}catch(err){status.textContent='⚠ '+(err.message==='capacity'?W('Nem fér el. Válassz normál QR-t.|Data too long. Use standard QR.|Zu lang. Standard-QR wählen.|内容过长，请选择标准二维码。|Слишком длинно. Выберите обычный QR.|Задовгий текст. Виберіть звичайний QR.'):err.message===loc().max?err.message:loc().failure);status.style.color='#aa2929';return false;}}
function download(name,blob){if(!blob)throw new Error(loc().failure);const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);}
function crc32(data){let crc=0xffffffff;for(const b of data){crc^=b;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);}return (crc^0xffffffff)>>>0;}
async function dpi600(blob){const src=new Uint8Array(await blob.arrayBuffer()),view=new DataView(src.buffer),chunk=new Uint8Array(21),cv=new DataView(chunk.buffer);cv.setUint32(0,9);chunk.set([112,72,89,115],4);cv.setUint32(8,23622);cv.setUint32(12,23622);chunk[16]=1;cv.setUint32(17,crc32(chunk.subarray(4,17)));const parts=[src.subarray(0,8)];let p=8;while(p<src.length){const end=p+12+view.getUint32(p);const tag=String.fromCharCode(...src.subarray(p+4,p+8));if(tag!=='pHYs')parts.push(src.subarray(p,end));if(tag==='IHDR')parts.push(chunk);p=end;}return new Blob(parts,{type:'image/png'});}
async function pngFromSVG(str,width,height,transparent=false){const url=URL.createObjectURL(new Blob([str],{type:'image/svg+xml;charset=utf-8'}));try{const img=new Image();await new Promise((ok,fail)=>{img.onload=ok;img.onerror=fail;img.src=url});const c=document.createElement('canvas');c.width=width;c.height=height;const ctx=c.getContext('2d');if(!transparent){ctx.fillStyle='#fff';ctx.fillRect(0,0,width,height);}ctx.drawImage(img,0,0,width,height);return await new Promise(ok=>c.toBlob(ok,'image/png'));}finally{URL.revokeObjectURL(url);}}
function exportAction(id,fn){$(id).onclick=async()=>{if(!render())return;if(clipped.length&&!confirm($('text-overflow').textContent))return;const snapshot=last;try{if(window.Pro&&['pngBtn','svgBtn','printBtn'].includes(id)&&!await Pro.before(snapshot))return;await fn(snapshot);}catch(e){status.textContent='⚠ '+loc().failure;status.style.color='#aa2929';}};}
exportAction('svgBtn',s=>download('EmergencyCard_'+s.d.format+'_'+s.d.style+'.svg',new Blob([s.svg],{type:'image/svg+xml;charset=utf-8'})));
exportAction('pngBtn',async s=>download('EmergencyCard_'+s.d.format+'_'+s.d.style+'_600dpi.png',await dpi600(await pngFromSVG(s.svg,Math.round(s.mmw*600/25.4),Math.round(s.mmh*600/25.4),s.d.format==='sticker'&&['diecut','photo'].includes(theme(s.d)[8])))));
exportAction('qrBtn',async s=>{const svg='<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1600" viewBox="0 0 100 100">'+ECC_CODES.svg(s.q,0,0,100)+'</svg>';download('EmergencyCard_'+s.q.type+'.png',await pngFromSVG(svg,1600,1600,true),'image/png')});
exportAction('txtBtn',s=>download('EmergencyCard_offline_adatok.txt',new Blob([s.text+'\n'],{type:'text/plain;charset=utf-8'})));
exportAction('printBtn',()=>window.print());
exportAction('wallpaperBtn',async s=>{const a=theme(s.d),art=ext?ext.wallpaperArt():'',svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="${a[5]}"/>${art}<rect x="160" y="560" width="760" height="970" rx="34" fill="${a[5]}" stroke="${a[7]}" stroke-width="6"/><g font-family="${xml(font)}">${textLine(window.W.header(),540,646,700,48,a[6],30,'middle')}${textLine(window.W('OFFLINE|OFFLINE|OFFLINE|离线|ОФЛАЙН|ОФЛАЙН'),540,697,700,29,a[7],20,'middle')}${qrSvg(s.q,200,737,680)}${textLine(loc().scan,540,1472,700,39,a[6],24,'middle')}${ECCMark(540,1510,'middle')}</g></svg>`;download('EmergencyCard_wallpaper_1080x1920.png',await pngFromSVG(svg,1080,1920));});
$('form').addEventListener('submit',e=>e.preventDefault());
$('sticker-search')?.addEventListener('input',refreshStickerSearch);
$('sticker-search-results')?.addEventListener('change',e=>{if(val('format')==='sticker'&&isStyleAllowed('sticker',e.target.value)){$('style').value=e.target.value;$('style').dispatchEvent(new Event('change',{bubbles:true}));}});
$('style').addEventListener('change',()=>{if(val('style').startsWith('zone-')&&!val('style').startsWith('zone-fac-')&&val('code-kind')==='square')$('code-kind').value='bullseye'});
let scheduled=false;for(const id of fields)for(const e of ['input','change'])$(id).addEventListener(e,()=>{if(!scheduled){scheduled=true;requestAnimationFrame(()=>{scheduled=false;render();});}});
window.addEventListener('ecc:languagechange',()=>{localize();if(ext)ext.localize();render();});
window.ECC_APP=Object.freeze({validate,current:()=>last,render,pngFromSVG,dpi600,isStyleAllowed,refreshStyles});
if(ext)ext.init(render);localize();render();
})();

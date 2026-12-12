/* Optional local-only profile fields, artwork and writer exports. */
'use strict';
(()=>{
const $=id=>document.getElementById(id), lang=()=>window.ECC_I18N?.language||'hu', li=()=>({hu:0,en:1,de:2,'zh-CN':3}[lang()]??0), enc=new TextEncoder();
const labels={
'core-hint':['Az alapmezők közül a TAJ, vércsoport és allergia külön is kikapcsolható. A kártyára nyomtatott értékek a QR kiválasztását követik.','TAJ, blood type and allergy can be excluded separately. Printed values follow the QR selection.','TAJ, Blutgruppe und Allergien sind einzeln abwählbar. Gedruckte Werte folgen der QR-Auswahl.','TAJ、血型和过敏信息可分别关闭；印刷内容遵循二维码的选择。'],
'wallpaperBtn':['Telefonháttér (PNG)','Phone wallpaper (PNG)','Handy-Hintergrund (PNG)','手机壁纸（PNG）'],
'wallpaper-hint':['1080 × 1920 px háttérkép a QR-ral; beállítás után teszteld, hogy a telefon órája vagy értesítései ne takarják.','1080 × 1920 QR wallpaper; test that the clock and notifications do not cover the code.','1080 × 1920 QR-Hintergrund; Uhr und Benachrichtigungen dürfen den Code nicht verdecken.','1080 × 1920 二维码壁纸；请确认时钟和通知不会遮挡二维码。'],
'extra-title':['További vészadatok','Additional emergency data','Weitere Notfalldaten','其他紧急信息'],
'extra-hint':['Válaszd ki, melyik adat kerüljön a QR-ba és melyik az NFC-re. A kódokat bárki olvashatja.','Choose which fields go into the QR and NFC. Anyone can read them.','Wähle die Felder für QR und NFC. Alle können sie auslesen.','选择写入二维码和 NFC 的字段。任何人都可以读取。'],
'shape-label':['Matrica alakja','Sticker shape','Aufkleberform','贴纸形状'],
'bg-label':['Saját háttérkép (opcionális)','Custom background (optional)','Eigenes Hintergrundbild (optional)','自定义背景（可选）'],
'bg-fit-label':['Kép illesztése','Image fit','Bildanpassung','图片适配'],
'bg-opacity-label':['Háttér erőssége','Background opacity','Bilddeckkraft','背景不透明度'],
'bg-clear':['Háttér törlése','Remove image','Bild entfernen','移除图片'],
'bg-hint':['JPG, PNG, WebP; max. 15 MB, helyben átméretezve 1600 px-re. A QR fehér háttere és a feliratok kontrasztja védett.','JPG, PNG, WebP; max 15 MB, resized locally to 1600 px. QR and text contrast are protected.','JPG, PNG, WebP; max. 15 MB, lokal auf 1600 px verkleinert. QR und Textkontrast bleiben geschützt.','JPG、PNG、WebP；最大 15 MB，本地缩放至 1600 像素，保护二维码及文字对比度。'],
'nfc-title':['4. NFC programozási kimenet','4. NFC programming output','4. NFC-Programmierdaten','4. NFC 写卡数据'],
'nfc-hint':['Bővebb offline szöveg és opcionális, külön URI rekord. A fájlok a későbbi ACR122U íróprogramhoz készülnek.','Detailed offline text plus an optional URI record. Files are intended for the future ACR122U writer.','Ausführlicher Offline-Text und optionaler URI-Datensatz für das spätere ACR122U-Schreibprogramm.','详细离线文字及可选 URI 记录，供后续 ACR122U 写卡程序使用。'],
'chip-label':['Kártya','Tag','Tag','标签'], 'mode-label':['NDEF rekordok','NDEF records','NDEF-Datensätze','NDEF 记录'],
'url-label':['Online profil webcíme (opcionális)','Online profile URL (optional)','Online-Profil-URL (optional)','在线资料网址（可选）'],
'nfc-limit':['Az NFC-adatok nyilvánosan olvashatók. Az iPhone háttérolvasása az URI rekordot keresi; az offline szöveg natív megjelenítése nem garantált. A nyomtatott QR a tartalék. A bináris export nem teljes chipdump, nem tartalmaz UID-t vagy zárolási adatot.','NFC data is public. iPhone background reading looks for a URI; native offline text display is not guaranteed. The printed QR is the fallback. Binary exports are not full chip dumps and contain no UID or lock data.','NFC-Daten sind öffentlich. iPhone-Hintergrundlesen sucht einen URI; Offline-Textanzeige ist nicht garantiert. Der gedruckte QR dient als Rückfall. Binärdateien sind keine vollständigen Chip-Dumps und enthalten keine UID oder Sperrdaten.','NFC 数据公开可读。iPhone 后台读取查找 URI，不能保证原生离线文本显示。印刷二维码作为备用。二进制导出不是完整芯片转储，不包含 UID 或锁定数据。'],
'demoBtn':['Mintaadatok','Load example','Beispieldaten','载入示例'], 'clearBtn':['Minden adat törlése','Clear all data','Alle Daten löschen','清除所有数据'],
'jobBtn':['Íróprogram JSON','Writer JSON','Schreiber-JSON','写卡 JSON']};
// Free text remains exactly as entered; labels are translated, medical terms are not guessed.
const schema=[
 ['ice1',65,['Vészkontakt 1 (név, telefon)','Emergency contact 1 (name, phone)','Notfallkontakt 1 (Name, Telefon)','紧急联系人 1（姓名、电话）']],
 ['ice2',65,['Vészkontakt 2 (név, telefon)','Emergency contact 2 (name, phone)','Notfallkontakt 2 (Name, Telefon)','紧急联系人 2（姓名、电话）']],
 ['conditions',100,['Fontos betegségek','Medical conditions','Erkrankungen','重要疾病']],
 ['meds',110,['Gyógyszerek és dózis','Medication and dose','Medikamente und Dosis','药物及剂量']],
 ['implant',65,['Implantátum / eszköz','Implant / device','Implantat / Gerät','植入物／设备']],
 ['languages',35,['Beszélt nyelvek','Spoken languages','Gesprochene Sprachen','使用语言']],
 ['insurance',95,['Biztosító / EHIC / kötvény','Insurance / EHIC / policy','Versicherung / EHIC / Police','保险／EHIC／保单']],
 ['vehicle',65,['Jármű / rendszám','Vehicle / plate','Fahrzeug / Kennzeichen','车辆／车牌']],
 ['notes',110,['Fontos megjegyzés','Important note','Wichtiger Hinweis','重要备注']],
 ['updated',10,['Adatok ellenőrizve (dátum)','Information reviewed (date)','Daten geprüft (Datum)','信息核对日期']]
];
const core=[['taj',2],['blood',3],['allergy',4]];
let render=()=>{},imgData='',imageTicket=0,current=null;
const tr=a=>a[li()], clean=s=>String(s).normalize('NFC').replace(/[\x00-\x1f\x7f-\x9f]/g,' ').replace(/\s+/g,' ').trim();
function init(cb){render=cb;
 for(const [id,index] of core){const row=document.createElement('div');row.className='extra-row';const caption=document.createElement('span');caption.id='core-'+id+'-label';caption.className='core-caption';row.append(caption);for(const channel of ['qr','nfc']){const l=document.createElement('label');l.className='check';const box=document.createElement('input');box.type='checkbox';box.id=channel+'-core-'+id;box.checked=true;l.append(box,document.createTextNode(channel.toUpperCase()));row.append(l);} $('core-fields').append(row);row.addEventListener('change',render);}
 for(const [id,max,words] of schema){const row=document.createElement('div');row.className='extra-row';const label=document.createElement('label'),caption=document.createElement('span');caption.id=id+'-label';label.append(caption);const i=document.createElement('input');i.id='ext-'+id;i.maxLength=max;i.autocomplete='off';if(id==='updated')i.type='date';label.append(i);row.append(label);for(const channel of ['qr','nfc']){const l=document.createElement('label');l.className='check';const box=document.createElement('input');box.type='checkbox';box.id=channel+'-'+id;box.checked=channel==='nfc';l.append(box,document.createTextNode(channel.toUpperCase()));row.append(l);} $('extra-fields').append(row);row.addEventListener('input',render);row.addEventListener('change',render);}
 for(const id of ['sticker-shape','bg-fit','bg-opacity','nfc-chip','nfc-mode','nfc-url'])$(id).addEventListener('input',render);
 $('bg-file').addEventListener('change',loadBackground);$('bg-clear').onclick=()=>{clearImage();render();};
 $('demoBtn').onclick=()=>{clear();$('name').value='Minta Elek Péter';$('dob').value='1990-01-01';$('allergy').value=tr(['Nem ismert','Unknown','Unbekannt','未知']);$('country').value='HU';render();};
 $('clearBtn').onclick=()=>{clear();render();};
 $('ndefBtn').onclick=()=>exportJob('ndef');$('tlvBtn').onclick=()=>exportJob('tlv');$('hexBtn').onclick=()=>exportJob('hex');$('jobBtn').onclick=()=>exportJob('job');
 localize();
}
function clearImage(){imageTicket++;imgData='';$('bg-file').value='';$('bg-status').textContent='';}
function clear(){for(const id of ['name','dob','taj','blood','allergy','nfc-url'])$(id).value='';$('country').value='HU';for(const [id] of core)for(const ch of ['qr','nfc'])$(ch+'-core-'+id).checked=true;for(const [id] of schema){$('ext-'+id).value='';$('qr-'+id).checked=false;$('nfc-'+id).checked=true;}clearImage();}
function localize(){for(const [id,v] of Object.entries(labels))$(id).textContent=tr(v);for(const [id,i] of core)$('core-'+id+'-label').textContent=window.ECC_I18N.messages.payloadLabels[i];for(const [id,,v] of schema)$(id+'-label').textContent=tr(v);const sets={ 'sticker-shape':[['Sablon szerint','By template','Nach Vorlage','按模板'],['Kör 65 mm','Circle 65 mm','Kreis 65 mm','圆形 65 mm'],['Négyzet 60 × 60 mm','Square 60 × 60 mm','Quadrat 60 × 60 mm','方形 60 × 60 mm'],['Téglalap 70 × 45 mm','Rectangle 70 × 45 mm','Rechteck 70 × 45 mm','矩形 70 × 45 mm'],['Nagy 80 × 80 mm','Large 80 × 80 mm','Groß 80 × 80 mm','大号 80 × 80 mm']], 'bg-fit':[['Kitöltés','Cover','Füllen','填充'],['Teljes kép','Contain','Einpassen','完整图片']], 'nfc-mode':[['Szöveg, majd opcionális URL','Text, then optional URL','Text, dann optionale URL','文字，然后可选网址'],['URL, majd szöveg','URL, then text','URL, dann Text','网址，然后文字'],['Csak offline szöveg','Offline text only','Nur Offline-Text','仅离线文字']]};for(const [id,arr] of Object.entries(sets))arr.forEach((v,i)=>$(id).options[i].textContent=tr(v));}
function coreValues(d,ch){const values=[d.name,d.dob,d.taj,d.blood,d.allergy,d.country];for(const [id,i] of core)if(!$(ch+'-core-'+id).checked)values[i]='';return values;}
function lines(channel){return schema.flatMap(([id,,v])=>{const s=clean($('ext-'+id).value);return s&&$(channel+'-'+id).checked?[tr(v)+': '+s]:[];});}
function shape(auto){const s=$('sticker-shape').value;return ['circle','square','rectangle','large'].includes(s)?s:auto;}
async function loadBackground(input){const ticket=++imageTicket,file=input instanceof Blob?input:$('bg-file').files[0];imgData='';render();if(!file)return false;
 try{if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>15*1024*1024)throw Error('format');const url=URL.createObjectURL(file);try{const img=new Image();await new Promise((ok,fail)=>{img.onload=ok;img.onerror=fail;img.src=url;});if(!img.naturalWidth||!img.naturalHeight||img.naturalWidth*img.naturalHeight>60e6)throw Error('dimensions');const scale=Math.min(1,1600/Math.max(img.naturalWidth,img.naturalHeight)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(img.naturalWidth*scale));c.height=Math.max(1,Math.round(img.naturalHeight*scale));const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(img,0,0,c.width,c.height);const data=c.toDataURL('image/jpeg',.84);if(ticket!==imageTicket)return false;imgData=data;$('bg-status').textContent=`${c.width} × ${c.height} px · ${tr(['Helyben feldolgozva','Processed locally','Lokal verarbeitet','本地处理'])}`;}finally{URL.revokeObjectURL(url);}}catch(e){if(ticket!==imageTicket)return false;imgData='';$('bg-file').value='';$('bg-status').textContent=tr(['Nem olvasható vagy túl nagy kép.','Unsupported or oversized image.','Nicht unterstütztes oder zu großes Bild.','图片格式不支持或过大。']);}render();return ticket===imageTicket&&!!imgData;}
function background(w,h,shape,a){if(!imgData)return '';const c=a[5],qrX=a[9]?430:25,tx=a[9]?26:451,tw=a[9]?374:378,clip=shape==='circle'?`<circle cx="${w/2}" cy="${h/2}" r="${w/2-5}"/>`:`<rect x="5" y="5" width="${w-10}" height="${h-10}" rx="${shape==='card'?29:23}"/>`,op=Number($('bg-opacity').value)/100,fit=$('bg-fit').value==='contain'?'meet':'slice';let s=`<defs><clipPath id="ecc-art-clip">${clip}</clipPath></defs><g clip-path="url(#ecc-art-clip)"><image x="5" y="5" width="${w-10}" height="${h-10}" preserveAspectRatio="xMidYMid ${fit}" opacity="${op}" href="${imgData}"/>`;
 const plate=(x,y,W,H)=>`<rect x="${x}" y="${y}" width="${W}" height="${H}" rx="5" fill="${c}"/>`;
 if(shape==='card')s+=plate(18,19,820,70)+plate(tx-8,92,tw+16,436)+plate(qrX,501,400,27);
 else if(shape==='rectangle')s+=plate(432,50,241,358);
 else{const y=shape==='circle'?125:shape==='large'?180:100;s+=plate((w-480)/2,shape==='circle'?51:21,480,45)+plate((w-410)/2,y+405,410,67);}
 return s+'</g>';}
function refresh(d,error){$('sticker-shape').disabled=d.format!=='sticker';current=null;const ids=['ndefBtn','tlvBtn','hexBtn','jobBtn'];ids.forEach(id=>$(id).disabled=true);$('nfc-preview').textContent='';const chip=$('nfc-chip').value,capacity=ECC_NFC.chips[chip],mode=$('nfc-mode').value; $('nfc-url').disabled=mode==='text-only';$('nfc-progress').max=capacity;$('nfc-progress').value=0;
 if(error){$('nfc-capacity').textContent=error;return;}
 const values=coreValues(d,'nfc'),l=window.ECC_I18N.messages.payloadLabels;
 const text=['EMERGENCY CARD',...values.flatMap((v,i)=>v?[l[i]+': '+v]:[]),...lines('nfc')].join('\n');
 try{current=ECC_NFC.build({text,lang:lang(),chip,mode,url:$('nfc-url').value});$('nfc-preview').textContent=current.text+(current.url?'\n\n'+current.url:'');$('nfc-progress').value=Math.min(current.used,capacity);$('nfc-capacity').textContent=`${current.used} / ${capacity} byte · NDEF ${current.ndef.length} B · ${current.ok?tr(['Szabad','Free','Frei','剩余'])+' '+current.remaining+' B':tr(['Túl nagy – írás tiltva','Too large — export disabled','Zu groß – Export gesperrt','超出容量，禁止导出'])}`;$('nfc-capacity').style.color=current.ok?'#466054':'#aa2929';ids.forEach(id=>$(id).disabled=!current.ok);}catch(e){$('nfc-capacity').textContent=tr(['Érvényes HTTP(S) webcím szükséges az URL rekordhoz.','A valid HTTP(S) URL is required for the URI record.','Gültige HTTP(S)-URL für URI erforderlich.','URI 记录需要有效的 HTTP(S) 网址。']);$('nfc-capacity').style.color='#aa2929';}}
function download(name,data,type){const url=URL.createObjectURL(new Blob([data],{type})),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);}
function exportJob(kind){render();if(!current?.ok)return;const r=current,p='ECC_'+r.chip;switch(kind){case 'ndef':download(p+'_NDEF.bin',r.ndef,'application/octet-stream');break;case 'tlv':download(p+'_Type2_TLV_page04.bin',r.tlv,'application/octet-stream');break;case 'hex':download(p+'_NDEF_HEX.txt','NDEF message:\n'+ECC_NFC.hex(r.ndef)+'\n\nType 2 TLV (page 04, not a full dump):\n'+ECC_NFC.hex(r.tlv)+'\n','text/plain');break;case 'job':download(p+'_writer.json',JSON.stringify(ECC_NFC.manifest(r),null,2)+'\n','application/json');}}
function wallpaperArt(){return imgData?`<image x="0" y="0" width="1080" height="1920" opacity="${Number($('bg-opacity').value)/100}" preserveAspectRatio="xMidYMid ${$('bg-fit').value==='contain'?'meet':'slice'}" href="${imgData}"/>`:'';}
window.ECC_EXT=Object.freeze({init,localize,lines,coreValues,shape,background,wallpaperArt,refresh,getArtwork:()=>imgData,restoreArtwork:loadBackground,clearArtwork:clearImage});
})();

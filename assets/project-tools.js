/* Explicit local project I/O, QR import/compare and print production tools. */
'use strict';
(()=>{
const $=id=>document.getElementById(id), E=window.ECC_EXT, enc=new TextEncoder();
const locales=['hu','en','de','zh-CN','ru','uk'];
const words={
 projectTitle:['5. Projektmentés és QR-ellenőrzés','5. Project files and QR verification','5. Projektdateien und QR-Prüfung','5. 项目文件与二维码验证',"5. Проект и проверка QR","5. Проєкт і перевірка QR"],
 privacy:["Az .ecc személyes adatokat tartalmazhat. Jelszó nélkül olvasható fájl készül. Nincs automatikus mentés.","Projects can contain personal data. Without a password the file is readable. No autosave.","Die Datei kann persönliche Daten enthalten. Ohne Passwort ist sie lesbar. Keine automatische Speicherung.","项目可能含个人信息。不设密码时文件可直接读取。不会自动保存。","Проект может содержать личные данные. Без пароля файл открыт для чтения. Автосохранения нет.","Проєкт може містити особисті дані. Без пароля файл відкритий для читання. Автозбереження немає."],
 save:['Projekt mentése (.ecc)','Save project (.ecc)','Projekt speichern (.ecc)','保存项目（.ecc）',"Сохранить проект (.ecc)","Зберегти проєкт (.ecc)"],load:['Projekt betöltése','Load project','Projekt laden','载入项目',"Открыть проект","Відкрити проєкт"],
 readTitle:['QR beolvasása / importálása','Read / import QR','QR lesen / importieren','读取／导入二维码',"Чтение и импорт QR","Читання та імпорт QR"],
 readHint:["Nyiss meg egy QR-képet vagy illeszd be a szöveget. Betöltés előtt válaszd ki a mezőket.","Open a QR image or paste text. Select the fields to import.","QR-Bild öffnen oder Text einfügen. Felder zum Import auswählen.","打开二维码图片或粘贴文本，选择要导入的字段。","Откройте QR или вставьте текст. Выберите поля для импорта.","Відкрийте QR або вставте текст. Виберіть поля для імпорту."],
 scanFile:['QR-kép megnyitása','Open QR image','QR-Bild öffnen','打开二维码图片',"Открыть изображение QR","Відкрити зображення QR"],readText:['Beolvasott szöveg','Decoded text','Gelesener Text','读取文本',"Считанный текст","Зчитаний текст"],compare:['Összevetés az aktuális QR-ral','Compare with current QR','Mit aktuellem QR vergleichen','与当前二维码比较',"Сравнить с текущим QR","Порівняти з поточним QR"],import:['ECC-adatok betöltése','Import ECC data','ECC-Daten importieren','导入 ECC 数据',"Импорт данных ECC","Імпорт даних ECC"],
 printTitle:['6. Nyomdai előkészítés','6. Print production','6. Druckvorbereitung','6. 印刷准备',"6. Подготовка к печати","6. Підготовка до друку"],
 printHint:['Az aktuális előlap sokszorosítása A4-re, vágásjelölésekkel. 100%-os méret, méretezés és fejlécek nélkül.','Repeat the front on A4 with cut marks. Print at 100%, without scaling or headers.','Vorderseite mehrfach auf A4 mit Schnittmarken. Bei 100 %, ohne Skalierung oder Kopfzeilen drucken.','在 A4 上重复正面并添加裁切标记。按 100% 打印，不缩放、不加页眉。',"Копии лицевой стороны с метками обрезки на A4. Печатайте в масштабе 100% без колонтитулов.","Копії лицьового боку з мітками обрізання на A4. Друкуйте в масштабі 100% без колонтитулів."],
 copies:['Példányszám (egy A4-es íven)','Copies (one A4 sheet)','Anzahl (ein A4-Bogen)','份数（单张 A4）',"Копий на листе А4","Копій на аркуші А4"],batch:['A4 nyomtatás / PDF','Print A4 / PDF','A4 drucken / PDF','打印 A4／PDF',"Печать A4 / PDF","Друк A4 / PDF"],sheet:['A4 vészadatlap','A4 emergency sheet','A4 Notfalldatenblatt','A4 紧急信息表',"Лист данных A4","Аркуш даних A4"],
 backTitle:['Kártya hátoldala – opcionális','Card back — optional','Kartenrückseite – optional','卡片背面（可选）',"Оборотная сторона (по желанию)","Зворотний бік (за бажанням)"],
 backHint:['A hátoldali QR-ok külön webcímeket tartalmaznak, internet kell hozzájuk. A vészhelyzeti előlap QR-ja változatlan. Külön nyomtatható; a két oldal illesztését ellenőrizd.','Back QR codes contain separate web links and need internet. The emergency QR on the front is unchanged. Print separately and check alignment.','Rückseiten-QRs enthalten separate Weblinks und benötigen Internet. Der Notfall-QR vorne bleibt unverändert. Separat drucken und Ausrichtung prüfen.','背面二维码是单独的网络链接，需联网。正面的紧急二维码不变。请分别打印并检查对齐。',"Для ссылок на обороте нужен интернет. Основной QR не меняется. Проверьте совмещение сторон при печати.","Для посилань на звороті потрібен інтернет. Основний QR не змінюється. Перевірте суміщення боків під час друку."],
 critical:['Szemmel olvasható fontos figyelmeztetés (opcionális)','Visible critical warning (optional)','Lesbarer wichtiger Hinweis (optional)','可直接阅读的重要提示（可选）',"Предупреждение (по желанию)","Попередження (за бажанням)"],
 backSvg:['Hátlap SVG','Back SVG','Rückseite SVG','背面 SVG',"Оборот SVG","Зворот SVG"],backPng:['Hátlap PNG','Back PNG','Rückseite PNG','背面 PNG',"Оборот PNG","Зворот PNG"],backPrint:['Hátlap A4 nyomtatás','Print back A4','Rückseite A4 drucken','打印 A4 背面',"Печать оборота A4","Друк звороту A4"],
 ok:['Kész','Done','Fertig','完成',"Готово","Готово"],badProject:['Érvénytelen vagy nem támogatott projektfájl.','Invalid or unsupported project file.','Ungültige oder nicht unterstützte Projektdatei.','无效或不支持的项目文件。',"Недопустимый формат проекта.","Неприпустимий формат проєкту."],saved:['Projektfájl elkészült.','Project file created.','Projektdatei erstellt.','项目文件已创建。',"Файл проекта создан.","Файл проєкту створено."],loaded:['Projekt visszatöltve.','Project restored.','Projekt geladen.','项目已恢复。',"Проект загружен.","Проєкт завантажено."],
 native:['A böngésző QR-képolvasója elérhető.','Native browser QR decoder available.','Nativer QR-Decoder verfügbar.','浏览器支持二维码解码。',"Браузер умеет читать QR.","Браузер підтримує читання QR."],noNative:['Ebben a böngészőben nincs beépített QR-képdekóder. Olvasd be másik eszközzel, majd másold ide a szöveget.','This browser has no native QR image decoder. Scan with another device and paste the text here.','Kein nativer QR-Bilddecoder. Mit einem anderen Gerät scannen und Text einfügen.','此浏览器没有内置二维码图像解码器。请使用其他设备扫描并粘贴文本。',"Браузер не читает QR с фото. Используйте другой сканер и вставьте текст.","Браузер не читає QR з фото. Скористайтеся іншим сканером і вставте текст."],
 scanFail:['Nem olvasható egyetlen QR-kód sem egyértelműen.','Could not decode exactly one QR code.','Es konnte nicht genau ein QR-Code gelesen werden.','无法明确读取一个二维码。',"Не удалось распознать один QR-код.","Не вдалося розпізнати один QR-код."],same:['PASS – az adatok egyeznek.','PASS – data matches.','PASS – Daten stimmen überein.','PASS – 数据一致。',"Данные совпадают.","Дані збігаються."],different:['FAIL – eltérő vagy hiányzó adat.','FAIL – different or missing data.','FAIL – abweichende oder fehlende Daten.','FAIL – 数据不同或缺失。',"Данные отличаются или отсутствуют.","Дані відрізняються або відсутні."],
 badImport:['Nem támogatott vagy hiányos ECC szöveg. Az eredeti mezők nem változtak.','Unsupported or incomplete ECC text. Existing fields were not changed.','Nicht unterstützter oder unvollständiger ECC-Text. Bestehende Felder unverändert.','不支持或不完整的 ECC 文本，原字段未更改。',"Неполный или неизвестный текст ECC. Поля не изменены.","Неповний або невідомий текст ECC. Поля не змінено."],imported:['Adatok betöltve; a QR/NFC kiválasztását ellenőrizd.','Data imported; review QR/NFC selections.','Daten importiert; QR/NFC-Auswahl prüfen.','已导入数据，请检查 QR/NFC 选择。',"Данные загружены. Проверьте выбор QR/NFC.","Дані завантажено. Перевірте вибір QR/NFC."],
 noCard:['Először készíts érvényes kártyát vagy matricát.','Create a valid card or sticker first.','Zuerst eine gültige Karte oder einen Aufkleber erstellen.','请先创建有效卡片或贴纸。',"Сначала создайте карту или наклейку.","Спершу створіть картку чи наліпку."],tooMany:['Ennyi darab nem fér el egy A4-es íven.','Too many copies for one A4 sheet.','Zu viele Exemplare für einen A4-Bogen.','单张 A4 无法容纳这么多份。',"Слишком много копий для A4.","Забагато копій для A4."],
 backError:['A hátlaphoz érvényes HTTPS-címek és elférő figyelmeztetés szükséges.','Use valid HTTPS links and a warning that fits.','Gültige HTTPS-Links und ein passender Hinweis erforderlich.','请输入有效 HTTPS 链接及可容纳的提示。',"Проверьте HTTPS-адреса и длину предупреждения.","Перевірте HTTPS-адреси й довжину попередження."],backEmpty:['Adj meg legalább egy hátoldali mezőt.','Enter at least one back-side field.','Mindestens ein Rückseitenfeld ausfüllen.','请至少填写一个背面字段。',"Заполните хотя бы одно поле оборота.","Заповніть хоча б одне поле звороту."],
 backHeader:['VÉSZHELYZETI KÁRTYA – HÁTLAP','EMERGENCY CARD – BACK','NOTFALLKARTE – RÜCKSEITE','紧急信息卡 – 背面',"ЭКСТРЕННАЯ КАРТА — ОБОРОТ","ЕКСТРЕНА КАРТКА — ЗВОРОТ"],online:['ONLINE • INTERNET SZÜKSÉGES','ONLINE • INTERNET REQUIRED','ONLINE • INTERNET ERFORDERLICH','在线 • 需要联网',"НУЖЕН ИНТЕРНЕТ","ПОТРІБЕН ІНТЕРНЕТ"],warnTitle:['FONTOS FIGYELMEZTETÉS','IMPORTANT WARNING','WICHTIGER HINWEIS','重要提示',"ВАЖНО","ВАЖЛИВО"],sheetHeading:['Vészhelyzeti adatlap – QR tartalma','Emergency sheet – QR contents','Notfalldatenblatt – QR-Inhalt','紧急信息表 – 二维码内容',"Экстренные данные из QR","Екстрені дані з QR"]
};
const tr=k=>(words[k]||[k])[Math.max(0,locales.indexOf(window.ECC_I18N?.language||'hu'))];
const core=['name','dob','taj','blood','allergy','country'];
const extra=['ice1','ice2','conditions','meds','implant','languages','insurance','vehicle','notes','updated'];
const settings=['code-kind','code-dot','locale','style','format','sticker-shape','bg-fit','bg-opacity','nfc-chip','nfc-size','nfc-mode','nfc-url','printCopies','backWarning','backFacebook','backYouTube','backInstagram'];
const ids=[...core,...extra.map(x=>'ext-'+x),...settings,...['qr','nfc'].flatMap(ch=>['taj','blood','allergy'].map(x=>ch+'-core-'+x).concat(extra.map(x=>ch+'-'+x)))];
const xml=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
function msg(id,key,good=false){$(id).dataset.message=key;$(id).textContent=tr(key);$(id).style.color=good?'#466054':'#aa2929';}
function refresh(){window.ECC_APP.render();drawBack();}
function getState(){const values={};for(const id of ids){const el=$(id);values[id]=el.type==='checkbox'?el.checked:el.value;}return {schema:'ecc-project/v1',values,pro:Pro.data(),design:Design.data(),family:Studio.data(),production:Production.data(),layout:ECCLayout.data(),press:ECCPress.data(),artwork:E.getArtwork()||''};}
function download(name,data,type){const url=URL.createObjectURL(data instanceof Blob?data:new Blob([data],{type})),a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);}
function imageBlob(data){if(data==='')return null;if(typeof data!=='string'||data.length>8_000_000||!/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(data))throw Error('artwork');const raw=atob(data.split(',')[1]);const bytes=Uint8Array.from(raw,c=>c.charCodeAt(0));if(bytes[0]!==255||bytes[1]!==216)throw Error('jpeg');return new Blob([bytes],{type:'image/jpeg'});}
function validateProject(p){if(p?.schema==='ecc-project/v1'&&p.values&&typeof p.values==='object'&&!Object.hasOwn(p.values,'code-kind')&&!Object.hasOwn(p.values,'code-dot')){p.values['code-kind']='square';p.values['code-dot']='block';}if(p&&p.schema==='ecc-project/v1'&&p.values&&typeof p.values==='object'&&!Array.isArray(p.values)&&!Object.hasOwn(p.values,'nfc-size')&&Object.keys(p.values).length===ids.length-1)p.values['nfc-size']='';if(!p||p.schema!=='ecc-project/v1'||!p.values||typeof p.values!=='object'||Array.isArray(p.values)||Object.keys(p.values).length!==ids.length)throw Error('schema');for(const id of ids){const el=$(id),v=p.values[id];if(!Object.hasOwn(p.values,id))throw Error('field');if(el.type==='checkbox'){if(typeof v!=='boolean')throw Error('boolean');continue;}if(typeof v!=='string'||v.length>1000||/[\x00-\x1f\x7f]/.test(v))throw Error('value');if(id==='style'){if(!window.ECC_APP.isStyleAllowed(p.values.format,v))throw Error('style');}else if(el.tagName==='SELECT'&&!Array.from(el.options).some(o=>o.value===v))throw Error('select');if(el.maxLength>0&&v.length>el.maxLength)throw Error('length');if(el.type==='range'||el.type==='number'){if(!/^\d+$/.test(v)||Number(v)<Number(el.min)||Number(v)>Number(el.max))throw Error('range');}if(el.type==='date'&&v){const date=new Date(v+'T00:00:00Z');if(!/^\d{4}-\d{2}-\d{2}$/.test(v)||!Number.isFinite(date.getTime())||date.toISOString().slice(0,10)!==v)throw Error('date');}}return imageBlob(p.artwork);}
async function verifyImage(blob){if(!blob)return;const u=URL.createObjectURL(blob);try{const im=new Image();await new Promise((ok,fail)=>{im.onload=ok;im.onerror=fail;im.src=u;});if(!im.naturalWidth||!im.naturalHeight||im.naturalWidth>3200||im.naturalHeight>3200)throw Error('size');}finally{URL.revokeObjectURL(u);}}
let loadTicket=0;
async function restore(p,ticket){Studio.validate(p.family);Production.validate(p.production);const blob=validateProject(p);await verifyImage(blob);await ECCLayout.check(p.layout);if(ticket!==loadTicket)return false;
 E.clearArtwork();Pro.restore(p.pro);Design.restore(p.design);Production.restore(p.production);ECCLayout.restore(p.layout);ECCPress.restore(p.press);$('locale').value=p.values.locale;$('locale').dispatchEvent(new Event('change',{bubbles:true}));$('format').value=p.values.format;window.ECC_APP.refreshStyles(true);for(const id of ids){const el=$(id);if(el.type==='checkbox')el.checked=p.values[id];else el.value=p.values[id];}ECCLayout.sync();Studio.restore(p.family);refresh();if(blob){const ok=await E.restoreArtwork(blob);if(!ok)throw Error('artwork');}if(ticket!==loadTicket)return false;refresh();return true;}
$('projectSave').onclick=async()=>{try{const state=getState();if(state.family.people.length>1&&!$('projectKey').value){$('encryptProject').checked=true;$('projectKey').focus();throw Error('key')}Production.validate(state.production);const value=await ECCOffline.seal(JSON.stringify(state));download('EmergencyCard_project.ecc',value,'application/json');msg('projectStatus','saved',true)}catch{$('projectStatus').textContent=ECCOffline.error()}};
$('projectFile').addEventListener('change',async()=>{const f=$('projectFile').files[0],ticket=++loadTicket;if(!f)return;try{if(f.size>25000000)throw Error('size');const source=JSON.parse(await f.text());let p;try{p=await ECCOffline.open(source)}catch{if(ticket===loadTicket)$('projectStatus').textContent=ECCOffline.error();return}if(ticket===loadTicket)ECCOffline.cancel();if(ticket===loadTicket&&await restore(p,ticket))msg('projectStatus','loaded',true);}catch(e){if(ticket===loadTicket)msg('projectStatus','badProject');}finally{if(ticket===loadTicket)$('projectFile').value='';}});
// Supported plain-text formats: ECC multiline (six locales) and legacy ICE1. Unknown or repeated fields fail closed.
const names={name:['Név','Name','姓名','N','NAME','Teljes név'],dob:['Születés','DOB','Geburt','出生','D','Születési dátum'],taj:['TAJ','T'],blood:['Vércsoport','Blood','Blutgruppe','血型','B'],allergy:['Allergia','Allergy','Allergie','过敏','A'],country:['Ország','Country','Land','国家','C'],ice1:['Vészkontakt 1 (név, telefon)','Emergency contact 1 (name, phone)','Notfallkontakt 1 (Name, Telefon)','紧急联系人 1（姓名、电话）',"Контакт 1 (имя, телефон)","Контакт 1 (ім’я, телефон)"],ice2:['Vészkontakt 2 (név, telefon)','Emergency contact 2 (name, phone)','Notfallkontakt 2 (Name, Telefon)','紧急联系人 2（姓名、电话）',"Контакт 2 (имя, телефон)","Контакт 2 (ім’я, телефон)"],conditions:['Fontos betegségek','Medical conditions','Erkrankungen','重要疾病',"Важные заболевания","Важливі захворювання"],meds:['Gyógyszerek és dózis','Medication and dose','Medikamente und Dosis','药物及剂量',"Лекарства и дозы","Ліки та дози"],implant:['Implantátum / eszköz','Implant / device','Implantat / Gerät','植入物／设备',"Имплантат / устройство","Імплантат / пристрій"],languages:['Beszélt nyelvek','Spoken languages','Gesprochene Sprachen','使用语言',"Языки","Мови"],insurance:['Biztosító / EHIC / kötvény','Insurance / EHIC / policy','Versicherung / EHIC / Police','保险／EHIC／保单',"Страховщик / EHIC / полис","Страховик / EHIC / поліс"],vehicle:['Jármű / rendszám','Vehicle / plate','Fahrzeug / Kennzeichen','车辆／车牌',"Авто / номер","Авто / номер"],notes:['Fontos megjegyzés','Important note','Wichtiger Hinweis','重要备注',"Примечание","Примітка"],updated:['Adatok ellenőrizve (dátum)','Information reviewed (date)','Daten geprüft (Datum)','信息核对日期',"Дата проверки данных","Дата перевірки даних"]};
Object.values([["Név","Születés","TAJ","Vércsoport","Allergia","Ország"],["Name","DOB","TAJ","Blood","Allergy","Country"],["Name","Geburt","TAJ","Blutgruppe","Allergie","Land"],["姓名","出生","TAJ","血型","过敏","国家"],["Имя","Дата рождения","TAJ","Группа крови","Аллергия","Страна"],["Ім’я","Дата народження","TAJ","Група крові","Алергія","Країна"]]).forEach(row=>row.forEach((v,i)=>names[['name','dob','taj','blood','allergy','country'][i]].push(v)));const keyMap=new Map(Object.entries(names).flatMap(([k,a])=>a.map(v=>[v.normalize('NFC').toLowerCase(),k])));
const canonical=s=>String(s).replace(/\r\n?/g,'\n').replace(/\n$/,'');
function parseText(raw){let s=canonical(raw).normalize('NFC');if(enc.encode(s).length>12000)throw Error('length');let rows,delim;if(s.startsWith('ICE1|')){rows=s.split('|').slice(1);delim='=';}else if(s.startsWith('ICE1\n')){rows=s.split('\n').slice(1);delim='=';}else if(/^(?:OFFLINE )?(?:EMERGENCY CARD|VÉSZKÁRTYA|NOTFALLKARTE|应急卡|ЭКСТРЕННАЯ КАРТА|ЕКСТРЕНА КАРТКА)\n/.test(s)){rows=s.split('\n').slice(1);delim=':';}else throw Error('header');const out=Object.create(null);for(const row of rows){const pos=row.indexOf(delim);if(pos<1)throw Error('row');const k=keyMap.get(row.slice(0,pos).trim().toLowerCase()),v=row.slice(pos+1).trim();if(!k||Object.hasOwn(out,k)||!v||/[\x00-\x1f\x7f]/.test(v))throw Error('field');out[k]=v;}
 if(out.dob)out.dob=out.dob.replace(/\.$/,'').replace(/\./g,'-');if(out.taj)out.taj=out.taj.replace(/\s/g,'');if(out.blood)out.blood=out.blood.toUpperCase().replace(/^O/,'0');if(out.country)out.country=out.country.toUpperCase();if(!out.name||!out.dob||!out.country||!/^\d{4}-\d{2}-\d{2}$/.test(out.dob)||! /^[A-Z]{2}$/.test(out.country))throw Error('required');const d=new Date(out.dob+'T00:00:00Z');if(!Number.isFinite(d.getTime())||d.toISOString().slice(0,10)!==out.dob||d>new Date())throw Error('date');if(out.taj&&!/^\d{9}$/.test(out.taj))throw Error('taj');if(out.blood&&!Array.from($('blood').options).some(o=>o.value===out.blood))throw Error('blood');for(const [k,v] of Object.entries(out)){const el=$(core.includes(k)?k:'ext-'+k);if(!el||(el.maxLength>0&&v.length>el.maxLength))throw Error('length');if(el.type==='date'){const z=new Date(v+'T00:00:00Z');if(!/^\d{4}-\d{2}-\d{2}$/.test(v)||!Number.isFinite(z.getTime())||z.toISOString().slice(0,10)!==v)throw Error('date');}}return out;}
$('scanCompare').onclick=()=>{window.ECC_APP.render();const a=canonical($('scanText').value),b=canonical($('payload').textContent);msg('scanStatus',a&&b&&a===b?'same':'different',!!(a&&b&&a===b));};
$('scanImport').onclick=()=>{try{const p=parseText($('scanText').value);ECCOffline.review(p,rows=>{for(const {id,value} of rows){$(core.includes(id)?id:'ext-'+id).value=value;if(id==='allergy')$('allergy').dispatchEvent(new Event('input',{bubbles:true}))}refresh();msg('scanStatus','imported',true)})}catch{ECCOffline.cancel();msg('scanStatus','badImport')}};
let decoder=null,scanTicket=0;
async function initDecoder(){decoder={detect:ECCOffline.decode};$('scanFile').disabled=false;$('scanSupport').textContent=ECCOffline.support()}
$('scanFile').addEventListener('change',async()=>{ECCOffline.cancel();$('scanText').value='';const f=$('scanFile').files[0],ticket=++scanTicket;if(!decoder||!f)return;let u;try{if(f.size>15*1024*1024||!['image/jpeg','image/png','image/webp'].includes(f.type))throw Error('file');u=URL.createObjectURL(f);const im=new Image();await new Promise((ok,fail)=>{im.onload=ok;im.onerror=fail;im.src=u;});if(im.naturalWidth*im.naturalHeight>40_000_000)throw Error('size');const r=await decoder.detect(im);if(r.length!==1||!r[0].rawValue||r[0].rawValue.length>12000)throw Error('scan');if(ticket===scanTicket){ECCOffline.cancel();$('scanText').value=r[0].rawValue;msg('scanStatus','ok',true);}}catch(e){if(ticket===scanTicket)msg('scanStatus','scanFail');}finally{if(u)URL.revokeObjectURL(u);if(ticket===scanTicket)$('scanFile').value='';}});
// Back-side print template. Never insert links as HTML. QR is a standard black/white matrix with four-module quiet zone.
const NS='http://www.w3.org/2000/svg',ctx=document.createElement('canvas').getContext('2d');
function qrMarkup(value,x,y,size){
 const raw=new QRCode(document.createElement('div'),{text:value,width:240,height:240,correctLevel:QRCode.CorrectLevel.M})._oQRCode
 const n=raw.getModuleCount(),type=['square','bullseye','rim','round'][+$('backKind').value],dot=['block','soft','dot','stripe'][+$('backPattern').value]
 const q={n,type,dot,paper:$('backPaper').value,transparency:$('backTransparency').value,isDark:(r,c)=>raw.isDark(r,c)}
 const pitch=type==='bullseye'||type==='rim'?Math.ceil(Math.SQRT2*n)+5.2:(n+8)*100/ECC_CODES.shape(type)[0]
 const minimum=4*pitch/size
 if(minimum>1)throw Error('dense')
 let code=ECC_CODES.svg(q,x,y,size)

 return {code,minimum}
}

function line(s,x,y,size,color='#fff',anchor='middle'){return `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" text-anchor="${anchor}" fill="${color}">${xml(s)}</text>`;}
function fitText(s,max,initial,min){for(let z=initial;z>=min;z--){ctx.font=`700 ${z}px Arial, sans-serif`;if(ctx.measureText(s).width<=max)return z;}throw Error('text');}
function warningRows(s){let rows=[],row='';ctx.font='700 25px Arial, sans-serif';for(const char of Array.from(s)){if(ctx.measureText(row+char).width>766){rows.push(row.trim());row='';}row+=char;}if(row.trim())rows.push(row.trim());if(rows.length>3)throw Error('warning');return rows;}
function buildBack(){
 const L=ECCLayout,n=id=>Number($(id).value),bg=L.background(),amount=n('backCount')-1,alpha=n('backBase')===1;
 const links=['Facebook','YouTube','Instagram'].flatMap((key,i)=>{
  if(amount>=0&&i>=amount)return [];
  const v=$('back'+key).value.trim();
  if(!v&&amount<0)return [];
  let url='';
  if(v){
   try{const u=new URL(v);if(u.protocol==='https:'&&u.hostname&&!u.username&&!u.password&&!/\s/.test(v)&&enc.encode(u.href).length<=120)url=u.href}catch{}
  }
  return [{id:'qr'+i,url,label:$('backLabel'+i).value.trim()}];
 });
 const texts=[['warning','backWarning'],['info','backDetail'],['extra','backExtra'],['third','backThird']].map(([key,id])=>[key,$(id).value.trim().normalize('NFC')]).filter(([,s])=>s);
 const title=n('backTitle')===1?'S.T.A.L.K.E.R. 2':n('backTitle')===2||bg||alpha?'':tr('backHeader');
 if(n('backScene')===2&&!bg)throw Error('photo');
 if(!links.length&&!texts.length&&!bg&&n('backTitle')!==1)return null;
 const face=L.font('back'),align=n('backAlign'),anchor=['start','middle','end'][align],tx=[39,428,817][align];
 const trim=!alpha&&!n('backFinish');
 let s='<svg xmlns="'+NS+'" width="85.6mm" height="53.98mm" viewBox="0 0 856 539.8" overflow="hidden">';
 if(!alpha)s+='<rect width="856" height="539.8" fill="#121a1e"/>';
 if(bg){
  const ratio=n('backScene')===2?L.ratio():856/539.8;
  const w=(n('backFit')?Math.min:Math.max)(856,539.8*ratio),h=w/ratio;
  const k=n('backFocus'),x=(856-w)*[.5,0,1,0,1][k],y=(539.8-h)*[.5,0,0,1,1][k];
  s+='<g data-piece="photo"><image x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" preserveAspectRatio="none" href="'+bg+'"/></g>';
  if(trim)s+='<defs><linearGradient id="backFade" x2="0" y2="1"><stop stop-color="#031119" stop-opacity=".54"/><stop offset=".48" stop-opacity="0"/><stop offset="1" stop-opacity=".65"/></linearGradient></defs><rect pointer-events="none" width="856" height="539.8" fill="url(#backFade)"/>';
 }
 if(trim)s+='<rect pointer-events="none" x="14" y="14" width="828" height="512" rx="19" fill="none" stroke="#ffd387" stroke-width="1.5"/>';
 s+='<g font-family="'+face+'">';
 const size=n('backQrSize'),gap=24,top=n('backOrder'),qrHeight=links.length?size+37:0;
 const rowWidth=(size+gap)*links.length-gap,origin=32+(792-rowWidth)*n('backQrAlign')/2;
 const y=top?30:510-qrHeight;
 const start=top?30+qrHeight:30,end=top?510:510-qrHeight;
 const lines=[];
 function wrap(value,sz,fill,key){
 ctx.font='700 '+sz+'px '+(n('backFont')===4?'Arial,sans-serif':face);
 let row='';
 for(const word of value.split(/\s+/)){
 if(row&&ctx.measureText(row+' '+word).width>765){lines.push([row,sz,fill,key]);row=''}
 if(row)row+=' ';
 for(const ch of word){if(ctx.measureText(row+ch).width>765){lines.push([row,sz,fill,key]);row=''}row+=ch}
 }
 if(row)lines.push([row,sz,fill,key])
 }
 const mark=n('backTitle')===1?ECCTitles[n('titleDesign')-1]:null;
 if(title&&!mark){
 let z=n('backHeadingSize');
 while(z>18){ctx.font='700 '+z+'px '+face;if(ctx.measureText(title).width+(n('backTitle')===1?title.length*3:0)<765)break;z--}
 lines.push([title,z,'#fff5dc','title'])
 }
 for(const [key,value] of texts)wrap(value,n('backTextSize'),key==='warning'?'#ffda78':['#ffffff','#121719','#ffda78'][n('backInk')],key);
 const textHeight=lines.reduce((h,[,z])=>h+z*1.22,0);
 const markHeight=mark?Math.min(n('backHeadingSize')*8.6/mark[1],end-start-textHeight-10):0;
 const height=textHeight+(mark?markHeight+10:0);
 if(height>end-start||(mark&&markHeight<18))throw Error('fit');
 let baseline=start+(end-start-height)*n('backOffset')/100;
 if(mark){
  const width=markHeight*mark[1],x=tx-align*width/2;
  s+='<g data-piece="title"><image aria-label="S.T.A.L.K.E.R. 2" x="'+x+'" y="'+baseline+'" width="'+width+'" height="'+markHeight+'" href="'+mark[2]+'"/></g>';
  baseline+=markHeight+10;
 }
 let last='';
 for(const [row,z,c,key] of lines){
  if(last!==key){
   if(last)s+='</g>';last=key;
   s+='<g data-piece="'+key+'" paint-order="stroke" stroke="'+(c==='#121719'?'#fff':'#071117')+'" stroke-width="'+(alpha?0:3.2)+'" stroke-linejoin="round">';
  }
  s+=line(row,tx,baseline+z*.94,z,c,anchor).replace('<text ',key==='title'&&n('backTitle')===1?'<text letter-spacing="3" ':key!=='title'&&n('backFont')===4?'<text font-family="Arial,sans-serif" ':'<text ');baseline+=z*1.22;
 }
 if(last)s+='</g>';
 links.forEach(({id,url,label},i)=>{
  const x=origin+i*(size+gap);
  let code,minimum=.5;
  if(url){
   ({code,minimum}=qrMarkup(url,x,y,size));
  }else{
   incomplete=true;
   code='<rect x="'+x+'" y="'+y+'" width="'+size+'" height="'+size+'" rx="9" stroke="#edba48" stroke-dasharray="6 4" stroke-width="3" fill="#141b24"/>'+line('HTTPS · '+(i+1),x+size/2,y+size/2+6,21);
  }
  s+='<g data-piece="'+id+'" data-min="'+minimum+'">'+code;
  if(label)s+='<g font-family="Arial,sans-serif" paint-order="stroke" stroke="#0a1116" stroke-width="3">'+line(label,x+size/2,y+size+24,fitText(label,size,20,10))+'</g>';
  s+='</g>';
 });
 return s+'</g>'+ECCCardMark()+'</svg>';
}
let incomplete=false;


let lastBack=null;window.ECCBack=()=>{drawBack();return lastBack};ECCLayout.init(drawBack);
function drawBack(){incomplete=false;lastBack=null;$('backPreview').replaceChildren();ECCCanvas.mount();for(const id of ['backSvg','backPng','backPrint'])$(id).disabled=true;try{lastBack=buildBack();if(!lastBack){$('backStatus').textContent=tr('backEmpty');return;}$('backPreview').innerHTML=lastBack;
 ECCCanvas.mount();
 if(incomplete){lastBack=null;$('backStatus').textContent=['Adj meg minden kiválasztott QR-kódhoz érvényes HTTPS-címet.','Provide valid HTTPS links for all selected codes.','Für jeden Code einen HTTPS-Link eingeben.','请为每个二维码填写有效的 HTTPS 链接。',"Для каждого QR введите верный HTTPS-адрес.","Для кожного QR введіть чинну HTTPS-адресу."][locales.indexOf(ECC_I18N.language)];return}
 lastBack=$('backPreview').firstElementChild.outerHTML;for(const id of ['backSvg','backPng','backPrint'])$(id).disabled=false;msg('backStatus','ok',true);}catch(e){msg('backStatus','backError');const notes={photo:['Válassz saját képet.','Choose an image.','Bild auswählen.','请选择图片。',"Выберите своё фото.","Виберіть власне фото."],fit:['A szöveg nem fér el. Csökkentsd a betűméretet vagy a QR-kód méretét.','Reduce text or QR size.','Schrift oder QR verkleinern.','请缩小文字或二维码。',"Текст не помещается. Уменьшите шрифт или QR.","Текст не вміщується. Зменште шрифт або QR."],dense:['Ehhez a linkhez nagyobb QR-kód kell.','Increase QR size for this link.','QR-Code vergrößern.','请放大二维码。',"Увеличьте QR для этой ссылки.","Збільште QR для цього посилання."]};if(notes[e.message])$('backStatus').textContent=notes[e.message][locales.indexOf(ECC_I18N.language)]}}
for(const id of ['backWarning','backFacebook','backYouTube','backInstagram'])$(id).addEventListener('input',drawBack);
$('backSvg').onclick=()=>{drawBack();if(lastBack)download('EmergencyCard_back.svg',lastBack,'image/svg+xml;charset=utf-8');};
$('backPng').onclick=async()=>{drawBack();const svg=lastBack;if(!svg)return;try{const blob=await window.ECC_APP.dpi600(await window.ECC_APP.pngFromSVG(svg,2022,1275,$('backBase').value==='1'));download('EmergencyCard_back_600dpi.png',blob,'image/png');}catch(e){msg('backStatus','backError');}};
// A4 exact-size sheet. Positioning uses mm. Duplicate SVG clip IDs are renamed per copy.
const root=$('ecc-print-root');function clearPrint(){$("paper-rule")?.remove();document.body.classList.remove('ecc-custom-print');root.replaceChildren();root.hidden=true;}
window.addEventListener('afterprint',clearPrint);
function goPrint(){root.hidden=false;document.body.classList.add('ecc-custom-print');window.print();}
function sheet(svg,back=false){if(!back&&$('text-overflow')&&!confirm($('text-overflow').textContent))return;if(!svg){msg('backStatus','noCard');return;}const w=parseFloat(svg.getAttribute('width')),h=parseFloat(svg.getAttribute('height')),copies=Number($('printCopies').value);const {pw,ph,gap,margin,cols,rows}=ECCPress.grid(w,h);if(!Number.isInteger(copies)||copies<1||copies>10||copies>cols*rows||!Number.isFinite(w*h)){msg('backStatus','tooMany');return;}
 if(![pw,ph,gap,margin].every(Number.isFinite)||cols<1||rows<1||!['paperWidth','paperHeight','marginMM','gutter','offsetX','offsetY'].every(id=>$(id).checkValidity())){msg('backStatus','tooMany');return}clearPrint();const paper=document.createElement('style');paper.id='paper-rule';paper.textContent='@media print{@page{size:'+pw+'mm '+ph+'mm;margin:0}body.ecc-custom-print #ecc-print-root{width:'+pw+'mm!important;height:'+ph+'mm!important}}';document.head.append(paper);const page=document.createElementNS(NS,'svg');page.setAttribute('width',pw+'mm');page.setAttribute('height',ph+'mm');page.setAttribute('viewBox','0 0 '+pw+' '+ph);for(let i=0;i<copies;i++){const [x,y]=ECCPress.position(i,w,h,cols,back);const c=svg.cloneNode(true);c.setAttribute('x',x);c.setAttribute('y',y);c.setAttribute('width',w);c.setAttribute('height',h);for(const el of c.querySelectorAll('[id]')){const old=el.id,newId='ecc-print-'+i+'-'+old;el.id=newId;for(const a of c.querySelectorAll('[clip-path],[fill],[stroke]'))for(const k of ['clip-path','fill','stroke'])if(a.getAttribute(k)==='url(#'+old+')')a.setAttribute(k,'url(#'+newId+')');}page.append(c);let marks='';for(const [a,b,sx,sy] of [[x,y,-1,-1],[x+w,y,1,-1],[x,y+h,-1,1],[x+w,y+h,1,1]])marks+=`M${a+sx*1} ${b}h${sx*1.5}M${a} ${b+sy*1}v${sy*1.5}`;const path=document.createElementNS(NS,'path');path.setAttribute('d',marks);path.setAttribute('stroke','#222');path.setAttribute('stroke-width','.18');path.setAttribute('fill','none');page.append(path);}root.append(page);goPrint();}
$('batchPrint').onclick=()=>{refresh();sheet($('card-preview').querySelector(':scope > svg'));};
$('backPrint').onclick=()=>{drawBack();if(lastBack)sheet($('backPreview').querySelector(':scope > svg'),true);};
$('sheetPrint').onclick=()=>{refresh();const s=$('payload').textContent;if(!s){msg('backStatus','noCard');return;}clearPrint();const wrap=document.createElement('div');wrap.className='ecc-sheet-text';const h=document.createElement('h1'),pre=document.createElement('pre');h.textContent=tr('sheetHeading');pre.textContent=s;wrap.append(h,pre);root.append(wrap);goPrint();};
function clearTools(){ECCPress.restore();ECCLayout.restore();refresh();loadTicket++;scanTicket++;$('projectFile').value='';$('scanFile').value='';for(const id of ['scanText','backWarning','backFacebook','backYouTube','backInstagram'])$(id).value='';for(const id of ['projectStatus','scanStatus'])$(id).textContent='';drawBack();}
$('clearBtn').addEventListener('click',clearTools);$('demoBtn').addEventListener('click',clearTools);
window.addEventListener('ecc:modechange',drawBack);
function localize(){for(const id of ['projectStatus','scanStatus'])if($(id).textContent&&$(id).dataset.message)$(id).textContent=tr($(id).dataset.message);for(const el of document.querySelectorAll('[data-l10n]'))el.textContent=tr(el.dataset.l10n);$('scanSupport').textContent=ECCOffline.support();drawBack();}
window.addEventListener('ecc:languagechange',localize);localize();initDecoder();
})();

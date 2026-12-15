'use strict';
window.Pro=(()=>{
const $=id=>document.getElementById(id),{section,el,input,button,status,save}=Studio
const locales=['hu','en','de','zh-CN','ru','uk'],languages=['Magyar','English','Deutsch','简体中文','Русский','Українська']
const tr=(s,l)=>s.split('|')[locales.indexOf(l)]||W(s)
function pick(p,id,label,options){
 const L=el(p,'label');el(L,'span','',label);const e=el(L,'select',id)
 options.forEach((v,i)=>{const a=el(e,'option','',v);a.value=i});return e
}
const box=section('safety',$('extra-panel'),'Adatvédelem és nyelvek|Privacy and languages|Datenschutz und Sprachen|隐私和语言|Приватность и языки|Приватність і мови')
const pub=input(box,'publicMode','checkbox','Nyilvános mód · csak álnév és ICE 1 az előlapon, QR-ban és NFC szövegben|Public · alias and ICE 1 only on front, QR and NFC text|Öffentlich · nur Alias und ICE 1 auf Vorderseite, QR und NFC-Text|公开模式 · 正面、二维码和 NFC 文本仅限别名及 ICE 1|Публичный · только псевдоним и ICE 1 спереди, в QR и тексте NFC|Публічний · лише псевдонім і ICE 1 спереду, у QR і тексті NFC')
const alias=input(box,'publicName','text','Nyilvános név|Public name|Öffentlicher Name|公开名称|Публичное имя|Публічне ім’я');Studio.extend();alias.maxLength=35;alias.autocomplete='off'
const note=el(box,'small','','A hátlapot, képeket és linkeket külön ellenőrizd. Az ECC fájl az összes adatot menti.|Check back, images and links separately. ECC saves all fields.|Rückseite, Bilder und Links separat prüfen. ECC speichert alle Felder.|请另查背面、图片和链接。ECC 保存所有字段。|Проверьте оборот, фото и ссылки отдельно. ECC хранит все поля.|Перевірте зворот, фото та посилання окремо. ECC зберігає всі поля.')
const core=['name','dob','taj','blood','allergy','country'],extra=ECC_EXT.schema.map(x=>x[0]),fields=core.concat(extra)
const field=k=>$(core.includes(k)?k:'ext-'+k),flag=(k,ch)=>$(ch+'-'+(core.includes(k)?'core-':'')+k)
const follow='A felület nyelve|Interface language|Oberflächensprache|界面语言|Язык интерфейса|Мова інтерфейсу'
const primary=pick(box,'paperLang','Előlap|Front|Vorderseite|正面|Лицевая сторона|Лицьовий бік',[follow,...languages])
const second=pick(box,'paperLang2','Második nyelv|Second language|Zweitsprache|第二语言|Второй язык|Друга мова',['—',...languages])
const code=pick(box,'payloadLang','QR / NFC',[follow,...languages])
const getLang=e=>locales[e.selectedIndex-1]||ECC_I18N.language
const header='VÉSZKÁRTYA|EMERGENCY CARD|NOTFALLKARTE|应急卡|ЭКСТРЕННАЯ КАРТА|ЕКСТРЕНА КАРТКА'
function label(k,l){return core.includes(k)?ECC_I18N.labels(l)[core.indexOf(k)]:ECC_EXT.schema.find(a=>a[0]===k)[2][locales.indexOf(l)]}
function rows(d,ch){
 const print=ch==='print',lang=getLang(print?primary:code),other=getLang(second),dual=print&&second.selectedIndex&&lang!==other
 const custom=print&&$('printCustom').checked,channel=print?'qr':ch
 return [tr(header,lang),...fields.flatMap(k=>{
 const f=flag(k,channel),ok=pub.checked?k==='name'||k==='ice1'&&f.checked:custom?$('print-'+k).checked:!f||f.checked
 if(!ok)return []
 const value=pub.checked&&k==='name'?alias.value.trim()||'ICE':core.includes(k)?d[k]:field(k).value.trim()
 if(!value)return []
 const a=label(k,lang),b=dual?label(k,other):a
 return [a+(a===b?'':' / '+b)+': '+value]
 })].join('\n')
}
function refresh(){alias.parentElement.hidden=!pub.checked;ECC_APP.render()}
box.oninput=refresh
function preset(keys){
 if(pub.checked&&!confirm(W("Kilépsz a nyilvános módból?|Leave public mode?|Öffentlichen Modus verlassen?|退出公开模式？|Выйти из публичного режима?|Вийти з публічного режиму?")))return;
 pub.checked=false
 for(const k of fields){for(const c of ['qr','nfc'])if(flag(k,c))flag(k,c).checked=keys.includes(k);$('print-'+k).checked=keys.includes(k)}
 $('printCustom').checked=true;$('printCustom').dispatchEvent(new Event('input',{bubbles:true}));refresh()
}
button(box,'normalMode','Normál|Normal|Normal|普通|Обычный|Звичайний',()=>preset(['name','dob','country','ice1','allergy','blood']))
button(box,'detailMode','Részletes · TAJ és biztosítás nélkül|Detailed · no TAJ or insurance|Details · ohne TAJ und Versicherung|详细 · 无 TAJ 和保险|Подробно · без TAJ и страховки|Докладно · без TAJ та страхування',()=>preset(fields.filter(k=>!['taj','insurance'].includes(k))))
const guide=section('travel',$('safety'),'Speciális kártyák és utazás|Special cards and travel|Sonderkarten und Reisen|专用卡与旅行|Специальные карты и поездки|Спеціальні картки й подорожі')
const types=[
['Motoros|Motorcyclist|Motorrad|摩托车|Мотоциклист|Мотоцикліст','vehicle insurance','Túratárs|Riding partner|Reisepartner|骑行伙伴|Попутчик|Супутник'],
['Kerékpáros|Cyclist|Fahrrad|骑行|Велосипедист|Велосипедист','vehicle ice2','Kerékpár|Bicycle|Fahrrad|自行车|Велосипед|Велосипед'],
['Gyermek|Child|Kind|儿童|Ребёнок|Дитина','ice2 allergy','Gondviselő|Guardian|Betreuung|监护人|Опекун|Опікун'],
['Idős személy|Senior|Senior|老人|Пожилой человек|Літня людина','meds ice2','Gondozó|Carer|Pflegeperson|照护者|Помощник|Помічник'],
['Kisállat|Pet|Haustier|宠物|Питомец|Улюбленець','ice2','Gazda / chip|Owner / chip|Halter / Chip|主人和芯片|Владелец / чип|Власник / чип'],
['Segítőkutya|Assistance dog|Assistenzhund|辅助犬|Собака-помощник|Собака-помічник','ice2','Feladat|Task|Aufgabe|任务|Задача|Завдання'],
['Mozgáskorlátozott|Mobility|Mobilität|行动辅助|Мобильность|Мобільність','implant','Segítség|Assistance|Hilfe|协助|Помощь|Допомога'],
['Hallássérült|Hearing|Hören|听力|Слух|Слух','languages','SMS / jelnyelv|SMS / sign language|SMS / Gebärden|短信 / 手语|SMS / жесты|SMS / жести'],
['Autizmus|Autism|Autismus|自闭症|Аутизм|Аутизм','languages','Kommunikáció|Communication|Kommunikation|沟通|Общение|Спілкування'],
['Gyógyszerlista|Medication|Medikamente|药物|Лекарства|Ліки','meds conditions updated','Gyakoriság|Frequency|Häufigkeit|频率|Частота|Частота'],
['Allergia|Allergies|Allergie|过敏|Аллергия|Алергія','allergy languages','Allergén|Allergen|Allergen|过敏原|Аллерген|Алерген'],
['Utazó|Travel|Reise|旅行|Поездка|Подорож','insurance languages ice2','Úti cél|Destination|Reiseziel|目的地|Цель|Мета'],
['Túrázó|Hiking|Wandern|徒步|Поход|Похід','ice2','Útvonal / visszaút|Route / return|Route / Rückkehr|路线 / 返回|Маршрут / возврат|Маршрут / повернення'],
['Autós|Driver|Auto|驾车|Водитель|Водій','vehicle insurance','Assistance|Assistance|Pannenhilfe|道路救援|Техпомощь|Техдопомога'],
['Munkahely|Work|Arbeit|工作|Работа|Робота','ice2','Munkahely|Workplace|Arbeitsort|单位|Место работы|Місце роботи'],
['Családi vészterv|Family plan|Familienplan|家庭计划|Семейный план|Сімейний план','ice2','Találkozási pont|Meeting point|Treffpunkt|集合点|Место встречи|Місце зустрічі']]
const kind=pick(guide,'specialType','Típus|Type|Typ|类型|Тип|Тип',types.map(t=>t[0]))
const detail=input(guide,'specialNote','text','Kiegészítés a megjegyzéshez|Append to notes|Notiz ergänzen|附加备注|Добавить к заметке|Додати до нотатки')
const hint=status(guide)
function suggest(){const [,keys,h]=types[kind.selectedIndex];detail.placeholder=W(h);hint.textContent=[W(h),...keys.split(' ').map(k=>label(k,ECC_I18N.language))].join(' · ')}
kind.onchange=suggest;suggest()
const full='Túl hosszú|Too long|Zu lang|过长|Слишком длинно|Задовго'
function append(k,v){const e=field(k),s=[e.value.trim(),v].filter(Boolean).join(', ');if(e.maxLength>0&&s.length>e.maxLength){alert(W(full));return false}e.value=s;e.dispatchEvent(new Event('input',{bubbles:true}));return true}
button(guide,'applySpecial','Mezők beállítása|Apply fields|Felder anwenden|应用字段|Применить поля|Застосувати поля',()=>{
 const [title,keys,h]=types[kind.selectedIndex]
 if(!append('notes',tr(title,getLang(primary))+(detail.value.trim()?' · '+tr(h,getLang(primary))+': '+detail.value.trim():'')))return
 detail.value='';preset(['name','country','ice1','notes',...keys.split(' ')])
})
const terms=['Földimogyoró|Peanut|Erdnuss|花生|Арахис|Арахіс','Tej|Milk|Milch|牛奶|Молоко|Молоко','Tojás|Egg|Ei|鸡蛋|Яйцо|Яйце','Hal|Fish|Fisch|鱼|Рыба|Риба','Szója|Soy|Soja|大豆|Соя|Соя','Búza|Wheat|Weizen|小麦|Пшеница|Пшениця','Szezám|Sesame|Sesam|芝麻|Кунжут|Кунжут','Penicillin|Penicillin|Penicillin|青霉素|Пенициллин|Пеніцилін','Latex|Latex|Latex|乳胶|Латекс|Латекс']
const term=pick(guide,'dictionary','Allergénszótár|Allergen glossary|Allergenliste|过敏原词典|Аллергены|Алергени',terms)
button(guide,'translateTerm','Fordítás ellenőrzése és hozzáadása|Review and append translation|Übersetzung prüfen und einfügen|审核并添加翻译|Проверить и добавить перевод|Перевірити й додати переклад',()=>{
 const s=[...new Set([getLang(primary),second.selectedIndex?getLang(second):getLang(code)].map(l=>tr(terms[term.selectedIndex],l)))].join(' / ')
 if(confirm(label('allergy',ECC_I18N.language)+' + '+s+'?'))append('allergy',s)
})

const proof=section('proof',$('status'),'Nyomtatási próba és adatnézet|Print check and disclosure|Drucktest und Daten|打印测试与数据|Проверка печати и данных|Перевірка друку та даних')
const auto=input(proof,'autoTest','checkbox','Ellenőrzés export előtt|Check before export|Vor Export prüfen|导出前检查|Проверять при экспорте|Перевіряти перед експортом')
const result=status(proof),visible=el(proof,'pre','actualContent')
const fail='Ellenőrzés szükséges|Review required|Prüfung erforderlich|需要检查|Нужна проверка|Потрібна перевірка'
const tests=['300 dpi','150 dpi','↔ 1 px','B/W']
const readable='Visszaolvasva|Decoded|Gelesen|已读取|Прочитано|Прочитано'
let revision=0
function invalidate(){revision++;result.textContent=visible.textContent=''}
function report(){
 const text=id=>Array.from($(id).querySelectorAll('svg text')).filter(e=>!e.closest('[data-brand]')).map(e=>e.textContent).join(' · ')
 visible.textContent=W('Előlap|Front|Vorderseite|正面|Лицевая сторона|Лицьовий бік')+'\n'+text('card-preview')+'\n\nQR\n'+$('payload').textContent+'\n\nNFC\n'+$('nfc-preview').textContent+'\n\n'+W('Hátlap|Back|Rückseite|背面|Оборот|Зворот')+'\n'+text('backPreview')+'\n'+['backFacebook','backYouTube','backInstagram'].map(k=>$(k).value).filter(Boolean).join('\n')
}
function collisions(){
 const s=$('card-preview').firstElementChild,qr=s?.querySelector('svg[viewBox="0 0 100 100"]')
 if(!qr)return false
 const r=qr.getBoundingClientRect()
 return [...s.querySelectorAll('text,[data-brand]')].some(e=>{
 if(qr.contains(e))return false
 const a=e.getBoundingClientRect()
 return Math.min(a.right,r.right)-Math.max(a.left,r.left)>1&&Math.min(a.bottom,r.bottom)-Math.max(a.top,r.top)>1
 })
}
async function scan(s){
 const w=Math.round(s.mmw*300/25.4),h=Math.round(s.mmh*300/25.4)
 if(w*h>6000000)throw Error()
 const im=await createImageBitmap(await ECC_APP.pngFromSVG(s.svg,w,h)),ok=[]
 let contrast=0,margin=false
 try{for(let i=0;i<4;i++){
 const c=document.createElement('canvas');c.width=i===1?w/2:w;c.height=i===1?h/2:h
 const g=c.getContext('2d');g.fillStyle='white';g.fillRect(0,0,c.width,c.height)
 if(i===2)g.filter='blur(1px)'
 g.drawImage(im,0,0,c.width,c.height)
 const {data}=g.getImageData(0,0,c.width,c.height)
 if(i===3)for(let j=0;j<data.length;j+=4)data[j]=data[j+1]=data[j+2]=(data[j]*.299+data[j+1]*.587+data[j+2]*.114>145?255:0)
 const r=jsQR(data,c.width,c.height,{inversionAttempts:'dontInvert'})
 if(!i&&r){margin=marginCheck(r,data,w,h);
 const {topLeftCorner:a,bottomRightCorner:b}=r.location
 const bins=new Uint32Array(256);let count=0
 for(let y=Math.max(0,Math.floor(a.y));y<Math.min(h,b.y);y+=2)for(let x=Math.max(0,Math.floor(a.x));x<Math.min(w,b.x);x+=2){const j=4*(w*y+x);bins[Math.round(.299*data[j]+.587*data[j+1]+.114*data[j+2])]++;count++}
 const pct=f=>{let n=0;return bins.findIndex(x=>(n+=x)>=f*count)}
 contrast=Math.round((pct(.9)-pct(.1))*100/255)
 }
 ok.push(r?.data===s.text)
 }}finally{im.close()}
 return {ok,contrast,margin}
}
async function check(s,ask=false){
 if(!s)return false
 const rev=revision,hit=collisions()
 proof.parentElement.open=true;report();result.textContent='…'
 try{
 const {ok,contrast,margin}=await scan(s)
 if(rev!==revision)return false
 const warning=!margin||hit||!ok.every(Boolean)||contrast<55||!!$('text-overflow')
 result.textContent=(warning?(ok[0]?'🟡 ':'🔴 ')+W(fail):'🟢 '+W(readable))+' · '+tests.map((t,i)=>t+(ok[i]?' ✓':' ×')).join(' · ')+' · ΔY '+contrast+'% · 4M '+(margin?'✓':'⚠')+(hit?' · '+W('Átfedés|Overlap|Überlappung|重叠|Перекрытие|Перекриття'):'')
 return !ask||!warning||confirm(result.textContent+'\n'+W('Folytatod?|Continue?|Weiter?|继续？|Продолжить?|Продовжити?'))
 }catch{result.textContent=W(fail);return false}
}
button(proof,'testQR','Előlap vizsgálata|Test front|Vorderseite prüfen|检查正面|Проверить лицевую сторону|Перевірити лицьовий бік',()=>{if(ECC_APP.render())check(ECC_APP.current())})
button(proof,'safeQR','Normál QR visszaállítása|Reset to standard QR|Standard-QR|恢复标准码|Обычный QR|Звичайний QR',()=>{$('code-kind').value='square';$('code-dot').value='block';$('frontQrInk').value='#000000';$('frontGuard').value='1';$('frontPaper').value='#ffffff';$('frontTransparency').value='0';ECCLayout.sync();$('logoClear').click();ECC_APP.render()})
el(proof,'small','','A digitális próba normál QR-hoz készült. Nyomtass próbát is.|Digital test for standard QR. Test the print too.|Digitaltest für Standard-QR. Auch Ausdruck testen.|仅测试标准二维码。请另测打印件。|Цифровой тест обычного QR. Проверьте печать.|Цифровий тест звичайного QR. Перевірте друк.')
const tools=section('portable',$('family'),'Emlékeztető és telefon|Reminder and phone|Erinnerung und Telefon|提醒与手机|Напоминание и телефон|Нагадування й телефон')
const months=pick(tools,'reviewMonths','Felülvizsgálat (hó)|Review (months)|Prüfung (Monate)|复查（月）|Проверка (мес.)|Перевірка (міс.)',['6','12'])
const expiry=status(tools)
function due(){
 const v=field('updated').value.trim(),d=v?new Date(v+'T12:00:00Z'):new Date()
 if(!Number.isFinite(+d)||v&&d.toISOString().slice(0,10)!==v){expiry.textContent='⚠ YYYY-MM-DD';return}
 const day=d.getUTCDate();d.setUTCDate(1);d.setUTCMonth(d.getUTCMonth()+(months.selectedIndex?12:6));d.setUTCDate(Math.min(day,new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate()))
 const date=d.toISOString().slice(0,10);expiry.textContent=(+d<Date.now()?'⚠ ':'')+date;return date.replaceAll('-','')
}
months.onchange=due;field('updated').addEventListener('input',due);due()
button(tools,'remind','Naptárfájl|Calendar file|Kalenderdatei|日历文件|Календарь|Календар',()=>{
 const date=due();if(!date)return
 save('ECC.ics',new Blob([['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//ECC//Offline//EN','BEGIN:VEVENT','UID:'+crypto.randomUUID()+'@ecc.local','DTSTAMP:'+new Date().toISOString().replace(/[-:]|\.\d{3}/g,''),'DTSTART;VALUE=DATE:'+date,'SUMMARY:ECC · '+W('Adatellenőrzés|Review details|Daten prüfen|核对信息|Проверить данные|Перевірити дані'),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:ECC','TRIGGER:-PT12H','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n')],{type:'text/calendar'}))
})
const size=pick(tools,'screenSize','Kijelző|Display|Bildschirm|屏幕|Экран|Екран',['Android 1080×2400','iPhone 1179×2556','iPhone 1290×2796','1080×1920'])
const light=input(tools,'lightPaper','checkbox','Világos háttér|Light background|Heller Hintergrund|浅色背景|Светлый фон|Світле тло')
el(tools,'small','','iPhone · Egészség → Orvosi azonosító. Android · Beállítások → Biztonság és vészhelyzet. A háttérképen csak ICE 1 jelenik meg.|iPhone · Health → Medical ID. Android · Settings → Safety & emergency. Wallpaper shows ICE 1 only.|iPhone · Health → Notfallpass. Android · Einstellungen → Sicherheit und Notfälle. Nur ICE 1.|iPhone 健康 → 医疗急救卡。安卓 设置 → 安全与紧急情况。仅显示 ICE 1。|iPhone · Здоровье → Медкарта. Android · Настройки → Безопасность. Только ICE 1.|iPhone · Здоров’я → Медична картка. Android · Налаштування → Безпека. Лише ICE 1.')
async function wallpaper(){
 const v=field('ice1').value.trim();if(!v||!confirm('ICE 1 · '+v+'?'))return
 const c=document.createElement('canvas'),[w,h]=[[1080,2400],[1179,2556],[1290,2796],[1080,1920]][size.selectedIndex];c.width=w;c.height=h
 const g=c.getContext('2d');g.fillStyle=light.checked?'#f4f6fb':'#101822';g.fillRect(0,0,w,h);g.textAlign='center';g.fillStyle=light.checked?'#973e00':'#ffce60';g.font='bold 80px Arial';g.fillText('ICE  /  SOS',w/2,h*.45);g.fillStyle=light.checked?'#101822':'white';g.font='bold 60px Arial'
 const parts=v.match(/.{1,24}(?:\s|$)|.{1,24}/gu)||[v];parts.forEach((s,i)=>g.fillText(s,w/2,h*.51+i*85,w*.9))
 return new Promise(ok=>c.toBlob(ok))
}
button(tools,'iceWallpaper','ICE háttérkép|ICE wallpaper|ICE Hintergrund|ICE 壁纸|Обои ICE|Шпалери ICE',async()=>{const blob=await wallpaper();if(blob)save('ICE.png',blob)})

const group=section('bulk',$('portable'),'CSV és nyomtatás|CSV and print|CSV und Druck|CSV 和打印|CSV и печать|CSV і друк')
const csv=input(group,'csvPeople','file','CSV · UTF-8 · 1–30');csv.accept='.csv'
const log=status(group)
button(group,'templateCSV','CSV minta|CSV template|CSV Vorlage|CSV 模板|Пример CSV|Зразок CSV',()=>save('ECC.csv',new Blob(['\ufeff'+fields.join(';')+'\r\nMinta Elek;1990-01-01;;;;HU;ICE DEMO\r\n'],{type:'text/csv'})))
function parse(s){
 if(s.length>150000)throw Error()
 const a=[],delimiter=s.split(/\r?\n/)[0].includes(';')?';':','
 for(const line of s.replace(/^\uFEFF/,'').split(/\r?\n/).filter(v=>v.trim())){
 let row=[],v='',quoted=false
 for(let i=0;i<line.length;i++){
 const c=line[i]
 if(c==='"'){if(quoted&&line[i+1]==='"'){v+='"';i++}else quoted=!quoted}
 else if(c===delimiter&&!quoted){row.push(v.trim());v=''}else v+=c
 }
 if(quoted)throw Error()
 row.push(v.trim());a.push(row)
 }
 const titles=a.shift()
 if(!titles||!['name','country','dob'].every(k=>titles.includes(k))||new Set(titles).size!==titles.length||titles.some(k=>!fields.includes(k)))throw Error()
 const people=a.map((r,i)=>{
 if(r.length>titles.length)throw Error(i+2)
 const p=Studio.blank()
 titles.forEach((k,j)=>{p[field(k).id]=r[j]||''})
 if(ECC_APP.validate(p))throw Error(i+2)
 return p
 })
 const f={active:0,people};Studio.validate(f);return f
}
csv.onchange=async()=>{
 try{const file=csv.files[0];if(!file||file.size>150000)throw Error()
 const f=parse(await file.text())
 if(confirm(W('Profilok cseréje? Előbb ments!|Replace profiles? Save first!|Profile ersetzen? Vorher speichern!|替换资料？请先保存！|Заменить профили? Сохраните данные!|Замінити профілі? Збережіть дані!')+' × '+f.people.length)){
 Studio.restore(f);log.textContent='✓ '+f.people.length
 }}catch(e){log.textContent='⚠ CSV '+(/^\d+$/.test(e.message)?e.message:'')}finally{csv.value=''}
}
async function batch(){
 const f=Studio.data(),pages=[]
 if($('format').value!=='card'||!confirm('PDF · '+f.people.length+'?'))return
 try{
 for(let i=0;i<f.people.length;i++){
 Studio.select(i)
 if(!ECC_APP.render()||$('text-overflow')||collisions())throw Error(i+1)
 pages.push(ECC_APP.current())
 }
 }finally{Studio.select(f.active)}
 const {cols,rows}=ECCPress.grid(85.6,53.98)
 if(cols<1||rows<1)throw Error()
 if(auto.checked)for(let i=0;i<pages.length;i++){
 const check=await scan(pages[i]);if(!check.ok.every(Boolean))throw Error(i+1)
 }
 save('ECC-family.pdf',await ECCPress.pdf(pages.map(p=>p.svg),85.6,53.98,1,cols))
}
button(group,'peoplePdf','Profilonként egy előlap · PDF|One front per profile · PDF|Eine Vorderseite pro Profil · PDF|每人一页 PDF|По странице на профиль · PDF|Сторінка на профіль · PDF',async()=>{log.textContent='…';try{await batch();log.textContent=''}catch(e){log.textContent=W(fail)+' '+e.message}})
button(group,'calibrate','Kétoldalas próbalap|Duplex test sheet|Duplex-Test|双面测试|Пробный лист|Пробний аркуш',async()=>{
 const test='<svg xmlns="http://www.w3.org/2000/svg" width="85.6mm" height="53.98mm" viewBox="0 0 856 539.8"><rect x="2" y="2" width="852" height="535.8" fill="white" stroke="black" stroke-width="2"/><path d="M428 20V520M20 270H836M178 360v20h500v-20" stroke="black" stroke-width="2" fill="none"/><text x="220" y="350" font-size="24">50 mm</text></svg>'
 const {cols,rows}=ECCPress.grid(85.6,53.98);if(cols<1||rows<1){log.textContent=W(fail);return}
 save('ECC-50mm.pdf',await ECCPress.pdf([test,test],85.6,53.98,1,cols))
})

async function zip(files){
 const locals=[],index=[],enc=new TextEncoder()
 let offset=0,bytes=0
 function head(n,values){const u=new Uint8Array(n),v=new DataView(u.buffer);for(const [pos,val,len] of values)v[len===2?'setUint16':'setUint32'](pos,val,true);return u}
 for(const [name,blob] of Object.entries(files)){
 const b=new Uint8Array(await blob.arrayBuffer()),k=enc.encode(name)
 let crc=-1
 for(const x of b){crc^=x;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}
 const a=head(30,[[0,0x04034b50],[4,20,2],[12,33,2],[14,~crc],[18,b.length],[22,b.length],[26,k.length,2]])
 const d=head(46,[[0,0x02014b50],[4,20,2],[42,offset]]);d.set(a.subarray(4),6)
 locals.push(a,k,b);index.push(d,k);offset+=30+k.length+b.length;bytes+=46+k.length
 }
 const n=index.length/2
 return new Blob([...locals,...index,head(22,[[0,0x06054b50],[8,n,2],[10,n,2],[12,bytes],[16,offset]])],{type:'application/zip'})
}
button(tools,'travelPack','Kártya + matrica + ICE háttér · ZIP|Card + sticker + ICE screen · ZIP|Karte + Aufkleber + ICE · ZIP|卡片 + 贴纸 + ICE · ZIP|Карточка + наклейка + ICE · ZIP|Картка + наліпка + ICE · ZIP',async()=>{
 if(!ECC_APP.render()||$('format').value!=='card'){alert(W(fail));return}
 const s=ECC_APP.current()
 if(!confirm('QR + PNG\n'+s.text)||!await Pro.before(s))return
 const wall=await wallpaper();if(!wall)return
 const files={'ICE.png':wall,'card.png':await ECC_APP.dpi600(await ECC_APP.pngFromSVG(s.svg,2022,1275))}
 const q='<svg xmlns="http://www.w3.org/2000/svg" width="40mm" height="40mm" viewBox="0 0 100 100">'+ECC_CODES.svg(s.q,0,0,100)+'</svg>'
 files['QR-40mm.svg']=new Blob([q]);save('ECC.zip',await zip(files))
})
function marginCheck(r,data,w,h){
 const {topLeftCorner:a,topRightCorner:b,bottomLeftCorner:c}=r.location
 const n=17+r.version*4
 for(let side=0;side<4;side++)for(let j=0;j<n;j++)for(let k=.5;k<4;k++){
 const u=(side<2?j+.5:side===2?-k:n+k)/n,v=(side>=2?j+.5:side===0?-k:n+k)/n
 const x=Math.floor(a.x+u*(b.x-a.x)+v*(c.x-a.x)),y=Math.floor(a.y+u*(b.y-a.y)+v*(c.y-a.y))
 if(x<0||x>=w||y<0||y>=h)return false
 const i=(y*w+x)*4;if(data[i]+data[i+1]+data[i+2]<600)return false
 }
 return true
}

const bleed=button(group,'bleedPdf','Előlap · 3 mm tükrözött kifutó|Front · 3 mm mirrored bleed|Vorderseite · 3 mm Spiegelbeschnitt|正面 · 3 mm 镜像出血|Лицевая сторона · 3 мм зеркальный вылет|Лицьовий бік · 3 мм дзеркальний виліт',async()=>{
 try{
 if(!ECC_APP.render()||$('format').value!=='card')throw Error()
 const s=ECC_APP.current()
 if(!await Pro.before(s))return
 const image=await createImageBitmap(await ECC_APP.pngFromSVG(s.svg,2022,1275))
 const c=document.createElement('canvas'),g=c.getContext('2d')
 c.width=2164;c.height=1417
 for(const x of [-1,0,1])for(const y of [-1,0,1]){
 g.setTransform(x?-1:1,0,0,y?-1:1,71+(x>0?4044:0),71+(y>0?2550:0));g.drawImage(image,0,0)}
 image.close()
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="91.6mm" height="59.98mm" viewBox="0 0 916 599.8"><image width="916" height="599.8" href="'+c.toDataURL()+'"/></svg>'
 const {cols,rows}=ECCPress.grid(91.6,59.98);if(!cols||!rows)throw Error()
 save('ECC-3mm.pdf',await ECCPress.pdf([svg],91.6,59.98,1,cols,3))
 }catch{log.textContent=W(fail)}
})
const nfc=status($('nfc-panel'));let pending
function stop(){pending?.abort();pending=null;nfc.textContent=''}
async function verify(records){
 stop();if(!records?.length||!window.NDEFReader){nfc.textContent=W(fail);return}
 const task=pending=new AbortController(),reader=new NDEFReader()
 nfc.textContent=W('Érintsd újra a címkét|Tap the tag again|Tag erneut berühren|再次触碰标签|Повторно приложите метку|Прикладіть мітку знову')
 function finish(ok){if(pending!==task)return;stop();nfc.textContent=ok?'✓ NFC · '+W(readable):'⚠ NFC · '+W(fail)}
 reader.onreading=e=>{try{const a=e.message.records;finish(a.length===records.length&&a.every((r,i)=>r.recordType===records[i].recordType&&new TextDecoder(r.encoding||'utf-8',{fatal:true}).decode(r.data)===records[i].data))}catch{finish(false)}}
 reader.onreadingerror=()=>finish(false)
 const timer=setTimeout(()=>finish(false),30000);task.signal.onabort=()=>clearTimeout(timer)
 try{await reader.scan({signal:task.signal})}catch{finish(false)}
}
button($('nfc-panel'),'verifyTag','NFC összevetése|Compare NFC|NFC vergleichen|比对 NFC|Сравнить NFC|Порівняти NFC',()=>verify(ECC_EXT.nfcRecords()?.map(r=>({recordType:r.type,data:r.text??r.uri}))))
button($('nfc-panel'),'cancelVerify','Leállítás|Stop|Stopp|停止|Стоп|Стоп',stop)
const settings=[primary,second,code,auto,months,size,light]
function data(){return settings.map(e=>e.type==='checkbox'?e.checked:e.selectedIndex)}
function restore(v){settings.forEach((e,i)=>{if(e.type==='checkbox')e.checked=v?.[i]===true;else e.selectedIndex=Number.isInteger(v?.[i])&&e.options[v[i]]?v[i]:0});stop();due();invalidate()}
function sync(){stop();alias.parentElement.hidden=!pub.checked;detail.value='';due();invalidate()}
for(const id of ['demoBtn','clearBtn'])$(id).addEventListener('click',()=>{pub.checked=false;alias.value='';restore();sync();refresh()})
window.addEventListener('ecc:modechange',stop);window.addEventListener('ecc:languagechange',()=>{suggest();sync()})
document.addEventListener('input',()=>{invalidate();stop()},true)
sync();Studio.local()
return {rows,header:()=>tr(header,getLang(primary)),data,restore,sync,verify,invalidate,check,parse,before:s=>auto.checked?check(s,true):true}
})();


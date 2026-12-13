'use strict';
window.ECCOffline=(()=>{
const $=id=>document.getElementById(id),strings=[],enc=new TextEncoder(),dec=new TextDecoder('utf-8',{fatal:true});
function control(parent,tag,id,words){
 const e=document.createElement(tag);if(id)e.id=id;if(tag==='button'){e.type='button';e.className='outline'}
 if(words){strings.push([e,words]);e.textContent=W(words)}
 parent.append(e);return e
}
function field(parent,id,type,words){
 const label=control(parent,'label');control(label,'span','',words);const e=control(label,'input',id);e.type=type;return e
}
function section(id,after){
 const e=document.createElement('div');e.id=id;e.className='extension offline-tools';after.after(e);return e
}
const sec=section('secure',$('projectSave').parentElement);
const lock=field(sec,'encryptProject','checkbox','Jelszavas mentés|Password protection|Passwortschutz|密码保护|Защита паролем|Захист паролем');
const pass=field(sec,'projectKey','password','Jelszó mentéshez vagy megnyitáshoz · legalább 10 karakter|Password to save or open · 10+ characters|Passwort zum Speichern oder Öffnen · ab 10 Zeichen|保存或打开密码 · 至少 10 个字符|Пароль для сохранения или открытия · от 10 символов|Пароль для збереження або відкриття · від 10 символів');
pass.autocomplete='off';pass.maxLength=256
control(sec,'small','','A jelszó nem állítható vissza. A védelem csak az .ecc fájlra vonatkozik.|Passwords cannot be recovered. Only the .ecc file is protected.|Passwort nicht wiederherstellbar. Nur die .ecc-Datei ist geschützt.|密码无法找回。仅保护 .ecc 文件。|Пароль нельзя восстановить. Защищён только файл .ecc.|Пароль неможливо відновити. Захищено лише файл .ecc.')
const b64=data=>{const b=new Uint8Array(data);let s='';for(let i=0;i<b.length;i+=16384)s+=String.fromCharCode(...b.subarray(i,i+16384));return btoa(s)}
const raw=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0))
async function key(salt){
 if(pass.value.length<10||!crypto.subtle)throw Error('key')
 const k=await crypto.subtle.importKey('raw',enc.encode(pass.value),'PBKDF2',false,['deriveKey'])
 return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:600000,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
}
const schema='ecc-locked/v1'
async function seal(data){
 if(!lock.checked&&!pass.value)return data
 const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12))
 const cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv},await key(salt),enc.encode(data))
 lock.checked=true
 return JSON.stringify({schema,salt:b64(salt),iv:b64(iv),cipher:b64(cipher)})
}
async function open(p){
 if(p.schema!==schema)return p
 const salt=raw(p.salt),iv=raw(p.iv)
 if(salt.length!==16||iv.length!==12)throw Error('key')
 const data=await crypto.subtle.decrypt({name:'AES-GCM',iv},await key(salt),raw(p.cipher))
 lock.checked=true
 return JSON.parse(dec.decode(data))
}
lock.onchange=()=>{if(!lock.checked)pass.value=''}
pass.oninput=()=>{if(pass.value)lock.checked=true}
const error=()=>W('Ellenőrizd a jelszót és a fájlt. A titkosításhoz Web Crypto szükséges.|Check password and file. Encryption requires Web Crypto.|Passwort und Datei prüfen. Web Crypto erforderlich.|请检查密码和文件。加密需要 Web Crypto。|Проверьте пароль и файл. Требуется Web Crypto.|Перевірте пароль і файл. Потрібен Web Crypto.')
const preview=section('importPreview',$('scanImport').parentElement);preview.hidden=true
function cancel(){preview.replaceChildren();preview.hidden=true}
$('scanText').addEventListener('input',cancel)
function review(data,apply){
 cancel();preview.hidden=false
 control(preview,'strong','','Csak a kijelölt mezők frissülnek|Only selected fields will change|Nur ausgewählte Felder ändern|只更新选中字段|Изменятся только выбранные поля|Зміняться лише вибрані поля')
 const rows=Object.entries(data).map(([id,value])=>{
 const input=$('ext-'+id)||$(id),label=control(preview,'label'),cb=control(label,'input');cb.type='checkbox';cb.checked=true;
 const name=$(id+'-label')?.textContent||input.closest('label')?.firstChild?.textContent||id
 control(label,'span').textContent=name.trim()+' · '+(input.value||'—')+' → '+value
 return {id,value,cb}
 })
 control(preview,'button','applyImport','Kijelöltek átvétele|Apply selection|Auswahl übernehmen|应用所选|Применить|Застосувати').onclick=()=>{
 const chosen=rows.filter(r=>r.cb.checked);if(!chosen.length)return
 apply(chosen);cancel()
 }
 control(preview,'button','cancelImport','Mégse|Cancel|Abbrechen|取消|Отмена|Скасувати').onclick=cancel
}
async function decode(im){
 const c=document.createElement('canvas'),s=Math.min(1,2700/Math.max(im.width,im.height));c.width=Math.round(im.width*s);c.height=Math.round(im.height*s)
 const g=c.getContext('2d',{willReadFrequently:true});g.fillStyle='white';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height)
 const result=[]
 for(let i=0;i<2;i++){
 const q=jsQR(g.getImageData(0,0,c.width,c.height).data,c.width,c.height)
 if(!q)break
 result.push({rawValue:q.data})
 const loc=q.location;g.beginPath();for(const k of ['topLeftCorner','topRightCorner','bottomRightCorner','bottomLeftCorner'])g.lineTo(loc[k].x,loc[k].y);g.closePath();g.fill()
 }
 return result
}
const support=()=>W('Helyi QR-képbeolvasás · JPG, PNG, WebP|Offline QR image reader · JPG, PNG, WebP|Lokaler QR-Leser · JPG, PNG, WebP|本地二维码识别 · JPG、PNG、WebP|Локальное чтение QR · JPG, PNG, WebP|Локальне читання QR · JPG, PNG, WebP')
const nfc=section('readTools',$('scanText').closest('label')||$('scanText'))
const file=field(nfc,'readNdef','file','NDEF szöveg betöltése|Read NDEF text|NDEF-Text laden|读取 NDEF 文本|Прочитать текст NDEF|Прочитати текст NDEF')
file.accept='.bin,.ndef'
const read=control(nfc,'button','readNfc','NFC beolvasása|Scan NFC|NFC lesen|读取 NFC|Читать NFC|Читати NFC')
const stop=control(nfc,'button','stopNfc','Leállítás|Stop|Stopp|停止|Остановить|Зупинити')
const note=control(nfc,'small');stop.hidden=true
let scan=null
function finish(){scan?.abort();scan=null;stop.hidden=true;read.disabled=!window.NDEFReader}
function ready(){finish();note.textContent=read.disabled?W('Itt csak NDEF-fájl olvasható.|Only NDEF file import is available here.|Hier nur NDEF-Dateiimport.|仅支持导入 NDEF 文件。|Доступен только файл NDEF.|Доступний лише файл NDEF.'):''}
function failure(){finish();note.textContent=W('Nem olvasható egyértelmű NDEF szöveg.|Cannot read a single NDEF text.|Kein eindeutiger NDEF-Text.|无法读取单条 NDEF 文本。|Не удалось прочитать текст NDEF.|Не вдалося прочитати текст NDEF.')}
function use(text){if(!text||text.length>12000)throw Error();cancel();$('scanText').value=text;$('scanStatus').textContent='';ready()}
function parseNdef(buf){
 const a=new Uint8Array(buf),d=new DataView(buf);let p=0,txt=null,last=false
 while(p<a.length&&!last){
 const pos=p,f=a[p++],t=a[p++];if(!!(f&128)!==(pos===0)||f&32||(f&7)!==1||t!==1)throw Error()
 last=!!(f&64)
 const len=f&16?a[p++]:d.getUint32(p);if(!(f&16))p+=4
 const id=f&8?a[p++]:0,type=a[p++];p+=id
 if(!len||p+len>a.length)throw Error()
 if(type===84){
 if(txt!==null)throw Error()
 const flags=a[p],start=p+1+(flags&63);if(start>=p+len)throw Error()
 txt=new TextDecoder(flags&128?'utf-16':'utf-8',{fatal:true}).decode(a.subarray(start,p+len))
 }else if(type!==85)throw Error()
 p+=len
 }
 if(!last||p!==a.length||!txt)throw Error()
 return txt
}
file.onchange=async()=>{const f=file.files[0];if(!f)return;try{if(f.size>65536)throw Error();use(parseNdef(await f.arrayBuffer()))}catch{failure()}finally{file.value=''}}
stop.onclick=ready;read.onclick=async()=>{
 ready();const task=scan=new AbortController();stop.hidden=false;read.disabled=true
 try{const r=new NDEFReader();r.onreading=e=>{if(scan!==task)return;try{const rows=e.message.records.filter(v=>v.recordType==='text');if(rows.length!==1)throw Error();use(new TextDecoder(rows[0].encoding||'utf-8',{fatal:true}).decode(rows[0].data))}catch{failure()}}
 r.onreadingerror=()=>{if(scan===task)failure()};await r.scan({signal:task.signal});setTimeout(()=>{if(scan===task)ready()},30000)
 }catch{if(scan===task)failure()}
}
$('projectFile').addEventListener('change',()=>{cancel();ready()});for(const btn of document.querySelectorAll('#levels button,#write-tag'))btn.addEventListener('click',ready,true)
window.addEventListener('pagehide',finish)
for(const id of ['clearBtn','demoBtn'])$(id).addEventListener('click',()=>{pass.value='';lock.checked=false;cancel();ready()})
window.addEventListener('ecc:languagechange',()=>{for(const [e,w] of strings)e.textContent=W(w);cancel();ready()})
ready()
return {review,cancel,open,seal,error,support,decode,parseNdef}
})();

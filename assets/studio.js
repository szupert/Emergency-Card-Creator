'use strict';
window.Studio=(()=>{
const $=id=>document.getElementById(id),words=[]
function el(parent,tag,id,label){const e=document.createElement(tag);if(id)e.id=id;if(label){words.push([e,label]);e.textContent=W(label)}if(tag==='button'){e.type='button';e.className='outline'}parent.append(e);return e}
function section(id,after,label){const d=document.createElement('details');d.id=id;d.className='studio';after.after(d);el(d,'summary','',label);return el(d,'div')}
function input(parent,id,type,label){const box=el(parent,'label');el(box,'span','',label);const e=el(box,'input',id);e.type=type;e.autocomplete='off';return e}
function button(p,id,label,fn){const b=el(p,'button',id,label);b.onclick=fn;return b}
function save(name,blob){const a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(blob);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
function status(p){const e=el(p,'small');e.setAttribute('role','status');return e}
const family=section('family',$('local-tools').querySelector('h2'),'Családi profilok|Family profiles|Familienprofile|家庭成员|Семейные профили|Сімейні профілі')
el(family,'small','','Közös látvány, külön adatok. Több profil mentéséhez adj meg jelszót. A teljes törlés minden profilt érint.|Shared design, separate data. Saving several profiles requires a password. Clear all removes every profile.|Gemeinsames Design, eigene Daten. Mehrere Profile nur mit Passwort speichern. Alles löschen entfernt alle Profile.|共享设计，资料独立。多成员保存需密码。清空将删除所有成员。|Общий дизайн, отдельные данные. Для нескольких профилей нужен пароль. Очистка удаляет все профили.|Спільний дизайн, окремі дані. Для кількох профілів потрібен пароль. Очищення видаляє всі профілі.')
const menu=el(family,'select','profiles'),main=['name','dob','taj','blood','allergy','country'],extra=['ice1','ice2','conditions','meds','implant','languages','insurance','vehicle','notes','updated']
const optional=['taj','blood','allergy',...extra],flags=['qr','nfc'].flatMap(ch=>optional.map(k=>ch+'-'+(main.includes(k)?'core-':'')+k))
const print=section('printedFields',$('extra-panel'),'Adatok a nyomaton|Printed fields|Druckfelder|打印字段|Поля печати|Поля друку')
const custom=input(print,'printCustom','checkbox','A QR-tól eltérő mezők nyomtatása|Choose printed fields independently|Druckfelder separat wählen|独立选择打印字段|Выбрать поля печати отдельно|Окремі поля друку')
const grid=el(print,'div','printGrid')
const all=[...main,...extra]
for(const id of all){const cb=input(grid,'print-'+id,'checkbox');cb.checked=main.includes(id)}
function sync(){grid.hidden=!custom.checked;for(const [i,id] of all.entries())$('print-'+id).previousSibling.textContent=i<6?ECC_I18N.messages.payloadLabels[i]:$(id+'-label').textContent}
function printed(d,fallback){if(window.Pro)return Pro.rows(d,'print');if(!custom.checked)return fallback
return [W.header(),...all.flatMap(id=>{const cb=$('print-'+id),v=(main.includes(id)?d[id]:$('ext-'+id).value).trim();return cb.checked&&v?[cb.previousSibling.textContent+': '+v]:[]})].join('\n')}
print.oninput=()=>{sync();ECC_APP.render()}
const keys=[...main,...extra.map(k=>'ext-'+k),...flags,'nfc-url','backWarning','backFacebook','backYouTube','backInstagram','backDetail','backExtra','backThird','backLabel0','backLabel1','backLabel2','printCustom',...all.map(k=>'print-'+k)]
const snapshot=()=>Object.fromEntries(keys.map(k=>[k,$(k).type==='checkbox'?$(k).checked:$(k).value]))
const defaults=snapshot()
function extend(){keys.push('publicMode','publicName');defaults.publicMode=false;defaults.publicName='';for(const p of people){p.publicMode=false;p.publicName=''}}
let active=0,people=[{...defaults}]
function list(){menu.replaceChildren(...people.map((p,i)=>new Option((i+1)+' · '+(i===active?$('name').value:p.name||'').trim()||'—',i)));menu.value=String(active)}
function install(i){
 report.textContent=vnote.textContent='';$('linearValue').value='';$('linearValue').dispatchEvent(new Event('input'))
 active=i
 for(const [k,v] of Object.entries(people[i])){const e=$(k);if(e.type==='checkbox')e.checked=v;else e.value=v}
 $('scanText').value='';$('scanStatus').textContent='';ECCOffline.cancel();$('stop-tag').click();$('stopNfc').click()
 $('allergy').dispatchEvent(new Event('input',{bubbles:true}));$('qr-ice1').dispatchEvent(new Event('change'))
 list();sync();window.Pro?.sync();ECC_APP.render();ECCBack()
}
menu.onchange=()=>{people[active]=snapshot();install(+menu.value)}
button(family,'addProfile','Új személy|Add person|Person hinzufügen|添加成员|Добавить|Додати',()=>{if(people.length>=30){alert(W('Legfeljebb 30 személy|Up to 30 people|Maximal 30 Personen|最多30位|До 30 человек|До 30 осіб'));return};people[active]=snapshot();people.push({...defaults});install(people.length-1)})
button(family,'delProfile','Profil törlése|Remove profile|Profil löschen|删除成员|Удалить профиль|Видалити профіль',()=>{if(!confirm(W('Törlöd a kijelölt profilt?|Delete the selected profile?|Profil löschen?|删除所选成员？|Удалить профиль?|Видалити профіль?')))return;people.splice(active,1);if(!people.length)people=[{...defaults}];install(Math.min(active,people.length-1))})
$('name').addEventListener('input',list)
function data(){people[active]=snapshot();return {active,people}}
function validate(f){
 if(f===undefined)return
 if(!f||!Array.isArray(f.people)||!Number.isInteger(f.active)||f.active<0||f.active>=f.people.length||f.people.length>30)throw Error('profiles')
 for(const p of f.people){if(p&&keys.includes('publicMode')&&!Object.hasOwn(p,'publicMode')&&!Object.hasOwn(p,'publicName')){p.publicMode=false;p.publicName=''}
 if(!p||Object.keys(p).length!==keys.length)throw Error('fields')
 for(const k of keys){const e=$(k),v=p[k];if(typeof v!==typeof defaults[k])throw Error('type')
 if(typeof v==='string'&&(v.length>Math.min(1000,e.maxLength>0?e.maxLength:1000)||/[\x00-\x1f]/.test(v)||e.tagName==='SELECT'&&![...e.options].some(o=>o.value===v)))throw Error('value')}
 }
}
function restore(f){if(f){people=f.people;install(f.active)}else{$('publicMode').checked=false;$('publicName').value='';people=[snapshot()];active=0;custom.checked=false;sync();list()}}
for(const id of ['demoBtn','clearBtn'])$(id).addEventListener('click',()=>{for(const k of keys.filter(k=>k.startsWith('print'))){$(k).checked=defaults[k]}people=[snapshot()];active=0;sync();list();ECC_APP.render()})
$('clearBtn').addEventListener('click',e=>{if(people.length>1&&!confirm(W('Minden profilt törölsz?|Delete all profiles?|Alle Profile löschen?|删除所有成员？|Удалить все профили?|Видалити всі профілі?')))e.stopImmediatePropagation()},true)
const contact=section('contacts',$('family'),'Névjegyek · vCard|Contacts · vCard|Kontakte · vCard|联系人 · vCard|Контакты · vCard|Контакти · vCard')
const target=el(contact,'select','vTarget')
for(const x of ['Kártyatulajdonos · név és születés|Cardholder · name and birthday|Inhaber · Name und Geburtstag|持卡人 · 姓名和生日|Владелец · имя и дата рождения|Власник · ім’я та дата народження','ICE 1','ICE 2'])el(target,'option','',x)
const vfile=input(contact,'vFile','file','Névjegy betöltése|Import contact|Kontakt laden|导入联系人|Импорт|Імпорт');vfile.accept='.vcf,text/vcard'
const fail=()=>W('Ellenőrizd a kiválasztott adatokat.|Check the selected data.|Angaben prüfen.|请检查数据。|Проверьте данные.|Перевірте дані.')
const vnote=status(contact)
const escape=v=>v.replace(/[\\,;]/g,c=>'\\'+c).replace(/[\r\n]+/g,' ')
function fold(line){let result='',n=0;for(const c of line){let size=new TextEncoder().encode(c).length;if(n+size>75){result+='\r\n ';n=1}result+=c;n+=size}return result}
button(contact,'vSave','VCF mentése|Save VCF|VCF speichern|保存 VCF|Сохранить VCF|Зберегти VCF',()=>{
 const i=target.selectedIndex,raw=i?$('ext-ice'+i).value:$('name').value,m=i&&raw.match(/([+(\d][\d ().-]{5,})$/),name=escape((m?raw.slice(0,m.index):raw).trim()),lines=['BEGIN:VCARD','VERSION:3.0','FN:'+name,'N:'+name+';;;;']
 if(!name||i&&!m){vnote.textContent=fail();return}
 if(m)lines.push('TEL;TYPE=CELL:'+m[1].trim())
 if(!i&&$('dob').value)lines.push('BDAY:'+$('dob').value)
 lines.push('END:VCARD','');save('contact.vcf',new Blob([lines.map(fold).join('\r\n')],{type:'text/vcard;charset=utf-8'}));vnote.textContent=''
})
vfile.onchange=async()=>{const f=vfile.files[0];if(!f)return;try{
 if(f.size>100000)throw Error()
 const s=(await f.text()).replace(/\r?\n[ \t]/g,'');if((s.match(/^BEGIN:VCARD\s*$/gmi)||[]).length!==1||!/^END:VCARD\s*$/mi.test(s))throw Error()
 const read=k=>(s.match(new RegExp('^'+k+'(?:;[^:\\r\\n]*)?:(.*)$','mi'))?.[1]||'').replace(/\\([\\,;])/g,'$1').trim()
 const i=target.selectedIndex,name=read('FN'),phone=read('TEL').replace(/^tel:/i,''),dob=read('BDAY').replace(/^(\d{4})(\d\d)(\d\d)$/,'$1-$2-$3')
 const p=i?{['ice'+i]:name+' '+phone}:{name,...dob?{dob}:{}}
 if(!name||i&&!/^[+()\d .-]{6,30}$/.test(phone)||!i&&dob&&(!/^\d{4}-\d\d-\d\d$/.test(dob)||new Date(dob).toISOString().slice(0,10)!==dob||new Date(dob)>new Date())||Object.entries(p).some(([k,v])=>v.length>(k==='dob'?10:$(i?'ext-'+k:k).maxLength)))throw Error()
 ECCOffline.review(p,rows=>{for(const r of rows)$(i?'ext-'+r.id:r.id).value=r.value;list();ECC_APP.render()});$('importPreview').scrollIntoView({block:'center'});vnote.textContent=''
 }catch{vnote.textContent=fail()}finally{vfile.value=''}}
const nfc=el($('readTools'),'div')
const report=status(nfc)
$('scanFile').addEventListener('change',()=>report.textContent='');$('readNdef').addEventListener('change',()=>report.textContent='');$('readNfc').addEventListener('click',()=>report.textContent='');button(nfc,'compareNFC','NFC szöveg összevetése|Compare NFC text|NFC-Text vergleichen|比较 NFC 文本|Сравнить текст NFC|Порівняти текст NFC',()=>{
 ECC_APP.render();const text=ECC_EXT.nfcRecords()?.find(r=>r.type==='text')?.text
 report.textContent=text&&text.trim()===$('scanText').value.trim()?W('A szöveg egyezik|Text matches|Text stimmt überein|文本一致|Текст совпадает|Текст збігається'):W('Eltérő vagy hiányzó szöveg|Different or missing text|Text fehlt oder weicht ab|文本不同或缺失|Текст отличается или отсутствует|Текст відрізняється або відсутній')
})
document.addEventListener('input',()=>{report.textContent=''},true)
function local(){for(const [e,label] of words)e.textContent=W(label);sync();list();report.textContent=vnote.textContent=''}
window.addEventListener('ecc:languagechange',()=>{local();ECC_APP.render()});local()
return {extend,blank:()=>({...defaults}),select:install,data,validate,restore,printed,section,el,input,button,status,save,fail,local}
})();


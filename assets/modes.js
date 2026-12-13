'use strict';
(() => {
const $=id=>document.getElementById(id);
const tr=(...words)=>words[({hu:0,en:1,de:2,'zh-CN':3,ru:4,uk:5})[ECC_I18N.language]||0];
const buttons=[...document.querySelectorAll('#levels button')];
const contact=$('ext-ice1').closest('.extra-row');
const anchor=document.createComment('first contact');
contact.before(anchor);
const controls=$('demoBtn').parentElement;
const slot=document.createComment('demo');
controls.before(slot);
const basic=()=>document.body.dataset.level==='basic';
const advanced=()=>document.body.dataset.level==='advanced';
const canWrite=window.isSecureContext && typeof window.NDEFReader==='function' && typeof NDEFReader.prototype.write==='function';
let pending=null;
function stop(){
  if(!pending)return;
  pending.abort();
  pending=null;
  $('stop-tag').hidden=true;
  $('write-info').textContent=tr('Az írás megszakítva. Ellenőrizd a kártyát.','Writing stopped. Check the tag.','Schreibvorgang abgebrochen. Karte prüfen.','写入已停止，请检查卡片。',"Запись отменена. Проверьте карту.","Запис скасовано. Перевірте картку.");
}
function ready(){
  $('write-tag').disabled=!advanced()||!canWrite||!!pending||$('ndefBtn').disabled;
}
function copy(){
  const titles=tr(['Alap','Haladó','Advanced'],['Basic','Intermediate','Advanced'],['Basis','Fortgeschritten','Experte'],['基础','进阶','高级'],['Базовый','Расширенный','Эксперт'],['Базовий','Розширений','Експерт']);
  const subtitles=tr(
    ['Lépésenként az első kártyáig','QR, saját kép, mentés és nyomtatás','NFC-írás, chipbeállítások és kódpróbák'],
    ['Step by step to your first card','QR, artwork, projects and printing','NFC writing, chip settings and code tests'],
    ['Schritt für Schritt zur ersten Karte','QR, Bilder, Projekte und Druck','NFC schreiben, Chips und Codetests'],
    ['逐步制作第一张卡','二维码、图片、项目和打印','NFC 写入、芯片设置和编码测试'],['Первая карта по шагам','QR, фото, проекты и печать','Запись NFC, чипы и тесты'],['Перша картка крок за кроком','QR, фото, проєкти й друк','Запис NFC, чипи й тести']);
  buttons.forEach((b,i)=>{
    b.firstElementChild.textContent=titles[i];
    b.lastElementChild.textContent=subtitles[i];
    b.setAttribute('aria-pressed',String(b.dataset.mode===document.body.dataset.level));
  });
  $('levels').setAttribute('aria-label',tr('Szerkesztési mód','Editor mode','Bearbeitungsmodus','编辑模式',"Режим редактора","Режим редактора"));
  $('offline').firstElementChild.textContent=tr('Teljesen offline generátor','Fully offline generator','Vollständig offline nutzbar','完全离线生成',"Полностью автономный генератор","Повністю автономний генератор");
  $('offline').lastElementChild.textContent=tr(
    'A kártya a böngésződben készül, szerver nélkül. A megadott adatokat nem kapjuk meg és nem tároljuk. Nincs fiók vagy automatikus mentés. A mentett fájlokról, nyomatokról és NFC-kártyákról te gondoskodsz.',
    'Your browser creates the card locally. We never receive or store your entries. No account or autosave. You control saved files, prints and NFC cards.',
    'Die Karte entsteht lokal im Browser. Wir erhalten und speichern keine Eingaben. Kein Konto, keine automatische Speicherung. Dateien, Ausdrucke und NFC-Karten bleiben bei dir.',
    '卡片在浏览器中本地生成。我们不会接收或存储你的输入，无需账户，也不会自动保存。请自行保管文件、打印件和 NFC 卡。',"Карта создаётся в браузере без сервера. Мы не получаем и не храним данные. Нет аккаунта или автосохранения. За файлы, распечатки и NFC отвечаете вы.","Картка створюється в браузері без сервера. Ми не отримуємо й не зберігаємо даних. Немає облікового запису чи автозбереження. Ви відповідаєте за файли, роздруківки й NFC.");
  const foot=tr('A teljes letöltött mappa szerver nélkül működik. A webes változat képeket tölthet be.','The downloaded folder runs without a server. The web version may load images.','Der heruntergeladene Ordner läuft ohne Server. Die Webversion kann Bilder laden.','下载完整文件夹后无需服务器。网页版可能会加载图片。',"Загруженная папка работает без сервера. Веб-версия может загружать фото.","Завантажена папка працює без сервера. Вебверсія може завантажувати фото.");
  document.querySelector('footer span').textContent=foot;
  document.querySelector('.intro>p:last-child').textContent=tr('A vészkártya szövege internet nélkül is beolvasható. Válassz szerkesztési módot.','The emergency QR text works offline. Choose an editor mode.','Der QR-Text ist offline lesbar. Wähle einen Modus.','急救二维码中的文字可离线读取。请选择编辑模式。',"Данные читаются без интернета. Выберите режим.","Дані читаються без інтернету. Виберіть режим.");
  document.querySelector('.layout .hint').textContent=basic()?tr(
    'Próbáld ki a Mintaadatok gombbal, vagy add meg a teljes neved és a születési dátumod. Ez a két adat kötelező. Az országkód Magyarországon HU. A többit üresen hagyhatod.',
    'Try the example or enter your full name and birth date. Both are required. Check the two-letter country code. Other fields are optional.',
    'Beispiel laden oder vollständigen Namen und Geburtsdatum eingeben. Beides ist erforderlich. Länderkürzel prüfen. Weitere Angaben sind optional.',
    '可先载入示例，或填写必填的姓名和出生日期。请检查两位国家代码，其他信息可选。',"Попробуйте пример или укажите полное имя и дату рождения. Проверьте код страны. Остальные поля необязательны.","Спробуйте приклад або введіть повне ім’я та дату народження. Перевірте код країни. Інші поля необов’язкові."):ECC_I18N.messages.hint1;
  $('contact-tip').textContent=tr('Adj meg egy értesítendő nevet és telefonszámot országkóddal. A QR jelölőnégyzettel választhatod ki, hogy rákerüljön-e a kódra.','Enter a name and phone number with country code. Tick QR to include them.','Name und Telefonnummer mit Landesvorwahl eingeben. QR ankreuzen, um sie aufzunehmen.','输入姓名和带区号的电话，勾选 QR 将其写入二维码。',"Введите имя и телефон с кодом страны. Отметьте QR для включения контакта.","Введіть ім’я й телефон із кодом країни. Позначте QR, щоб додати контакт.");
  $('design-tip').textContent=tr('Pénztárcához válaszd a Bankkártyát. Nyisd le a Képes választót, válassz témát, majd kattints egy képre. Matricához válts kivitelt.','Choose Card for a wallet, then open the photo gallery, pick a theme and click an image. Switch format for a sticker.','Für die Brieftasche Karte wählen. Galerie öffnen und Motiv auswählen. Für Aufkleber Format wechseln.','钱包请选择卡片。打开图库，选择主题并点击图片。贴纸请切换格式。',"Для кошелька выберите карту, откройте галерею и нажмите на фото. Для наклейки смените формат.","Для гаманця виберіть картку, відкрийте галерею й натисніть фото. Для наліпки змініть формат.");
  $('save-tip').textContent=tr('Nézd át az alábbi QR-szöveget, módváltás után is. Olvasd be a kódot a telefonoddal. A PNG letöltése képként menti a kártyát. Nyomtatáskor válassz 100%-os méretet.','Check the QR text below, also after switching modes. Scan it with your phone. Save as PNG or print at 100%.','QR-Text auch nach Moduswechsel prüfen und mit dem Handy scannen. Als PNG speichern oder mit 100 % drucken.','切换模式后也请核对下方二维码文字。用手机试扫，保存为 PNG 或按 100% 打印。',"Проверьте текст QR после смены режима. Сканируйте телефоном. Сохраните PNG или печатайте в масштабе 100%.","Перевірте текст QR після зміни режиму. Скануйте телефоном. Збережіть PNG або друкуйте в масштабі 100%.");
  $('extra-hint').textContent=advanced()?tr('Jelöld külön, mi kerüljön a QR-kódba és az NFC-kártyára.','Select QR and NFC fields separately.','QR- und NFC-Felder separat auswählen.','分别选择二维码和 NFC 字段。',"Выберите поля QR и NFC отдельно.","Виберіть поля QR і NFC окремо."):tr('Jelöld be a QR-kódba kerülő adatokat.','Select what to include in the QR code.','Felder für QR auswählen.','选择二维码字段。',"Выберите поля QR.","Виберіть поля QR.");
  $('nfc-title').textContent=tr('4. Érintésmentes NFC-kártya','4. Contactless NFC card','4. Kontaktlose NFC-Karte','4. 非接触式 NFC 卡',"4. Бесконтактная карта NFC","4. Безконтактна картка NFC");
  $('nfc-hint').textContent=tr('A További vészadatok alatt ellenőrizd az NFC-oszlopot. Válaszd ki a chipet, ellenőrizd a kapacitást és a teljes szöveget. A webcím megnyitásához internet kellhet.','Check the NFC fields, chip, capacity and text. Opening a URL may require internet.','NFC-Felder, Chip, Kapazität und Text prüfen. URLs benötigen eventuell Internet.','检查 NFC 字段、芯片、容量和文字。打开网址可能需要联网。',"Проверьте поля NFC, чип, ёмкость и текст. Для ссылок может понадобиться интернет.","Перевірте поля NFC, чип, місткість і текст. Для посилань може знадобитися інтернет.");
  $('write-tag').textContent=tr('Üres NFC-kártya írása','Write blank NFC tag','Leere NFC-Karte beschreiben','写入空白 NFC 卡',"Записать пустую карту NFC","Записати порожню картку NFC");
  $('stop-tag').textContent=tr('Megszakítás','Cancel','Abbrechen','取消',"Отмена","Скасувати");
  $('write-info').textContent=canWrite?tr('Csak saját, üres, írható NDEF-kártyát használj. Az írás után olvasd vissza.','Use your own blank writable NDEF tag. Read it back after writing.','Eigene leere NDEF-Karte verwenden. Anschließend auslesen.','请使用自己的空白可写 NDEF 卡，写入后读回核对。',"Используйте свою пустую карту NDEF с возможностью записи. Проверьте чтение после записи.","Використовуйте свою порожню картку NDEF з можливістю запису. Перевірте читання після запису."):tr('Itt nincs közvetlen Web NFC-írás. Mentsd az NDEF fájlt egy kompatibilis íróprogramhoz.','Web NFC writing is unavailable here. Export NDEF for a compatible writer.','Web NFC ist hier nicht verfügbar. NDEF für ein Schreibprogramm exportieren.','此处无法使用 Web NFC 写入。请导出 NDEF 文件供写卡程序使用。',"Web NFC недоступен. Сохраните NDEF для совместимого устройства.","Web NFC недоступний. Збережіть NDEF для сумісного пристрою.");
  document.querySelectorAll('.local-tools h2').forEach((el,i)=>{el.textContent=(i+(advanced()?5:4))+'. '+el.textContent.replace(/^\d+[.、]\s*/,'')});
  ready();
}
function choose(mode){
  stop();
  if(basic()&&mode!=='basic'&&document.getElementById("ext-ice1").value)manual=true;
  document.body.dataset.level=mode;
  if(basic()){
    $('simple-contact').append(contact);
    $('form').prepend(controls);
  }else{
    anchor.after(contact);
    slot.after(controls);
  }
  copy();
  if(!basic())window.dispatchEvent(new Event('ecc:modechange'));
}
buttons.forEach(b=>b.onclick=()=>choose(b.dataset.mode));
const first=$('qr-ice1');
let manual=false;
first.addEventListener('change',()=>manual=true);
$('ext-ice1').addEventListener('input',()=>{if(basic()&&!manual)first.checked=!!$('ext-ice1').value.trim()});
for(const id of ['demoBtn','clearBtn'])$(id).addEventListener('click',()=>manual=false);
$('demoBtn').addEventListener('click',e=>{
  if(['name','dob','taj','blood','allergy','nfc-url','backWarning','scanText'].some(id=>$(id).value)||[...document.querySelectorAll('#extra-panel input:not([type=checkbox]),#ext-ice1,.back-links input:not([id^=backLabel])')].some(i=>i.value)||ECC_EXT.getArtwork()||ECCLayout.hasContent()){
    if(!confirm(tr('A minta lecseréli a kitöltött adatokat. Folytatod?','Replace your entries with example data?','Eingaben durch Beispieldaten ersetzen?','用示例替换当前内容？',"Заменить данные примером?","Замінити дані прикладом?")))e.stopImmediatePropagation();
  }
},true);
new MutationObserver(ready).observe($('ndefBtn'),{attributes:true,attributeFilter:['disabled']});
document.addEventListener('input',()=>{stop();ready()},true);
document.addEventListener('change',stop,true);
window.addEventListener('pagehide',stop);
window.addEventListener('ecc:languagechange',()=>{stop();copy()});
$('stop-tag').onclick=stop;
$('write-tag').onclick=async()=>{
  if(pending||!advanced()||!canWrite)return;
  ECC_APP.render();
  const data=ECC_EXT.nfcRecords();
  if(!data||!confirm(tr('Kiírod ezeket a nyilvánosan olvasható adatokat egy üres NFC-kártyára?','Write this public data to a blank NFC tag?','Diese öffentlich lesbaren Daten auf eine leere NFC-Karte schreiben?','将这些公开可读的信息写入空白 NFC 卡？',"Записать эти общедоступные данные на пустую карту NFC?","Записати ці загальнодоступні дані на порожню картку NFC?")+'\n\n'+$('nfc-preview').textContent))return;
  const records=data.map(r=>r.type==='text'?{recordType:'text',lang:r.language,data:r.text}:{recordType:'url',data:r.uri});
  const task=pending=new AbortController();
  const timeout=setTimeout(stop,30000);
  $('stop-tag').hidden=false;ready();
  $('write-info').textContent=tr('Érintsd az üres kártyát az olvasóhoz.','Hold a blank tag near the reader.','Leere Karte an das Lesegerät halten.','将空白卡靠近读卡器。',"Поднесите пустую карту к считывателю.","Піднесіть порожню картку до зчитувача.");
  try{
    await new NDEFReader().write({records},{overwrite:false,signal:task.signal});if(task===pending)window.Pro?.verify(records);
    if(task===pending)$('write-info').textContent=tr('Az írás elkészült. Olvasd vissza a kártyát.','Written. Read back the tag.','Geschrieben. Karte auslesen.','已写入，请读回。',"Записано. Проверьте чтение.","Записано. Перевірте читання.");
  }catch{
    if(task===pending)$('write-info').textContent=tr('Az írás nem sikerült. Ellenőrizd a jogosultságot és az üres kártyát.','Write failed. Check permission and the blank tag.','Schreiben fehlgeschlagen. Berechtigung und Karte prüfen.','写入失败，请检查权限及空白卡。',"Ошибка записи. Проверьте разрешения и карту.","Помилка запису. Перевірте дозволи й картку.");
  }finally{
    clearTimeout(timeout);
    if(task===pending){pending=null;$('stop-tag').hidden=true;ready()}
  }
};
choose('basic');
})();



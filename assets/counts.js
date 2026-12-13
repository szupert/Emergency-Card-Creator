'use strict';
window.ECCCounts = (() => {
  const box = new WeakMap();
  function count(input, mode, language) {
    if (!input) return;
    let hint = box.get(input);
    if (!hint) {
      hint = document.createElement('small');
      hint.id = (input.id || 'studio-phone') + '-count';
      hint.setAttribute('aria-live','polite');
      hint.setAttribute('aria-atomic','true');
      hint.style.cssText = 'display:block;font:500 13px/1.45 system-ui;margin:3px 0 6px;font-variant-numeric:tabular-nums';
      input.after(hint);
      input.setAttribute('aria-describedby', [input.getAttribute('aria-describedby'),hint.id].filter(Boolean).join(' '));
      box.set(input,hint);
    }
    const l = {hu:0,en:1,de:2,'zh-CN':3,ru:4,uk:5}[language] || 0;
    const value = input.value, n = (value.match(/[0-9]/g)||[]).length;
    const digits = ['számjegy','digits','Ziffern','位数字','цифр','цифр'][l];
    let message;
    if (mode === 'taj') {
      const diff = 9-n;
      const invalid = /[^0-9\s]/.test(value);
      const note = invalid ? ['Csak számjegy és szóköz lehet benne','Use digits and spaces only','Nur Ziffern und Leerzeichen','只允许数字和空格','Только цифры и пробелы','Лише цифри та пробіли'][l] :
        diff>0 ? [diff+' hiányzik',diff+' missing',diff+' fehlen','还差 '+diff,'Не хватает '+diff,'Бракує '+diff][l] :
        diff<0 ? [-diff+' számjeggyel több a kelleténél',-diff+' extra',-diff+' zu viel','多出 '+(-diff),'Лишних '+(-diff),'Зайвих '+(-diff)][l] :
        ['A hossz megfelelő','Correct length','Länge stimmt','长度正确','Длина верна','Довжина правильна'][l];
      message = n+'/9 '+digits + (value.trim()?' · '+note:'');
      hint.style.color = !value.trim()?'inherit':diff||invalid?'#a33019':'#146347';
      input.setAttribute('aria-invalid',String(!!value.trim() && (!!diff||invalid)));
    } else {
      const chars = ['karakter','characters','Zeichen','字符','символов','символів'][l];
      const phone = mode==='contact' ? value.slice(value.search(/[+0-9(]/) < 0 ? value.length : value.search(/[+0-9(]/)).trim() : value;
      const prefix = mode==='contact' ? ['Telefon','Phone','Telefon','电话','Телефон','Телефон'][l]+': '+phone.length+' '+chars+' · ' : '';
      message = prefix + n+' '+digits+' · '+value.length+'/'+input.maxLength+' '+chars;
    }
    if (hint.textContent !== message) hint.textContent = message;
  }
  return {count, refresh(language) {
    count(document.getElementById('taj'),'taj',language);
    for(const id of ['ext-ice1','ext-ice2']) count(document.getElementById(id),'contact',language);
  }};
})();
document.addEventListener('input', event => {
  if (['taj','ext-ice1','ext-ice2'].includes(event.target.id)) {
    window.ECCCounts.refresh(window.ECC_I18N.language);
  }
},true);

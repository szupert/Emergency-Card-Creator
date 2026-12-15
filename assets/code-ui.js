(()=>{
const C=window.ECC_CODES,$=id=>document.getElementById(id);
const type=$('code-kind'),dot=$('code-dot');
function language(){
 const l=window.ECC_I18N?.language||'hu',old=type.value,strings=(C.labels[l]||C.labels.en).split('|');
 type.replaceChildren(...C.kinds.map((k,i)=>new Option(strings[i],k)));
 type.value=old||'square';
 const labels=({ru:['Форма кода','Узор','Квадраты','Скруглённые','Точки'],uk:['Форма коду','Візерунок','Квадрати','Заокруглені','Крапки'],hu:['Kód formája','Mintázat','Négyzetes','Lekerekített','Pontok'],en:['Code shape','Modules','Square','Rounded','Dots'],de:['Codeform','Muster','Quadrat','Abgerundet','Punkte'],'zh-CN':['码形','样式','方形','圆角','圆点']})[l];
 $('code-caption').textContent=labels[0];$('dot-caption').textContent=labels[1];
 Array.from(dot.options).forEach((o,i)=>o.textContent=labels[i+2]||W('Csíkok|Stripes|Streifen|条纹|Полосы|Смуги'));hint()
}
function hint(){
 const t=type.value,hu=window.ECC_I18N?.language==='hu'||!window.ECC_I18N;
 dot.disabled=['micro','rmqr'].includes(t);
 $('code-hint').textContent=dot.disabled?W('Speciális olvasó kellhet. Hosszabb szöveghez válassz normál QR-t.|May require a special reader. Use standard QR for long text.|Eventuell Spezialleser nötig. Für lange Texte Standard-QR wählen.|可能需要专用读码器，长文本请用标准二维码。|Может потребоваться специальный сканер. Для длинного текста выберите обычный QR.|Може знадобитися спеціальний сканер. Для довгого тексту виберіть звичайний QR.'):W('A forma csökkentheti a kód méretét. Teszteld a nyomatot.|Shape may reduce code size. Test the print.|Die Form kann den Code verkleinern. Ausdruck prüfen.|形状可能缩小码区。请测试打印件。|Форма может уменьшить код. Проверьте распечатку.|Форма може зменшити код. Перевірте роздруківку.');
}
$('code-demo').onclick=()=>{
 const view=$('demo-preview'),s=$('code-string').value;
 view.replaceChildren();$('demo-export').disabled=true;
 try{
 if(!s||new TextEncoder().encode(s).length>300)throw Error();
 const t=$('demo-kind').value,q=C.prepare({},s,t);
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1000" viewBox="0 0 100 100">'+C.svg(q,0,0,100)+'</svg>';
 view.innerHTML=svg;view.firstChild.style.cssText='width:100%;height:auto';
 $('demo-export').disabled=false;
 $('demo-export').onclick=async()=>{const blob=await window.ECC_APP.pngFromSVG(svg,1200,1200),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=t+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
 }catch{view.textContent=W('Próbálj rövidebb szöveget.|Try shorter text.|Text kürzen.|请缩短文字。|Сократите текст.|Скоротіть текст.')}
};
for(const id of ['demo-kind','code-string'])$(id).oninput=()=>{$('demo-preview').replaceChildren();$('demo-export').disabled=true};
window.addEventListener('ecc:languagechange',language);language();
window.eccCodeHint=hint;
})();

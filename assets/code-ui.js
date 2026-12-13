(()=>{
const C=window.ECC_CODES,$=id=>document.getElementById(id);
const type=$('code-kind'),dot=$('code-dot');
function language(){
 const l=window.ECC_I18N?.language||'hu',old=type.value,strings=(C.labels[l]||C.labels.en).split('|');
 type.replaceChildren(...C.kinds.map((k,i)=>new Option(strings[i],k)));
 type.value=old||'square';
 const labels=({hu:['Kód formája','Mintázat','Négyzetes','Lekerekített','Pontok'],en:['Code shape','Modules','Square','Rounded','Dots'],de:['Codeform','Muster','Quadrat','Abgerundet','Punkte'],'zh-CN':['码形','样式','方形','圆角','圆点']})[l];
 $('code-caption').textContent=labels[0];$('dot-caption').textContent=labels[1];
 Array.from(dot.options).forEach((o,i)=>o.textContent=labels[i+2]);hint()
}
function hint(){
 const t=type.value,hu=window.ECC_I18N?.language==='hu'||!window.ECC_I18N;
 dot.disabled=['micro','rmqr'].includes(t);
 $('code-hint').textContent=['rim','bullseye'].includes(t)?(hu?'Formázott QR. Ellenőrizd a nyomatot a telefonoddal.':'Styled QR. Test the print with your phone.'):dot.disabled?(hu?'Speciális olvasó szükséges lehet. Ha az adatok nem férnek el, válassz normál QR-t.':'Special reader may be required. For longer text choose standard QR.'):(hu?'QR-kód. A külső forma csökkentheti a hasznos kódméretet. Ellenőrizd a nyomatot.':'QR code. The shape can reduce readable size. Test after printing.');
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
 }catch{view.textContent='Nem fér el vagy nem támogatott a szöveg. Próbálj rövidebb adatot.'}
};
for(const id of ['demo-kind','code-string'])$(id).oninput=()=>{$('demo-preview').replaceChildren();$('demo-export').disabled=true};
window.addEventListener('ecc:languagechange',language);language();
window.eccCodeHint=hint;
})();

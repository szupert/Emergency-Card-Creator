'use strict';
window.ECCPress=(()=>{
const $=id=>document.getElementById(id),root=document.createElement('div');root.className='offline-tools';$('batchPrint').parentElement.after(root);
const labels=[]
function add(tag,id,words,host=root){const e=document.createElement(tag);if(id)e.id=id;if(words)labels.push([e,words]);host.append(e);return e}
function axis(x){const label=add('label');add('span',null,'Hátlap eltolása|Back offset|Rückseite verschieben|背面偏移|Сдвиг оборота|Зсув звороту',label);label.append(' '+x+' (mm)');const field=add('input','offset'+x,null,label);Object.assign(field,{type:'number',step:'0.1',min:'-5',max:'5',value:'0'});return field}
const mode=add('select','duplex');
for(const w of ['Azonos tájolás|Same orientation|Gleiche Ausrichtung|相同方向|Одинаковая ориентация|Однакова орієнтація','Átfordítás a hosszú él mentén|Flip on long edge|Lange Kante|长边翻转|По длинной стороне|По довгому краю','Átfordítás a rövid él mentén|Flip on short edge|Kurze Kante|短边翻转|По короткой стороне|По короткому краю'])add('option',null,w,mode)
mode.selectedIndex=1
const X=axis('X'),Y=axis('Y')
function millimeters(id,label,v,min,max){const field=add('label');add('span',null,label,field);const e=add('input',id,null,field);Object.assign(e,{type:'number',step:0.1,value:v,min,max});return e}
const pw=millimeters('paperWidth','Papírszélesség|Paper width|Papierbreite|纸宽|Ширина листа|Ширина аркуша',210,50,1000),ph=millimeters('paperHeight','Papírmagasság|Paper height|Papierhöhe|纸高|Высота листа|Висота аркуша',297,50,1000),gap=millimeters('gutter','Köz|Gap|Abstand|间距|Зазор|Проміжок',4,4,50),margin=millimeters('marginMM','Margó|Margin|Rand|页边距|Поля|Поля',10,7,100)
const dims=[pw,ph,gap,margin];for(const d of dims){d.required=true;d.parentNode.append(' mm')}
function grid(w,h){return {pw:+pw.value,ph:+ph.value,gap:+gap.value,margin:+margin.value,cols:Math.floor((+pw.value-2*margin.value+ +gap.value)/(w+ +gap.value)),rows:Math.floor((+ph.value-2*margin.value+ +gap.value)/(h+ +gap.value))}}
const go=add('button','pdfExport','PDF letöltése · előlap|Download PDF · front|PDF · Vorderseite|下载 PDF · 正面|PDF · лицо|PDF · лицьовий бік')
const both=add('button','duplexExport','Kétoldalas PDF|Two-sided PDF|Beidseitiges PDF|双面 PDF|Двусторонний PDF|Двобічний PDF')
go.type=both.type='button'
add('small',null,'100% méretben nyomtasd. Először egy próbalapon ellenőrizd az illesztést.|Print at 100%. Check alignment on one test sheet.|Bei 100 % drucken. Ausrichtung mit Testblatt prüfen.|按 100% 打印，先测试对齐。|Печать 100%. Проверьте совмещение на пробном листе.|Друк 100%. Перевірте суміщення на пробному аркуші.')
const note=add('small');note.setAttribute('role','status')
function local(){for(const [e,t] of labels)e.textContent=W(t);note.textContent=''}
function captions(){document.querySelector('[data-l10n=copies]').textContent=W('Példány ívenként|Copies per sheet|Kopien pro Bogen|每页份数|Копий на листе|Копій на аркуші');$('batchPrint').textContent=W('Ív nyomtatása|Print sheet|Bogen drucken|打印整页|Печать листа|Друк аркуша');$('backPrint').textContent=W('Hátlap nyomtatása|Print back|Rückseite drucken|打印背面|Печать оборота|Друк звороту')}
window.addEventListener('ecc:languagechange',()=>{local();captions()});local();captions()
function position(i,w,h,cols,back){
 const x=+margin.value+i%cols*(w+ +gap.value),y=+margin.value+Math.floor(i/cols)*(h+ +gap.value)
 const delta=e=>Math.min(5,Math.max(-5,Number(e.value)||0))
 return back?[((mode.selectedIndex===1&&+pw.value<=+ph.value||mode.selectedIndex===2&&+pw.value>+ph.value)?pw.value-x-w:x)+delta(X),((mode.selectedIndex===2&&+pw.value<=+ph.value||mode.selectedIndex===1&&+pw.value>+ph.value)?ph.value-y-h:y)+delta(Y)]:[x,y]
}
const enc=new TextEncoder(),unit=72/25.4,pt=x=>(x*unit).toFixed(4)
async function jpeg(svg,w,h){
 const width=Math.round(w*600/25.4),height=Math.round(h*600/25.4)
 if(width*height>24000000)throw Error()
 const png=await ECC_APP.pngFromSVG(svg,width,height),img=await createImageBitmap(png)
 const c=document.createElement('canvas');c.width=width;c.height=height
 const g=c.getContext('2d');g.fillStyle='white';g.fillRect(0,0,width,height);g.drawImage(img,0,0);img.close()
 const jpg=await new Promise(ok=>c.toBlob(ok,'image/jpeg',.99))
 return {width,height,jpg}
}
async function pdf(pages,w,h,n,cols,inset=0){
 let chunks=[],size=0,offsets=[0]
 function put(s){let data=typeof s==='string'?enc.encode(s):s;chunks.push(data);size+=data.size??data.length}
 function obj(i,s){offsets[i]=size;put(i+' 0 obj\n'+s+'\nendobj\n')}
 put('%PDF-1.4\n%âãÏÓ\n')
 obj(1,'<< /Type /Catalog /Pages 2 0 R >>')
 obj(2,'<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(3+3*i)+' 0 R').join(' ')+'] >>')
 for(const [k,svg] of pages.entries()){
 const id=3+k*3,{jpg,width,height}=await jpeg(svg,w,h)
 obj(id,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+pt(+pw.value)+' '+pt(+ph.value)+'] /Resources << /XObject << /Photo '+(id+1)+' 0 R >> >> /Contents '+(id+2)+' 0 R >>')
 offsets[id+1]=size;put((id+1)+' 0 obj\n<< /Type /XObject /Subtype /Image /Width '+width+' /Height '+height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpg.size+' >>\nstream\n');put(jpg);put('\nendstream\nendobj\n')
 let stream='0.4 w\n'
 for(let i=0;i<n;i++){
 let [x,y]=position(i,w,h,cols,k);y=ph.value-y-h
 stream+='q '+pt(w)+' 0 0 '+pt(h)+' '+pt(x)+' '+pt(y)+' cm /Photo Do Q\n'
 for(const a of [-1,1])for(const b of [-1,1]){
 const u=x+(a===1?w:0)-a*inset,v=y+(b===1?h:0)-b*inset
 stream+=pt(u+a*.5)+' '+pt(v)+' m '+pt(u+a*1.9)+' '+pt(v)+' l '+pt(u)+' '+pt(v+b*.5)+' m '+pt(u)+' '+pt(v+b*1.9)+' l S\n'
 }
 }
 obj(id+2,'<< /Length '+stream.length+' >>\nstream\n'+stream+'endstream')
 }
 const xref=size
 put('xref\n0 '+offsets.length+'\n0000000000 65535 f \n')
 for(const pos of offsets.slice(1))put(String(pos).padStart(10,'0')+' 00000 n \n')
 put('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n')
 return new Blob(chunks,{type:'application/pdf'})
}
async function exportPDF(two){
 local()
 try{
 if(!ECC_APP.render()||two&&$('format').value!=='card')throw Error()
 if($('text-overflow')&&!confirm($('text-overflow').textContent))return
 const front=$('card-preview').firstElementChild,back=two&&ECCBack();if(window.Pro&&!await Pro.before(ECC_APP.current()))return
 if(two&&!back)throw Error()
 const w=parseFloat(front.getAttribute('width')),h=parseFloat(front.getAttribute('height')),{cols,rows}=grid(w,h),n=Number($('printCopies').value)
 if(dims.some(d=>!d.checkValidity())||cols<1||rows<1||!Number.isInteger(n)||n<1||n>10||n>cols*rows||!X.checkValidity()||!Y.checkValidity())throw Error()
 for(const e of [X,Y,mode,go,both,...dims])e.disabled=true
 const blob=await pdf(two?[front.outerHTML,back]:[front.outerHTML],w,h,n,cols)
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='ECC-print.pdf';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }catch{note.textContent=W('Ellenőrizd az előlapot, a hátlapot, az eltolást és a darabszámot.|Check front, back, offsets and copies.|Seiten, Versatz und Anzahl prüfen.|请检查正反面、偏移和份数。|Проверьте стороны, сдвиг и число копий.|Перевірте боки, зсув і кількість копій.')}
 finally{for(const e of [X,Y,mode,go,both,...dims])e.disabled=false}
}
go.onclick=()=>exportPDF(false);both.onclick=()=>exportPDF(true)
return {jpeg,pdf,grid,position,data:()=>[mode.selectedIndex,Number(X.value),Number(Y.value),...dims.map(d=>+d.value)],restore(a){dims.forEach((d,i)=>{const v=a?.[3+i];d.value=Number.isFinite(v)&&v>=+d.min&&v<=+d.max?v:[210,297,4,10][i]});const [m,x,y]=Array.isArray(a)&&a.length>=3&&[0,1,2].includes(a[0])&&a.slice(1,3).every(v=>Number.isFinite(v)&&Math.abs(v)<=5)?a:[1,0,0];mode.selectedIndex=m;X.value=x;Y.value=y}}
})();

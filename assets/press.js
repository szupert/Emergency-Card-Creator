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
const go=add('button','pdfExport','A4 PDF letöltése · előlap|Download A4 PDF · front|A4-PDF · Vorderseite|下载 A4 PDF · 正面|PDF A4 · лицо|PDF A4 · лицьовий бік')
const both=add('button','duplexExport','Kétoldalas A4 PDF|Two-sided A4 PDF|Beidseitiges A4-PDF|双面 A4 PDF|Двусторонний PDF A4|Двобічний PDF A4')
go.type=both.type='button'
add('small',null,'100% méretben nyomtasd. Először egy próbalapon ellenőrizd az illesztést.|Print at 100%. Check alignment on one test sheet.|Bei 100 % drucken. Ausrichtung mit Testblatt prüfen.|按 100% 打印，先测试对齐。|Печать 100%. Проверьте совмещение на пробном листе.|Друк 100%. Перевірте суміщення на пробному аркуші.')
const note=add('small');note.setAttribute('role','status')
function local(){for(const [e,t] of labels)e.textContent=W(t);note.textContent=''}
window.addEventListener('ecc:languagechange',local);local()
function position(i,w,h,cols,back){
 const x=10+i%cols*(w+4),y=10+Math.floor(i/cols)*(h+4)
 const delta=e=>Math.min(5,Math.max(-5,Number(e.value)||0))
 return back?[(mode.selectedIndex===1?210-x-w:x)+delta(X),(mode.selectedIndex===2?297-y-h:y)+delta(Y)]:[x,y]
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
async function pdf(pages,w,h,n,cols){
 let chunks=[],size=0,offsets=[0]
 function put(s){let data=typeof s==='string'?enc.encode(s):s;chunks.push(data);size+=data.size??data.length}
 function obj(i,s){offsets[i]=size;put(i+' 0 obj\n'+s+'\nendobj\n')}
 put('%PDF-1.4\n%âãÏÓ\n')
 obj(1,'<< /Type /Catalog /Pages 2 0 R >>')
 obj(2,'<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(3+3*i)+' 0 R').join(' ')+'] >>')
 for(const [k,svg] of pages.entries()){
 const id=3+k*3,{jpg,width,height}=await jpeg(svg,w,h)
 obj(id,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+pt(210)+' '+pt(297)+'] /Resources << /XObject << /Photo '+(id+1)+' 0 R >> >> /Contents '+(id+2)+' 0 R >>')
 offsets[id+1]=size;put((id+1)+' 0 obj\n<< /Type /XObject /Subtype /Image /Width '+width+' /Height '+height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpg.size+' >>\nstream\n');put(jpg);put('\nendstream\nendobj\n')
 let stream='0.4 w\n'
 for(let i=0;i<n;i++){
 let [x,y]=position(i,w,h,cols,k);y=297-y-h
 stream+='q '+pt(w)+' 0 0 '+pt(h)+' '+pt(x)+' '+pt(y)+' cm /Photo Do Q\n'
 for(const a of [-1,1])for(const b of [-1,1]){
 const u=x+(a===1?w:0),v=y+(b===1?h:0)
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
 const front=$('card-preview').firstElementChild,back=two&&ECCBack()
 if(two&&!back)throw Error()
 const w=parseFloat(front.getAttribute('width')),h=parseFloat(front.getAttribute('height')),cols=Math.floor(194/(w+4)),rows=Math.floor(281/(h+4)),n=Number($('printCopies').value)
 if(!Number.isInteger(n)||n<1||n>10||n>cols*rows||!X.checkValidity()||!Y.checkValidity())throw Error()
 for(const e of [X,Y,mode,go,both])e.disabled=true
 const blob=await pdf(two?[front.outerHTML,back]:[front.outerHTML],w,h,n,cols)
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='ECC-A4.pdf';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }catch{note.textContent=W('Ellenőrizd az előlapot, a hátlapot, az eltolást és a darabszámot.|Check front, back, offsets and copies.|Seiten, Versatz und Anzahl prüfen.|请检查正反面、偏移和份数。|Проверьте стороны, сдвиг и число копий.|Перевірте боки, зсув і кількість копій.')}
 finally{for(const e of [X,Y,mode,go,both])e.disabled=false}
}
go.onclick=()=>exportPDF(false);both.onclick=()=>exportPDF(true)
return {position}
})();

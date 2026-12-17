'use strict';
(()=>{
 const $=id=>document.getElementById(id)
 const {section,el,button,status,save}=Studio
 const label='Visszahajtható kártyák · A4|Fold-over cards · A4|Faltkarten · A4|折叠卡 · A4|Складные карты · A4|Складані картки · A4'
 const panel=section('foldTools',$('showProof'),label),box=panel.parentNode
 const jump=button($('duplexExport').parentNode,'foldJump',label,()=>{box.open=true;box.scrollIntoView({block:'center'});box.querySelector('summary').focus({preventScroll:true})})
 el(panel,'small','','Nyomtasd egy oldalra, 100%-on. Vágd ki soronként, majd a bal felét hajtsd hátra a középső jeleknél.|Print single-sided at 100%. Cut out each row and fold the left half behind the right at the middle marks.|Einseitig bei 100 % drucken. Zeilen ausschneiden und links an den Mittelmarken nach hinten falten.|单面按 100% 打印。逐行剪下，沿中间标记将左半边向后折。|Печать на одной стороне, 100 %. Вырежьте полосы и загните левую часть назад по центральным меткам.|Друкуйте з одного боку, 100 %. Виріжте смуги й загніть ліву частину назад за центральними мітками.')
 const pick=el(panel,'select','foldPair')
 el(pick,'option','','Képpár választása · a QR stílusát is beállítja|Choose a pair and matching QR style|Bildpaar mit QR-Stil wählen|选择配套卡面和二维码样式|Выбрать пару и стиль QR|Вибрати пару і стиль QR')
 ECCPairs.labels.forEach(s=>el(pick,'option','',s))
 const style=$('style')
 pick.onchange=()=>{
  const i=pick.selectedIndex-1
  if(i<0)return
  style.value=ECCPairs.styles[i]
  style.dispatchEvent(new Event('change',{bubbles:true}))
  pick.selectedIndex=0
 }
 style.addEventListener('change',()=>ECCPairs.apply(ECCPairs.styles.indexOf(style.value)))
 el(panel,'small','','Minden hozzáadás rögzíti a két oldal pillanatnyi állapotát ezen az íven. Több példányhoz add hozzá újra. Csak a listán lévő párok kerülnek a PDF-be.|Add both sides as they look now. Add again for copies. Only listed pairs go into the PDF.|Beide Seiten werden beim Hinzufügen fixiert. Für Kopien erneut hinzufügen. Nur gelistete Paare kommen ins PDF.|添加时保留两面的当前状态。重复添加可打印多份。仅列表中的卡片会导出。|Добавьте обе стороны в текущем виде. Для копий добавьте ещё раз. В PDF попадут только пары из списка.|Додайте обидві сторони у поточному вигляді. Для копій додайте ще раз. У PDF потраплять лише пари зі списку.')
 const add=button(panel,'foldAdd','+ Aktuális pár hozzáadása|+ Add current pair|+ Aktuelles Paar hinzufügen|+ 添加当前卡片|+ Добавить пару|+ Додати пару',capture)
 const counter=el(panel,'strong','foldCount'),list=el(panel,'div','foldList')
 const download=button(panel,'foldPdf','Egyoldalas PDF letöltése|Download single-sided PDF|Einseitiges PDF laden|下载单面 PDF|Скачать односторонний PDF|Завантажити однобічний PDF',()=>save('EmergencyCard-A4-fold.pdf',sheet(rows)))
 const clear=button(panel,'foldClear','Ív ürítése|Clear sheet|Blatt leeren|清空|Очистить лист|Очистити аркуш',reset)
 const note=status(panel),rows=[]
 let busy=false,ticket=0
 function sync(){
  jump.hidden=box.hidden=$('format').value!=='card'
  pick.setAttribute('aria-label',pick.options[0].textContent)
  counter.textContent=rows.length+' / 5'
  add.disabled=busy||rows.length===5
  download.disabled=busy||!rows.length
  clear.disabled=!busy&&!rows.length
  for(const [i,b] of [...list.querySelectorAll('button')].entries()){
   b.disabled=busy
   b.setAttribute('aria-label',W('Eltávolítás|Remove|Entfernen|移除|Убрать|Вилучити')+' '+(i+1))
  }
 }
 function remove(row){
  row.urls.forEach(u=>URL.revokeObjectURL(u))
  row.element.remove()
  rows.splice(rows.indexOf(row),1)
  note.textContent=''
  sync()
 }
 function reset(){
  ticket++;busy=false
  while(rows.length)remove(rows[0])
  note.textContent=''
  sync()
 }
 function append(images){
  const element=el(list,'div'),urls=[]
  const row={images,element,urls}
  element.style.cssText='display:grid;grid-template-columns:1fr 1fr 42px;align-items:center;margin:5px 0'
  images.forEach(({jpg},i)=>{
   const img=el(element,'img')
   img.style.width='100%';img.alt=''
   img.src=urls[i]=URL.createObjectURL(jpg)
  })
  const del=button(element,'',null,()=>remove(row));del.textContent='×';del.style.padding='6px'
  rows.push(row)
 }
 async function readable({jpg},text){
  const bmp=await createImageBitmap(jpg)
  try{
   const c=document.createElement('canvas'),ctx=c.getContext('2d',{willReadFrequently:true})
   for(const w of [1011,2022]){
    c.width=w;c.height=Math.round(w*53.98/85.6)
    ctx.drawImage(bmp,0,0,w,c.height)
    if(jsQR(ctx.getImageData(0,0,w,c.height).data,w,c.height,{inversionAttempts:'dontInvert'})?.data===text)return true
   }
   return false
  }finally{bmp.close()}
 }
 async function capture(){
  if(busy||rows.length>=5||$('format').value!=='card')return
  const key=++ticket
  busy=true;sync();note.textContent='…'
  try{
   if(!ECC_APP.render()||$('text-overflow'))throw Error()
   const s=ECC_APP.current(),back=ECCBack()
   if(['micro','rmqr'].includes(s.q.type)){
    note.textContent=W('Az ív ellenőrzéséhez válassz normál QR-t.|Choose a standard QR for sheet verification.|Zur Prüfung Standard-QR wählen.|请选择标准二维码进行验证。|Выберите обычный QR для проверки.|Виберіть стандартний QR для перевірки.')
    return
   }
   if(!back){note.textContent=$('backStatus').textContent;return}
   if(!await Pro.before(s)){if(key===ticket)note.textContent='';return}
   const front=await ECCPress.jpeg(s.svg,85.6,53.98)
   if(!await readable(front,s.text)){
    if(key===ticket)note.textContent=W('A QR nem olvasható. Növeld a méretét vagy a kontrasztját.|QR unreadable. Increase size or contrast.|QR unlesbar. Größe oder Kontrast erhöhen.|无法读取二维码。请增大或提高对比度。|QR не читается. Увеличьте размер или контраст.|QR не читається. Збільште розмір або контраст.')
    return
   }
   const reverse=await ECCPress.jpeg(back,85.6,53.98)
   if(key===ticket){append([reverse,front]);note.textContent='QR ✓'}
  }catch{
   if(key===ticket)note.textContent=W('Ellenőrizd az adatokat és mindkét előnézetet.|Check your fields and both previews.|Daten und beide Vorschauen prüfen.|请检查数据和两面预览。|Проверьте данные и обе стороны.|Перевірте дані та обидві сторони.')
  }finally{if(key===ticket){busy=false;sync()}}
 }
 for(const id of ['clearBtn','demoBtn','projectFile'])$(id)?.addEventListener(id==='projectFile'?'change':'click',()=>{ECCPairs.forget();reset()})
 $('format').addEventListener('change',()=>{if($('format').value!=='card')ECCPairs.apply(-1)})
 for(const event of ['change','input'])$('format').addEventListener(event,sync)
 new MutationObserver(sync).observe(style,{childList:true})
 window.addEventListener('ecc:languagechange',sync)
 sync()

 // One landscape back + front per strip. Both upright, meeting at x=105 mm.
 function sheet(rows){
  const pt=x=>(x*72/25.4).toFixed(4)
  const chunks=[],offsets=[0],names=[],images=[]
  let length=0,commands='0.25 w 0.35 G\n'
  function put(x){const b=x instanceof Blob?x:new Blob([x]);chunks.push(b);length+=b.size}
  function object(id,...parts){
   offsets[id]=length;put(id+' 0 obj\n');parts.forEach(put);put('\nendobj\n')
  }
  function line(x,y,a,b){commands+=pt(x)+' '+pt(y)+' m '+pt(a)+' '+pt(b)+' l S\n'}
  rows.forEach(({images:pair},i)=>{
   const y=297-11.55-i*54.98-53.98
   pair.forEach((img,j)=>{
    const name='/I'+images.length
    names.push(name+' '+(5+images.length)+' 0 R')
    images.push(img)
    commands+='q '+pt(85.6)+' 0 0 '+pt(53.98)+' '+pt(j?105:19.4)+' '+pt(y)+' cm '+name+' Do Q\n'
   })
   for(const [v,sign] of [[y,-1],[y+53.98,1]]){
    line(16,v,19,v);line(191,v,194,v)
    for(const x of [19.4,190.6])line(x,v,x,v+sign*.45)
    line(104.55,v+sign*.42,105,v);line(105,v,105.45,v+sign*.42)
   }
  })
  line(80,8,130,8);line(80,7,80,9);line(130,7,130,9)
  put('%PDF-1.4\n%âãÏÓ\n')
  object(1,'<< /Type /Catalog /Pages 2 0 R >>')
  object(2,'<< /Type /Pages /Count 1 /Kids [3 0 R] >>')
  object(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+pt(210)+' '+pt(297)+'] /Resources << /XObject << '+names.join(' ')+' >> >> /Contents 4 0 R >>')
  object(4,'<< /Length '+commands.length+' >>\nstream\n',commands,'endstream')
  images.forEach(({width,height,jpg},i)=>object(i+5,'<< /Type /XObject /Subtype /Image /ColorSpace /DeviceRGB /BitsPerComponent 8 /Width '+width+' /Height '+height+' /Filter /DCTDecode /Length '+jpg.size+' >>\nstream\n',jpg,'\nendstream'))
  const start=length
  put('xref\n0 '+offsets.length+'\n0000000000 65535 f \n')
  for(const n of offsets.slice(1))put(String(n).padStart(10,'0')+' 00000 n \n')
  put('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+start+'\n%%EOF\n')
  return new Blob(chunks,{type:'application/pdf'})
 }
})();

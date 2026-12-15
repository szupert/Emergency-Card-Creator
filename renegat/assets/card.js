'use strict';
const el=id=>document.getElementById(id),pick=el('pick'),lab=['Név','Születés','Allergia','Ország'],sample=['Minta Elek Péter','1990-01-01','Nem ismert','HU']
let serial=0,front=null,raw='',sideB=null
const escapeXML=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const meas=document.createElement('canvas').getContext('2d')
const fit=v=>{for(let n=29;n>=16;n--){meas.font='bold '+n+'px Arial';if(meas.measureText(v).width<292)return n}throw Error('Rövidítsd a túl hosszú sort.')}
function render(kind='bullseye'){
 const i=+pick.value,{x,y,d,ink,a,b}=scenes[i],vals=lab.map((_,j)=>el('f'+j).value.trim())
 raw=['VÉSZKÁRTYA',...lab.flatMap((l,j)=>vals[j]?[l+': '+vals[j]]:[])].join('\n')
 if(!vals.some(Boolean))throw Error('Adj meg legalább egy adatot.')
 el('q').replaceChildren()
 const code=new QRCode(el('q'),{text:raw,width:120,height:120,correctLevel:QRCode.CorrectLevel.M})._oQRCode
 const n=code.getModuleCount(),size=n>49?d+14:d,q={n,type:kind,isDark:(r,c)=>code.isDark(r,c)}
 const head='<svg xmlns="http://www.w3.org/2000/svg" width="2022" height="1275" viewBox="0 0 856 539.8" font-family="Arial,sans-serif">'
 const pic=img=>'<image href="'+img+'" width="856" height="539.8" preserveAspectRatio="xMidYMid slice"/>'

 const txt=(str,u,v,pt,col,sp=0,f='Arial')=>'<text x="'+u+'" y="'+v+'" fill="'+col+'" font-family="'+f+'" font-weight="700" font-size="'+pt+'" letter-spacing="'+sp+'">'+escapeXML(str)+'</text>'
 let line='<path d="M512 139h292M512 440h292" stroke="'+ink+'" stroke-width="1.4" opacity=".8"/>'
 let rows=lab.map((l,j)=>txt(l.toUpperCase(),513,176+70*j,16,ink,2)+txt(vals[j]||'—',512,207+70*j,fit(vals[j]),'#fff')).join('')
 let svg=head+pic(a)+'<defs><linearGradient id="t"><stop offset=".44" stop-color="#05080a" stop-opacity="0"/><stop offset=".61" stop-color="#05080a" stop-opacity=".64"/><stop offset="1" stop-color="#080c0e" stop-opacity=".37"/></linearGradient><radialGradient id="g"><stop offset=".57" stop-color="'+ink+'" stop-opacity=".9"/><stop offset="1" stop-color="'+ink+'" stop-opacity="0"/></radialGradient></defs><path d="M0 0H856V540H0Z" fill="url(#t)"/>'
 svg+='<g paint-order="stroke" stroke="#010507" stroke-opacity=".6" stroke-width="2.2" stroke-linejoin="round">'+txt('S.T.A.L.K.E.R.',512,59,18,ink,3,'Consolas,monospace')+txt((scenes[i].title||'Renegát').toUpperCase(),510,112,Math.min(49,365/(scenes[i].title||'Renegát').length),'#fff',3,'Impact,Arial Black,Arial')+line+rows+txt('ICE   /   VÉSZKÁRTYA',512,481,15,ink,1.3)+'</g>'+ECCCardMark(819,497,62)
 svg+='<circle cx="'+x+'" cy="'+y+'" r="'+(size*.76)+'" fill="url(#g)"/><circle cx="'+x+'" cy="'+y+'" r="'+(size/2+4)+'" fill="#171c1b" stroke="'+ink+'" stroke-width="2.5"/>'+ECC_CODES.svg(q,x-size/2,y-size/2,size)+'</svg>'
 return svg
}
async function raster(svg) {
 const im=new Image();im.src=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}))
 try{await im.decode();const c=document.createElement('canvas');c.width=2022;c.height=1275;c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c}finally{URL.revokeObjectURL(im.src)}
}
async function refresh(){
 const ticket=++serial
 el('save').disabled=true;front=null;el('view').replaceChildren();el('status').textContent='QR-kód ellenőrzése…'

 try{
 for(const kind of ['bullseye','rim','square']){
 const svg=render(kind),expected=raw,c=await raster(svg)
 if(ticket!==serial)return
 const v=jsQR(c.getContext('2d').getImageData(0,0,c.width,c.height).data,c.width,c.height,{inversionAttempts:'dontInvert'})
 if(v?.data!==expected)continue
 el('view').innerHTML=svg;front=c;el('save').disabled=false
 el('status').textContent='A kód visszaolvasva. '+(kind==='square'?'Ehhez a tartalomhoz négyzetes kód készült.':'Kör alakú QR-kód.')+'  •  2022 × 1275 px'
 return kind
 }
 throw Error('A kód nem olvasható. Rövidítsd az adatokat.')
 }catch(e){if(ticket===serial)el('status').textContent=e.message||'Ellenőrizd az adatokat.'}
}
const setVals=demo=>{lab.forEach((v,j)=>el('f'+j).value=demo?sample[j]:'');return refresh()}
function loadCard(){pending=refresh()}
function saveCanvas(c,side){const a=document.createElement('a');a.href=c.toDataURL('image/png');a.download='Zona-'+String(+pick.value+1).padStart(2,'0')+'-'+side+'.png';a.click()}
scenes.forEach((s,i)=>pick.add(new Option((s.title?'':'Renegát · ')+s.name,i)))
lab.forEach((l,j)=>{let item=document.createElement('label'),f=document.createElement('input');f.autocomplete='off';f.maxLength=29;f.spellcheck=false;f.id='f'+j;f.oninput=loadCard;item.append(l,f);el('fields').append(item)})
el('save').onclick=()=>front&&saveCanvas(front,'A')
el('flip').onclick=()=>saveCanvas(sideB,'B-'+String(+backs.value+1).padStart(2,'0'))
el('empty').onclick=()=>setVals(false)
el('demo').onclick=()=>setVals(true)
pick.onchange=()=>{loadCard();updateBack()}
let pending=setVals(true)


const atlas=new Image()
atlas.src=atlasSrc
const boxes=[[5,23,421,433],[436,33,853,442],[872,10,1274,451],[1290,29,1722,437],[1729,6,2134,441],[2177,0,2527,447],[2585,45,2998,445],[39,839,398,1277],[453,844,835,1279],[864,860,1278,1278],[1280,843,1718,1278],[1757,836,2105,1277],[2151,858,2577,1277],[2627,840,2973,1278],[10,1670,420,2117],[427,1677,862,2114],[877,1670,1249,2115],[1300,1670,1694,2115],[1761,1682,2106,2109],[2136,1675,2577,2114],[2583,1694,2997,2111]]
const patterns=[
['Teljes gyűjtemény',[0,1,2,3,4,5,6],[7,8,9,11,10,12,13],[14,15,16,17,18,19,20]],
['Éjszakai őrség',[6,5,7,8,9,2],[13,17,11,4,10,15],[3,12,14,16,19,20]],
['Kiemelt jelvény',[0,3,4,5],[2,6,12,13]],
['Vörös zóna',[20,18,0,1,12],[3,19,11,4,5],[8,14,16,15,7]],
['Kutatóállomás',[6,2,13,9,10,17],[7,8,15,11,14],[19,12,4,16,5,3]],
['Kordon',[0,1,18,3,19,20],[6,2,9,10,15,13]],
['A mocsár jele',[4,5,6,7],[12,11,3,0],[2,13,9,17]],
['Szabad stalkerek',[1,0,13,11,3],[6,2,4,5,20]],
['Határvidék',[2,6,5,9,13,17],[10,4,11,0,1,8,7],[15,16,12,14,18,3]],
['Kitörés',[3,20,19,18,0,1,12],[5,11,4,8,14],[7,6,2,9,13,17,10]]
]
async function renderBack(n) {
 const cv=document.createElement('canvas'),ctx=cv.getContext('2d')
 cv.width=2022;cv.height=1275
 ctx.fillRect(0,0,2022,1275)
 ctx.imageSmoothingQuality='high'
 if(n>=10&&n<20){
 const img=new Image();img.src=scenes[n-10].b;await img.decode()
 ctx.drawImage(img,0,0,2022,1275)
 }else{
 await atlas.decode()
 const main=scenes[+pick.value].patch??11;const stamp=(k,x,y,size,angle=0)=>{
 if(k===11)k=main;else if(k===main)k=11
 const [sx,sy,r,b]=boxes[k],w=r-sx,h=b-sy,f=size/Math.max(w,h)
 ctx.save();ctx.translate(x,y);ctx.rotate(angle*Math.PI/180)
 ctx.drawImage(atlas,sx,sy,w,h,-w*f/2,-h*f/2,w*f,h*f);ctx.restore()
 }
 if(n===20){stamp(11,1011,638,965);return cv}
 const rows=patterns[n].slice(1)
 if(n===2||n===5){
 const count=rows[0].length/2, step=count===2?313:232
 stamp(11,1011,638,Math.min(count===2?692:667,(count===2?604:487)*(boxes[main][3]-boxes[main][1])/(boxes[main][2]-boxes[main][0])))
 rows.forEach((row,j)=>row.forEach((k,i)=>stamp(k, i<count?58+step*(i+.5):1964-step*(row.length-i-.5),638+(j-.5)*step*1.25,step*.94,(i%2?1:-1)*4)))
 const extra=n===2?[1,8,17,20,7,9,10,15,16,19]:[14,7,8,17,16,12,5,4]
 extra.forEach((k,i)=>stamp(k,1011+((i%(extra.length/2))-(extra.length/2-1)/2)*302,i<extra.length/2?162:1113,218))
 }else{
 const dy=[367,375,0,378,370,0,383,480,368,354][n]
 rows.forEach((row,j)=>row.forEach((k,i)=>{
 const dx=Math.min(1920/row.length,dy*1.27),a=[0,5,0,0,3,0,5,4,0,3][n]
 stamp(k,1011+(i-(row.length-1)/2)*dx,638+(j-(rows.length-1)/2)*dy,Math.min(dx,dy)*(a?.91:.956),a*Math.sin(2.4*i+1.6*j+1))
 }))
 }
 }
 return cv
}
const backs=el('backs');backs.add(new Option('A frakció saját jelvénye',20))
for(const [prefix,list] of [['Matricák',patterns.map(v=>v[0])],['Skorpió',scenes.slice(0,10).map(s=>s.name)]]){
 const group=document.createElement('optgroup');group.label=prefix
 list.forEach((name,i)=>group.append(new Option(prefix+' · '+name,i+(prefix==='Skorpió'?10:0))))
 backs.append(group)
}
let backSerial=0
async function updateBack(){
 const ticket=++backSerial
 el('flip').disabled=true;el('back').removeAttribute('src')
 try{
 const c=await renderBack(+backs.value)
 if(ticket!==backSerial)return
 sideB=c;el('back').src=c.toDataURL();el('back').alt=backs.selectedOptions[0].text;el('flip').disabled=false
 }catch(e){if(ticket===backSerial)el('back').alt='A hátlapot nem sikerült betölteni.'}
}
backs.value='2';backs.onchange=updateBack
updateBack()


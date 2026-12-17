'use strict';
window.ECCFactions=(()=>{
const $=id=>document.getElementById(id)
const title='Frakciók|Factions|Fraktionen|派系|Группировки|Угруповання'
const localeNames=[
'Renegát|Renegades|Renegaten|叛徒|Ренегаты|Ренегати',
'Magányosok|Loners|Einzelgänger|独行者|Одиночки|Одинаки',
'Tiszta Égbolt|Clear Sky|Klarer Himmel|晴空|Чистое небо|Чисте небо',
'Szolgálat|Duty|Wächter|责任|Долг|Обов’язок',
'Szabadság|Freedom|Freiheit|自由|Свобода|Воля',
'Banditák|Bandits|Banditen|强盗|Бандиты|Бандити',
'Zsoldosok|Mercenaries|Söldner|雇佣兵|Наёмники|Найманці',
'Katonaság|Military|Militär|军方|Военные|Військові',
'Ökológusok|Ecologists|Ökologen|生态学家|Экологи|Екологи',
'Monolit|Monolith|Monolith|巨石|Монолит|Моноліт',
'Hadtest|Corps|Korps|军团|Корпус|Корпус','IPSF',
'Délidő|Noontide|Mittag|正午|Полдень|Полудень',
'Szikra|Spark|Funke|火花|Искра|Іскра',
'Őrség|Ward|Wacht|卫队|Варта|Варта','ISG','Bűn|Sin|Sünde|罪恶|Грех|Гріх']
const start=ECC_ZONES.length,group=ECCGallery.topics.length
const word=(s,k)=>s.split('|')[k]||s.split('|')[0]
const pad=n=>String(n+1).padStart(2,'0')
const label=i=>localeNames[scenes[i].factionIndex??Math.max(0,i-9)]
const entry=(i,k)=>word(label(i),k)+(scenes[i].place?" · "+word(scenes[i].place,k):"")+(i<10?' · '+pad(i):'')+(k===0?' · '+(scenes[i].name.split(' · ').slice(i<10?0:1).join(' · ')):'')
ECCGallery.addGroup(['Frakciók','Factions','#ffc374'],scenes.map((s,i)=>['fac-'+pad(i),...[0,1,2,3].map(k=>entry(i,k)),s.x,s.y,s.d,s.ink,s.a]))
const topic=W.topic,scene=W.scene
W.topic=(i,k)=>i===group?'S.T.A.L.K.E.R. · '+(k===undefined?W(title):word(title,k)):topic(i,k)
W.scene=(row,k)=>row[0].startsWith('fac-')?entry(+row[0].slice(4)-1,k??['hu','en','de','zh-CN','ru','uk'].indexOf(document.documentElement.lang)):scene(row,k)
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
function renderBack(n,main) {
 const cv=document.createElement('canvas'),ctx=cv.getContext('2d')
 cv.width=2022;cv.height=1275
 ctx.fillRect(0,0,2022,1275)
 ctx.imageSmoothingQuality='high'
 if(n>=10&&n<20){
 return scenes[n-10].b
 }else{
 if(!atlas.complete||!atlas.naturalWidth)throw Error('photo')
 const stamp=(k,x,y,size,angle=0)=>{
 if(k===11)k=main;else if(k===main)k=11
 const [sx,sy,r,b]=boxes[k],w=r-sx,h=b-sy,f=size/Math.max(w,h)
 ctx.save();ctx.translate(x,y);ctx.rotate(angle*Math.PI/180)
 ctx.drawImage(atlas,sx,sy,w,h,-w*f/2,-h*f/2,w*f,h*f);ctx.restore()
 }
 if(n===20){stamp(11,1011,638,965);return cv.toDataURL()}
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
 return cv.toDataURL()
}

const options=['Saját frakciójelvény|Faction insignia|Fraktionsabzeichen|派系徽章|Эмблема группировки|Емблема угруповання']
for(const type of ['Frakciómatricák|Faction patches|Fraktionsaufnäher|派系贴章|Нашивки|Нашивки','Skorpió|Scorpion|Skorpion|蝎子|Скорпион|Скорпіон']){
 for(let i=0;i<10;i++)options.push(type.split('|').map(v=>v+' · '+pad(i)).join('|'))
}
const current=()=>scenes[Number($('style').value.replace(/^zone-fac-/,''))-1]
let cache
function back(index){
 const patch=current()?.patch??11
 if(cache?.patch!==patch||cache.index!==index)cache={index,patch,url:renderBack(index===0?20:index-1,patch)}
 return cache.url
}
function change(){
 if(current()&&$('format').value==='card'){
 $('frontCanvas').checked=true
 if($('backScene').value==='0'){
 $('backScene').value='12'
 $('backFinish').value='1'
 ECCLayout.sync()
 }
 }
 window.ECCBack?.()
}
function open(){
 if(document.body.dataset.level==='basic')document.querySelector('[data-mode=plus]').click()
 if($('format').value!=='card'){$('format').value='card';$('format').dispatchEvent(new Event('change',{bubbles:true}));ECC_APP.refreshStyles(true)}
 if(!current()){
 $('style').value='zone-fac-01';$('code-kind').value='bullseye'
 $('style').dispatchEvent(new Event('change',{bubbles:true}))
 }
 $('frontCanvas').checked=true
 ECC_APP.render()
 $('photo-gallery').open=true
 $('style').scrollIntoView({block:'center'})
}
window.addEventListener('DOMContentLoaded',()=>{
 const link=$('faction-link')
 const localize=()=>link.textContent=W.topic(group)+' →'
 localize();window.addEventListener('ecc:languagechange',localize)
 link.onclick=e=>{e.preventDefault();open()}
 $('style').addEventListener('change',change)
 $('demoBtn').addEventListener('click',()=>{if(current()){change();ECC_APP.render()}})
 $('backScene').addEventListener('input',()=>{if(+$('backScene').value>=9){$('backFinish').value='1';ECCLayout.sync();ECCBack()}})
 if(!atlas.complete)atlas.addEventListener('load',()=>{if(+$('backScene').value>=9)ECCBack()},{once:true})
 if(location.hash==='#factions')open()
})
return {back,options,title:index=>index>=start&&index<start+scenes.length?W(label(index-start)):''}
})()


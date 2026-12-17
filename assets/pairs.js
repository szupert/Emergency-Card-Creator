'use strict';
window.ECCPairs=(()=>{
 const title='Képpárok|Matching pairs|Bildpaare|配套卡面|Парные дизайны|Парні дизайни'
 const names=['Zónaőr|Zone guard|Zonenwächter|区域守卫|Страж Зоны|Вартовий Зони','Moto KLND','Hegyi túra|Mountain trek|Bergtour|登山|Поход в горы|Гірський похід','TRON','Star Wars']
 const look=[
  [298,364,180,'#91fbff','bullseye','#06181e','#a6faff',32],
  [226,344,188,'#bedfff','square','#071221','#dee9f3',62],
  [258,352,228,'#ffe091','square','#2a1105','#ffdda3',78],
  [234,235,224,'#89fbff','bullseye','#001823','#94f6ff',30],
  [206,330,226,'#ffdb93','bullseye','#351705','#ffe3ad',82]
 ]
 const group=ECCGallery.topics.length,backStart=9+ECCFactions.options.length
 const word=(s,k)=>s.includes('|')?(k===undefined?W(s):s.split('|')[k]||W(s)):s
 const labels=names.map(s=>title.split('|').map((t,k)=>t+' · '+word(s,k)).join('|'))
 const ids=names.map((_,i)=>'pair-0'+(i+1))
 const topic=W.topic,scene=W.scene
 ECCGallery.addGroup(['Képpárok','Pairs','#ffc374'],ids.map((id,i)=>[id,...[0,1,2,3].map(k=>word(names[i],k)),...look[i].slice(0,4),ECCPairArt[i][0]]))
 W.topic=(i,k)=>i===group?word(title,k):topic(i,k)
 W.scene=(row,k)=>ids.includes(row[0])?word(names[ids.indexOf(row[0])],k):scene(row,k)
 const get=id=>document.getElementById(id)
 let saved=null
 function forget(){saved=null}
 function apply(i){
  if(i<0){
   if(!saved)return
   for(const [id,[old,auto]] of Object.entries(saved)){
    if(get(id).value===auto)get(id).value=old
   }
   forget()
   get('code-kind').dispatchEvent(new Event('change'))
   ECCLayout.sync()
   ECC_APP.render()
   return
  }
  const [,,,,shape,ink,paper,alpha]=look[i]
  const settings={'code-kind':shape,'code-dot':'block',frontQrInk:ink,frontPaper:paper,frontGuard:0,frontTransparency:alpha,frontQr:100,frontQX:0,frontQY:0,backScene:backStart+i,backFinish:1,backFit:0,backFocus:0}
  saved??={}
  for(const [id,v] of Object.entries(settings)){
   if(!id.startsWith('back'))saved[id]=[saved[id]?.[0]??get(id).value,String(v)]
   get(id).value=v
  }
  get('code-kind').dispatchEvent(new Event('change'))
  ECCFront.forget('frontQr')
  ECCCanvas.forget('backScene')
  ECCLayout.sync()
  ECC_APP.render()
  ECCBack()
 }
 return {labels,backStart,apply,forget,styles:ids.map(id=>'zone-'+id)}
})();

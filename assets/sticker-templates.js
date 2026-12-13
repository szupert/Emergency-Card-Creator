/* ECC v1.5 — original sticker-only SVG templates. Local, no external artwork. */
'use strict';
(()=>{
// Same first 10 fields as the original theme catalog; default shape, layout,
// icon and graphic motif follow. Colors outside the QR never affect its pixels.
const themes=[
 ['st-helmet-ice','Sisak ICE – figyelmeztető','Helmet ICE','Helm ICE','头盔 ICE','#121820','#ffffff','#ffd52b','sticker',0,'circle','signal','helmet','hazard'],
 ['st-rider-orange','Motoros – narancs jelzés','Rider orange','Motorrad orange','摩托橙色','#192027','#ffffff','#ff8a28','sticker',1,'rectangle','rail','motor','slashes'],
 ['st-safety-lime','Láthatósági citromsárga','High-vis lime','Signalgelb','醒目黄绿','#e7f52f','#172018','#172018','sticker',0,'square','signal','alert','checker'],
 ['st-touring','Túramotor – iránytű','Touring compass','Touren-Kompass','旅行罗盘','#173047','#ffffff','#e6bf73','sticker',1,'large','badge','compass','compass'],
 ['st-vintage','Vintage motoros embléma','Vintage rider','Vintage Motorrad','复古摩托','#f7e9ca','#30261e','#a34a24','sticker',0,'circle','badge','motor','rings'],
 ['st-motocross','Motocross – versenycsík','Motocross stripes','Motocross Streifen','越野摩托','#242027','#ffffff','#ff7569','sticker',0,'rectangle','rail','helmet','chevrons'],
 ['st-city-cycle','Városi kerékpáros','Urban cyclist','Stadtrad','城市骑行','#e8f7f4','#17352f','#08705d','sticker',1,'square','clean','bike','blocks'],
 ['st-mtb','Mountain bike – erdei','Mountain bike','Mountainbike Wald','山地自行车','#243b30','#ffffff','#bada86','sticker',0,'large','trail','bike','topo'],
 ['st-road-cycle','Országúti kerékpár','Road cycling','Rennrad','公路骑行','#f4f8ff','#142c49','#235eae','sticker',1,'rectangle','rail','bike','speed'],
 ['st-snow','Sísisak – jégkék','Ski helmet','Skihelm Eisblau','滑雪头盔','#143e5b','#ffffff','#a6ecff','sticker',0,'circle','trail','snow','peaks'],
 ['st-hiking','Túrázó – topográfia','Hiker topo','Wandern Topografie','徒步地形','#f2edd8','#233b29','#3c6b39','sticker',1,'large','trail','mountain','topo'],
 ['st-running','Futó – lendület','Runner','Laufen','跑步','#2f234b','#ffffff','#ffb8e3','sticker',0,'square','rail','run','speed'],
 ['st-water','Vízi sport – hullám','Water sports','Wassersport','水上运动','#0b4261','#ffffff','#85e3f2','sticker',1,'circle','badge','wave','waves'],
 ['st-flight','Repülősport – szárny','Air sports','Flugsport','航空运动','#e9eff7','#172e46','#35658c','sticker',0,'rectangle','clean','wing','compass'],
 ['st-car','Autós – műszerfal','Car dashboard','Auto Armaturenbrett','车载仪表','#273443','#ffffff','#f6bc61','sticker',1,'rectangle','badge','car','grid'],
 ['st-work','Munkavédelmi sisak','Work helmet','Schutzhelm','安全帽','#ffe4a0','#211c14','#854100','sticker',0,'square','signal','hardhat','hazard'],
 ['st-travel','Utazó – poggyász','Travel luggage','Reisegepäck','旅行行李','#fff4e7','#35233a','#813c83','sticker',1,'rectangle','clean','bag','blocks'],
 ['st-medical','Egészségügyi figyelmeztető','Medical alert','Medizinischer Hinweis','医疗提示','#ffffff','#202127','#9f1834','sticker',0,'square','signal','pulse','pulse'],
 ['st-home','Otthoni – nagybetűs','Home large print','Zuhause Großschrift','家用大字','#fbf7f0','#182b39','#315c70','sticker',1,'large','clean','home','frame'],
 ['st-mono','Fekete-fehér gravír','Monochrome engraving','Schwarz-Weiß Gravur','黑白雕刻','#ffffff','#111111','#111111','sticker',0,'circle','clean','info','frame']
];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const rect=(x,y,w,h,fill,rx=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`;
// 40×40 mm QR is rendered only by the existing verified QR engine.
// This helper draws independent vector pictograms; no medical claims or logos.
const icons={
 helmet:'M3 16a9 9 0 0 1 18 0v3H9l-3-4H3z M9 10h10 M9 10l3 5h9',
 motor:'M5 18a4 4 0 1 0 0 .1 M19 18a4 4 0 1 0 0 .1 M5 18l6-9h5l3 9 M5 18h8l3-9 M10 9H7 M16 9l-1-4h5',
 alert:'M12 2L22 21H2Z M12 8v6 M12 18v.1',
 compass:'M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20z M16 8l-3 5-5 3 3-5z',
 bike:'M5 18a4 4 0 1 0 0 .1 M19 18a4 4 0 1 0 0 .1 M5 18l6-10 5 10H5 M19 18l-3-10h4 M9 8h4',
 snow:'M12 2v20 M3.34 7l17.32 10 M3.34 17L20.66 7 M8 4l4 4 4-4 M8 20l4-4 4 4 M3 11l5-1-1-5 M21 13l-5 1 1 5 M3 13l5 1-1 5 M21 11l-5-1 1-5',
 mountain:'M2 20L9 6l4 7 3-5 6 12z M6 12l3 2 2-3',
 run:'M15 4a2 2 0 1 0 0 .1 M5 11l5-4 4 2 4 4 4-1 M12 9l-3 6 5 3-2 5 M9 15l-5 5H1',
 wave:'M2 9q5-6 10 0t10 0 M2 15q5-6 10 0t10 0 M2 21q5-6 10 0t10 0',
 wing:'M2 10h8l2-8 2 8h8l-1 3-7 2v5l-2 2-2-2v-5l-7-2z',
 car:'M3 11l3-6h12l3 6v8H3z M3 11h18 M6 15h2 M16 15h2 M6 19v3 M18 19v3',
 hardhat:'M2 19h20 M4 18v-3a8 8 0 0 1 16 0v3 M12 5v8 M8 7v4 M16 7v4',
 bag:'M4 8h16v13H4z M9 8V5h6v3 M8 8v13 M16 8v13',
 pulse:'M2 12h5l3-7 4 14 3-7h5',
 home:'M2 11l10-9 10 9 M5 10v12h14V10 M10 22v-7h4v7',
 info:'M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20z M12 11v6 M12 7v.1'
};
// Use a group for the icon (not another nested SVG); existing consumers use
// the single nested SVG to find the QR in the render/export regression tests.
function iconGroup(key,x,y,size,color){return `<g transform="translate(${x} ${y}) scale(${size/24})" fill="none" stroke="${color}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" data-ecc-icon="${key}"><path d="${icons[key]||icons.info}"/></g>`;}
function texture(kind,w,h,c){const line=(d,sw=4,op=.3)=>`<path d="${d}" stroke="${c}" stroke-width="${sw}" stroke-opacity="${op}" fill="none"/>`;let s='';
 switch(kind){
 case 'hazard':case 'slashes':case 'speed': for(let i=-h;i<w;i+=kind==='hazard'?65:105)s+=line(`M${i} ${h}l${h} ${-h}`,kind==='hazard'?26:12,.20);break;
 case 'checker':for(let x=0;x<w;x+=40)for(let y=0;y<h;y+=40)if((x/40+y/40)%2===0)s+=`<rect x="${x}" y="${y}" width="40" height="40" fill="${c}" opacity=".10"/>`;break;
 case 'compass':case 'rings':for(let r=60;r<Math.max(w,h);r+=kind==='rings'?28:64)s+=`<circle cx="${w/2}" cy="${h/2}" r="${r}" fill="none" stroke="${c}" stroke-width="3" opacity=".2"/>`;if(kind==='compass')for(let a=0;a<360;a+=30)s+=`<path transform="rotate(${a} ${w/2} ${h/2})" d="M${w/2} 7V45" stroke="${c}" stroke-width="4"/>`;break;
 case 'chevrons':for(let x=-h/2;x<w;x+=115)s+=line(`M${x} 0l${h/2} ${h/2} ${-h/2} ${h/2}`,16,.16);break;
 case 'blocks':s+=`<path d="M0 0H${w*.4}L0 ${h*.55}Z M${w} ${h}H${w*.6}L${w} ${h*.45}Z" fill="${c}" opacity=".18"/>`;break;
 case 'topo':for(let k=-150;k<h+150;k+=42)s+=line(`M-20 ${k}q${w/4} -95 ${w/2} 0t${w/2+20} 0`,3,.22);break;
 case 'peaks':for(let k=0;k<4;k++)s+=line(`M-20 ${h-k*130}l${w*.26} -130 ${w*.19} 75 ${w*.23} -90 ${w*.4} 170`,5,.2);break;
 case 'waves':for(let k=-50;k<h+60;k+=60)s+=line(`M-20 ${k}q${w/4} -65 ${w/2} 0t${w/2+20} 0`,5,.24);break;
 case 'grid':for(let x=10;x<w;x+=45)s+=line(`M${x} 0V${h}`,2,.14);for(let y=10;y<h;y+=45)s+=line(`M0 ${y}H${w}`,2,.14);break;
 case 'pulse':for(let y=60;y<h;y+=160)s+=line(`M0 ${y}H${w*.33}l18 -25 22 54 20 -90 26 61H${w}`,5,.12);break;
 case 'frame':s+=`<rect x="18" y="18" width="${w-36}" height="${h-36}" rx="18" stroke="${c}" stroke-width="2" stroke-dasharray="12 9" fill="none" opacity=".26"/>`;break;
 }return s;}
function render(d,q,a,hp){const {qrSvg,textLine,shape,scan,artwork,fit,opacity,lang}=hp;const bg=a[5],fg=a[6],c=a[7],layout=a[11],mark=a[12],motif=a[13];const w=shape==='circle'?650:shape==='square'?600:shape==='large'?800:700,h=shape==='rectangle'?450:w;const circ=shape==='circle';const clip=circ?`<circle cx="${w/2}" cy="${h/2}" r="${w/2-3}"/>`:`<rect x="3" y="3" width="${w-6}" height="${h-6}" rx="${layout==='clean'?14:26}"/>`;
 // All styling is clipped, including user artwork; QR is opaque white and
 // drawn at the same 400 SVG-unit (=40 mm) size as the original templates.
 let s=`<defs><clipPath id="ecc-sticker-clip">${clip}</clipPath></defs><g clip-path="url(#ecc-sticker-clip)">${rect(0,0,w,h,bg)}`;
 s+=texture(motif,w,h,c);
 if(artwork&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(artwork))s+=`<image x="0" y="0" width="${w}" height="${h}" href="${esc(artwork)}" opacity="${opacity}" preserveAspectRatio="xMidYMid ${fit==='contain'?'meet':'slice'}"/>`;
 // Contrasting, opaque caption panels ensure that text remains readable
 // even with a 100% custom background. No art overlaps the QR quiet zone.
 const plate=(x,y,W,H,rx=12)=>rect(x,y,W,H,bg,rx);
 const stripe=layout==='signal', rail=layout==='rail', badge=layout==='badge', trail=layout==='trail';
 const offline='OFFLINE';
 if(shape==='rectangle'){
  const qx=a[9]?276:24, side=a[9]?18:435, sw=247,cx=side+sw/2;
  s+=plate(side,17,sw,416,17);
  if(stripe||rail)s+=rect(side+8,26,sw-16,9,c,4);
  if(badge)s+=`<circle cx="${cx}" cy="76" r="47" fill="none" stroke="${c}" stroke-width="3"/>`;
  s+=iconGroup(mark,cx-31,44,62,c);
  s+=textLine('EMERGENCY',cx,145,sw-18,32,fg,21,'middle');s+=textLine('CARD',cx,183,sw-18,36,fg,23,'middle');
  s+=textLine(offline,cx,220,sw-24,22,c,17,'middle');
  if(stripe||rail){s+=rect(side+9,243,sw-18,64,fg,8);s+=textLine(scan,cx,283,sw-32,26,bg,18,'middle');}else{s+=textLine(scan,cx,278,sw-24,27,fg,18,'middle');s+=`<path d="M${side+20} 292H${side+sw-20}" stroke="${c}" stroke-width="3"/>`;}
  s+=textLine('Powered by',cx,377,sw-28,16,fg,14,'middle');s+=textLine('Kisstontour',cx,403,sw-22,21,fg,15,'middle');
  s+=qrSvg(q,qx,25,400);
 }else{
  const cx=w/2,y=circ?125:shape==='large'?180:100;
  const headerY=circ?52:shape==='large'?59:17, headerW=circ?370:Math.min(w-42,590), headerH=circ?64:shape==='large'?100:69;
  const footY=y+408,footW=circ?378:Math.min(w-40,600),footH=circ?70:shape==='large'?110:76;
  s+=plate(cx-headerW/2,headerY,headerW,headerH,12)+plate(cx-footW/2,footY,footW,footH,12);
  if(stripe||rail){s+=rect(cx-headerW/2+8,headerY+5,headerW-16,5,c,2);}
  const iconSize=shape==='large'?58:40,iy=headerY+(headerH-iconSize)/2;
  s+=iconGroup(mark,cx-headerW/2+13,iy,iconSize,c);
  const hx=cx+iconSize*.30+7,titleW=headerW-iconSize-38;
  s+=textLine('EMERGENCY CARD',hx,headerY+headerH*.54,titleW,shape==='large'?35:29,fg,19,'middle');
  s+=textLine(offline,hx,headerY+headerH*.83,titleW,18,c,14,'middle');
  if(stripe||rail){s+=rect(cx-footW/2+8,footY+5,footW-16,35,fg,6);s+=textLine(scan,cx,footY+31,footW-28,25,bg,18,'middle');}else{s+=textLine(scan,cx,footY+30,footW-24,27,fg,18,'middle');}
  s+=textLine('Powered by Kisstontour',cx,footY+58,footW-20,16,fg,14,'middle');
  if(shape==='large'&&trail)s+=`<path d="M${cx-200} ${footY+79}l90 -18 50 14 60 -27 65 21 55 -14 80 24" stroke="${c}" stroke-width="3" fill="none"/>`;
  s+=qrSvg(q,cx-200,y,400);
 }
 s+='</g>';
 const border=layout==='clean'?3:layout==='signal'?8:layout==='badge'?6:4;
 s+=circ?`<circle cx="${w/2}" cy="${h/2}" r="${w/2-5}" fill="none" stroke="${c}" stroke-width="${border}"/>`:`<rect x="5" y="5" width="${w-10}" height="${h-10}" rx="${layout==='clean'?14:26}" fill="none" stroke="${c}" stroke-width="${border}"/>`;
 if(badge&&circ)s+=`<circle cx="${w/2}" cy="${h/2}" r="${w/2-14}" fill="none" stroke="${c}" stroke-width="2"/>`;
 return {w,h,mmw:w/10,mmh:h/10,s};
}
window.ECC_STICKERS=Object.freeze({themes:Object.freeze(themes),render});
})();

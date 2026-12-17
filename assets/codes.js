'use strict';
window.ECC_CODES=(()=>{
const kinds=['square','round','disk','diamond','hex','oct','shield','heart','star','flower','micro','rmqr','rim','bullseye'];
const labels={
 ru:'Квадрат|Скруглённый|Круг|Ромб|Шестиугольник|Восьмиугольник|Щит|Сердце|Звезда|Цветок|Micro QR|rMQR · прямоугольник|Круг · ободок|Круг · круглые метки',uk:'Квадрат|Заокруглений|Коло|Ромб|Шестикутник|Восьмикутник|Щит|Серце|Зірка|Квітка|Micro QR|rMQR · прямокутник|Коло · обідок|Коло · круглі мітки',hu:'Négyzet|Lekerekített|Kör|Rombusz|Hatszög|Nyolcszög|Pajzs|Szív|Csillag|Virág|Micro QR|rMQR · téglalap|Kör · fekete perem|Kör · kerek szemek',
 en:'Square|Rounded|Circle|Diamond|Hexagon|Octagon|Shield|Heart|Star|Flower|Micro QR|rMQR · rectangle|Circle · rim|Circle · round eyes',
 de:'Quadrat|Abgerundet|Kreis|Raute|Sechseck|Achteck|Schild|Herz|Stern|Blume|Micro QR|rMQR · Rechteck|Kreis · Rand|Kreis · runde Augen',
 'zh-CN':'方形|圆角|圆形|菱形|六边形|八边形|盾形|心形|星形|花形|微型 QR|矩形 rMQR|圆形边框|圆形定位'};
const pi=Math.PI;
function paper(q){
 const color=/^#[0-9a-f]{6}$/i.test(q.paper)?q.paper:'#ffffff'
 const opacity=1-Math.max(0,Math.min(100,Number(q.transparency)||0))/100
 return 'fill="'+color+'" fill-opacity="'+opacity+'"'
}
// Fit the real QR matrix as large as possible in the circular face.
// Only the decorative outer cells are clipped. Finder and data modules are whole.
function tightCircular(q){
 const n=q.n,mid=n/2,positions=[[0,0],[n-7,0],[0,n-7]];
 const finder=(x,y)=>(x<7&&y<7)||(x>=n-7&&y<7)||(x<7&&y>=n-7);
 let extent=0,modules='',eyes='',decor='';
 const distance=(x,y)=>Math.hypot(x-mid,y-mid);
 const addExtent=(x,y)=>{extent=Math.max(extent,distance(x,y),distance(x+1,y),distance(x,y+1),distance(x+1,y+1))};
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  if(!q.isDark(y,x)||finder(x,y))continue;
  addExtent(x,y);
  modules+='<path d="M'+x+' '+y+'h1v1h-1Z"/>';
 }
 for(const [x,y] of positions){
  extent=Math.max(extent,distance(x+3.5,y+3.5)+3.5);
  eyes+='<g transform="translate('+x+' '+y+')"><circle cx="3.5" cy="3.5" r="3" fill="none" stroke="black" stroke-width="1"/><circle cx="3.5" cy="3.5" r="1.5" fill="black"/></g>';
 }
 const scale=49.75/extent,radius=49.75/scale,edge=Math.ceil(radius-mid)+2;
 const gap=n>37?2:1;
 for(let y=-edge;y<n+edge;y++)for(let x=-edge;x<n+edge;x++){
  if(x>=-gap&&x<n+gap&&y>=-gap&&y<n+gap)continue;
  if((x<8&&y<8)||(x>=n-8&&y<8)||(x<8&&y>=n-8))continue;
  if(distance(x+.5,y+.5)>radius+.6)continue;
  if(!q.isDark((y+n)%n,(x+n)%n))continue;
  decor+='<path d="M'+x+' '+y+'h1v1h-1Z"/>';
 }
 const transform='translate(50 50) scale('+scale+') translate('+(-mid)+' '+(-mid)+')';
 return '<defs><clipPath id="ecc-tight-disc"><circle cx="50" cy="50" r="49.75"/></clipPath></defs>'+
  '<circle cx="50" cy="50" r="50" '+paper(q)+'/>'+
  '<g clip-path="url(#ecc-tight-disc)"><g transform="'+transform+'" fill="black">'+decor+'</g></g>'+
  '<g transform="'+transform+'" fill="black">'+modules+eyes+'</g>';
}
function circular(q){
 if(q.tight)return tightCircular(q);
 const n=q.n,mid=n/2,ring=q.type==='bullseye',R=Math.ceil(Math.SQRT1_2*n*2)/2,scale=50/(R+2.6);
 let modules='',eyes='';
 const finder=(x,y)=>(x<8&&y<8)||(x>=n-8&&y<8)||(x<8&&y>=n-8)
 for(let y=-Math.ceil(R-mid);y<n+R-mid;y++)for(let x=-Math.ceil(R-mid);x<n+R-mid;x++){
  const inner=x>=0&&y>=0&&x<n&&y<n;
  if(inner){
   if((x<7&&y<7)||(x>=n-7&&y<7)||(x<7&&y>=n-7)||!q.isDark(y,x))continue;
  }else{
   if(Math.hypot(x+.5-mid,y+.5-mid)>R-.65||finder(x,y))continue;
   if(!ring&&x>=-4&&x<n+4&&y>=-4&&y<n+4)continue;
   if(x===-1||x===n||y===-1||y===n)continue;
   if(!q.isDark((y+n)%n,(x+n)%n))continue
  }
  if(q.dot==='stripe'&&!finder(x,y))modules+='<rect x="'+x+'" y="'+(y+.08)+'" width="1.01" height=".84"/>';
  else if(q.dot==='dot')modules+='<circle cx="'+(x+.5)+'" cy="'+(y+.5)+'" r=".49"/>';
  else if(q.dot==='soft')modules+='<rect x="'+x+'" y="'+y+'" width="1" height="1" rx=".23"/>';
  else modules+='<path d="M'+x+' '+y+'h1v1h-1Z"/>';
 }
 for(const [x,y] of [[0,0],[n-7,0],[0,n-7]]){
  eyes+='<g transform="translate('+x+' '+y+')">';
  eyes+='<circle cx="3.5" cy="3.5" r="3" fill="none" stroke="black" stroke-width="1"/><circle cx="3.5" cy="3.5" r="1.5" fill="black"/>'
  eyes+='</g>'
 }
 return '<circle cx="50" cy="50" r="50" '+paper(q)+'/><g transform="translate(50 50) scale('+scale+')">'+(ring?'':'<circle r="'+(R+.12)+'" stroke="black" stroke-width=".76" fill="none"/>')+'<g transform="translate('+(-mid)+' '+(-mid)+')" fill="black">'+modules+eyes+'</g></g>'
}
function compact(type,text){
 const opts=type==='micro'?[undefined]:['R11x27','R13x27','R17x43','R17x59','R17x77','R17x99','R17x139'];
 for(const version of opts)try{
  const args={bcid:type==='micro'?'microqrcode':'rectangularmicroqrcode',text};
  if(version)args.version=version;
  const {pixx:n,pixy:h,pixs}=window.bwipjs.raw(args)[0];
  return {n,h,isDark:(r,c)=>pixs[r*n+c]===1}
 }catch{}
 throw Error('capacity')
}
function prepare(q,text,type='square',dot='block'){
 if(!kinds.includes(type))throw Error('type');

 if(type==='micro'||type==='rmqr')return {...compact(type,text),type,dot:'block'};
 return {...q,type,dot}
}
function shape(type){
 if(type==='disk')return [70,'<circle cx="50" cy="50" r="50"/>'];
 if(type==='round')return [90,'<rect width="100" height="100" rx="14"/>'];
 if(type==='diamond')return [50,'<path d="M50 0L100 50 50 100 0 50Z"/>'];
 if(type==='hex')return [65,'<path d="M25 0H75L100 50 75 100H25L0 50Z"/>'];
 if(type==='oct')return [74,'<path d="M28 0H72L100 28V72L72 100H28L0 72V28Z"/>'];
 if(type==='heart')return [50,'<path d="M50 100C38 88 0 62 0 30C0 1 32 -9 50 15C68 -9 100 1 100 30C100 62 62 88 50 100Z"/>'];
 if(type==='shield')return [62,'<path d="M50 0L97 12Q98 82 50 100Q2 82 3 12Z"/>'];
 if(type==='star'||type==='flower'){
  let d='';const m=type==='star'?16:160;
  for(let j=0;j<m;j++){const a=2*pi*j/m,r=m===16?(j%2?34:50):46+4*Math.cos(10*a);d+=(j?'L':'M')+(50+r*Math.cos(a))+' '+(50+r*Math.sin(a))}
  return [m===16?50:59,'<path d="'+d+'Z"/>']
 }
 return [100,'<rect width="100" height="100"/>']
}
function svg(q,x,y,size){
 const start='<svg x="'+x+'" y="'+y+'" width="'+size+'" height="'+size+'" viewBox="0 0 100 100">';
 if(['rim','bullseye'].includes(q.type))return start+circular(q)+'</svg>';
 const [side,bg]=shape(q.type),h=q.h||q.n,k=side/(q.n+8),height=k*(h+8);
 let path='',dots='';
 for(let r=0;r<h;r++)for(let c=0;c<q.n;c++)if(q.isDark(r,c)){
  const a=c+4,b=r+4;
  if(q.dot==='stripe'&&!((r<8&&(c<8||c>=q.n-8))||(c<8&&r>=h-8)))dots+='<rect x="'+a+'" y="'+(b+.08)+'" width="1.01" height=".84"/>';
  else if(q.dot==='dot' && !((r<8&&(c<8||c>=q.n-8))||(c<8&&r>=h-8)))dots+='<circle cx="'+(a+.5)+'" cy="'+(b+.5)+'" r=".49"/>';
  else if(q.dot==='soft'&&!((r<8&&(c<8||c>=q.n-8))||(c<8&&r>=h-8)))dots+='<rect x="'+a+'" y="'+b+'" width="1" height="1" rx=".22"/>';
  else path+='M'+a+' '+b+'h1v1h-1z'
 }
 const transform='translate('+((100-side)/2)+' '+((100-height)/2)+') scale('+k+')'
 const backing=q.type==='rmqr'?'<rect transform="'+transform+'" width="'+(q.n+8)+'" height="'+(h+8)+'"/>':bg
 return start+'<g '+paper(q)+'>'+backing+'</g><g transform="'+transform+'"><g fill="black"><path d="'+path+'"/>'+dots+'</g></g></svg>'
}
// Assess selected colours only. The actual composited image is checked separately.
function tone(side){
 const field=k=>document.getElementById(side+k)
 let ink=field('QrInk').value,paper=field('Paper').value,transparency=field('Transparency').value
 const light=hex=>hex.slice(1).match(/../g).reduce((sum,v,i)=>{
  const x=parseInt(v,16)/255
  return sum+[.2126,.7152,.0722][i]*(x<=.04045?x/12.92:((x+.055)/1.055)**2.4)
 },0)
 const weak=()=> (light(paper)+.05)/(light(ink)+.05)<4.5
 const guard=field('Guard').value==='1',risk=weak()
 if(guard&&risk){
  ink='#000000'
  if(weak())paper='#ffffff'
 }
 const note=field('InkNote')
 note.hidden=!risk
 if(risk)note.textContent=guard?W('Javított színpár|Adjusted colours|Korrigierte Farben|已校正颜色|Исправленные цвета|Скориговані кольори')+' · '+ink+' / '+paper:
 W('⚠ Gyenge kontraszt. Kapcsold be a javítást.|⚠ Low contrast. Enable correction.|⚠ Geringer Kontrast. Korrektur einschalten.|⚠ 对比度低，请启用校正。|⚠ Слабый контраст. Включите коррекцию.|⚠ Слабкий контраст. Увімкніть корекцію.')
 return {ink,paper,transparency}
}
return {tone,prepare,labels,kinds,shape,svg(q,...rest){const ink=/^#[0-9a-f]{6}$/i.test(q.ink)?q.ink:"#000000";const plain=svg(q,...rest).replace(/(fill|stroke)="black"/g,'$1="'+ink+'"');return q.logo?plain.replace(/<\/svg>$/,'<rect x="43" y="43" width="14" height="14" rx="1" fill="white"/><image x="44" y="44" width="12" height="12" href="'+q.logo+'"/></svg>'):plain}};
})();

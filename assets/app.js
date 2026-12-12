'use strict';
(() => {
const fields=['name','dob','taj','blood','allergy','country','style'];
const t=()=>window.ECC_I18N?.messages||null;
const qroot=document.getElementById('qr-engine');
const preview=document.getElementById('card-preview');
const payloadNode=document.getElementById('payload');
const status=document.getElementById('status');
let lastSVG='',lastMatrix=null,lastText='';
const byId=id=>document.getElementById(id);
const val=id=>byId(id).value.trim();
const xml=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
const scrub=s=>String(s).replace(/[\r\n]/g,' ').replace(/\s+/g,' ').trim();
const sub=s=>scrub(s).normalize('NFC');
const humanDate=s=>/^\d{4}-\d{2}-\d{2}$/.test(s)?s.slice(0,4)+'.'+s.slice(5,7)+'.'+s.slice(8,10)+'.':s;
const truncate=(s,max)=>Array.from(s).slice(0,max).join('');
function getData(){return {name:sub(val('name')),dob:val('dob'),taj:val('taj').replace(/\s/g,''),blood:val('blood'),allergy:sub(val('allergy')),country:val('country').toUpperCase(),style:val('style')};}
function validate(d){if(!d.name)return (t()?.required||'A név kötelező.');if(!/^\d{4}-\d{2}-\d{2}$/.test(d.dob)||isNaN(Date.parse(d.dob))||new Date(d.dob+'T00:00:00Z')>new Date())return (t()?.badDate||'Érvényes születési dátum szükséges.');if(d.taj&&!/^\d{9}$/.test(d.taj))return (t()?.badTaj||'A TAJ 9 számjegy legyen, vagy hagyd üresen.');if(!/^[A-Z]{2}$/.test(d.country))return (t()?.badCountry||'Az országkód két betű legyen.');return ''}
function payload(d){const l=t()?.payloadLabels||['Név','Születés','TAJ','Vércsoport','Allergia','Ország'];const parts=['EMERGENCY CARD',l[0]+': '+d.name,l[1]+': '+humanDate(d.dob)];if(d.taj)parts.push(l[2]+': '+d.taj);if(d.blood)parts.push(l[3]+': '+d.blood);if(d.allergy)parts.push(l[4]+': '+d.allergy);parts.push(l[5]+': '+d.country);return parts.join('\n')}
function getQR(text){qroot.innerHTML='';const maker=new QRCode(qroot,{text,width:400,height:400,correctLevel:QRCode.CorrectLevel.M});const q=maker._oQRCode;return {n:q.getModuleCount(),isDark:(r,c)=>q.isDark(r,c)};}
function qrSvg(q,x,y,size){const cell=size/(q.n+8);let rects=`<rect x="${x}" y="${y}" width="${size}" height="${size}" fill="#fff"/>`;for(let r=0;r<q.n;r++)for(let c=0;c<q.n;c++)if(q.isDark(r,c))rects+=`<rect x="${(x+(c+4)*cell).toFixed(3)}" y="${(y+(r+4)*cell).toFixed(3)}" width="${(cell+.012).toFixed(3)}" height="${(cell+.012).toFixed(3)}" fill="#000"/>`;return rects}
function fitted(s,maxChars,opts={}){const t=truncate(s,maxChars);return {text:xml(t),length:Array.from(s).length>maxChars}}
function svg(d,q){const dark=d.style==='dark',bg=dark?'#15191B':'#fff',fg=dark?'#fff':'#111',accent=dark?'#FFD000':'#111',muted=dark?'#ffde57':'#555';const name=fitted(d.name,32);const ql=t()?.qrLabels||['NÉV / NAME','SZÜLETÉS / DOB','TAJ','VÉRCSOPORT / BLOOD','ALLERGIA / ALLERGY','ORSZÁG / COUNTRY'];const labels=[[ql[0],name.text],[ql[1],xml(humanDate(d.dob))],[ql[2],xml(d.taj?d.taj.replace(/(\d{3})(?=\d)/g,'$1 '):'—')],[ql[3],xml(d.blood||'—')],[ql[4],xml(truncate(d.allergy||'—',34))],[ql[5],xml(d.country)]];let s=`<svg xmlns="http://www.w3.org/2000/svg" width="85.60mm" height="53.98mm" viewBox="0 0 856 540" role="img" aria-label="Offline Emergency Card"><rect width="856" height="540" rx="33" fill="${bg}"/><rect x="18" y="18" width="820" height="504" rx="23" fill="none" stroke="${accent}" stroke-width="8"/><rect x="34" y="34" width="788" height="472" rx="17" fill="none" stroke="${accent}" stroke-width="2"/><g font-family="Arial,Helvetica,sans-serif"><text x="57" y="83" fill="${accent}" font-size="38" font-weight="800" letter-spacing="1.1">✚ EMERGENCY CARD</text><text x="58" y="110" fill="${muted}" font-size="15" font-weight="700" letter-spacing="1.7">${xml(t()?.qrNote||"OFFLINE • SCAN ME • NO INTERNET REQUIRED")}</text>`;
s+=qrSvg(q,53,151,321);
s+=`<text x="214" y="495" fill="${accent}" font-size="23" text-anchor="middle" font-weight="800">SCAN ME!</text>`;
for(let i=0;i<labels.length;i++){const y=165+i*56;s+=`<text x="412" y="${y}" font-size="15" font-weight="700" fill="${muted}" letter-spacing=".5">${labels[i][0]}</text><text x="412" y="${y+28}" font-size="${i===0?(Array.from(d.name).length>22?17:26):23}" font-weight="700" fill="${fg}">${labels[i][1]}</text>`;if(i<5)s+=`<line x1="412" y1="${y+34}" x2="792" y2="${y+34}" stroke="${accent}" opacity=".28"/>`}
s+=`</g></svg>`;return s}
function render(){const d=getData(),error=validate(d);if(error){lastSVG='';lastText='';lastMatrix=null;preview.innerHTML='';payloadNode.textContent='';status.textContent='⚠ '+error;status.style.color='#aa2929';return}try{const text=payload(d),q=getQR(text);lastMatrix=q;lastText=text;lastSVG=svg(d,q);preview.innerHTML=lastSVG;payloadNode.textContent=text;status.textContent=`${q.n>65?'⚠ Sűrű QR – nyomtatás után különösen fontos a fizikai próba.':'Kész'} • ${new TextEncoder().encode(text).length} byte szöveg • QR ${q.n}×${q.n} modul • helyben generálva`;status.style.color=q.n>65?'#9b6811':'#466054'}catch(err){console.error(err);lastSVG='';status.textContent='QR-generálási hiba: '+err.message;status.style.color='#aa2929'}}
function download(name,blob){const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1200)}
function exportSVG(){if(lastSVG)download('EmergencyCard_85.60x53.98mm.svg',new Blob([lastSVG],{type:'image/svg+xml;charset=utf-8'}))}
async function pngFromSVG(str,width,height=null){const b=new Blob([str],{type:'image/svg+xml;charset=utf-8'}),url=URL.createObjectURL(b);try{const img=new Image();await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=reject;img.src=url});const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height||Math.round(width*540/856);const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);return await new Promise(resolve=>canvas.toBlob(resolve,'image/png'))}finally{URL.revokeObjectURL(url)}}
byId('svgBtn').onclick=exportSVG;
byId('pngBtn').onclick=async()=>{if(lastSVG)download('EmergencyCard_600dpi.png',await pngFromSVG(lastSVG,2022))};
byId('qrBtn').onclick=async()=>{if(!lastMatrix)return;const s=`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">${qrSvg(lastMatrix,0,0,600)}</svg>`;const b=await pngFromSVG(s,1200,1200);download('EmergencyCard_offline_QR.png',b)};
byId('txtBtn').onclick=()=>download('EmergencyCard_offline_adatok.txt',new Blob([lastText+'\n'],{type:'text/plain;charset=utf-8'}));
byId('printBtn').onclick=()=>window.print();
let scheduled=false;for(const id of fields)for(const e of ['input','change'])byId(id).addEventListener(e,()=>{if(!scheduled){scheduled=true;requestAnimationFrame(()=>{scheduled=false;render()})}});
window.addEventListener('ecc:languagechange',render);
render();
})();
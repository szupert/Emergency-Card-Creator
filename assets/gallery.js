'use strict';
window.ECCGallery = (() => {
  const topics = [["Zóna · Anomáliák","Zone anomalies","#ffce76"],["Motoros túrák","Motorcycle touring","#ffd784"],["Terep és quad","Off-road adventures","#ffbc88"],["Versenypálya","Motorsport","#ffb39e"],["Veterán autók","Classic cars","#ffe6b4"],["Vasút","Railways","#a3e6ff"],["Repülés","Aviation","#abeaff"],["Vízi világ","Sailing","#85ebff"],["Kerékpártúra","Cycling","#c6fda3"],["Hegyi expedíció","Mountain expeditions","#aff8ff"],["Tábortűz","Campfire stories","#ffcc86"],["Vadvilág","Wildlife","#ffe991"],["Kutyák","Dogs","#ffdba8"],["Macskák","Cats","#ffe3c3"],["Ló és lovas","Horses","#ffdaac"],["Mélytenger","Deep ocean","#88ffec"],["Űrutazás","Space travel","#c3c6ff"],["Neonváros","Neon city","#fcaff6"],["Sárkányok","Dragons","#ffd78d"],["Mesebeli erdő","Enchanted forest","#ffcdf9"]];
  const rows = window.ECC_ZONES, start = rows.length;
  const pending = new Map();
  const pad = n => String(n).padStart(2,'0');
  topics.forEach(([hu,en,c],i) => {
    for(let n=1;n<=20;n++){
      const label=' · '+pad(n);
      const x=[0,1,2,8,11,12,13,14,17,18,19].includes(i)?331:i===10?249:178;
      rows.push(['art-'+pad(i+1)+'-'+pad(n),hu+label,en+label,en+label,en+label,i===0&&n===1?319:x,i===0&&n===1?280:384,i===0&&n===1?157:204,c,null]);
    }
  });
  const group = index => Math.floor((index-start)/20);
  function install(i,images) {
    if(images.length!==20)throw Error('Missing artwork');
    images.forEach((url,j)=>{rows[start+i*20+j][9]=url});
  }
  function load(i){
    if(i<0||rows[start+i*20][9])return Promise.resolve();
    if(!pending.has(i)){
      pending.set(i,new Promise((resolve,reject)=>{
        const script=document.createElement('script');
        script.onload=()=>rows[start+i*20][9]?resolve():reject();
        script.onerror=()=>{pending.delete(i);script.remove();reject()};
        script.src='assets/gallery/'+i+'.js';
        document.head.append(script);
      }));
    }
    return pending.get(i);
  }
  function mount(select,studio){
    const box=document.createElement('details'), title=document.createElement('summary'),
          menu=document.createElement('select'), grid=document.createElement('div');
    box.id='photo-gallery';
    box.style.cssText='margin:.6em 0;break-inside:avoid';
    title.style.cssText='font-size:15px;cursor:pointer;font-weight:700;padding:8px 0';
    grid.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(min(88px,100%),1fr));gap:5px;margin:6px 0';
    box.append(title,menu,grid);
    select.closest('label').after(box);
    const index=()=>studio?Number(select.value):rows.findIndex(r=>'zone-'+r[0]===select.value);
    const hu=()=>studio||window.ECC_I18N.language==='hu';
    function localize(){
      title.textContent=W('Képes választó|Photo gallery|Galerie|图库|Галерея|Галерея')+' · 20 × 20';
      menu.setAttribute('aria-label',W('Téma|Theme|Thema|主题|Тема|Тема'));
      const old=menu.value;
      menu.replaceChildren(new Option(W('Zónaőr|Zone|Zone|区域|Зона|Зона')+' · 6','-1'),...topics.map((t,i)=>new Option(W.topic(i),i)));
      menu.value=old||'0';
    }
    let epoch=0;
    async function draw(){
      if(!box.open||box.hidden)return;
      const ticket=++epoch, i=Number(menu.value);
      grid.textContent=W('Betöltés|Loading|Laden|加载中|Загрузка|Завантаження')+'…';
      try{await load(i)}catch{if(ticket===epoch)grid.textContent=W('Nyisd meg újra.|Reopen to retry.|Erneut öffnen.|请重新打开。|Откройте снова.|Відкрийте знову.');return}
      if(ticket!==epoch)return;
      grid.replaceChildren();
      const first=i<0?0:start+i*20;
      rows.slice(first,i<0?start:first+20).forEach((row,n)=>{
        const button=document.createElement('button'),img=document.createElement('img');
        button.type='button';
        button.style.cssText='position:relative;display:block;padding:0;border:0;border-radius:6px;overflow:hidden;margin:0;width:100%;cursor:pointer;min-height:0';
        button.title=img.alt=W.scene(row);
        button.dataset.scene=first+n;
        img.src=row[9];img.style.cssText='width:100%;display:block;aspect-ratio:1.586;object-fit:cover';
        const tag=document.createElement('span');
        tag.textContent=pad(n+1);tag.style.cssText='position:absolute;bottom:0;right:0;background:#101722d9;color:white;font:600 11px system-ui;padding:2px 5px';
        button.append(img,tag);
        button.onclick=()=>{
          select.value=studio?String(first+n):'zone-'+row[0];
          select.dispatchEvent(new Event('change',{bubbles:true}));
          mark();
        };
        grid.append(button);
      });
      mark();
    }
    function mark(){
      const selected=index();
      grid.querySelectorAll('button').forEach(b=>{
        const active=Number(b.dataset.scene)===selected;
        b.setAttribute('aria-pressed',String(active));
        b.style.outline=active?'3px solid #ec9c23':'';
        b.style.outlineOffset='-3px';
      });
    }
    localize();menu.onchange=draw;box.ontoggle=draw;
    window.addEventListener('ecc:languagechange',()=>{localize();draw()});
    let previous;
    return function sync(){
      box.hidden=!studio&&document.getElementById('format').value!=='card';
      const k=index();
      if(previous===k)return;
      previous=k;
      if(k>=0&&String(group(k))!==menu.value){menu.value=group(k);draw()}
      else mark();
    };
  }
  function frame(index,size){
  const [,,,,,x,y,,color]=window.ECC_ZONES[index];
  const r=size/2+8;
  const style=[0,1,1,1,2,2,3,3,1,3,2,3,4,4,2,4,0,0,2,4][group(index)];
  const lines=[
    '<path d="M75 17H34L17 34V78M781 17h41l17 17v44M17 462v44l17 17h41M839 462v44l-17 17h-41M470 111h339M470 473h339"/><circle cx="'+x+'" cy="'+y+'" r="'+(r+6)+'" stroke-dasharray="3 9"/>',
    '<path d="M0 16h335l18 13h63M440 511h68l18 13h330M470 111h266m8 0h24m8 0h16m8 0h9M470 473h339" stroke-width="4"/>',
    '<rect x="14" y="14" width="828" height="512" rx="18"/><rect x="20" y="20" width="816" height="500" rx="13" stroke-width="1"/><path d="M470 111h158l10 -5 10 5h161M470 473h158l10 5 10 -5h161"/>',
    '<path d="M452 43v49M452 132v319M452 486v18M470 111h92M470 473h92" stroke-width="4" stroke-linecap="round"/>',
    '<rect x="14" y="14" width="828" height="512" rx="48"/><path d="M470 111q83 -6 166 0t173 0M470 473q83 6 166 0t173 0"/>'
  ];
  return '<g stroke="'+color+'" stroke-width="2" fill="none" stroke-opacity=".92">'+lines[style]+'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke-width="3"/></g>';
}

  return {frame,start,topics,install,load,group,mount};
})();

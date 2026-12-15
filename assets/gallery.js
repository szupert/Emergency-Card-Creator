'use strict';
window.ECCGallery = (() => {
  const topics = [["Zóna · Anomáliák","Zone anomalies","#ffce76"],["Motoros túrák","Motorcycle touring","#ffd784"],["Terep és quad","Off-road adventures","#ffbc88"],["Versenypálya","Motorsport","#ffb39e"],["Veterán autók","Classic cars","#ffe6b4"],["Vasút","Railways","#a3e6ff"],["Repülés","Aviation","#abeaff"],["Vízi világ","Sailing","#85ebff"],["Kerékpártúra","Cycling","#c6fda3"],["Hegyi expedíció","Mountain expeditions","#aff8ff"],["Tábortűz","Campfire stories","#ffcc86"],["Vadvilág","Wildlife","#ffe991"],["Kutyák","Dogs","#ffdba8"],["Macskák","Cats","#ffe3c3"],["Ló és lovas","Horses","#ffdaac"],["Mélytenger","Deep ocean","#88ffec"],["Űrutazás","Space travel","#c3c6ff"],["Neonváros","Neon city","#fcaff6"],["Sárkányok","Dragons","#ffd78d"],["Mesebeli erdő","Enchanted forest","#ffcdf9"]];
  topics.push(...[["Futurama","Futurama","#6ce8bc"],["Amerikai fater","American Dad!","#ffc76d"],["South Park","South Park","#91e1ff"],["Rick és Morty","Rick and Morty","#bbfa79"],["Avatar","Avatar","#73ecff"],["Jégvarázs","Frozen","#a1dfff"],["TRON","TRON","#63eaff"],["Star Wars","Star Wars","#ffe779"]]);
  const rows = window.ECC_ZONES, start = rows.length;
  const pending = new Map();
  const pad = n => String(n).padStart(2,'0');
  const offsets=[], counts=[20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20];
  topics.forEach(([hu,en,c],i) => {
    offsets.push(rows.length);
    for(let n=1;n<=counts[i];n++){
      const label=' · '+pad(n);
      const x=i>=20?245:[0,1,2,8,11,12,13,14,17,18,19].includes(i)?331:i===10?249:178;
      rows.push(['art-'+pad(i+1)+'-'+pad(n),hu+label,en+label,en+label,en+label,i===0&&n===1?319:x,i===0&&n===1?280:384,i===0&&n===1?157:204,c,null]);
    }
  });
  const focalPoints={"0":[319,280,157],"1":[355,300,169],"2":[363,317,178],"3":[300,290,172],"4":[325,271,173],"5":[284,283,174],"6":[293,254,163],"7":[281,224,163],"8":[300,329,176],"9":[293,215,164],"10":[300,236,163],"11":[270,269,169],"12":[291,274,167],"13":[319,198,160],"14":[263,248,172],"15":[284,241,163],"16":[300,298,180],"17":[350,255,162],"18":[302,266,167],"19":[275,229,168],"400":[154,326,174],"401":[204,388,190],"402":[204,388,190],"403":[204,388,190],"404":[204,388,190],"405":[204,388,190],"406":[204,388,190],"407":[204,388,190],"408":[204,388,190],"409":[204,388,190],"410":[204,388,190],"411":[204,388,190],"412":[204,388,190],"413":[204,388,190],"414":[204,388,190],"415":[204,388,190],"416":[204,388,190],"417":[204,388,190],"418":[204,388,190],"419":[204,388,190],"420":[235,389,183],"421":[204,388,190],"422":[204,388,190],"423":[204,388,190],"424":[204,388,190],"425":[204,388,190],"426":[204,388,190],"427":[204,388,190],"428":[204,388,190],"429":[204,388,190],"430":[204,388,190],"431":[204,388,190],"432":[204,388,190],"433":[204,388,190],"434":[204,388,190],"435":[204,388,190],"436":[204,388,190],"437":[204,388,190],"438":[204,388,190],"439":[204,388,190],"440":[318,393,182],"441":[204,388,190],"442":[204,388,190],"443":[204,388,190],"444":[204,388,190],"445":[204,388,190],"446":[204,388,190],"447":[204,388,190],"448":[204,388,190],"449":[204,388,190],"450":[204,388,190],"451":[204,388,190],"452":[204,388,190],"453":[204,388,190],"454":[204,388,190],"455":[204,388,190],"456":[204,388,190],"457":[204,388,190],"458":[204,388,190],"459":[204,388,190],"460":[225,370,188],"461":[204,388,190],"462":[204,388,190],"463":[204,388,190],"464":[204,388,190],"465":[204,388,190],"466":[204,388,190],"467":[204,388,190],"468":[204,388,190],"469":[204,388,190],"470":[204,388,190],"471":[204,388,190],"472":[204,388,190],"473":[204,388,190],"474":[204,388,190],"475":[204,388,190],"476":[204,388,190],"477":[204,388,190],"478":[204,388,190],"479":[204,388,190],"480":[225,370,192],"481":[204,388,190],"482":[204,388,190],"483":[204,388,190],"484":[204,388,190],"485":[204,388,190],"486":[204,388,190],"487":[204,388,190],"488":[204,388,190],"489":[204,388,190],"490":[204,388,190],"491":[204,388,190],"492":[204,388,190],"493":[204,388,190],"494":[204,388,190],"495":[204,388,190],"496":[204,388,190],"497":[204,388,190],"498":[204,388,190],"499":[204,388,190],"500":[270,384,185],"501":[204,388,190],"502":[204,388,190],"503":[204,388,190],"504":[204,388,190],"505":[204,388,190],"506":[204,388,190],"507":[204,388,190],"508":[204,388,190],"509":[204,388,190],"510":[204,388,190],"511":[204,388,190],"512":[204,388,190],"513":[204,388,190],"514":[204,388,190],"515":[204,388,190],"516":[204,388,190],"517":[204,388,190],"518":[204,388,190],"519":[204,388,190],"520":[234,235,208],"521":[208,312,177],"522":[204,388,190],"523":[204,388,190],"524":[204,388,190],"525":[204,388,190],"526":[204,388,190],"527":[204,388,190],"528":[204,388,190],"529":[204,388,190],"530":[204,388,190],"531":[204,388,190],"532":[204,388,190],"533":[204,388,190],"534":[204,388,190],"535":[204,388,190],"536":[204,388,190],"537":[204,388,190],"538":[204,388,190],"539":[204,388,190],"540":[213,385,190],"541":[203,257,220],"542":[204,388,190],"543":[204,388,190],"544":[204,388,190],"545":[204,388,190],"546":[204,388,190],"547":[204,388,190],"548":[204,388,190],"549":[204,388,190],"550":[204,388,190],"551":[204,388,190],"552":[204,388,190],"553":[204,388,190],"554":[204,388,190],"555":[204,388,190],"556":[204,388,190],"557":[204,388,190],"558":[204,388,190],"559":[204,388,190]};
  for(const [id,xyz] of Object.entries(focalPoints))rows[start+Number(id)].splice(5,3,...xyz);
  rows[start+264][7]+=20;
  const group = index => index<start?-1:offsets.findIndex((first,i)=>index>=first&&index<first+counts[i]);
  const range = i => [offsets[i],offsets[i]+counts[i]];
  function install(i,images) {
    if(images.length!==counts[i])throw Error('Missing artwork');
    images.forEach((url,j)=>{rows[offsets[i]+j][9]=url});
  }
  function load(i){
    if(i<0||rows[offsets[i]][9])return Promise.resolve();
    if(!pending.has(i)){
      pending.set(i,new Promise((resolve,reject)=>{
        const script=document.createElement('script');
        script.onload=()=>rows[offsets[i]][9]?resolve():reject();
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
      title.textContent=W('Képes választó|Photo gallery|Galerie|图库|Галерея|Галерея')+' · '+rows.length;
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
      const first=i<0?0:offsets[i];
      rows.slice(first,i<0?start:first+counts[i]).forEach((row,n)=>{
        const button=document.createElement('button'),img=document.createElement('img');
        button.type='button';
        button.style.cssText='position:relative;display:block;padding:0;border:0;border-radius:6px;overflow:hidden;margin:0;width:100%;cursor:pointer;min-height:0';
        button.title=img.alt=W.scene(row);
        button.dataset.scene=first+n;
        img.loading="lazy";img.decoding="async";img.src=row[9];img.style.cssText='width:100%;display:block;aspect-ratio:1.586;object-fit:cover';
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
  const style=[0,1,1,1,2,2,3,3,1,3,2,3,4,4,2,4,0,0,2,4,0,2,4,0,3,4,0,1][group(index)];
  const lines=[
    '<path d="M75 17H34L17 34V78M781 17h41l17 17v44M17 462v44l17 17h41M839 462v44l-17 17h-41M470 111h339M470 473h339"/><circle cx="'+x+'" cy="'+y+'" r="'+(r+6)+'" stroke-dasharray="3 9"/>',
    '<path d="M0 16h335l18 13h63M440 511h68l18 13h330M470 111h266m8 0h24m8 0h16m8 0h9M470 473h339" stroke-width="4"/>',
    '<rect x="14" y="14" width="828" height="512" rx="18"/><rect x="20" y="20" width="816" height="500" rx="13" stroke-width="1"/><path d="M470 111h158l10 -5 10 5h161M470 473h158l10 5 10 -5h161"/>',
    '<path d="M452 43v49M452 132v319M452 486v18M470 111h92M470 473h92" stroke-width="4" stroke-linecap="round"/>',
    '<rect x="14" y="14" width="828" height="512" rx="48"/><path d="M470 111q83 -6 166 0t173 0M470 473q83 6 166 0t173 0"/>'
  ];
  return '<g stroke="'+color+'" stroke-width="2" fill="none" stroke-opacity=".92">'+lines[style]+'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke-width="3"/></g>';
}

  function addGroup(topic,entries){
    offsets.push(rows.length);counts.push(entries.length);topics.push(topic);
    for(const entry of entries)rows.push(entry)
  }
  return {range,frame,start,topics,install,load,group,mount,addGroup};
})();

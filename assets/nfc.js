/* Emergency Card Creator — NDEF export, no I/O or hardware side effects. */
'use strict';
(function(root){
  const enc=new TextEncoder();
  const chips=Object.freeze({NTAG213:144,NTAG215:496,NTAG216:872});
  // Legacy v1 raw page04 job remains byte-for-byte compatible. Other profiles are logical exports.
  const profiles=Object.freeze(Object.fromEntries([
    ...Object.entries(chips).map(([id,limit])=>[id,id,'type2','tlv',limit,limit]),
    ['NTAG203','NTAG203 (144 B)','type2','message',null,144],
    ['NTAG210','NTAG210 (48 B)','type2','message',null,48],
    ['NTAG212','NTAG212 (128 B)','type2','message',null,128],
    ['NTAG213F','NTAG213F','type2','message',null,144],
    ['NTAG216F','NTAG216F','type2','message',null,888],
    ['NTAG213TT','NTAG213 TagTamper','type2','message',null,144],
    ['NTAG-I2C-1K','NTAG I²C plus 1K','type2','message',null,888],
    ['NTAG-I2C-2K','NTAG I²C plus 2K','type2','message',null,1912],
    ['UL','MIFARE Ultralight (48 B)','type2','message',null,48],
    ['UL-EV1-48','MIFARE Ultralight EV1 48 B','type2','message',null,48],
    ['UL-EV1-128','MIFARE Ultralight EV1 128 B','type2','message',null,128],
    ['UL-C','MIFARE Ultralight C','type2','message',null,144],
    ['ST25TN512','ST25TN512','type2','message',null,64],
    ['ST25TN01K','ST25TN01K','type2','message',null,208],
    ['TYPE2','Generic NFC Type 2','type2','message',null,65534],
    ['NTAG424','NTAG424 DNA / TagTamper','type4','file',256,256],
    ...['EV1','EV2','EV3'].flatMap(ev=>(ev==='EV1'?[2,4,8]:ev==='EV2'?[2,4,8,16,32]:[2,4,8,16]).map(k=>['DESFire-'+ev+'-'+k+'K','MIFARE DESFire '+ev+' '+k+'K','type4','file',null,k*1024])),
    ['ST25TA','ST25TA (Type 4)','type4','file',null,8192],
    ['TYPE4','Generic NFC Type 4 (NLEN16)','type4','file',null,65534],
    ['ICODE-SLIX','ICODE SLIX','type5','message',null,112],
    ['ICODE-SLIX2','ICODE SLIX2','type5','message',null,316],
    ['ICODE-DNA','ICODE DNA','type5','message',null,252],
    ['ST25TV512C','ST25TV512C','type5','message',null,64],
    ['ST25TV02KC','ST25TV02KC','type5','message',null,320],
    ['ST25DV04K','ST25DV 4Kbit','type5','message',null,512],
    ['ST25DV16K','ST25DV 16Kbit','type5','message',null,2048],
    ['ST25DV64K','ST25DV 64Kbit','type5','message',null,8192],
    ['NTAG5','NTAG 5','type5','message',null,2048],
    ['TYPE5','Generic ISO15693 / NFC Type 5','type5','message',null,65534],
    ['CLASSIC1K','MIFARE Classic 1K (formatted NDEF)','classic','message',null,1024],
    ['CLASSIC4K','MIFARE Classic 4K (formatted NDEF)','classic','message',null,4096],
    ['PLUS','MIFARE Plus (formatted NDEF)','classic','message',null,4096],
    ['FELICA','FeliCa / NFC Type 3 (formatted NDEF)','type3','message',null,65534],
    ['TYPE1','Legacy NFC Type 1 / Topaz','type1','message',null,65534]
  ].map(([id,label,family,kind,fixed,max])=>[id,Object.freeze({id,label,family,kind,fixed,max})])));
  function limitFor(chip,provided){const p=profiles[chip];if(!Object.hasOwn(profiles,chip))throw Error('CHIP');
    if(p.fixed!==null){if(provided===undefined||provided===null||provided==='')return p.fixed;}
    if(provided===''||provided===null||provided===undefined||!/^\d+$/.test(String(provided)))throw Error('CAPACITY');
    const n=Number(provided);if(!Number.isSafeInteger(n)||n<1||n>(p.fixed??p.max)||(p.kind==='file'&&n<3))throw Error('CAPACITY');return n;
  }
  const prefixes=[[2,'https://www.'],[1,'http://www.'],[4,'https://'],[3,'http://']];
  function urlValue(input){
    const s=String(input||'').trim(); if(!s)return '';
    if(!/^https?:\/\//i.test(s)||/[\s\x00-\x1f\x7f]/.test(s))throw new Error('URL');
    let u; try{u=new URL(s);}catch(_){throw new Error('URL');}
    if(!['http:','https:'].includes(u.protocol)||!u.hostname||u.username||u.password)throw new Error('URL');
    return u.href;
  }
  function concat(...parts){const a=new Uint8Array(parts.reduce((n,p)=>n+p.length,0));let i=0;for(const p of parts){a.set(p,i);i+=p.length;}return a;}
  function textRecord(text,lang){const l=enc.encode(lang);if(!/^[A-Za-z0-9-]{1,63}$/.test(lang))throw new Error('LANG');return {type:0x54,payload:concat([l.length],l,enc.encode(text)),text,lang};}
  function uriRecord(url){const p=prefixes.find(x=>url.startsWith(x[1]))||[0,''];return {type:0x55,payload:concat([p[0]],enc.encode(url.slice(p[1].length))),url};}
  function message(records){return concat(...records.map((r,i)=>{const n=r.payload.length,sr=n<=255,flags=(i===0?0x80:0)|(i===records.length-1?0x40:0)|(sr?0x10:0)|1;return concat([flags,1],sr?[n]:[(n>>>24)&255,(n>>>16)&255,(n>>>8)&255,n&255],[r.type],r.payload);}));}
  function type2(ndef){const n=ndef.length;if(n>65534)throw new Error('SIZE');const h=n<255?[3,n]:[3,255,n>>>8,n&255];return concat(h,ndef,[0xfe]);}
  function hex(bytes){return Array.from(bytes,b=>b.toString(16).padStart(2,'0').toUpperCase()).join(' ');}
  function build({text,lang='hu',url='',chip='NTAG216',mode='text-first',capacity:provided}){
    const capacity=limitFor(chip,provided),profile=profiles[chip];
    if(!['text-first','url-first','text-only'].includes(mode))throw new Error('MODE');
    if(typeof text!=='string'||!text.trim())throw new Error('TEXT');
    const link=mode==='text-only'?'':urlValue(url);
    if(mode==='url-first'&&!link)throw new Error('URL');
    const tr=textRecord(text,lang),ur=link?uriRecord(link):null;
    const records=ur?(mode==='url-first'?[ur,tr]:[tr,ur]):[tr];
    const ndef=message(records);if(ndef.length>65534)throw Error('SIZE');const tlv=profile.kind==='tlv'?type2(ndef):null,file=profile.kind==='file'?concat([ndef.length>>>8,ndef.length&255],ndef):null;
    const used=(tlv||file||ndef).length;return {chip,profile,capacity,mode,lang,url:link,text,records,ndef,tlv,file,used,remaining:capacity-used,ok:used<=capacity};
  }
  function manifest(r){if(!r.ok)throw Error('SIZE');const legacy=Object.hasOwn(chips,r.chip)&&r.capacity===chips[r.chip];const m={schema:legacy?'ecc-nfc-job/v1':'ecc-nfc-job/v2',tag:r.chip,capacity_bytes:r.capacity,used_bytes:r.used,remaining_bytes:r.remaining,write_policy:'user-data-only; verify; never lock',records:r.records.map(x=>x.type===0x54?{type:'text',language:x.lang,encoding:'utf-8',text:x.text}:{type:'uri',uri:x.url}),ndef_hex:hex(r.ndef)};
    if(legacy){m.type2_start_page=4;m.type2_tlv_hex=hex(r.tlv);}else{m.family=r.profile.family;m.capacity_kind=r.profile.kind;m.requires_formatted_writable_tag=true;m.requires_capacity_verification=true;if(r.file)m.type4_ndef_file_hex=hex(r.file);if(r.tlv)m.type2_tlv_hex=hex(r.tlv);}return m;}
  const api=Object.freeze({chips,profiles,limitFor,build,hex,manifest});if(typeof module==='object'&&module.exports)module.exports=api;else root.ECC_NFC=api;
})(globalThis);

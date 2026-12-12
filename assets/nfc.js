/* Emergency Card Creator — NDEF export, no I/O or hardware side effects. */
'use strict';
(function(root){
  const enc=new TextEncoder();
  const chips=Object.freeze({NTAG213:144,NTAG215:496,NTAG216:872});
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
  function build({text,lang='hu',url='',chip='NTAG216',mode='text-first'}){
    if(!Object.prototype.hasOwnProperty.call(chips,chip))throw new Error('CHIP');
    if(!['text-first','url-first','text-only'].includes(mode))throw new Error('MODE');
    if(typeof text!=='string'||!text.trim())throw new Error('TEXT');
    const link=mode==='text-only'?'':urlValue(url);
    if(mode==='url-first'&&!link)throw new Error('URL');
    const tr=textRecord(text,lang),ur=link?uriRecord(link):null;
    const records=ur?(mode==='url-first'?[ur,tr]:[tr,ur]):[tr];
    const ndef=message(records),tlv=type2(ndef),capacity=chips[chip];
    return {chip,capacity,mode,lang,url:link,text,records,ndef,tlv,used:tlv.length,remaining:capacity-tlv.length,ok:tlv.length<=capacity};
  }
  function manifest(r){if(!r.ok)throw new Error('SIZE');return {schema:'ecc-nfc-job/v1',tag:r.chip,capacity_bytes:r.capacity,used_bytes:r.used,remaining_bytes:r.remaining,write_policy:'user-data-only; verify; never lock',type2_start_page:4,records:r.records.map(x=>x.type===0x54?{type:'text',language:x.lang,encoding:'utf-8',text:x.text}:{type:'uri',uri:x.url}),ndef_hex:hex(r.ndef),type2_tlv_hex:hex(r.tlv)};}
  const api=Object.freeze({chips,build,hex,manifest});if(typeof module==='object'&&module.exports)module.exports=api;else root.ECC_NFC=api;
})(globalThis);

'use strict';
const assert=require('node:assert/strict'),N=require('../assets/nfc.js');
// All profiles: independently verify NDEF text, mapping, capacity boundary, unsafe mapping absence.
const dec=new TextDecoder('utf-8',{fatal:true});let count=0;
for(const p of Object.values(N.profiles)){
 const cap=p.fixed??Math.min(p.max,400),opts={chip:p.id,capacity:cap,lang:'hu',mode:'text-only'};
 const r=N.build({...opts,text:'Ő中'});assert(r.ok,p.id);assert.equal(r.ndef[0],0xd1);assert.equal(r.ndef[3],84);assert.equal(dec.decode(r.ndef.slice(7)),'Ő中');
 assert.equal(r.used,(r.tlv||r.file||r.ndef).length);assert.equal(r.remaining,cap-r.used);
 if(p.kind==='file'){assert.equal((r.file[0]<<8)|r.file[1],r.ndef.length);assert.deepEqual(r.file.slice(2),r.ndef);assert.equal(r.tlv,null);}
 if(p.kind==='message'){assert.equal(r.file,null);assert.equal(r.tlv,null);}
 const m=N.manifest(r);assert.equal(m.schema,p.kind==='tlv'?'ecc-nfc-job/v1':'ecc-nfc-job/v2');if(p.kind!=='tlv')assert(!Object.hasOwn(m,'type2_start_page'));if(p.kind==='message')assert(!Object.hasOwn(m,'type2_tlv_hex')&&!Object.hasOwn(m,'type4_ndef_file_hex'));
 let last=0;for(let i=1;i<=cap;i++)if(N.build({...opts,text:'X'.repeat(i)}).ok)last=i;
 assert(last>0);const fit=N.build({...opts,text:'X'.repeat(last)}),over=N.build({...opts,text:'X'.repeat(last+1)});assert(fit.ok&&!over.ok,p.id);assert.throws(()=>N.manifest(over));
 if(p.fixed===null){assert.throws(()=>N.build({chip:p.id,text:'x'}));assert.throws(()=>N.build({...opts,text:'x',capacity:p.max+1}));}
 count++;
}
for(const id of ['EM4100','T5577','FDX-B','UHF','__proto__'])assert.throws(()=>N.build({text:'x',chip:id}));
const r=N.build({text:'Hi',lang:'en',chip:'NTAG424'});assert.equal(N.hex(r.file),'00 09 D1 01 05 54 02 65 6E 48 69');
console.log(`${count} NFC profiles, mapping, explicit capacity, overflow, restricted LF/UHF PASS`);

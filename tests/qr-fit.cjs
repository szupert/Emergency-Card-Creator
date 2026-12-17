const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('path')
;(async()=>{
 const b=await chromium.launch({channel:'msedge',headless:true,args:['--disable-background-networking']})
 try{
  const p=await b.newPage();p.setDefaultTimeout(15000)
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());await p.route(/^https?:/,r=>r.abort())
  await p.goto(require('url').pathToFileURL(path.resolve(__dirname,'../index.html')).href)
  await p.click('#demoBtn')
  await p.click('[data-mode=advanced]')
  const box=()=>p.evaluate(()=>{
   const s=ECC_APP.current()
   const q=new DOMParser().parseFromString(s.svg,'image/svg+xml').querySelector('svg svg')
   return {x:+q.getAttribute('x'),y:+q.getAttribute('y'),w:+q.getAttribute('width'),codeMM:s.codeMM,kind:s.q.type,tight:!!s.q.tight,format:s.d.format}
  })
  const change=async(id,value)=>p.evaluate(({id,value})=>{const e=document.getElementById(id);e.value=String(value);e.dispatchEvent(new Event('input',{bubbles:true}))},{id,value})
  for(const format of ['sticker','card']){
   await p.selectOption('#format',format)
   await p.selectOption('#style',format==='sticker'?'photo-7':'zone-pair-01')
   await p.waitForFunction(format=>ECC_APP.current()?.d.format===format,format)
   await change('frontQr',100);await change('frontQX',0);await change('frontQY',0)
   const start=await box()
   assert(start.tight&&start.kind==='bullseye')
   await p.locator('#front-layout').evaluate(e=>e.open=true)
   for(const id of ['frontQr','frontQX','frontQY']){if(!await p.locator('#'+id).isVisible())console.log(await p.locator('#'+id).evaluate(e=>{let a=[];while(e){a.push([e.id,e.tagName,getComputedStyle(e).display,e.hidden]);e=e.parentElement}return a}));assert(await p.locator('#'+id).isVisible())}
   await change('frontQr',125);await change('frontQX',25);await change('frontQY',-15)
   const moved=await box()
   assert(Math.abs(moved.w-start.w*1.25)<.001)
   assert(Math.abs(moved.x-(start.x-start.w*.125+25))<.001)
   assert(Math.abs(moved.y-(start.y-start.w*.125-15))<.001)
   console.log(format,'size and position','OK')
   if(format==='sticker'){
    await change('stickerMM',77)
    const printed=await box()
    assert(printed.codeMM>0)
    const download=p.waitForEvent('download')
    await p.locator('#projectSave').evaluate(b=>b.click())
    const file=await (await download).path()
    await p.click('#clearBtn')
    await p.setInputFiles('#projectFile',file)
    await p.waitForFunction(()=>document.querySelector('#frontQr').value==='125'&&ECC_APP.current()?.d.style==='photo-7')
    assert.deepEqual(await box(),printed)
    console.log('sticker geometry saved and restored')
   }
  }
  assert.deepEqual(errors,[])
 }finally{await b.close()}
})()

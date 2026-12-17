const fs=require('fs'),path=require('path'),assert=require('node:assert/strict'),{chromium}=require('playwright')
const url='https://github.com/szupert/Emergency-Card-Creator',folder=process.argv[2]||'work/v294/verify'
const ids=Array.from({length:10},(_,i)=>39+i)
const root=path.resolve(__dirname,'..')
;(async()=>{
 const b=await chromium.launch({channel:'msedge',headless:true,args:['--disable-background-networking']})
 try{
  fs.mkdirSync(folder,{recursive:true})
  const p=await b.newPage({viewport:{width:1380,height:940}})
  p.setDefaultTimeout(15000)
  const errors=[]
  p.on('pageerror',e=>{errors.push(e.message);console.error(e.stack.slice(0,200))});p.on('dialog',d=>d.accept());await p.route(/^https?:/,r=>r.abort())
  await p.goto(require('url').pathToFileURL(path.resolve(root,'index.html')).href)
  await p.click('#demoBtn')
  const category=() =>p.evaluate(()=>{
   const values=[...document.querySelectorAll('#style optgroup:not([hidden]) option')].filter(o=>o.value.startsWith('photo-')).map(o=>o.value)
   return {unique:new Set(values).size,total:values.length,groups:[...document.querySelectorAll('#style optgroup:not([hidden])')].filter(g=>g.querySelector('option[value^="photo-"]')).map(g=>g.label)}
  })
  for(const format of ['sticker','card']){
   await p.selectOption('#format',format)
   if(format==='card')await p.evaluate(()=>{document.querySelector('#photoData').checked=true})
   const info=await category()
   assert.equal(info.total,48);assert.equal(info.unique,48);assert.equal(info.groups.length,6)
   console.log(format,info.groups.join(' / '))
   for(const id of ids){
    await p.selectOption('#style','photo-'+id)
    await p.waitForFunction(id=>ECC_APP.current()?.d.style==='photo-'+id&&ECC_APP.current()?.q.art,id)
    const result=await p.evaluate(async ({id,url,format})=>{
     const $=id=>document.getElementById(id)
     $('stickerMM').value='77'
     const original=Pro.rows
     const results=[]
     try{
      for(const payload of [null,url]){
       if(payload)Pro.rows=(d,k)=>k==='qr'?url:original(d,k)
       if(!ECC_APP.render())throw Error($('status').textContent)
       const s=ECC_APP.current()
       if(s.d.style!=='photo-'+id||!s.q.art||+s.q.transparency!==100)throw Error('Incorrect artwork')
       if(payload&&s.text!==url)throw Error('Wrong URL')
       const w=format==='sticker'?910:2022,h=format==='sticker'?910:1275
       const png=await ECC_APP.pngFromSVG(s.svg,w,h,format==='sticker')
       const bmp=await createImageBitmap(png),c=document.createElement('canvas')
       c.width=w;c.height=h
       const g=c.getContext('2d')
       g.fillStyle='white';g.fillRect(0,0,w,h);g.drawImage(bmp,0,0);bmp.close()
       const v=jsQR(g.getImageData(0,0,w,h).data,w,h,{inversionAttempts:'dontInvert'})
       const data=await new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result.split(',')[1]);f.readAsDataURL(png)})
       results.push({data,text:s.text,ok:v?.data===s.text,svg:format==='sticker'&&payload?s.svg:''})
      }
     }finally{Pro.rows=original;ECC_APP.render()}
     return results
    },{id,url,format})
    for(const [j,{data,text,ok,svg}] of result.entries()){
     const f=path.join(folder,format+'-'+id+'-'+j)
     fs.writeFileSync(f+'.png',Buffer.from(data,'base64'))
     fs.writeFileSync(f+'.txt',text)
     if(svg)fs.writeFileSync(path.join(folder,'sticker'+id+'.svg'),svg)
     if(!ok)errors.push('QR '+format+' '+id+' / '+j)
    }
    console.log(format,id,result.map(r=>r.ok?'ok':'check').join(' '))
   }
  }
  for(const lang of ['ru','uk','en','de','zh-CN','hu']){
   await p.selectOption('#locale',lang)
   const {total,groups}=await category()
   assert.equal(total,48);assert(!groups.some(g=>g.includes('|')))
   assert(!(await p.locator('#style option[value="photo-39"]').textContent()).includes('undefined'))
  }
  await p.selectOption('#format','sticker')
  await p.selectOption('#style','photo-39')
  await p.waitForFunction(()=>ECC_APP.current()?.d.style==='photo-39'&&ECC_APP.current().d.format==='sticker'&&document.querySelector('#stickerSurface option[value="classic"]').disabled)
  assert(await p.locator('#stickerSurface option[value="classic"]').evaluate(o=>o.disabled))
  const download=p.waitForEvent('download')
  await p.locator('#projectSave').evaluate(b=>b.click())
  const file=await (await download).path()
  await p.click('#clearBtn')
  await p.setInputFiles('#projectFile',file)
  await p.waitForFunction(()=>document.querySelector('#style').value==='photo-39'&&ECC_APP.current()?.q.art)
  console.log('48 designs in six categories, both formats, six locales, save/load')
  assert.deepEqual(errors,[])
 }finally{await b.close()}
})()

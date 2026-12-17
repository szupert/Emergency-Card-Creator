// Run from the unpacked application with Node, Playwright and Edge.
const fs=require('fs'),{chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('path')
const root=path.resolve(__dirname,'..')
const url='https://github.com/szupert/Emergency-Card-Creator'
const folder=process.argv[2]
;(async()=>{
 const b=await chromium.launch({channel:'msedge',headless:true,args:['--disable-background-networking']})
 try{
  const p=await b.newPage();p.setDefaultTimeout(15000)
  const errors=[]
  p.on('pageerror',e=>{errors.push(e.message);console.error(e.stack.slice(0,200))});p.on('dialog',d=>d.accept());await p.route(/^https?:/,r=>r.abort())
  await p.goto(require('url').pathToFileURL(path.resolve(root,'index.html')).href)
  await p.click('#demoBtn')
  await p.selectOption('#format','sticker')
  await p.waitForSelector('#stickerSurface')
  const ids=process.argv[3]?process.argv[3].split(',').map(Number):Array.from({length:48},(_,k)=>k+1)
  if(folder)fs.mkdirSync(folder,{recursive:true})
  const choose=async i=>{
   await p.selectOption('#style','photo-'+i)
   await p.waitForFunction(i=>ECC_APP.current()?.d.style==='photo-'+i&&ECC_APP.current().q.art,i)
  }
  for(const id of ids){
   await choose(id)
   const result=await p.evaluate(async ({id,url,save})=>{
    const $=id=>document.getElementById(id)
    $('stickerMM').value='77'
    const original=Pro.rows
    const results=[]
    try{
     for(const payload of [null,url]){
      if(payload)Pro.rows=(d,k)=>k==='qr'?url:original(d,k)
      if(!ECC_APP.render())throw Error($('status').textContent)
      const s=ECC_APP.current()
      if(s.d.style!=='photo-'+id||!s.q.art||+s.q.transparency!==100||s.mmw!==77||s.mmh!==77)throw Error('Incorrect artwork or dimensions')
      if(payload&&s.text!==url)throw Error('Wrong URL')
      const png=await ECC_APP.pngFromSVG(s.svg,910,910,true)
      const bmp=await createImageBitmap(png),c=document.createElement('canvas')
      c.width=c.height=910
      const g=c.getContext('2d')
      g.fillStyle='white';g.fillRect(0,0,910,910);g.drawImage(bmp,0,0);bmp.close()
      const v=jsQR(g.getImageData(0,0,910,910).data,910,910,{inversionAttempts:'dontInvert'})
      const data=save?await new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result.split(',')[1]);f.readAsDataURL(png)}):''
      results.push({data,text:s.text,ok:v?.data===s.text})
     }
    }finally{Pro.rows=original;ECC_APP.render()}
    return results
   },{id,url,save:!!folder})
   console.log(id,result.map(r=>r.ok?'ok':'check').join(' '))
   for(const [j,{data,text,ok}] of result.entries()){
    if(folder){
     const f=path.join(folder,String(id).padStart(2,'0')+'-'+j)
     fs.writeFileSync(f+'.png',Buffer.from(data,'base64'))
     fs.writeFileSync(f+'.txt',text)
    }
    if(!ok)errors.push('QR '+id+' / '+j)
   }
  }
  await choose(7)
  await p.selectOption('#stickerSurface','classic')
  assert(await p.evaluate(()=>!ECC_APP.current().q.art))
  await p.selectOption('#stickerSurface','manual')
  assert(await p.evaluate(()=>!!ECC_APP.current().q.art))
  await p.selectOption('#stickerSurface','auto')
  assert.equal(await p.evaluate(()=>ECC_APP.current().q.type),'bullseye')
  await choose(2)
  const download=p.waitForEvent('download')
  await p.locator('#projectSave').evaluate(b=>b.click())
  const file=await (await download).path()
  await p.click('#clearBtn')
  await p.setInputFiles('#projectFile',file)
  await p.waitForFunction(()=>document.querySelector('#style').value==='photo-2'&&ECC_APP.current()?.q.art)
  for(const lang of ['ru','uk','en','de','zh-CN','hu']){
   await p.selectOption('#locale',lang)
   assert(!(await p.textContent('#stickerSurface')).includes('|'))
   assert.equal(await p.inputValue('#stickerSurface'),'auto')
  }
  await p.selectOption('#format','card')
  await p.waitForSelector('#stickerSurface',{state:'hidden'})
  assert(!await p.evaluate(()=>ECC_APP.current().q.art))
  assert.deepEqual(errors,[])
  console.log(ids.length,'designs OK, both payloads, 3 modes, save/load, 6 languages, cards OK')
 }finally{await b.close()}
})()


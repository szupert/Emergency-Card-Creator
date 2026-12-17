const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('path'),fs=require('fs')
const root=path.resolve(__dirname,'..')
const samples=[
 ['Áron','1987-04-15','A+','Penicillin'],
 ['Bence','1993-07-26','0+','Nem ismert'],
 ['Dóra','1989-11-03','B-','Méhcsípés'],
 ['Erik','1999-02-12','AB+','Latex'],
 ['Lili','1991-09-08','A-','Mogyoró']]
;(async()=>{
 const b=await chromium.launch({channel:'msedge',headless:true,args:['--disable-background-networking']})
 try{
  const p=await b.newPage({viewport:{width:1380,height:940}});p.setDefaultTimeout(8000)
  const errors=[]
  p.on('pageerror',e=>{errors.push(e.message);console.error(e.stack.slice(0,320))})
  p.on('dialog',d=>d.accept());await p.route(/^https?:/,r=>r.abort())
  await p.goto(require('url').pathToFileURL(path.resolve(root,'index.html')).href)
  await p.click('#demoBtn')
  await p.click('#foldTools summary')
  assert(await p.locator('#foldPdf').isDisabled())
  for(let i=0;i<5;i++){
   await p.evaluate(([name,dob,blood,allergy])=>{
    const $=id=>document.getElementById(id)
    for(const [id,v] of Object.entries({name:'MINTA · '+name,dob,taj:'',blood,allergy,country:'HU'}))$(id).value=v
    for(const id of ['allergy','blood','country'])if($('qr-core-'+id))$('qr-core-'+id).checked=true
   },samples[i])
   await p.selectOption('#foldPair',{index:i+1})
   assert.equal(await p.inputValue('#style'),'zone-pair-0'+(i+1))
   await p.click('#foldAdd')
   await p.waitForFunction(()=>document.querySelector('#foldTools [role=status]').textContent!=='…')
   const msg=await p.textContent('#foldTools [role=status]')
   console.log(i,msg)
   assert.equal(msg,'QR ✓')
  }
  assert(await p.locator('#foldAdd').isDisabled())
  const download=p.waitForEvent('download')
  await p.click('#foldPdf')
  const file=await download
  assert.equal((await fs.promises.stat(await file.path())).size>500000,true)
  if(process.argv[2])await file.saveAs(process.argv[2])
  await p.locator('#foldList button').first().click()
  assert.equal(await p.locator('#foldList button').count(),4)
  await p.click('#foldAdd')
  await p.waitForFunction(()=>document.querySelectorAll('#foldList img').length===10)
  const project=p.waitForEvent('download')
  await p.locator('#projectSave').evaluate(b=>b.click())
  const projectPath=await (await project).path()
  await p.click('#clearBtn')
  assert(await p.locator('#foldPdf').isDisabled())
  assert.equal(await p.locator('#foldList img').count(),0)
  await p.setInputFiles('#projectFile',{name:'fold.ecc',mimeType:'application/octet-stream',buffer:fs.readFileSync(projectPath)})
  await p.waitForFunction(()=>document.querySelector('#style').value==='zone-pair-05')
  assert.equal(await p.inputValue('#frontPaper'),'#ffe3ad')
  assert(await p.evaluate(()=>+document.getElementById('backScene').value===ECCPairs.backStart+4&&!!ECCBack()))
  for(const language of ['en','de','ru','uk','zh-CN','hu']){
   await p.selectOption('#locale',language)
   assert(!(await p.textContent('#foldPdf')).includes('|'))
   assert.equal(await p.inputValue('#style'),'zone-pair-05')
  }
  await p.click('[data-mode=basic]')
  assert(await p.isVisible('#foldTools'))
  await p.selectOption('#format','sticker')
  assert(!await p.isVisible('#foldTools'))
  assert.deepEqual(errors,[])
  console.log('Fold OK')
 }finally{await b.close()}
})()

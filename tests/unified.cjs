const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('path'),fs=require('fs')
const root=path.resolve(__dirname,'..'),folder=fs.mkdtempSync(path.join(require('os').tmpdir(),'ecc-unified-'))
;(async()=>{const b=await chromium.launch({channel:'msedge',headless:true,args:['--disable-background-networking']})
try{
const p=await b.newPage({viewport:{width:1380,height:940}});p.setDefaultTimeout(7500)
const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log(e.stack.slice(0,200))});p.on('dialog',d=>d.accept());await p.route(/^https?:/,r=>{errors.push('network');return r.abort()})
const goto=f=>p.goto(require('url').pathToFileURL(path.resolve(root,f)).href)
await goto("index.html")
await p.click('#demoBtn');await p.click('#faction-link')
await p.waitForSelector('#front-paint-layer option[value=qr0]',{state:'attached'})
console.log(await p.evaluate(()=>[document.body.dataset.level,document.querySelector('#style').value,ECCFront.items().map(a=>a.key),!!ECCBack(),document.querySelector('#backScene').value,document.querySelector('#frontCanvas').checked]))
await p.locator('#card-preview').screenshot({path:path.join(folder,'preview.jpg')})
const results=await p.evaluate(async()=>{
const $=id=>document.getElementById(id)
let errs=[],n=0
async function verify(svg,txt){
const blob=await ECC_APP.pngFromSVG(svg,2022,1275)
const im=await createImageBitmap(blob),v=await ECCOffline.decode(im);im.close()
return v.length===1&&v[0].rawValue===txt
}
for(const option of [...$('style').options].filter(o=>o.value.startsWith('zone-fac-'))){
 $('style').value=option.value
 if(!ECC_APP.render())throw Error($('status').textContent)
 const s=ECC_APP.current()
 if(!await verify(s.svg,s.text))errs.push(option.value)
 if(!ECCBack())errs.push('back'+option.value)
 n++
}
for(const shape of ['bullseye','square','disk','rim'])for(const dot of ['block','dot','soft','stripe']){
 $('code-kind').value=shape;$('code-dot').value=dot;ECC_APP.render()
 const s=ECC_APP.current();if(!await verify(s.svg,s.text))errs.push([shape,dot])
}
$('backCount').value='2';$('backFacebook').value='https://example.com/'
for(const shape of ['0','1','2','3']){
 $('backKind').value=shape;$('backPattern').value='3'
 const svg=ECCBack()
 if(!svg||!await verify(svg,'https://example.com/'))errs.push(['back',shape,$('backStatus').textContent])
}
return [n,errs]})
console.log('scenes, issues',JSON.stringify(results))
assert.equal(results[0],26)
await p.selectOption('#style','zone-fac-11')
await p.selectOption('#code-kind','square')
await p.selectOption('#code-dot','stripe')
await p.setInputFiles('#bg-file',path.join(root,'assets/logo-192.png'))
await p.waitForFunction(()=>document.querySelector('#front-paint').previousElementSibling.textContent.includes('⚠'))
await p.setInputFiles('#backFile',path.join(root,'assets/logo-192.png'))
await p.waitForFunction(()=>document.querySelector('#paint-panel').previousElementSibling.textContent.includes('⚠'))
for(const [prefix,key,zoom] of [['front-','photo2',1.22],['front-','qr0',1.11],['','photo',1.1]]){
await p.selectOption('#'+prefix+'paint-layer',key)
await p.locator('#'+prefix+'paint-zoom').evaluate((e,z)=>{e.value=z;e.dispatchEvent(new Event('input',{bubbles:true}))},zoom)
await p.locator(prefix?'#card-preview':'#backPreview').press('Shift+ArrowLeft')
}
console.log(await p.evaluate(()=>[ECCFront.snapshot(),ECCCanvas.snapshot(),document.querySelector('#front-paint').previousElementSibling.textContent]))
const set=(key,v)=>p.locator('#'+key).evaluate((el,val)=>{el.value=val;el.dispatchEvent(new Event('input',{bubbles:true}))},v)
await set('frontPaper','#ffedbe');await set('frontTransparency',15)
await set('backPaper','#edffff');await set('backTransparency',10)
assert(await p.evaluate(()=>ECC_APP.current().svg.includes('fill-opacity="0.85"')&&ECCBack().includes('fill-opacity="0.9"')))
const dump=()=>p.evaluate(()=>[ECCFront.snapshot(),ECCCanvas.snapshot(),document.querySelector('#code-dot').value,document.querySelector('#style').value,document.querySelector('#backKind').value,...['frontPaper','frontTransparency','backPaper','backTransparency'].map(id=>document.getElementById(id).value)])
const first=await dump()
const wait=p.waitForEvent('download');await p.locator('#projectSave').evaluate(b=>b.click());await (await wait).saveAs(path.join(folder,'unit.ecc'))
await p.locator('#clearBtn').evaluate(b=>b.click())
await p.setInputFiles('#projectFile',path.join(folder,'unit.ecc'))
await p.waitForFunction(()=>document.querySelector('#projectStatus').textContent.length>0)
console.log(await p.locator('#projectStatus').textContent())
assert.deepEqual(await dump(),first)
for(const l of ['ru','uk','de','en','zh-CN','hu'])await p.selectOption('#locale',l)
console.log('restored, languages OK')
await goto('renegat/index.html')
await p.waitForFunction(()=>location.hash==='#factions'&&document.querySelector('#style')?.value==='zone-fac-01')
assert.deepEqual(errors,[]);assert.deepEqual(results[1],[])
console.log('PASS')
}finally{await b.close()}})()



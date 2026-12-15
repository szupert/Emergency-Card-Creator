const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('path'),fs=require('fs')
;(async()=>{
 const b=await chromium.launch({channel:'msedge',headless:true,args:['--disable-background-networking']})
 try{
 const p=await b.newPage(),out=process.env.ECC_SAMPLES
 await p.route(/^https?:/,r=>r.abort())
 p.on('dialog',d=>d.accept())
 await p.goto(require('url').pathToFileURL(path.resolve(__dirname,'../index.html')).href)
 await p.click('#demoBtn');await p.click('#faction-link')
 const result=await p.evaluate(async samples=>{
 const $=id=>document.getElementById(id)
 $('style').value='zone-fac-29';$('frontQrInk').value='#1a1b31'
 $('frontPaper').value='#fcf5e4'
 $('qr-notes').checked=true
 const files=[],errors=[]
 for(const [i,s] of ['Árvíztűrő','A sample','Prüfung','示例名','Пример','Зразок'].entries()){
 $('payloadLang').selectedIndex=i+1;$('name').value=s
 for(const n of [0,1]){
 $('ext-notes').value=n?s.repeat(24).slice(0,55):''
 while(!ECC_APP.render()&&$('ext-notes').value.length)$('ext-notes').value=$('ext-notes').value.slice(0,-1)
 const shapes=n?['square','bullseye']:ECC_CODES.kinds.filter(k=>!['micro','rmqr'].includes(k))
 for(const shape of shapes){
 $('code-kind').value=shape
 if(!ECC_APP.render())throw Error('render '+i+' '+shape)
 const {svg,text}=ECC_APP.current()
 if(!text.includes(s)||n&&text.split(s).length<3)throw Error('payload '+i)
 const blob=await ECC_APP.pngFromSVG(svg,2022,1275)
 const im=await createImageBitmap(blob),v=await ECCOffline.decode(im);im.close()
 const key=[i,n,shape].join('-')
 if(!v.some(a=>a.rawValue===text))errors.push(key)
 const file={key,text}
 if(samples&&(n||i===0))file.img=await new Promise(r=>{const rd=new FileReader();rd.onload=()=>r(rd.result.split(',')[1]);rd.readAsDataURL(blob)})
 files.push(file)
 }
 }
 }
 return {files,errors}
 },!!out)
 console.log('cases',result.files.length,'errors',result.errors)
 if(out)for(const {key,img,text} of result.files)if(img){
 fs.writeFileSync(path.join(out,key+'.png'),Buffer.from(img,'base64'));fs.writeFileSync(path.join(out,key+'.txt'),text)
 }
 assert.deepEqual(result.errors,[])
 }finally{await b.close()}
})()

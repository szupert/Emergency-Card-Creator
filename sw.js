const VERSION='ecc-2.9.4-1',FILES=["assets/sticker-art/12.js","assets/sticker-art/13.js","assets/sticker-art/14.js","assets/sticker-art/15.js","assets/sticker-art/01.js","assets/sticker-art/02.js","assets/sticker-art/03.js","assets/sticker-art/04.js","assets/sticker-art/05.js","assets/sticker-art/06.js","assets/sticker-art/07.js","assets/sticker-art/08.js","assets/sticker-art/09.js","assets/sticker-art/10.js","assets/sticker-art/11.js","assets/sticker-art.js","assets/pair-0.js","assets/pair-1.js","assets/pair-2.js","assets/pair-3.js","assets/pair-4.js","assets/pairs.js","assets/fold.js","renegat/assets/extra.js","assets/pro.js","assets/design.js","assets/app.js","assets/bwip.js","assets/canvas.css","assets/canvas.js","assets/code-ui.js","assets/codes.js","assets/counts.js","assets/extensions.js","assets/gallery.js","assets/gallery/0.js","assets/gallery/1.js","assets/gallery/10.js","assets/gallery/11.js","assets/gallery/12.js","assets/gallery/13.js","assets/gallery/14.js","assets/gallery/15.js","assets/gallery/16.js","assets/gallery/17.js","assets/gallery/18.js","assets/gallery/19.js","assets/gallery/2.js","assets/gallery/3.js","assets/gallery/4.js","assets/gallery/5.js","assets/gallery/6.js","assets/gallery/7.js","assets/gallery/8.js","assets/gallery/9.js","assets/i18n.js","assets/install.js","assets/jsQR-LICENSE.txt","assets/jsQR.js","assets/landscape.js","assets/layout.css","assets/layout.js","assets/logo-192.png","assets/logo-512.png","assets/modes.css","assets/modes.js","assets/nfc-ui.js","assets/nfc.js","assets/offline-tools.js","assets/orb.js","assets/photos.js","assets/press.js","assets/production.js","assets/project-tools.js","assets/qrcode.min.js","assets/sticker-characters.js","assets/sticker-collection.js","assets/sticker-extreme.js","assets/sticker-templates.js","assets/studio.css","assets/studio.js","assets/style.css","assets/tags.css","assets/tags.js","assets/titles.js","assets/words.js","assets/zone-qr.js","assets/zones.js","index.html","manifest.webmanifest","tags.html","zona.html","assets/gallery/20.js","assets/gallery/21.js","assets/gallery/22.js","assets/gallery/23.js","assets/gallery/24.js","assets/gallery/25.js","assets/gallery/26.js","assets/gallery/27.js","renegat/index.html","renegat/assets/scenes.js","renegat/assets/backs.js","renegat/assets/mark.js","renegat/assets/atlas.js","renegat/assets/card.js","renegat/assets/factions.js"];
const prefix='ecc-static-'+self.registration.scope+'-',name=prefix+VERSION;
const urls=new Set(FILES.map(f=>new URL(f,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(name);
 try{for(const url of urls){
 const response=await fetch(url,{cache:'reload',credentials:'omit'});
 if(!response.ok||response.redirected)throw Error('offline install');
 await cache.put(url,response)
 }}catch(error){await caches.delete(name);throw error}
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key!==name&&key.startsWith(prefix))await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 const url=new URL(e.request.url)
 url.search='';url.hash=''
 if(url.href===self.registration.scope)url.pathname+='index.html'
 if(!urls.has(url.href))return
 e.respondWith(caches.open(name).then(c=>c.match(url.href)).then(hit=>hit||fetch(e.request)))
})

'use strict';
(()=>{
Studio.local();ECC_APP.render()
if(!/^https?:$/.test(location.protocol)||!('serviceWorker' in navigator))return
const install=document.createElement('button');install.type='button';install.id='install'
const local=()=>install.textContent=W('Telepítés|Install|Installieren|安装|Установить|Встановити')
local();window.addEventListener('ecc:languagechange',local)
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();document.querySelector('.header-controls').append(install);install.onclick=async()=>{await e.prompt();install.remove()}})
window.addEventListener('appinstalled',()=>install.remove())
navigator.serviceWorker.register('./sw.js').catch(()=>install.remove())
})();

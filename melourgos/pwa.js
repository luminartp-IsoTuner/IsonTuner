'use strict';
/* installed app: works offline, and takes a new version on the next opening */
addEventListener('beforeinstallprompt',e=>{e.preventDefault();window.__install=e});
navigator.storage?.persist?.().catch(()=>{});
if('serviceWorker'in navigator){const t0=Date.now(),had=!!navigator.serviceWorker.controller;let touched=false,once=false;addEventListener('pointerdown',()=>touched=true,{once:true});addEventListener('keydown',()=>touched=true,{once:true});
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!once&&!touched&&Date.now()-t0<15000){once=true;location.reload()}});
  addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})})).catch(()=>{}))}

// IsoTuner service worker. Version changes whenever any file changes.
const CACHE='isotuner-b837bc9565';
const ASSETS=["./", "fonts/fonts.css", "fonts/gfs-didot-greek-400-normal.woff2", "fonts/gfs-didot-latin-400-normal.woff2", "fonts/noto-sans-greek-400-normal.woff2", "fonts/noto-sans-greek-600-normal.woff2", "fonts/noto-sans-latin-400-normal.woff2", "fonts/noto-sans-latin-600-normal.woff2", "icons/apple-touch-icon.png", "icons/favicon-64.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "index.html", "lib/lame.min.js", "lib/pdf.min.js", "lib/pdf.worker.min.js", "manifest.webmanifest", "portraits/dam_d.png", "portraits/dam_l.png", "portraits/greg_d.png", "portraits/greg_l.png", "portraits/kouk_d.png", "portraits/kouk_l.png", "portraits/neo_d.png", "portraits/neo_l.png", "portraits/prig_d.png", "portraits/prig_l.png", "portraits/stan_d.png", "portraits/stan_l.png", "portraits/tsam_d.png", "portraits/tsam_l.png", "sounds/1/a3.mp3", "sounds/1/a4.mp3", "sounds/1/b3.mp3", "sounds/1/c4.mp3", "sounds/1/d4.mp3", "sounds/1/e4.mp3", "sounds/1/f4.mp3", "sounds/1/g3.mp3", "sounds/1/g4.mp3", "sounds/2/a3.mp3", "sounds/2/a4.mp3", "sounds/2/b3.mp3", "sounds/2/c4.mp3", "sounds/2/d4.mp3", "sounds/2/e4.mp3", "sounds/2/f4.mp3", "sounds/2/g3.mp3", "sounds/2/g4.mp3", "sounds/3/a3.mp3", "sounds/3/a4.mp3", "sounds/3/b3.mp3", "sounds/3/c4.mp3", "sounds/3/d4.mp3", "sounds/3/e4.mp3", "sounds/3/f4.mp3", "sounds/3/g3.mp3", "sounds/3/g4.mp3", "sounds/4/a3.mp3", "sounds/4/a4.mp3", "sounds/4/b3.mp3", "sounds/4/c4.mp3", "sounds/4/d4.mp3", "sounds/4/e4.mp3", "sounds/4/f4.mp3", "sounds/4/g3.mp3", "sounds/4/g4.mp3", "sounds/5/b3.mp3", "sounds/5/e4.mp3", "sounds/6/a3.mp3", "sounds/6/a4.mp3", "sounds/6/b3.mp3", "sounds/6/c4.mp3", "sounds/6/d4.mp3", "sounds/6/e4.mp3", "sounds/6/f4.mp3", "sounds/6/g3.mp3", "sounds/6/g4.mp3", "sounds/pno/A1l.mp3", "sounds/pno/A1s.mp3", "sounds/pno/A2l.mp3", "sounds/pno/A2s.mp3", "sounds/pno/A3l.mp3", "sounds/pno/A3s.mp3", "sounds/pno/A4l.mp3", "sounds/pno/A4s.mp3", "sounds/pno/A5l.mp3", "sounds/pno/A5s.mp3", "sounds/pno/A6l.mp3", "sounds/pno/A6s.mp3", "sounds/pno/C2l.mp3", "sounds/pno/C2s.mp3", "sounds/pno/C3l.mp3", "sounds/pno/C3s.mp3", "sounds/pno/C4l.mp3", "sounds/pno/C4s.mp3", "sounds/pno/C5l.mp3", "sounds/pno/C5s.mp3", "sounds/pno/C6l.mp3", "sounds/pno/C6s.mp3", "sounds/pno/C7l.mp3", "sounds/pno/C7s.mp3", "sounds/pno/Ds2l.mp3", "sounds/pno/Ds2s.mp3", "sounds/pno/Ds3l.mp3", "sounds/pno/Ds3s.mp3", "sounds/pno/Ds4l.mp3", "sounds/pno/Ds4s.mp3", "sounds/pno/Ds5l.mp3", "sounds/pno/Ds5s.mp3", "sounds/pno/Ds6l.mp3", "sounds/pno/Ds6s.mp3", "sounds/pno/Fs2l.mp3", "sounds/pno/Fs2s.mp3", "sounds/pno/Fs3l.mp3", "sounds/pno/Fs3s.mp3", "sounds/pno/Fs4l.mp3", "sounds/pno/Fs4s.mp3", "sounds/pno/Fs5l.mp3", "sounds/pno/Fs5s.mp3", "sounds/pno/Fs6l.mp3", "sounds/pno/Fs6s.mp3"];
// install: the app's own files must all arrive; a sound that fails (slow or broken connection) does not block the update, it is fetched later when used
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(async c=>{
  const core=ASSETS.filter(a=>!a.startsWith('sounds/')),snd=ASSETS.filter(a=>a.startsWith('sounds/'));
  await c.addAll(core.map(a=>new Request(a,{cache:'reload'})));
  await Promise.all(snd.map(a=>fetch(new Request(a,{cache:'reload'})).then(r=>r.ok?c.put(a,r):null).catch(()=>null)));
}).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('isotuner-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;
  // the IsoStudio app lives under /studio/ with its own service worker
  if(new URL(r.url).pathname.includes('/studio/'))return;
  // so does Μελουργός, under /melourgos/
  if(new URL(r.url).pathname.includes('/melourgos/'))return;
  // Android share target: park the shared PDFs and open the app, which picks them up
  if(r.method==='POST'&&new URL(r.url).pathname.endsWith('/share')){
    e.respondWith((async()=>{try{const fd=await r.formData(),c=await caches.open('itinbox');let i=0;
      for(const f of fd.getAll('pdf'))if(f&&f.size)await c.put('./inbox/'+Date.now()+'-'+(i++),new Response(f,{headers:{'x-name':encodeURIComponent(f.name||'score.pdf'),'content-type':'application/pdf'}}))}catch(err){}
      return Response.redirect(new URL('./?shared=1',r.url).href,303)})());return}if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  const key=r.mode==='navigate'?'index.html':r;
  e.respondWith(caches.open(CACHE).then(async c=>{
    const hit=await c.match(key,{ignoreSearch:true});
    const net=fetch(r).then(res=>{if(res.ok&&r.mode!=='navigate')c.put(r,res.clone());return res}).catch(()=>null);
    return hit||(await net)||new Response('Offline',{status:503});
  }));
});

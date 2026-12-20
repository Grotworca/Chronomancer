const PREFIX='chrono-city:'+self.registration.scope+':';
const CACHE=PREFIX+'0460';
importScripts('./ar-data.js?v=46.0');
const ASSETS=[
  './card-features.js?v=46.0',
  './cards.js?v=46.0',
  './pictures.js?v=46.0',
  './pictures-rooms.js?v=46.0',
  './vision.js?v=46.0',
  './assets/magpie.svg',
  './peerjs.min.js',
  './stories.js?v=46.0',
  './dialogues.js?v=46.0',
  './case.js?v=46.0',
  './jsQR.js',
  './qrcode.js',
  './link.js?v=46.0',
  './room.js?v=46.0',
  './crew.css?v=46.0',
  './',
  './index.html',
  './style.css?v=46.0',
  './engine.js?v=46.0',
  './app.js?v=46.0',
  './mana-game.js?v=46.0',
  './ar-data.js?v=46.0',
  './ar-tracker.js?v=46.0',
  './camera.js?v=46.0',
  './ar.js?v=46.0',
  './ar-worker.js',
  './ar-worker.js?v=46.0',
  './natural-tracker.js?v=46.0',
  './features.js?v=46.0',
  './assets/pracownia.svg',
  './assets/pracownia.png',
  './assets/0200/zetony.png',
  './assets/0200/zetony-przedmioty.svg',
  './assets/0200/mapa.svg',
  './assets/pracownia-a4.pdf',
  './assets/0200/zetony-przedmioty-a4.pdf',
  './assets/ar-crystal.png',
  './manifest.webmanifest',
  './assets/icon.svg',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/chronos.svg',
  './assets/0200/mapa.png',
  './assets/0200/mapa-a4.pdf',
  ...Object.keys(ARData.targets).map(id=>'./assets/0200/obj-'+id+'.webp')
];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 // Keep the number of simultaneous requests low when populating a phone's cache.
 for(let start=0;start<ASSETS.length;start+=32){
  const batch=ASSETS.slice(start,start+32);
  await c.addAll(batch.map(url=>new Request(new URL(url,self.registration.scope),{cache:'reload'})))
 }
 await self.skipWaiting()
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys()){
  if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);
  if(key.startsWith('chrono-hybrid-')){
   const old=await caches.open(key);
   for(const req of await old.keys())if(req.url.startsWith(self.registration.scope))await old.delete(req);
   if(!(await old.keys()).length)await caches.delete(key);
  }
 }
 await self.clients.claim()
})()));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
 event.respondWith((async()=>{
  const c=await caches.open(CACHE);
  if(req.mode==='navigate'){
   try{const r=await fetch(req,{cache:'no-cache'});if(r.ok)return r}catch{}
   return (await c.match('./index.html'))||Response.error()
  }
  return (await c.match(req))||fetch(req)
 })())
});

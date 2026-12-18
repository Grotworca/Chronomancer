const PREFIX='chrono-city:'+self.registration.scope+':';const CACHE=PREFIX+'0192';const ASSETS=['./peerjs.min.js','./stories.js?v=19.2','./case.js?v=19.2','./jsQR.js','./qrcode.js','./link.js?v=19.2','./room.js?v=19.2','./crew.css?v=19.2','./','./index.html','./style.css?v=19.2','./engine.js?v=19.2','./atlas.js?v=19.2','./app.js?v=19.2','./mana-game.js?v=19.2','./ar-data.js?v=19.2','./ar-tracker.js?v=19.2','./ar.js?v=19.2','./ar-worker.js','./ar-worker.js?v=19.2','./natural-tracker.js?v=19.2','./features.js?v=19.2','./assets/pracownia.svg','./assets/pracownia.png','./assets/0191/zetony.png','./assets/0191/zetony-przedmioty.svg','./assets/0191/mapa.svg','./assets/pracownia-a4.pdf','./assets/0191/zetony-przedmioty-a4.pdf','./assets/ar-crystal.png','./manifest.webmanifest','./assets/icon.svg','./assets/icon-192.png','./assets/icon-512.png','./assets/chronos.svg','./assets/0191/mapa.png','./assets/0191/mapa-a4.pdf',...["01", "02", "03", "04", "05", "06", "08", "09", "10", "11", "12", "14", "15", "16", "17", "18", "20", "21", "22", "24", "26", "27", "28", "29", "30", "32", "33", "34", "35", "36", "37", "38", "39", "40", "41", "42", "43", "45", "46", "47", "48", "49", "50", "51", "52", "53", "55", "57", "58", "59", "60", "62", "64", "65", "66", "67", "68", "69", "70", "71", "72", "73", "74", "75", "76", "78", "80", "81", "83", "84", "85", "87", "88", "89", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "100", "101", "102", "103", "104", "105", "106", "108", "110", "111", "112", "113", "114", "115", "116", "117", "119", "120", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "135", "137", "138", "139", "140", "142", "143", "144", "145", "146", "147", "148", "149", "150", "151", "153", "154", "156", "157", "158", "160", "161", "162", "163", "164", "165", "167", "168", "170", "171", "172", "173", "174", "175", "176", "177", "178", "179", "180", "181", "183", "184", "185", "187", "188", "189", "190", "191", "192"].map(id=>'./assets/0191/obj-'+id+'.webp')];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 await c.addAll(ASSETS.map(url=>new Request(new URL(url,self.registration.scope),{cache:'reload'})));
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

const PREFIX='chrono-city:'+self.registration.scope+':';const CACHE=PREFIX+'0290';const ASSETS=['./card-features.js?v=29.0','./cards.js?v=29.0','./pictures.js?v=29.0','./vision.js?v=29.0','./assets/magpie.svg','./peerjs.min.js','./stories.js?v=29.0','./case.js?v=29.0','./jsQR.js','./qrcode.js','./link.js?v=29.0','./room.js?v=29.0','./crew.css?v=29.0','./','./index.html','./style.css?v=29.0','./engine.js?v=29.0','./atlas.js?v=29.0','./app.js?v=29.0','./mana-game.js?v=29.0','./ar-data.js?v=29.0','./ar-tracker.js?v=29.0','./ar.js?v=29.0','./ar-worker.js','./ar-worker.js?v=29.0','./natural-tracker.js?v=29.0','./features.js?v=29.0','./assets/pracownia.svg','./assets/pracownia.png','./assets/0200/zetony.png','./assets/0200/zetony-przedmioty.svg','./assets/0200/mapa.svg','./assets/pracownia-a4.pdf','./assets/0200/zetony-przedmioty-a4.pdf','./assets/ar-crystal.png','./manifest.webmanifest','./assets/icon.svg','./assets/icon-192.png','./assets/icon-512.png','./assets/chronos.svg','./assets/0200/mapa.png','./assets/0200/mapa-a4.pdf',...["09", "17", "01", "05", "04", "28", "36", "32", "24", "55", "62", "49", "51", "74", "81", "65", "71", "113", "101", "97", "129", "124", "140", "117", "142", "145", "158", "160", "174", "170", "177", "185", "42", "41", "47", "20", "08", "26", "40", "43", "16", "10", "11", "30", "34", "18", "38", "45", "48", "94", "89", "92", "95", "69", "53", "58", "60", "64", "67", "76", "78", "80", "83", "85", "87", "91", "96", "106", "133", "143", "131", "110", "122", "103", "108", "112", "115", "119", "126", "128", "135", "137", "139", "144", "99", "147", "149", "151", "154", "156", "161", "163", "165", "167", "172", "176", "179", "181", "183", "187", "188", "190", "191", "192", "02", "03", "06", "12", "14", "15", "21", "22", "27", "29", "33", "35", "37", "39", "46", "50", "52", "57", "59", "66", "68", "70", "72", "73", "75", "84", "88", "90", "93", "98", "100", "102", "104", "105", "111", "114", "116", "120", "123", "125", "127", "130", "132", "138", "146", "148", "150", "153", "157", "162", "164", "168", "171", "173", "175", "178", "180", "184", "189", "07", "44", "19", "23", "25", "13", "31", "193"].map(id=>'./assets/0200/obj-'+id+'.webp')];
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

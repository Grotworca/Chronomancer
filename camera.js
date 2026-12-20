// One rear camera for the lifetime of this page. A scanner borrows the stream
// only while it needs pictures. There is no stored imitation of browser consent.
(function(root){
 'use strict';
 const leases=new Set();
 let source=null,opening=null,generation=0;
 const tracks=m=>m?.getVideoTracks?.()||m?.getTracks?.()||[];
 const live=m=>!!m&&m.active!==false&&tracks(m).some(t=>t.readyState!=='ended');
 const stop=m=>m?.getTracks().forEach(t=>t.stop());
 function update(){
  const enabled=leases.size>0&&!document.hidden;
  for(const t of tracks(source))if(t.enabled!==enabled)t.enabled=enabled;
 }
 function lost(media){
  if(source!==media)return;
  source=null;
  stop(media);
  const old=Array.from(leases);leases.clear();
  for(const item of old)item.onLost?.();
 }
 async function start(epoch){
  if(!navigator.mediaDevices?.getUserMedia)throw new Error('Otwórz grę przez HTTPS, aby korzystać z aparatu.');
  const media=await navigator.mediaDevices.getUserMedia({audio:false,video:{
    facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:720},frameRate:{ideal:30,max:60}
  }});
  if(epoch!==generation||!live(media)){
   stop(media);
   throw new Error('Aparat został odłączony. Włącz go ponownie.');
  }
  source=media;
  const track=tracks(media)[0];
  track.addEventListener?.('ended',()=>lost(media),{once:true});
  media.addEventListener?.('inactive',()=>{if(!live(media))lost(media)},{once:true});
  update();
  try{
   if(track.getCapabilities?.()?.focusMode?.includes('continuous'))
    track.applyConstraints({advanced:[{focusMode:'continuous'}]}).catch(()=>{});
  }catch{}
  return media;
 }
 async function acquire(onLost){
  if(source&&!live(source))lost(source);
  const epoch=generation;
  if(!source&&!opening){
   const request=start(epoch);
   opening=request;
   const clear=()=>{if(opening===request)opening=null};
   request.then(clear,clear);
  }
  const media=source||await opening;
  if(epoch!==generation||media!==source||!live(media))throw new Error('Połączenie z aparatem zostało przerwane.');
  const item={media,onLost,release(){
   if(leases.delete(item))update();
  }};
  leases.add(item);update();
  return item;
 }
 function end(){
  generation++;opening=null;
  const media=source;source=null;leases.clear();stop(media);
 }
 document.addEventListener?.('visibilitychange',update);
 root.addEventListener('pagehide',end);
 root.CameraSession={acquire,end,connected:()=>live(source)};
})(globalThis);

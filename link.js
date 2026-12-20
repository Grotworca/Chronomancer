'use strict';
// Each seat has a separate RTC connection. Only the host commits actions.
const Link=(()=>{
const peers=new Map(),waiting=new Map();
let qrLease=null,qrVideo=null,scanID=0,seq=0;
function send(dc,msg){
 const str=JSON.stringify(msg);
 for(let i=0;i<str.length;i+=12000)dc.send((i+12000>=str.length?'!':'+')+str.slice(i,i+12000));
}
const connected=i=>peers.get(i)?.dc?.readyState==='open';
const unconfirmed=()=>({ok:false,title:'Brak potwierdzenia',text:'Sprawdź połączenie z gospodarzem. Zanim spróbujesz ponownie, zajrzyj do Kroniki. Być może trop jest już zapisany.'});
function drop(i){
 const old=peers.get(i);peers.delete(i);old?.pc.close();
 if(i===0){for(const respond of waiting.values())respond(unconfirmed());waiting.clear()}
}
// A channel can close between readyState and send. A single departing player
// must not block delivery to the rest of the team or undo a committed action.
function dispatch(i,dc,msg){
 if(peers.get(i)?.dc!==dc)return;
 try{send(dc,msg)}
 catch{drop(i);Promise.resolve().then(()=>Room.disconnected(i))}
}
function attach(i,pc,dc){
 let buf='',lastRequest=0,lastRevision=-1,mission,started=false;
 if(peers.get(i)?.pc!==pc){dc.close();return}
 peers.get(i).dc=dc;
 dc.onopen=()=>{if(peers.get(i)?.dc!==dc)return;if(Room.host)dispatch(i,dc,{state:Room.state,seat:i});Room.status()};
 dc.onclose=()=>{if(peers.get(i)?.dc===dc){drop(i);Room.disconnected(i)}};
 dc.onmessage=ev=>{
  if(peers.get(i)?.dc!==dc||typeof ev.data!=='string')return;
  buf+=ev.data.slice(1);if(buf.length>2000000){dc.close();return}
  if(ev.data[0]!== '!')return;
  const raw=buf;buf='';let m;
  try{
   m=JSON.parse(raw);
   if(Room.host){
    const s=Room.state;
    if(!Number.isSafeInteger(m.id)||m.id<=lastRequest||!s.started||
       m.edition!==s.edition||m.mission!==s.mission||!Number.isSafeInteger(m.rev)||
       m.rev<0||m.rev>s.rev||typeof m.a!=='string')throw Error();
    if(m.a==='talk'&&(typeof m.t!=='string'||typeof m.e?.question!=='string'))throw Error();
    lastRequest=m.id;
    // The host checks both role and case progress, including simultaneous
    // scans of the same witness and questions that were just answered.
    const result=Room.commit(i,m.a,m.t,m.e,m.rev);
    dispatch(i,dc,{id:m.id,result});
   }else if(m.state&&m.seat===Room.me){
    const s=m.state;
    if(!Number.isSafeInteger(s.rev)||s.rev<0||s.rev<lastRevision||
       (mission&&mission!==s.mission)||(started&&(!s.started||s.rev===lastRevision)))return;
    lastRevision=s.rev;mission=s.mission;started=!!s.started;
    Room.receive(m.state,m.note);
   }else if(waiting.has(m.id)){waiting.get(m.id)(m.result);waiting.delete(m.id)}
  }catch{if(Room.host)dispatch(i,dc,{id:m?.id,result:{ok:false,title:'Błąd',text:'Nieprawidłowa akcja'}})}
 };
}
function broadcast(note){for(const [i,v] of peers)if(connected(i))dispatch(i,v.dc,{state:Room.state,seat:i,note})}
function ask(a,t,e){
 return new Promise(resolve=>{
  if(!connected(0)||!Room.state?.started)return resolve(unconfirmed());
  const id=++seq,dc=peers.get(0).dc;
  const timer=setTimeout(()=>{
   if(!waiting.delete(id))return;
   // A sleeping phone can leave a channel apparently open. Make reconnect
   // available instead of continuing to send every action into that channel.
   if(peers.get(0)?.dc===dc){drop(0);Room.disconnected(0)}
   resolve(unconfirmed());
  },9000);
  waiting.set(id,r=>{clearTimeout(timer);resolve(r)});
  const {edition,mission,rev}=Room.state;
  dispatch(0,dc,{id,a,t,e,edition,mission,rev});
 });
}
async function encode(obj){
 const bytes=new Uint8Array(await new Response(new Blob([JSON.stringify(obj)]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer());
 return 'CD1.'+btoa(String.fromCharCode(...bytes));
}
async function decode(str){
 if(!str.startsWith('CD1.')||str.length>12000)throw Error('Kod pochodzi z innej wersji gry.');
 return JSON.parse(await new Response(new Blob([Uint8Array.from(atob(str.slice(4)),x=>x.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('deflate'))).text());
}
async function pair(i,code,online=false){
 const incoming=code?await decode(code.trim()):null;
 if(incoming&&incoming.edition!=='0460')throw Error('Różne wersje gry. Odświeżcie grę na obu telefonach i wygenerujcie nowy kod.');
 if(incoming?.type==='answer'){
  const v=peers.get(i);
  if(!Room.host||!v||incoming.key!==v.key||!!incoming.online!==v.online)throw Error('To odpowiedź na inne zaproszenie.');
  await v.pc.setRemoteDescription({type:'answer',sdp:incoming.sdp});return '';
 }
 if(!!incoming===Room.host||incoming&&incoming.type!=='offer')throw Error('Zeskanuj kod drugiego urządzenia.');
 if(incoming){
  if(![1,2,3].includes(incoming.seat))throw Error('Ta rola nie jest dostępna w tej drużynie.');
  online=incoming.online===true;
  if(online&&!confirm('Tryb awaryjny używa serwera STUN Google, który zobaczy Twój adres IP. Kontynuować?'))throw Error('Anulowano tryb awaryjny.');
  i=0;Room.me=incoming.seat
 }
 drop(i);
 const iceServers=online?[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302']}]:[];
 const pc=new RTCPeerConnection({iceServers}),key=incoming?.key||crypto.randomUUID();
 peers.set(i,{pc,key,online});
 if(incoming){
  pc.ondatachannel=e=>attach(0,pc,e.channel);
  await pc.setRemoteDescription({type:'offer',sdp:incoming.sdp});
 }else attach(i,pc,pc.createDataChannel('case'));
 await pc.setLocalDescription(incoming?await pc.createAnswer():await pc.createOffer());
 await new Promise(resolve=>{pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState==='complete')resolve()};if(pc.iceGatheringState==='complete')resolve();setTimeout(resolve,online?8500:4500)});
 if(peers.get(i)?.pc!==pc)throw Error('Próba anulowana.');
 const {type,sdp}=pc.localDescription;
 if(!sdp.includes('a=candidate:'))throw Error('Brak lokalnego adresu. Zezwól na kamerę i dostęp do sieci lokalnej, potem ponów próbę.');
 return encode({type,sdp,key,online,seat:incoming?.seat||i,edition:'0460'});
}
function stop(){
 scanID++;
 if(qrVideo)qrVideo.srcObject=null;
 qrVideo=null;qrLease?.release();qrLease=null;
}
globalThis.addEventListener?.('pagehide',stop);
async function scan(video,cb){
 stop();const id=scanID;
 const media=await CameraSession.acquire(()=>{
  if(id!==scanID)return;
  stop();
  Room.notify('Aparat odłączony. Wybierz ponownie skanowanie kodu.');
 });
 if(id!==scanID){media.release();return}
 qrLease=media;qrVideo=video;video.muted=true;video.playsInline=true;
 video.srcObject=media.media;
 try{await video.play()}catch(err){
  if(id!==scanID)return;
  stop();throw err;
 }
 if(id!==scanID)return;
 const c=document.createElement('canvas'),ctx=c.getContext('2d',{willReadFrequently:true});
 function frame(){
  if(id!==scanID)return;
  const d=Math.min(video.videoWidth,video.videoHeight);
  if(document.hidden||!d||video.readyState<2){setTimeout(frame,200);return}
  const side=Math.min(900,d);
  if(c.width!==side||c.height!==side)c.width=c.height=side;
  ctx.drawImage(video,(video.videoWidth-d)/2,(video.videoHeight-d)/2,d,d,0,0,c.width,c.height);
  const x=jsQR(ctx.getImageData(0,0,c.width,c.height).data,c.width,c.height,{inversionAttempts:'dontInvert'});
  if(x&&(x.data.startsWith('CD1.')||x.data.includes('#join='))){stop();cb(x.data)}else setTimeout(frame,200);
 }frame();
}
// Each invitation gets its own unpredictable PeerJS address. No game state is stored on the signalling server.
function quick(i,recipient,ready,fail){
 drop(i);
 const id='cd-'+crypto.randomUUID().replaceAll('-','');
 const peer=new Peer(id,{secure:true,config:{iceServers:[{urls:'stun:stun.l.google.com:19302'}]}});
 const pc={close:()=>{clearTimeout(timer);peer.destroy()}};
 const live=()=>peers.get(i)?.pc===pc;
 peers.set(i,{pc});
 let assigned=false,timer;
 function failed(){
  if(!live()||connected(i))return;
  drop(i);fail();
 }
 function timeout(ms){clearTimeout(timer);timer=setTimeout(failed,ms)}
 timeout(12000);
 function wire(c){
  if(!c||!live()||assigned){c?.close();return}
  assigned=true;timeout(18000);
  const dc={readyState:'connecting',send:v=>c.send(v),close:()=>c.close()};
  attach(i,pc,dc);
  c.on('data',data=>dc.onmessage({data}));
  c.on('open',()=>{
   if(!live())return;
   clearTimeout(timer);dc.readyState='open';dc.onopen();
  });
  const closed=()=>{
   if(!live())return;
   if(dc.readyState==='connecting')return failed();
   dc.readyState='closed';drop(i);Room.disconnected(i);
  };
  c.on('close',closed);c.on('error',closed);
 }
 peer.on('connection',c=>{if(recipient)c.close();else wire(c)});
 peer.on('error',failed);
 peer.on('disconnected',()=>{if(!assigned)failed()});
 peer.on('open',()=>{
  if(!live())return;
  if(recipient)wire(peer.connect(recipient,{serialization:'raw',reliable:true}));
  else{timeout(180000);ready(id)}
 });
}
return {quick,pair,drop,ask,scan,stop,broadcast,connected};
})();

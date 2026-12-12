'use strict';
const Room=(()=>{
 const R={me:0,host:true,local:true,state:null};
 const box=document.createElement('div');box.id='lobby';box.hidden=true;document.body.append(box);
 const key='chrono-crew-1',read=()=>{try{return JSON.parse(localStorage.getItem(key))}catch{return null}};
 const button=(cmd,label,primary=false)=>`<button data-room="${cmd}" class="wide ${primary?'primary':''}">${label}</button>`;
 let pairing=false,seat=0,onlineMode=false,deadline,attempt=0;
 function cancelPending(){
  clearTimeout(deadline);attempt++;Link.stop();
  if(pairing&&!Link.connected(seat))Link.drop(seat);
 }
 function fallback(reason){
  if(!pairing||Link.connected(seat))return;
  cancelPending();
  panel('<h2>'+(onlineMode?'Nie udało się połączyć przez internet':'Nie udało się połączyć lokalnie')+'</h2><p id="reason"></p>'+
    '<p>Sprawdźcie, czy oba telefony są w tej samej sieci Wi-Fi i mają dostęp do sieci lokalnej.</p>'+
    button('invite:'+seat,'Ponów lokalnie',!onlineMode)+
    '<p>Tryb awaryjny korzysta z serwera STUN Google. Serwer zobaczy adres IP. Przygotujcie się na ponowną wymianę kodów QR.</p>'+
    button('stun:'+seat,onlineMode?'Ponów przez internet':'Tryb awaryjny · internet',true)+
    '<p>Jeśli sieć blokuje połączenie, włącz hotspot na jednym telefonie, połącz z nim drugi i ponów lokalnie. Możecie też przekazywać sobie telefon.</p>'+
    button('pass','Graj na jednym urządzeniu')+button('roster','Lista drużyny'));
  box.querySelector('#reason').textContent=reason;
 }
 const name=i=>Case.roles[R.state.count][i][0];
 function notify(msg){
  let n=document.getElementById('notice');if(!n){n=document.createElement('div');n.id='notice';document.body.append(n)}
  n.textContent=msg;n.hidden=false;clearTimeout(n.timer);n.timer=setTimeout(()=>n.hidden=true,4200);
 }
 function save(){try{localStorage.setItem(key,JSON.stringify(R.state))}catch{notify('Nie udało się zapisać gry na tym urządzeniu.')}}
 function panel(html){box.hidden=false;box.innerHTML='<section><div class="overline">CHRONO DETECTIVE · 01</div>'+html+'<p id="pairError" role="alert"></p></section>';box.scrollTop=0}
 function choose(count=2){
  const old=read();
  panel('<h2>Trzynaste uderzenie</h2><p>Po północy dzwon zabrzmiał po raz trzynasty. Strażnik zamarł, a jego cień zniknął. Kto wydał rozkaz dostarczenia lustra?</p>'+
  (old&&!old.ending?button('resume','Wznów · '+old.count+' os. · ruch '+old.turn,true):'')+
  '<div class="numbers">'+[1,2,3,4].map(n=>`<button class="${count===n?'primary':''}" data-room="count:${n}">${n} os.</button>`).join('')+'</div>'+
  Case.roles[count].map(([n,arr],i)=>`<article><b>${i+1}. ${n}</b><small>${arr.map(k=>Case.skills[k]).join(' · ')}</small></article>`).join('')+
  '<p>Wszyscy mogą wykonywać oględziny, zbierać przedmioty, łączyć dowody i odnawiać własną manę.</p>'+
  (count>1?button('host:'+count,'Utwórz przy stole · Wi-Fi',true):'')+
  button('local:'+count,count===1?'Rozpocznij solo':'Graj na jednym urządzeniu',count===1)+button('hide','Wróć'));
 }
 function roster(){
  cancelPending();pairing=false;
  if(R.local&&R.state.started)return enter();
  const s=R.state;
  if(!R.host)return join();
  panel('<h2>Drużyna · '+s.count+' os.</h2><p>Połącz urządzenia z tą samą siecią Wi-Fi. Na pozostałych wybierz „Dołącz”. Każdą rolę sparuj osobno. Pozostaw tę kartę otwartą.</p>'+
  Case.roles[s.count].map(([n,arr],i)=>`<article><b>${n} · ${!i?'Ty':Link.connected(i)?'połączono':'wolne'}</b><small>${arr.map(k=>Case.skills[k]).join(' · ')}</small>${i&&!Link.connected(i)?button('invite:'+i,'Zaproś do roli'):''}</article>`).join('')+
  (s.started||Case.roles[s.count].every((_,i)=>!i||Link.connected(i))?button('start',s.started?'Wróć do gry':'Rozpocznij śledztwo',true):'')+
  button('pass','Kontynuuj na tym urządzeniu')+button('exit','Wróć do menu'));
 }
 function join(){if(R.local&&read()?.turn&&!read().ending&&!confirm('Dołączenie zastąpi zapis drużyny na tym urządzeniu. Kontynuować?'))return;R.host=R.local=false;seat=0;pairing=true;showCode('','Zeskanuj zaproszenie gospodarza.')}
 function showCode(code,instruction){
  let img='';
  if(code){const qr=qrcode(0,'M');qr.addData(code);qr.make();img=qr.createSvgTag({cellSize:6,margin:24,scalable:true})}
  panel('<h2>'+(R.host?'Zaproszenie · '+name(seat):code?'Odpowiedź':'Dołącz do gry')+'</h2><p>'+instruction+'</p>'+img+
  (code?'<details><summary>Kod tekstowy</summary><textarea readonly>'+code+'</textarea></details>':'')+
  (!code||R.host?button('scan',R.host?'Skanuj odpowiedź':'Skanuj zaproszenie',true)+'<video playsinline muted hidden></video><details><summary>Wklej kod ręcznie</summary><textarea id="code"></textarea>'+button('paste','Połącz')+'</details>':'')+
  (R.host?button('trouble','Problem z połączeniem?'):code?button('again','Skanuj nowe zaproszenie'):'')+button(R.host?'roster':'exit',R.host?'Lista drużyny':'Menu'));
 }
 async function process(code){
  Link.stop();const id=attempt;
  if(!R.host)panel('<h2>Przygotowanie odpowiedzi…</h2>'+button('again','Skanuj ponownie'));
  let ans;
  try{ans=await Link.pair(seat,code)}catch(e){if(id===attempt)error(e);return}
  if(id!==attempt||!pairing)return;
  if(ans)showCode(ans,'Pokaż ten kod gospodarzowi. Jeżeli gospodarz ponowi próbę, wybierz „Skanuj nowe zaproszenie”.');
  else if(!Link.connected(seat)){
   panel('<h2>Łączenie…</h2><p>'+(onlineMode?'Tryb awaryjny · STUN':'Sieć lokalna')+' · Czekamy do 10 sekund.</p>'+button('roster','Lista drużyny'));
   deadline=setTimeout(()=>{if(id===attempt)fallback('Po 10 sekundach nie otrzymano potwierdzenia.')},10000);
  }
 }
 function status(){
  if(!R.state)return;
  if(!box.hidden&&R.host&&(!pairing||Link.connected(seat)))roster();
  if(!box.hidden&&!R.host&&!Link.connected(0)&&!pairing)join();
  if(box.hidden&&R.state.started){notify(R.host?'Drużyna · '+online()+'/'+R.state.count+' · ☷ otwiera Akta':Link.connected(0)?'Połączono':'Brak łączności. Otwórz Akta i połącz ponownie.');R.refresh?.()}
 }
 function online(){return R.local?R.state.count:R.host?Case.roles[R.state.count].filter((_,i)=>!i||Link.connected(i)).length:Link.connected(0)?2:1}
 function receive(state,note){
  pairing=false;R.state=state;save();
  if(!state.started)return panel('<h2>'+name(R.me)+'</h2><p>Połączono. Gospodarz rozpocznie grę, gdy drużyna będzie gotowa.</p>'+button('exit','Opuść'));
  if(!box.hidden)enter();else R.refresh?.();
  if(note&&note.p!==R.me)notify(name(note.p)+' · '+note.title);
 }
 function commit(p,a,t,e){
  const out=Case.apply(R.state,p,a,t,e);
  if(out.state!==R.state){
   R.state=out.state;save();
   const note={p,title:out.result.title};
   if(!R.local)Link.broadcast(note);
   if(p!==R.me){R.refresh?.();notify(name(p)+' · '+note.title)}
  }
  return out.result;
 }
 function enter(){Link.stop();box.hidden=true;box.innerHTML='';R.begin();window.scrollTo(0,0)}
 function error(e){const x=box.querySelector('#pairError');if(x)x.textContent='Nie udało się połączyć. '+(e.message||String(e))}
 box.onclick=async ev=>{
  const b=ev.target.closest('[data-room]');if(!b)return;
  const [a,v]=b.dataset.room.split(':'),i=Number(v);
  try{
   if(a==='count')choose(i);
   if(a==='hide')box.hidden=true;
   if(a==='exit')location.reload();
   if(['local','host','resume'].includes(a)){
    const old=read();if(a!=='resume'&&old?.turn&&!old.ending&&!confirm('Zastąpić poprzedni zapis drużyny?'))return;
    R.state=a==='resume'?old:Case.initial(i);R.host=true;R.me=0;
    R.local=a==='local'||R.state.count===1;
    if(R.local){R.state.started=true;save();enter()}else roster();
   }
   if(a==='pass'){if(confirm('Przenieść wszystkie role na ten ekran? Pozostałe telefony zakończą sesję.')){R.state.started=true;save();sessionStorage.setItem('pass','1');location.reload()}}
   if(a==='start'){R.state.started=true;save();Link.broadcast();enter()}
   if(a==='roster')roster();
   if(a==='trouble')return fallback('Możesz zmienić sposób połączenia dla tej roli.');
   if(a==='again'){cancelPending();return join()}
   if(a==='invite'||a==='stun'){
    cancelPending();const id=attempt;onlineMode=a==='stun';
    pairing=true;seat=i;panel('<h2>Przygotowanie zaproszenia…</h2>'+button('roster','Wróć'));
    // Some browsers expose local ICE candidates only after media permission.
    try{
     const media=await navigator.mediaDevices.getUserMedia({video:true});
     media.getTracks().forEach(t=>t.stop());
    }catch{}
    if(!pairing||seat!==i||id!==attempt)return;
    try{
     const code=await Link.pair(i,null,onlineMode);
     if(pairing&&seat===i&&attempt===id)showCode(code,(onlineMode?'Tryb awaryjny · STUN. ':'Sieć lokalna. ')+'Niech drugi gracz zeskanuje ten kod. Następnie zeskanuj jego odpowiedź.');
    }catch(e){if(id===attempt)fallback(e.message)}
   }
   if(a==='scan'){const video=box.querySelector('video');video.hidden=false;video.scrollIntoView({block:'center'});await Link.scan(video,c=>process(c).catch(error))}
   if(a==='paste')await process(box.querySelector('#code').value.trim());
  }catch(e){error(e)}
 };
 function restore(){if(sessionStorage.getItem('pass')&&read()){sessionStorage.removeItem('pass');R.state=read();enter()}}
 return Object.assign(R,{choose,join,roster,commit,receive,status,name,online,restore,notify,button});
})();

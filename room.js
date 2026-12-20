'use strict';
const Room=(()=>{
 const R={me:0,host:true,local:true,state:null};
 const box=document.createElement('div');box.id='lobby';box.hidden=true;document.body.append(box);
 const edition='0460',key='chrono-city-hybrid-460',legacyKey='chrono-city-hybrid-310';
 const earlier=['0450','0440','0430','0420','0410','0400','0390','0380','0370'];
 // 0.37 through 0.46 use the same evidence and role IDs. Old storage is
 // left intact. New online sessions always require matching map editions.
 function migrate(state){
   const withDialogue=['0440','0450'].includes(state.edition);
   state.edition=edition;
   const story=Stories[state.mission];
   if(!story||!Array.isArray(state.evidence)||!Array.isArray(state.history))return state;
   state.rev??=0;
   // Before 0.44 only evidence entries had a question for a title.
   // Those saves may also have unrelated observations from the open map.
   if(!withDialogue){
     state.seen={};
     state.history=state.history.filter(entry=>entry&&typeof entry.title==='string'&&
       (!entry.target||entry.title.trimEnd().endsWith('?')));
   }
   const results=state.history.slice().reverse().filter(e=>withDialogue?e?.step:e.title.trimEnd().endsWith('?'));
   const steps=new Map(story.steps.map(x=>[x.id,x]));
   if(withDialogue||results.length===state.evidence.length){
     results.forEach((entry,index)=>{
       const i=withDialogue?state.evidence.indexOf(entry.step):index;
       const x=steps.get(state.evidence[i]);
       if(!x)return;
       entry.step=x.id;
       entry.title=x.q;
       entry.text=Case.evidenceText({...state,evidence:state.evidence.slice(0,i)},{...state,evidence:state.evidence.slice(0,i+1)},x);
     });
   }
   // Refresh the log while preserving the original order, players and votes.
   if(state.ending)state.ending=story.ending;
   const messages=Case.reportMessages;
   for(const entry of state.history){
     if(!entry)continue;
     if(withDialogue&&entry.speaker){
       const person=Dialogues[state.mission].find(n=>n.id===entry.speaker);
       const reply=person?.questions.find(q=>q.id===entry.question);
       if(reply){entry.title=person.name;entry.text=reply.a}
       continue;
     }
     if(entry.title==='Raport przyjęty')entry.text=messages.waiting;
     if(entry.title==='Raporty się różnią'||entry.title==='Rozbieżne zeznania'){
       entry.title='Rozbieżne zeznania';entry.text=messages.different;
     }
     if(entry.title==='Rada prosi o wyjaśnienia')entry.text=messages.wrong;
     if(state.ending&&['Sprawa rozwiązana','Sprawa zamknięta'].includes(entry.title)){
       entry.title=messages.complete;entry.text=state.ending;
     }
   }
   // A saved interview includes optional questions as well as mandatory ones.
   // Only reconstruct missing flags for saves predating interviews.
   if(!withDialogue||!Array.isArray(state.asked))Case.migrateDialogues(state);
   return state;
 }
 function read(slot=key){
   try{
     const current=localStorage.getItem(slot);
     if(current!=null||!slot.startsWith(key))return JSON.parse(current);
     for(const old of earlier){
       const raw=localStorage.getItem('chrono-city-hybrid-'+old.slice(1)+slot.slice(key.length));
       if(raw==null)continue;
       const value=JSON.parse(raw);
       if(earlier.includes(value?.edition))return migrate(value);
       if(typeof value==='string'||typeof value==='boolean')return value;
     }
   }catch{}
   return null;
 }
 const button=(cmd,label,primary=false)=>`<button data-room="${cmd}" class="wide ${primary?'primary':''}">${label}</button>`;
 let pairing=false,seat=0,onlineMode=false,deadline,attempt=0;
 function cancelPending(){
  clearTimeout(deadline);attempt++;Link.stop();
  if(pairing&&!Link.connected(seat))Link.drop(seat);
 }
 function fallback(reason){
  if(!pairing||Link.connected(seat))return;
  cancelPending();panel('<h2>Brak połączenia</h2><p id="reason"></p>'+button('quick:'+seat,'Nowy kod QR',true)+button('roster','Drużyna'));
  box.querySelector('#reason').textContent=reason;
 }
 const name=i=>Case.roles[R.state.count][i][0];
 function notify(msg){
  let n=document.getElementById('notice');if(!n){n=document.createElement('div');n.id='notice';document.body.append(n)}
  n.textContent=msg;n.hidden=false;clearTimeout(n.timer);n.timer=setTimeout(()=>n.hidden=true,4200);
 }
 function save(){R.state.edition=edition;mark(R.state);try{localStorage.setItem(lastSlot,JSON.stringify(R.host?"host":"guest"));localStorage.setItem(R.host?key:key+'-guest',JSON.stringify(R.state))}catch{notify('Nie udało się zapisać gry na tym urządzeniu.')}}
 function panel(html){box.hidden=false;box.innerHTML='<section><div class="overline">CHRONO DETECTIVE</div>'+html+'<p id="pairError" role="alert"></p></section>';box.scrollTop=0}
 const cleared=key+'-completed',lastSlot=key+'-last';
 function mark(state){
   if(state?.ending&&state.mission==='01')try{localStorage.setItem(cleared,'true')}catch{}
 }
 // Read only access flags from older editions. The same evidence ID may now
 // describe a different event, so old states never enter this edition's game.
 function legacy(){
   return [read(legacyKey),read(legacyKey+'-guest')].filter(Boolean)
 }
 function unlocked(){
   if(read(cleared)||read(legacyKey+'-completed')||read('chrono-city-hybrid-210-completed'))return true;
   const finished=s=>s?.mission==='01'&&s.ending;
   return [read(),read(key+'-guest')].some(finished)||
     legacy().some(s=>finished(s)||s.started&&['02','03'].includes(s.mission))
 }
 function compatible(st){
   return !!(st?.edition===edition&&st.started&&!st.ending&&Stories[st.mission]&&
     Case.roles[st.count]&&Array.isArray(st.pools)&&st.pools.length===st.count&&
     Array.isArray(st.history)&&Array.isArray(st.evidence))
 }
 function latest(){
   const guest=read(lastSlot)==='guest';
   let played=false;
   for(const g of [guest,!guest]){
     const st=read(key+(g?'-guest':''));
     if(compatible(st))return {st,g};
     if(st?.started&&st.edition===edition)played=true;
   }
   if(!played&&legacy().some(st=>st.started&&!st.ending))return {legacy:true};
 }
 function resume(){
   const item=latest();if(!item)return;
   if(item.legacy)return R.newEdition?.();
   if(item.g)return join();
   previous.clear();
   R.state=item.st;R.host=true;R.me=0;R.local=R.state.count===1;R.mission=R.state.mission;
   if(R.local)enter();else roster()
 }
 function choose(count=1){
  if(R.mission!=='01'&&!unlocked())return;
  panel('<h2>'+Stories[R.mission].title+'</h2><p>Liczba graczy</p>'+
  '<div class="numbers">'+[1,2,3,4].map(n=>`<button class="${count===n?'primary':''}" data-room="count:${n}" aria-pressed="${count===n}">${n}</button>`).join('')+'</div>'+
  Case.roles[count].map(([n,arr],i)=>`<article><b>${n}</b><small>${Case.summary(count,i,R.mission)}</small></article>`).join('')+
  (count>1?button('host:'+count,'Zaproś drużynę · QR',true):button('local:1','Rozpocznij',true))+button('hide','Wróć'));
 }
 let fast=false,playing=false;
 function inviteQuick(i){
  cancelPending();const token=attempt;
  seat=i;pairing=true;fast=true;
  const fail=()=>{
   if(token!==attempt)return;
   panel('<h2>Zaproszenie wygasło lub sieć jest niedostępna</h2><p>Sprawdź połączenie z internetem na obu telefonach i wygeneruj nowy kod.</p>'+button('quick:'+i,'Nowy kod QR',true)+button('roster','Drużyna'));
  };
  panel('<h2>Przygotowuję kod QR…</h2>'+button('roster','Drużyna'));
  try{Link.quick(i,null,id=>{
   if(token!==attempt)return;
   const url=new URL(location.href);url.search='';url.hash='join='+i+'.'+id+'.'+edition;
   const qr=qrcode(0,'M');qr.addData(url.href);qr.make();
   panel('<h2>'+name(i)+'</h2><p>Gracz '+(i+1)+' z '+R.state.count+' · Zeskanuj kod aparatem drugiego telefonu i otwórz link.</p>'+
    qr.createSvgTag({cellSize:6,margin:24,scalable:true})+
    '<p style="text-align:center">Czekam na gracza…</p>'+button('roster','Drużyna'));
  },fail)}catch{fail()}
 }
 function follow(code){
  const found=/^#join=([1-3])\.(cd-[0-9a-f]{32})(?:\.(\d{4}))?$/.exec(code);
  if(!found)return false;
  // Every member of the party needs the same city map.
  if(found[3]!==edition){
   cancelPending();pairing=false;
   panel('<h2>Różne wersje gry</h2><p>Odświeżcie grę na obu telefonach. Gdy numery wersji będą takie same, wygenerujcie nowy kod.</p>'+button('exit','Wróć do menu'));
   return true;
  }
  cancelPending();const token=attempt;
  R.host=R.local=false;R.me=Number(found[1]);seat=0;pairing=true;fast=true;
  const fail=()=>{
   if(token!==attempt)return;
   panel('<h2>Brak połączenia</h2><p>Poproś gospodarza o nowy kod. Sprawdźcie, czy oba telefony mają dostęp do internetu.</p>'+button('again','Skanuj nowy kod',true)+button('exit','Wróć do menu'));
  };
  panel('<h2>Dołączam do drużyny…</h2><p>Pozostaw tę stronę otwartą.</p>'+button('exit','Anuluj'));
  try{Link.quick(0,found[2],()=>{},fail)}catch{fail()}
  return true;
 }
 function fromURL(){
  const hash=location.hash;
  if(!hash.startsWith('#join='))return false;
  history.replaceState(history.state,'',location.pathname+location.search);
  if(R.state||pairing)return true;
  return follow(hash);
 }
 window.addEventListener('hashchange',fromURL);
 function roster(){
  cancelPending();pairing=false;fast=false;
  if(R.local&&R.state.started)return enter();
  const s=R.state;
  if(!R.host)return join();
  const roles=Case.roles[s.count];
  const missing=roles.filter((_,i)=>i&&!Link.connected(i)).length;
  const intro=s.started&&missing?'Zapis jest wczytany. Każdy gracz wraca do swojej roli po zeskanowaniu nowego kodu.':
    missing?'Każdy gracz skanuje kod swojej roli.':'Drużyna jest w komplecie.';
  const members=roles.map(([role],i)=>{
    const online=i===0||Link.connected(i);
    const status=i===0?'Ty':online?'połączono':s.started?'rozłączono':'wolne';
    const control=!i?'':!online?button('quick:'+i,'Pokaż kod QR',true):
      '<details><summary>Problem z połączeniem?</summary>'+button('replace:'+i,'Nowy kod dla tej roli')+'</details>';
    return '<article><b>'+role+' · '+status+'</b><small>'+Case.summary(s.count,i,s.mission)+'</small>'+control+'</article>';
  });
  panel('<h2>Drużyna · '+(s.count-missing)+'/'+s.count+'</h2><p>'+intro+'</p>'+members.join('')+
   (s.started||!missing?button('start',s.started?'Wróć do gry':'Rozpocznij śledztwo',!missing):'')+
   button('exit','Wróć do menu'));
 }
 function join(){fast=false;R.host=R.local=false;seat=0;pairing=true;showCode('','Skieruj aparat na kod gospodarza.');box.querySelector('[data-room=scan]').click()}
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
  if(code.includes('#join=')){
   const url=new URL(code);
   if(url.origin!==location.origin||!follow(url.hash))throw Error('Nieprawidłowy link zaproszenia.');
   return;
  }
  if(!R.host)panel('<h2>Przygotowanie odpowiedzi…</h2>'+button('again','Skanuj ponownie'));
  let ans;
  try{ans=await Link.pair(seat,code)}catch(e){if(id===attempt)error(e);return}
  if(id!==attempt||!pairing)return;
  if(ans)showCode(ans,'Pokaż ten kod gospodarzowi. Jeżeli gospodarz ponowi próbę, wybierz „Skanuj nowe zaproszenie”.');
  else if(!Link.connected(seat)){
   panel('<h2>Łączenie…</h2><p>'+(onlineMode?'Tryb awaryjny · STUN':'Sieć lokalna')+' · Czekamy do 10 sekund.</p>'+button('roster','Lista drużyny'));
   deadline=setTimeout(()=>{if(id===attempt)fallback('Drugi telefon nie odpowiedział w ciągu 10 sekund.')},10000);
  }
 }
 function disconnected(i){
  if(Link.connected(i))return;
  if(pairing&&seat===i){
   if(R.host)return fallback('Połączenie przerwano. Przygotuj nowy kod dla tego gracza.');
   cancelPending();pairing=false;fast=false;
   return panel('<h2>Połączenie przerwane</h2><p>Poproś gospodarza o nowy kod dla swojej roli.</p>'+button('again','Skanuj nowy kod',true)+button('exit','Wróć do menu'));
  }
  status();
 }
 function status(){
  if(!R.state)return;
  if(R.host&&fast&&pairing&&Link.connected(seat)){
   pairing=false;fast=false;
   const next=Case.roles[R.state.count].findIndex((_,j)=>j>0&&!Link.connected(j));
   if(next!==-1)return R.state.started?roster():inviteQuick(next);
   if(!R.state.started){R.state.started=true;save();Link.broadcast()}
   return enter();
  }
  if(!box.hidden&&R.host&&(!pairing||Link.connected(seat)))roster();
  if(!box.hidden&&!R.host&&!Link.connected(0)&&!pairing)join();
  if(box.hidden&&R.state.started){notify(R.host?'Drużyna · '+online()+'/'+R.state.count+' · Zaproszenia znajdziesz w Aktach.':Link.connected(0)?'Połączono':'Utracono połączenie. Otwórz Akta i wybierz „Połącz ponownie”.');R.refresh?.()}
 }
 function online(){return R.local?R.state.count:R.host?Case.roles[R.state.count].filter((_,i)=>!i||Link.connected(i)).length:Link.connected(0)?2:1}
 function receive(state,note){
  if(state?.edition!==edition){
   pairing=false;fast=false;Link.drop(0);
   return panel('<h2>Różne wersje gry</h2><p>Odświeżcie grę na obu telefonach i wygenerujcie nowy kod.</p>'+button('exit','Wróć do menu'));
  }
  pairing=false;fast=false;R.state=state;R.mission=state.mission;if(state.started)save();
  if(!state.started)return panel('<h2>'+name(R.me)+'</h2><p>Połączono. Gospodarz rozpocznie grę, gdy drużyna będzie gotowa.</p>'+button('exit','Opuść'));
  if(!box.hidden)enter();else R.refresh?.();
  if(note&&note.p!==R.me)notify(name(note.p)+' · '+note.title);
 }
 // Keep a window of one concurrent action per seat. If the team has moved
 // on, a request must have been legal both when sent and when received.
 const previous=new Map();
 function commit(p,a,t,e,rev=R.state.rev){
  const current=R.state;
  const outdated=()=>({ok:false,title:'Nowe ustalenia',text:'Drużyna zdobyła nowe informacje. Sprawdźcie aktualne tropy w Notatniku.'});
  let prior;
  if(rev!==current.rev){
   const past=previous.get(rev);
   if(!past||past.mission!==current.mission||past.count!==current.count)return outdated();
   prior=Case.apply(past,p,a,t,e);
   if(!prior.result.ok||prior.state===past)return outdated();
  }
  const out=Case.apply(R.state,p,a,t,e);
  if(prior&&(out.state===current||prior.result.step!==out.result.step))return outdated();
  if(out.state!==R.state){
   if(!R.local){
    previous.set(current.rev,current);
    if(previous.size>current.count)previous.delete(previous.keys().next().value);
   }
   R.state=out.state;save();
   const note={p,title:out.result.title};
   if(!R.local)Link.broadcast(note);
   if(p!==R.me){R.refresh?.();notify(name(p)+' · '+note.title)}
  }
  return out.result;
 }
 function enter(){
  Link.stop();box.hidden=true;box.innerHTML='';
  // Returning from connection management must not discard the host's draft
  // report, time order, drawing or currently open page.
  if(playing&&R.host){R.refresh?.();return}
  playing=true;R.begin();window.scrollTo(0,0);
 }
 function error(e){const x=box.querySelector('#pairError');if(x)x.textContent='Nie udało się połączyć. '+(e.message||String(e))}
 box.onclick=async ev=>{
  const b=ev.target.closest('[data-room]');if(!b)return;
  const [a,v]=b.dataset.room.split(':'),i=Number(v);
  try{
   if(a==='count')choose(i);
   if(a==='hide')box.hidden=true;
   if(a==='exit'){Link.stop();globalThis.CameraSession?.end();location.reload()}
   if(['local','host','manual','resume','guest'].includes(a)){
    const old=read();if(a!=='resume'&&old?.turn&&!old.ending&&!confirm('Zastąpić poprzedni zapis drużyny?'))return;
    if(a==='resume'||a==='guest'){
     const saved=a==='guest'?read(key+'-guest'):old;
     if(!compatible(saved))return;
     R.state=saved;
    }else{
     R.state=Case.initial(i,R.mission);R.state.edition=edition;
    }
    previous.clear();
    R.host=true;R.me=0;
    R.local=a==='local'||R.state.count===1;
    if(R.local){R.state.started=true;save();enter()}else if(a==='host')inviteQuick(1);else roster();
   }
   if(a==='pass'){if(confirm('Przenieść wszystkie role na to urządzenie? Pozostali gracze zostaną rozłączeni.')){R.state.started=true;save();sessionStorage.setItem('pass',edition);location.reload()}}
   if(a==='start'){
    if(!R.host)return;
    if(!R.state.started&&Case.roles[R.state.count].some((_,j)=>j&&!Link.connected(j)))return roster();
    R.state.started=true;save();Link.broadcast();enter()
   }
   if(a==='replace'&&R.host&&i>0&&i<R.state.count){
    const role=name(i);
    if(Link.connected(i)&&!confirm('Rozłączyć gracza w roli „'+role+'” i przygotować nowy kod? Postęp drużyny zostanie zachowany.'))return;
    return inviteQuick(i);
   }
   if(a==='quick'&&R.host&&i>0&&i<R.state.count&&!Link.connected(i))return inviteQuick(i);if(a==='roster')roster();
   if(a==='trouble')return fallback('Możesz zmienić sposób połączenia dla tej roli.');
   if(a==='again'){cancelPending();return join()}
   if(a==='invite'||a==='stun'){
    cancelPending();const id=attempt;onlineMode=a==='stun';
    pairing=true;seat=i;panel('<h2>Przygotowanie zaproszenia…</h2>'+button('roster','Wróć'));
    // Some browsers expose local ICE candidates only after media permission.
    try{
     const lease=await CameraSession.acquire();
     lease.release();
    }catch{}
    if(!pairing||seat!==i||id!==attempt)return;
    try{
     const code=await Link.pair(i,null,onlineMode);
     if(pairing&&seat===i&&attempt===id)showCode(code,(onlineMode?'Tryb awaryjny · STUN. ':'Sieć lokalna. ')+'Pokaż kod drugiemu graczowi. Gdy go zeskanuje, zeskanuj kod z jego telefonu.');
    }catch(e){if(id===attempt)fallback(e.message)}
   }
   if(a==='scan'){const video=box.querySelector('video');video.hidden=false;video.scrollIntoView({block:'center'});await Link.scan(video,c=>process(c).catch(error))}
   if(a==='paste')await process(box.querySelector('#code').value.trim());
  }catch(e){error(e)}
 };
 function restore(){
  mark(read());mark(read(key+'-guest'));
  if(unlocked())try{localStorage.setItem(cleared,'true')}catch{}
  const passed=sessionStorage.getItem('pass');
  if(passed)sessionStorage.removeItem('pass');
  if(fromURL())return;
  const st=read();
  if((passed===edition||earlier.includes(passed))&&compatible(st)){R.state=st;R.local=R.host=true;R.me=0;enter()}
 }
 return Object.assign(R,{latest,resume,unlocked,choose,join,roster,commit,receive,status,disconnected,name,online,restore,notify,button});
})();

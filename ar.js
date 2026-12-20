/* AR camera overlay, powered by local planar marker tracking. */
(function(root){'use strict';const D=root.ARData,T=root.ARTracker;let options={};let overlay=null,cameraLease=null,video=null,canvas=null,ctx=null,raf=0,session=0,lastDraw=0,H=null,markers=[],candidate=null,reticle=[.5,.5],mode=null,spell=null,effect=null,callbacks=null,cameraStarting=false;
let worker=null,ready=false,busy=false,frameId=0,epoch=0,lastScan=0,lastPose=0,lastSeen=0,pendingKey='',pendingCount=0,lastResultTime=0,scanCanvas=null,scanCtx=null,resizeObserver=null,displayPoint=null,frameWidth=0,frameHeight=0,debugMs=0,tapFreeze=0;
const LOCK_MS=2800,POSE_MS=1100,SCAN_MS=50;
let acquiredAt=0,pressedTarget=null,activeRevision=-1,activeMission=null;
// A recognised picture is not, on its own, permission to act on it.
// These checks also cover the brief hold after the tracker loses a frame.
function applicable(state){
 if(!state||state.ending||state.mission!==activeMission)return false;
 if(options.pick)return typeof options.allow==='function'&&(!options.valid||options.valid());
 return Case.available(state,mode==='token'?'use':options.action||spell);
}
function permitted(c,state=callbacks.getState()){
 if(!c||state.ending||state.mission!==activeMission)return false;
 if(options.pick)return c.action==='select'&&c.extra?.spot==null&&applicable(state)&&!!options.allow(c.target);
 return Case.accepts(state,c.action,c.target,c.extra||{});
}
let roomCache=null;
function activeRooms(){
 if(mode!=='spell'||options.action!=='eye'||options.pick||!Case.activeCards)return [];
 const s=callbacks.getState();
 if(roomCache?.state!==s||roomCache.rev!==s.rev)roomCache={state:s,rev:s.rev,cards:Case.activeCards(s)};
 return roomCache.cards;
}
function scanHint(){
 if(options.instruction)return 'Mapa · '+options.instruction;
 const s=callbacks.getState();
 if(mode==='token'){
  const name=s.mission==='01'?'gniazdo':s.mission==='02'?'rejestr':'Teo';
  return 'Środek żetonu 2-4 cm od celu. Wyceluj w '+name+'.';
 }
 if(mode!=='spell'||options.pick||!Case.active||!Case.power)return '';
 const tasks=Case.active(s).filter(x=>Case.power(s,x.a)===options.action);
 const labels=[...new Set(tasks.map(x=>Case.locationOf(x)))].filter(Boolean);
 const place=labels.length<3?labels.join(' / '):[tasks.some(x=>x.card==null)?'Mapa':'',tasks.some(x=>x.card!=null)?'Karty wnętrz':''].filter(Boolean).join(' / ');
 return [place,'Złoty krąg · dotknij ekranu'].filter(Boolean).join(' · ');
}
function updateHint(){
 const note=scanHint();
 if(note)$('#ar-instructions').textContent=note;
}
function workshopHelp(marks){
 const brew=options.action==='brew';
 if(!marks.some(m=>m.id===(brew?5:4)))return 'Pokaż pole KAMERA · '+(brew?'Butla':'Stół');
 return 'Pokaż oba żetony na środku pól.';
}
function skipTarget(message){
 resetCandidate();
 status(message||(options.pick?'Wybierz trop z tej sprawy.':'Tutaj nie ma teraz tropu.'));
}
function reconcile(){
 if(effect||sending===session)return true;
 const state=callbacks.getState();
 if(state.rev===activeRevision&&state.mission===activeMission&&!state.ending)return true;
 // Changes in the team notebook can invalidate an open camera mid-tap.
 if(!applicable(state)){close();return false}
 activeRevision=state.rev;
 updateMana();updateHint();
 if(candidate&&!permitted(candidate,state))skipTarget();
 return true;
}
// Only bridge brief gaps in the same scene. A changed subject, a blank
// frame or an expired time window always invalidates a pending tap.
const SPELL_LOCK_MS=950;
let pendingTap=null,warm=null,retire=0,guideUntil=0,seekingSince=0;
function dispose(){
 if(retire)clearTimeout(retire);
 retire=0;warm?.worker.terminate();warm=null;
}
function release(){
 if(!warm)return;
 const item=warm;
 item.receive=null;item.fail=null;
 item.worker.postMessage({type:'reset'});
 if(document.hidden||typeof setTimeout!=='function')dispose();
 else retire=setTimeout(()=>{if(item===warm&&!item.receive)dispose()},90000);
}
function prepare(){
 if(retire)clearTimeout(retire);
 retire=0;
 if(warm)return warm;
 const w=new Worker('ar-worker.js?v=46.0');
 const item=warm={worker:w,ready:false,failed:false};
 w.onmessage=e=>{
  if(item!==warm)return;
  if(e.data.type==='ready')item.ready=true;
  item.receive?.(e.data);
 };
 w.onerror=()=>{if(item===warm){item.failed=true;const fail=item.fail;dispose();fail?.()}};
 return item;
}
window.addEventListener('pagehide',dispose);

const candidateLock=()=>mode==='spell'?SPELL_LOCK_MS:LOCK_MS;
const images={};const preload=(key,path)=>{let i=new Image();i.src=globalThis.Pictures?.[key]||path;images[key]=i;};
preload('crystal','assets/ar-crystal.png');
const icons={inspect:'⌕',vision:'◉',time:'◷',truth:'✧',mind:'☁',tracks:'⌇',identify:'◇',take:'⊕',use:'✦',rune:'ᛟ',arEcho:'✧'};
const labels={echo:'Echo głosu',bond:'Więź',decode:'Odczyt',inspect:'Oględziny',vision:'Wizja',time:'Wizja przeszłości',truth:'Prawda',mind:'Myśli',tracks:'Ślady',identify:'Identyfikacja',take:'Weź',use:'Przedmiot',rune:'Runy',arEcho:'Ukryte echo'};
const $=s=>overlay?.querySelector(s);const safe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function status(text){const e=$('#ar-status');if(e&&e.textContent!==text)e.textContent=text;}
function key(c){return c?`${c.action}:${c.target}:${c.token||''}:${c.echo||''}:${c.extra?.spot??''}`:'';}
function refreshButton(){const btn=$('#ar-cast');if(!btn)return;btn.hidden=!candidate||!!effect||mode==='spell';btn.disabled=btn.hidden;const title=candidate?(candidate.echo?'Odkryj ukryte echo':mode==='token'?'Użyj · '+candidate.label:candidate.label):'';if(btn.textContent!==title)btn.textContent=title;btn.classList.toggle('held',!!candidate&&performance.now()-lastSeen>500);}
function resetCandidate(){if(pressedTarget!==null)pressedTarget='';pendingTap=null;tapFreeze=0;candidate=null;pendingKey='';pendingCount=0;lastSeen=0;displayPoint=null;refreshButton();}
function setCandidate(c,now=performance.now()){if(candidate&&now<tapFreeze)return;const k=key(c);if(!k){pendingKey='';pendingCount=0;if(candidate&&now-lastSeen>LOCK_MS)resetCandidate();return;}if(k===key(candidate)){candidate=c;lastSeen=now;pendingKey='';pendingCount=0;refreshButton();return;}if(k===pendingKey)pendingCount++;else{pendingKey=k;pendingCount=1;}if(pendingCount>=(candidate?mode==='token'&&candidate.action==='combine'&&c.action==='use'?4:2:mode==="spell"?1:2)){candidate=c;acquiredAt=now;lastSeen=now;pendingKey='';pendingCount=0;displayPoint=null;refreshButton();}}
function clearEffect(){guideUntil=0;seekingSince=performance.now();effect=null;epoch++;const r=$('#ar-result');if(r)r.hidden=true;const back=$('#ar-close');if(back)back.disabled=false;const select=$('#ar-select');if(select)select.disabled=false;overlay?.querySelectorAll('[data-armode]').forEach(b=>b.disabled=false);resetCandidate();}
function selectMode(m){if(effect)return;mode=m;clearEffect();for(const b of overlay.querySelectorAll('[data-armode]'))b.setAttribute('aria-pressed',String(b.dataset.armode===m));$('#ar-spell').hidden=m!=='spell';$('#ar-instructions').textContent=m==='hunt'?'Wyczuwanie magii':m==='spell'?'Gdy krąg zmieni kolor na złoty, dotknij ekranu.': 'Połóż żeton obok celu. Cel powinien znaleźć się w środku kręgu.';}
function open(cb,opt={}){if(overlay||!opt.mode||opt.mode==='spell'&&!(opt.action||opt.spell))return;callbacks=cb;options=opt;
 const state=cb.getState();
 if(!state||state.ending||!['spell','workshop','token'].includes(opt.mode))return;
 activeRevision=state.rev;activeMission=state.mission;
 pressedTarget=null;session++;epoch++;mode=null;spell=null;acquiredAt=0;reticle=[.5,.5];H=null;markers=[];effect=null;candidate=null;pendingKey='';pendingCount=0;lastScan=0;lastDraw=0;lastPose=0;lastSeen=0;lastResultTime=0;displayPoint=null;tapFreeze=0;ready=false;busy=false;frameWidth=frameHeight=0;overlay=document.createElement('section');overlay.className='ar-screen ar-v4';overlay.setAttribute('aria-label','Soczewka Gildii');overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.innerHTML=`<div class="ar-top"><div><div class="eyebrow">Soczewka Gildii</div><h2>${safe(opt.label||labels[opt.spell]||(opt.mode==='workshop'?(opt.action==='brew'?'Warzenie':'Stół badawczy'):opt.mode==='hunt'?'Szukaj ech':'Przedmiot'))}</h2></div><button id="ar-close" aria-label="Wróć do gry">←</button></div><div class="ar-modes"><button data-armode="hunt" aria-pressed="true">✧ Szukaj</button><button data-armode="spell" aria-pressed="false">◉ Zaklęcie</button><button data-armode="token" aria-pressed="false">▣ Przedmioty</button></div><div class="ar-meta"><span id="ar-mana"></span><span id="ar-status" role="status">Kamera wyłączona</span></div><label id="ar-spell" hidden><span>Zaklęcie</span><select id="ar-select"><option value="" disabled selected>Wybierz akcję</option></select></label><div class="ar-view"><div id="ar-frame"><video id="ar-video" autoplay muted playsinline></video><canvas id="ar-canvas" aria-label="Dotknij obrazu z kamery, aby potwierdzić wybór."></canvas><button id="ar-cast" class="ar-float" hidden disabled></button></div><div class="ar-result ar-floating-result" id="ar-result" role="dialog" aria-modal="true" aria-label="Wynik akcji" hidden></div><div id="ar-startbox"><div class="ar-orb">✧</div><h3>Soczewka Gildii</h3><p>Wyceluj środkiem kręgu w szczegół na mapie lub karcie. Nie musisz pokazywać całego rysunku.</p><button id="ar-start" class="primary wide">Włącz kamerę</button><p class="muted" id="ar-error" role="alert"></p></div></div><div class="ar-foot"><span id="ar-instructions"></span><span id="ar-perf" aria-label="Czas analizy" title="Czas ostatniej analizy, nie FPS kamery"></span></div>`;document.body.appendChild(overlay);document.body.classList.add('ar-open');video=$('#ar-video');canvas=$('#ar-canvas');ctx=canvas.getContext('2d',{alpha:true});scanCanvas=document.createElement('canvas');scanCtx=scanCanvas.getContext('2d',{willReadFrequently:true});$('#ar-close').onclick=requestClose;
$('#ar-start').onclick=start;$('#ar-cast').onclick=()=>{
 const pressed=pressedTarget;
 pressedTarget=null;
 if(pressed===null||pressed&&pressed===key(candidate))cast();
};
$('#ar-cast').addEventListener('pointercancel',()=>{pressedTarget='';tapFreeze=0});
$('#ar-cast').addEventListener('pointerdown',e=>{pressedTarget=key(candidate);tapFreeze=performance.now()+650;try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}});$('#ar-select').onchange=e=>{if(effect)return;spell=e.target.value;options.label=null;clearEffect();};overlay.querySelectorAll('[data-armode]').forEach(b=>b.onclick=()=>selectMode(b.dataset.armode));
canvas.addEventListener('pointerdown',()=>{pendingTap=null;pressedTarget=key(candidate)});
canvas.addEventListener('pointercancel',()=>{pendingTap=null;pressedTarget=''});
canvas.addEventListener('click',tapCamera);selectMode(opt.mode||null);if(opt.mode==='token'){$('#ar-startbox p').textContent='Żeton i cel muszą być widoczne jednocześnie.';}if(opt.mode==='workshop'){mode='workshop';$('.ar-modes').hidden=true;$('#ar-spell').hidden=true;$('#ar-instructions').textContent=opt.action==='brew'?'Baza u góry, dodatek na dole. Pokaż też pole KAMERA.':'Próbka u góry, narzędzie na dole. Pokaż też pole KAMERA.';$('#ar-startbox p').textContent='W kadrze powinny się zmieścić oba żetony i oznaczenie stanowiska.';}else if(opt.mode==='spell'){spell=opt.spell||null;$('#ar-select').value=spell;if(opt.action==='rune'||opt.action==='use'){$('#ar-spell').hidden=true;$('.ar-modes').hidden=true;$('#ar-instructions').textContent='Dotknij złotego kręgu · '+opt.label;}}$('.ar-modes').hidden=true;$('#ar-spell').hidden=true;updateMana();updateHint();window.addEventListener('pagehide',close);document.addEventListener('visibilitychange',onHidden);resizeObserver=new ResizeObserver(layout);resizeObserver.observe($('.ar-view'));start();}
function onHidden(){if(document.hidden&&!effect&&!cameraStarting)close();}
function detachCamera(){
 if(video)video.srcObject=null;
 cameraLease?.release();cameraLease=null;
}
function cameraLost(my){
 if(my!==session||!overlay)return;
 detachCamera();cancelAnimationFrame(raf);busy=false;ready=false;
 if(effect)return;
 release();worker=null;resetCandidate();
 $('#ar-startbox').hidden=false;$('#ar-frame').classList.remove('live');
 $('#ar-start').disabled=false;status('Aparat odłączony');
 $('#ar-error').textContent='Telefon przerwał dostęp do aparatu. Włącz kamerę ponownie.';
}
function requestClose(){if(overlay)close();}
function tapCamera(){
 if(!overlay||!reconcile())return;
 const pressed=pressedTarget;
 pressedTarget=null;
 // A moving phone can cross from one person to the next within one tap.
 if(pressed!==null&&pressed!==key(candidate))return;
 if(mode!=='spell'||!(options.action||spell)||!candidate||effect||sending===session)return;
 const now=performance.now();
 if(now-lastSeen>SPELL_LOCK_MS)return;
 // If the previous result is old, confirm against a fresh frame before
 // spending mana. Do not execute a second tap on the next object.
 if(now-lastSeen>230||busy&&now-lastResultTime>105){
  pendingTap={key:key(candidate),at:now,epoch};
  if(!busy)scan(now);
  return;
 }
 pendingTap=null;cast();
}
function updateMana(){if(overlay)$('#ar-mana').textContent=`◆ ${callbacks.getState().testMana?'∞':callbacks.getState().mana+'/8'}`;}
function close(){roomCache=null;session++;epoch++;pendingTap=null;pressedTarget=null;activeRevision=-1;activeMission=null;cancelAnimationFrame(raf);release();worker=null;busy=false;ready=false;resizeObserver?.disconnect();resizeObserver=null;detachCamera();document.removeEventListener('visibilitychange',onHidden);window.removeEventListener('pagehide',close);overlay?.remove();overlay=null;document.body.classList.remove('ar-open');H=null;candidate=null;effect=null;cameraStarting=false;}
function layout(){if(!overlay||!video?.videoWidth)return;const view=$('.ar-view'),f=$('#ar-frame'),scale=Math.min(view.clientWidth/video.videoWidth,view.clientHeight/video.videoHeight);const w=Math.round(video.videoWidth*scale),h=Math.round(video.videoHeight*scale);if(w<1||h<1)return;f.style.width=w+'px';f.style.height=h+'px';const dpr=Math.min(1.5,devicePixelRatio||1),cw=Math.round(w*dpr),ch=Math.round(h*dpr);if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch;}}
async function start(){if(cameraStarting||!overlay)return;const my=session;cameraStarting=true;const btn=$('#ar-start');btn.disabled=true;$('#ar-error').textContent='';status('Uruchamianie kamery…');try{if(!navigator.mediaDevices?.getUserMedia)throw new Error('Aparat działa po otwarciu strony przez HTTPS.');if(!window.Worker)throw new Error('Ta przeglądarka nie obsługuje rozpoznawania obrazu.');const item=prepare();
 const lease=await CameraSession.acquire(()=>cameraLost(my));
 if(my!==session||!overlay){lease.release();return}
 cameraLease=lease;
 video.muted=true;video.playsInline=true;
 video.srcObject=lease.media;
 await video.play();
 if(my!==session||!overlay||lease!==cameraLease)return;
 if(item.failed)throw new Error('Nie udało się wczytać wzorów mapy.');
 worker=item.worker;ready=item.ready;
 item.receive=m=>{
  if(my!==session||!overlay||m.type==='frame'&&m.id!==frameId)return;
  if(!reconcile())return;
  if(m.type==='frame'&&mode==='spell'&&performance.now()-lastScan>SPELL_LOCK_MS&&!effect){
   busy=false;resetCandidate();status('Skieruj krąg na cel');return;
  }
  receive(m);
  if(pendingTap&&m.type==='frame'){
   const tap=pendingTap;
   if(m.epoch!==epoch||tap.epoch!==epoch||tap.key!==key(candidate)||performance.now()-tap.at>SPELL_LOCK_MS)pendingTap=null;
   else if(m.pose?.aimed&&lastSeen===lastResultTime){pendingTap=null;cast()}
  }
 };
 item.fail=()=>{if(my!==session||!overlay)return;busy=false;ready=false;resetCandidate();cancelAnimationFrame(raf);
 detachCamera();worker=null;
 $('#ar-startbox').hidden=false;$('#ar-frame').classList.remove('live');
 btn.disabled=false;status('Soczewka niedostępna');
 $('#ar-error').textContent='Nie udało się wczytać wzorów mapy. Sprawdź połączenie i spróbuj ponownie.';};$('#ar-startbox').hidden=true;$('#ar-frame').classList.add('live');layout();if(ready)receive({type:'ready'});else status('Uruchamiam rozpoznawanie…');raf=requestAnimationFrame(loop);}catch(e){if(my!==session||!overlay)return;detachCamera();dispose();worker=null;status('Kamera niedostępna');$('#ar-error').textContent=e.name==='NotAllowedError'?'W ustawieniach przeglądarki zezwól grze na dostęp do aparatu i ponów próbę.':e.message||'Nie udało się otworzyć kamery.';btn.disabled=false;}finally{if(my===session)cameraStarting=false;}}
function choosePotion(h,marks){
 if(mode!=='token'||h.source!=='illustration'||!h.aimed||!h.target)return null;
 const tokens=marks.filter(m=>D.tokens[m.id]&&root.Game.physicalItems.includes(D.tokens[m.id][2]));
 if(tokens.length!==1)return null;
 const center=h.toMap(tokens[0].center),point=D.targets[h.target];
 if(!center||!point||!center.every(Number.isFinite)||Math.hypot(center[0]-point[0],center[1]-point[1])>=250)return null;
 const [label,,item]=D.tokens[tokens[0].id];
 return {action:'use',target:h.target,label,token:item,extra:{item},point};
}
function chooseWorkshop(marks){const brewing=options.action==='brew',anchor=marks.find(m=>m.id===(brewing?5:4));if(!anchor)return null;const corners=anchor.corners;const r=anchor.rotation||0;const ordered=Array.from({length:4},(_,i)=>corners[(i-r+4)%4]);const local=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]];const f=T.homography(local,ordered),inv=T.homography(ordered,local);if(!f||!inv)return null;const slots=[[2.4,-1],[2.4,1]];const tokens=marks.filter(m=>D.tokens[m.id]&&root.Game.physicalItems.includes(D.tokens[m.id][2])).map(m=>({item:D.tokens[m.id][2],p:T.project(inv,m.center)})).filter(m=>m.p);const matched=[];for(const slot of slots){const near=tokens.filter(t=>Math.hypot(t.p[0]-slot[0],t.p[1]-slot[1])<.76);if(near.length>1)return null;if(near.length===1)matched.push(near[0].item);}const recipe=options.extra?.recipe&&root.Game.recipes[options.extra.recipe];if(!matched.length||matched.length!==(brewing?recipe?.physical.length:2))return null;const center=T.project(f,[2.4,0]);if(!center||center.some(v=>!Number.isFinite(v)))return null;H={toScreen:p=>p,toMap:p=>p,source:'pracownia'};lastPose=performance.now();return{action:options.action,target:'',label:(brewing?'Uwarz · ':'Zbadaj · ')+matched.map(i=>root.Game.itemNames[i]).join(' + '),token:matched.join(','),extra:{...options.extra,items:matched},point:center};}
function receive(m){if(m.type==='ready'){ready=true;seekingSince=performance.now();status(mode==='workshop'?'Pokaż stanowisko i żetony':'Skieruj krąg na cel');return;}if(m.type==='error'){status(m.message);return;}if(m.type!=='frame')return;busy=false;lastResultTime=performance.now();debugMs=m.ms;const perf=$('#ar-perf');if(perf)perf.textContent=m.ms+' ms';if(m.epoch!==epoch||sending===session)return;
if(m.pose){guideUntil=0;seekingSince=lastResultTime}
if(m.error&&!effect){resetCandidate();status('Spróbuj ponownie ustawić ostrość.');return}
if(!effect&&mode==='spell'&&!m.pose){
 if(candidate&&!m.lost&&!m.ambiguous&&lastResultTime-lastSeen<=SPELL_LOCK_MS&&permitted(candidate))return;
 resetCandidate();H=null;
 if(m.ambiguous)guideUntil=lastResultTime+1150;
 status(lastResultTime<guideUntil?(activeRooms().some(r=>r.remaining.length)?'Pokaż więcej karty':'Pokaż też fragment ulicy'):lastResultTime-seekingSince>1800?'Odsuń trochę telefon i ustaw ostrość':'Skieruj krąg na cel');return;
}
if(!effect&&mode==='token'&&m.lost){resetCandidate();H=null;status('Pokaż żeton obok celu');return}
// Do not retarget an open result to a different object or replace its status.
if(effect&&(mode==='workshop'||!m.pose||m.pose.source!==H?.source||(effect.target&&m.pose.target&&m.pose.target!==effect.target)))return;
if(mode==='workshop'){
 markers=m.markers;
 const c=chooseWorkshop(markers);
 if(c&&!permitted(c)){
  if(options.action==='brew')return skipTarget('U góry baza, na dole dodatek z receptury.');
  if(c.extra.items[1]!=='crystal')return skipTarget('Pryzmat umieść na dolnym polu.');
  return skipTarget('Wybierz próbkę oznaczoną „do zbadania”.');
 }
 if(candidate){
  const known=markers.filter(m=>D.tokens[m.id]).map(m=>D.tokens[m.id][2]);
  if(c?key(c)!==key(candidate):known.length>=2||known.some(item=>!candidate.extra.items.includes(item)))resetCandidate();
 }
 setCandidate(c,lastResultTime);
 status(candidate?'Przedmioty rozpoznane':workshopHelp(markers));
 return;
}
if(m.pose?.source==='card'){
 const {target,spot,aimed,H:f}=m.pose,d=Cards[target];
 if(effect){
   H={toScreen:p=>T.project(f,p),source:'card'};lastPose=lastResultTime;return;
 }
 if(mode!=='spell'||options.action!=='eye'||!d||!Case.access(callbacks.getState(),target))return skipTarget();
 if(!aimed||!Number.isInteger(spot)||!d.spots[spot]){
   resetCandidate();status('Wyceluj w szczegół na karcie.');return;
 }
 const token=d.name+' · '+d.spots[spot][2];
 const c={action:'eye',target,label:token,token,extra:{spot},point:d.spots[spot].slice(0,2)};
 if(!permitted(c)){
  const info=Case.cardState?.(callbacks.getState(),target);
  if(info?.found.some(x=>x.card===spot))return skipTarget('Ten ślad jest już w Kronice.');
  if(info?.waiting.some(x=>x.card===spot))return skipTarget('Najpierw rozmowa oznaczona „Ważny trop”.');
  if(target==='28'&&info&&spot===9&&!info.found.some(x=>x.id==='dispatch'))return skipTarget('Najpierw odszukaj pisarza z piórem.');
  if(info?.complete)return skipTarget('Ta karta jest już zbadana.');
  if(info&&!info.remaining.length)return skipTarget('Do tej karty wrócisz po kolejnych odkryciach.');
  return skipTarget('Sprawdź pozostałe ślady na karcie.');
 }
 H={toScreen:p=>T.project(f,p),source:'card'};lastPose=lastResultTime;
 if(key(candidate)!==key(c)){resetCandidate();acquiredAt=lastResultTime}
 candidate=c;
 lastSeen=lastResultTime;refreshButton();status(token);return;
}
if(m.pose){const {H:f,inv,source,target,aimed}=m.pose;H={toScreen:p=>T.project(f,[p[0]/D.width,p[1]/D.height]),toMap:p=>{const q=T.project(inv,p);return q&&[q[0]*D.width,q[1]*D.height];},source,target,aimed};lastPose=lastResultTime;markers=m.markers;
if(mode==='spell'){if(effect)return;const c=target&&aimed&&(options.action||spell)?{action:options.action||spell,target,label:options.label||labels[spell],extra:options.extra||{},point:D.targets[target]}:null;
if(c&&!permitted(c)){
 if(options.pick&&options.kind==='connect'){
  if(Case.selectable(callbacks.getState(),'connect',c.target))return skipTarget('Ten trop jest już wybrany. Wskaż drugi.');
  if(c.target==='06')return skipTarget('Przy wozie okucia już nie widać. Gdzie Leon był wcześniej?');
  return skipTarget('Szukaj dwóch śladów tego samego wzoru.');
 }
 const room=activeRooms().find(r=>r.id===c.target||r.id==='28'&&c.target==='301');
 if(room)return skipTarget(room.remaining.length?'Teraz badaj kartę „'+room.name+'”.':'Najpierw rozmowa oznaczona „Ważny trop”.');
 if(!options.pick){
  const state=callbacks.getState(),x=Case.active?.(state).find(x=>x.card==null&&x.t===c.target);
  if(x&&Case.title&&Case.power)return skipTarget('Tutaj · '+Case.title(state,Case.power(state,x.a)));
 }
 return skipTarget();
}
if(c){if(key(c)!==key(candidate)){resetCandidate();acquiredAt=lastResultTime;displayPoint=null;}candidate=c;lastSeen=lastResultTime;refreshButton();status(D.places[c.target][0]);}else{
 // A very small margin at an outer edge is allowed only on otherwise
 // empty ground. A neighbouring object always overrides the margin.
 if(candidate&&permitted(candidate)&&candidate.extra?.spot==null&&m.pose.at&&!m.pose.detected&&lastResultTime-lastSeen<350){
  const [x,y]=m.pose.at,[u,v]=D.targets[candidate.target],[a,b]=D.radii[candidate.target];
  if(!D.pick(x,y)&&Math.hypot((x-u)/a,(y-v)/b)<1.22)return;
 }
 if(candidate)resetCandidate();status('Skieruj krąg na cel');
}return;}
if(effect)return;
const c=choosePotion(H,markers);
if(c&&!permitted(c))return skipTarget(c.token!==(callbacks.getState().mission==='02'?'elixir':'antidote')?'Sprawdź żeton mikstury.':'Skieruj krąg na cel mikstury.');
if(c){
 if(key(c)!==key(candidate)){resetCandidate();acquiredAt=lastResultTime}
 candidate=c;lastSeen=lastResultTime;refreshButton();
 status(D.places[c.target]?.[0]||'Cel w zasięgu');
}else{
 // A different token or a newly recognised target cancels the last lock.
 if(candidate&&(target!==candidate.target||markers.some(m=>D.tokens[m.id])))resetCandidate();
 setCandidate(null,lastResultTime);
 const count=markers.filter(m=>D.tokens[m.id]&&root.Game.physicalItems.includes(D.tokens[m.id][2])).length;
 status(candidate?'Cel rozpoznany':count>1?'Zostaw tylko żeton mikstury.':count===1&&aimed?'Przysuń żeton do celu.':'Pokaż żeton i cel w jednym kadrze.');
}
}else if(!effect){
 if(mode==='spell'||m.lost||m.ambiguous||candidate&&m.markers?.some(q=>D.tokens[q.id]&&D.tokens[q.id][2]!==candidate.extra.item))resetCandidate();
 else setCandidate(null,lastResultTime);
 status(candidate?'Cel rozpoznany':'Skieruj krąg na cel');
}}
function scan(t){if(document.hidden||!ready||busy||!worker||sending===session||video.readyState<2||t-lastScan<(effect?160:SCAN_MS))return;const scale=Math.min(1,(mode==='workshop'?768:640)/Math.max(video.videoWidth,video.videoHeight)),w=Math.round(video.videoWidth*scale),h=Math.round(video.videoHeight*scale);if(w<1||h<1)return;if(scanCanvas.width!==w||scanCanvas.height!==h){scanCanvas.width=w;scanCanvas.height=h;}scanCtx.drawImage(video,0,0,w,h);const data=scanCtx.getImageData(0,0,w,h).data;busy=true;lastScan=t;worker.postMessage({type:'frame',id:++frameId,epoch,mode,cards:mode==='spell'&&options.action==='eye'&&Case.unlocked(callbacks.getState()).length>0,aim:reticle,width:w,height:h,buffer:data.buffer},[data.buffer]);}
function resultScene(c,result){return Vision.scene(result,c.target)}
let sending=-1;async function cast(){if(sending===session||!candidate||effect||performance.now()-lastSeen>candidateLock())return;const c=candidate;
 if(!permitted(c))return skipTarget();
 if(options.pick){const fn=options.pick;close();fn(c.target);return}const id=session;sending=id;status('Czekam na wynik…');let result;try{result=callbacks.perform(c.action,c.target,c.extra);if(result?.then)result=await result;
 if(!result)throw new Error('Empty response')
 }catch(err){
  console.error(err);
  result={ok:false,title:'Brak potwierdzenia',text:'Połączenie mogło się urwać. Jeśli w Kronice nie ma nowego wpisu, spróbuj jeszcze raz.'}
 }finally{if(sending===id)sending=-1}if(session!==id||!overlay)return;effect={...c,result,start:performance.now()};if(!displayPoint)displayPoint=[...reticle];epoch++;updateMana();refreshButton();status('Wynik działania');const r=$('#ar-result');r.classList.toggle('cast31',!!result.ok&&!result.cached&&mode==='spell');r.hidden=false;r.scrollTop=0;r.classList?.toggle('has-scene',true);$('#ar-close').disabled=true;$('#ar-select').disabled=true;overlay.querySelectorAll('[data-armode]').forEach(b=>b.disabled=true);const direct=result.ok&&result.step&&typeof options.onTalk==='function'&&Case.witnessFor(callbacks.getState(),result.step);
 const revisit=!direct&&result.ok&&result.step&&typeof options.onTalk==='function'&&Case.nextConversation?.(callbacks.getState(),result.step);
 const person=direct||revisit;
 const nextDecision=result.ok&&result.step&&typeof options.onConclusion==='function'&&
   Case.active?.(callbacks.getState()).some(x=>x.a==='deduce'&&x.need.includes(result.step));
 const hint=result.ok&&result.step&&Case.nextMove?.(callbacks.getState(),result.step);
 const actions=person?
   '<div class="ar-dialog-actions"><button id="ar-next" class="primary">'+(revisit?'Wróć do rozmowy':'Porozmawiaj')+'</button><button id="ar-later">Później</button></div>':
   '<button id="ar-next" class="primary wide">'+(nextDecision?'Przejdź do wniosku':'Dalej')+'</button>';
 r.innerHTML=`<div class="ar-result-content"><div class="eyebrow">${!result.ok?'Przerwana próba':direct?safe(direct.name):'Trop'}</div><h3>${safe(result.title)}</h3>${resultScene(c,result)}<div class="echo40">${Vision.prose(result.text)}</div>${hint&&!nextDecision?'<p class="wait46">'+safe(hint)+'</p>':''}${(result.clues||[]).map(k=>`<span class="tag">+ ${safe(k)}</span>`).join(' ')}</div>${actions}`;
 if(person){
  const talk=options.onTalk;
  $('#ar-next').onclick=()=>{
   if(session!==id||!overlay)return;
   const state=callbacks.getState();
   close();
   const available=revisit?Case.nextConversation(state,result.step):Case.witnessFor(state,result.step);
   if(!state.ending&&available?.id===person.id)talk(person.id);
  };
  $('#ar-later').onclick=()=>{if(session===id&&overlay){close();if(nextDecision)options.onConclusion();else options.onReturn?.()}};
 }else{
  // Returning to the sheet also lets an alchemist correct a failed recipe.
  const proceed=nextDecision&&options.onConclusion;
  $('#ar-next').onclick=()=>{
   if(session!==id||!overlay)return;
   close();
   if(proceed)proceed();else if(result.ok)options.onReturn?.();
  };
 }
 r.querySelector('.ar-result-content').scrollTop=0;
}
function ring(p,t,kind='normal'){const x=p[0],y=p[1],r=18+6*Math.sin(t/240);ctx.save();ctx.translate(x,y);ctx.strokeStyle=kind==='secret'?'#ffcf6d':'#d7baff';ctx.shadowColor=ctx.strokeStyle;ctx.shadowBlur=14;ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.stroke();ctx.setLineDash([5,6]);ctx.rotate(t/1000);ctx.beginPath();ctx.arc(0,0,r+7,0,Math.PI*2);ctx.stroke();ctx.restore();}
function revealArt(e,p,t,w,h){if(!e.result.ok||e.result.title==='Brak magicznego echa')return false;const anim=e.result.animation;if(!anim)return false;const age=t-e.start,progress=Math.min(1,age/1800),ease=progress*progress*(3-2*progress);const origin=e.point||D.targets[e.target]||D.targets['02'];let A=H?.toScreen(origin),X=H?.toScreen([origin[0]+70,origin[1]]),Y=H?.toScreen([origin[0],origin[1]+70]);if(H?.source!=="card"&&A&&X&&Y&&[...A,...X,...Y].every(Number.isFinite)&&t-lastPose<POSE_MS){e.artMatrix=[(X[0]-A[0])*w/70,(X[1]-A[1])*h/70,(Y[0]-A[0])*w/70,(Y[1]-A[1])*h/70,A[0]*w,A[1]*h];}ctx.save();if(e.artMatrix){ctx.transform(...e.artMatrix);if(anim==='seal')ctx.scale(1.45,1.45);}else{ctx.translate(p[0],p[1]-20);ctx.scale(w/520,w/520);}ctx.lineJoin='round';ctx.lineCap='round';function glow(x,y,r,c){const g=ctx.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,c);g.addColorStop(1,'rgba(100,50,160,0)');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);}function line(points,color,width=2){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();points.forEach((v,i)=>i?ctx.lineTo(...v):ctx.moveTo(...v));ctx.stroke();}
const cast=e.result.fx||e.action;
if(anim!=='seal'){
 const color=({past:'#ffcb74',memory:'#ffcb74',spirit:'#f5abff',pulse:'#f5abff',eye:'#87f3de',matter:'#70d7ff',spark:'#ffe48a',thread:'#d3a6ff',weave:'#d3a6ff'})[cast]||'#fff3ad';
 glow(0,0,45,color);
 ctx.strokeStyle=color;ctx.shadowBlur=9;ctx.shadowColor=color;ctx.lineWidth=2;
 if(cast==='matter'||cast==='pulse'){
  const y=Math.sin(age/220)*28;line([[-35,y],[35,y]],color,3);line([[0,-34],[30,23],[-30,23],[0,-34]],color)
 }else if(cast==='thread'||cast==='weave'){
  for(let n=0;n<3;n++)line(Array.from({length:42},(_,j)=>[(j-21)*2,Math.cos(j*.22+age/145+n*2)*16]),color)
 }else if(cast==='spirit'||e.target==='13'){
  for(let j=0;j<4;j++){let f=(age/1300+j/4)%1;ctx.globalAlpha=1-f;ctx.beginPath();ctx.ellipse(0,0,60*f,34*f,0,0,7);ctx.stroke()}
 }else{
  ctx.rotate(age/(cast==='past'||cast==='memory'?-310:490));
  for(let j=0;j<12;j++){ctx.rotate(Math.PI/6);line([[0,27],[0,j%3?31:38]],color,j%3?1.5:3)}
  if(cast==='past'||cast==='memory')line([[0,-24],[0,0],[16,8]],color,3)
 }
}
if(anim==='seal'){glow(0,-32,68,'rgba(183,137,255,.62)');ctx.strokeStyle='#e7c78c';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,-34,33*ease,0,Math.PI*2);ctx.stroke();ctx.save();ctx.translate(0,-34);ctx.rotate(age/650*(1-ease));line([[0,-30],[26,15],[-26,15],[0,-30]],'#f6dfa3',2);line([[0,30],[-26,-15],[26,-15],[0,30]],'#d9b6ff',2);ctx.restore();ctx.globalAlpha=Math.max(0,1-ease);ctx.fillStyle='#29223c';ctx.beginPath();ctx.ellipse(0,-34,25*(1-ease),42*(1-ease),0,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;}
ctx.restore();return anim==='seal';}
function drawMagicCircle(ctx,x,y,r,t,locked,flash){
 ctx.save();ctx.translate(x,y);
 const TAU=Math.PI*2,design=locked?[[r*1.04,-t/3400,8,.10,1.5],[r*.73,t/4600,12,.075,1]]:[[r,t/6500,12,.075,1],[r*.78,-t/8500,8,.11,.85]];
 for(const [radius,rotation,count,gap,weight] of design){ctx.save();ctx.rotate(rotation);ctx.strokeStyle=locked?'#ffdb85':'rgba(224,195,255,.9)';ctx.shadowColor=locked?'#ffb83c':'#c4a6ef';ctx.shadowBlur=locked?10+flash*17:5;ctx.lineWidth=(Math.max(2,r*.032)+flash*2)*weight;ctx.lineCap=locked?'round':'butt';for(let i=0;i<count;i++){const a=i*TAU/count;ctx.beginPath();ctx.arc(0,0,radius,a+gap,a+TAU/count-gap);ctx.stroke();}ctx.restore();}
 if(locked){ctx.shadowBlur=5;ctx.shadowColor='#ffc460';for(let i=0;i<18;i++){const phase=((t/760+i*.618)%1+1)%1,angle=i*2.39996-t/2200,rr=r*(1.04+phase*.28),length=r*(.025+.055*(1-phase));ctx.globalAlpha=(1-phase)*(.5+flash*.5);ctx.strokeStyle=i%3?'#ffc45c':'#fff4c9';ctx.lineWidth=Math.max(1,r*.019);ctx.beginPath();ctx.moveTo(Math.cos(angle)*rr,Math.sin(angle)*rr);ctx.lineTo(Math.cos(angle)*(rr+length),Math.sin(angle)*(rr+length));ctx.stroke();}ctx.globalAlpha=1;}
 ctx.restore();
}
function draw(t,w,h){ctx.save();if(H&&t-lastPose<POSE_MS){for(const m of markers.filter(m=>m.id<4)){ctx.strokeStyle='#b9e8cf';ctx.lineWidth=2;ctx.beginPath();m.corners.forEach((p,i)=>i?ctx.lineTo(p[0]*w,p[1]*h):ctx.moveTo(p[0]*w,p[1]*h));ctx.closePath();ctx.stroke();}if(candidate&&!effect&&(mode==='token'||mode==='workshop'))for(const m of markers.filter(m=>D.tokens[m.id]&&(candidate.extra?.items||[candidate.extra?.item]).includes(D.tokens[m.id][2]))){ctx.strokeStyle='#e7c879';ctx.lineWidth=3;ctx.beginPath();m.corners.forEach((p,i)=>i?ctx.lineTo(p[0]*w,p[1]*h):ctx.moveTo(p[0]*w,p[1]*h));ctx.closePath();ctx.stroke();}}
const x=reticle[0]*w,y=reticle[1]*h,r=Math.min(w,h)*.155;
// The outer ring shows lock status. The small brackets follow the chosen person or object.
const locked=!!candidate&&!effect&&sending!==session&&t-lastSeen<=candidateLock(),age=t-acquiredAt,flash=locked&&age>=0?Math.max(0,1-age/420):0;
drawMagicCircle(ctx,x,y,r,t,locked,flash);
if(mode==='spell'&&!effect){
 ctx.save();
 // Keep the intended aim point visible even between neighbouring targets.
 ctx.beginPath();ctx.arc(x,y,Math.max(2,r*.041),0,2*Math.PI);
 if(locked&&displayPoint){
  const px=displayPoint[0]*w,py=displayPoint[1]*h,b=Math.max(9,r*.21);
  for(const a of [-1,1])for(const d of [-1,1]){
    ctx.moveTo(px+a*b*.43,py+d*b);
    ctx.lineTo(px+a*b,py+d*b);ctx.lineTo(px+a*b,py+d*b*.43);
  }
 }
 ctx.lineJoin='round';ctx.lineCap='round';ctx.lineWidth=4;ctx.strokeStyle='rgba(28,19,45,.85)';ctx.stroke();
 ctx.lineWidth=2;ctx.strokeStyle=locked?'#ffda79':'#f9edff';ctx.stroke();ctx.restore();
}
if(H&&candidate&&!effect&&mode!=='spell'){const p=displayPoint&&[displayPoint[0]*w,displayPoint[1]*h];if(p)ring(p,t,candidate.echo?'secret':'normal');}if(effect&&effect.result.title!=='Brak magicznego echa'){const pp=displayPoint||reticle;const p=[pp[0]*w,pp[1]*h];if(p){ring(p,t,effect.echo?'secret':'normal');if(effect.result.ok){const age=t-effect.start;
 const custom=revealArt(effect,p,t,w,h);ctx.save();ctx.translate(...p);ctx.fillStyle='rgba(26,18,42,.86)';ctx.strokeStyle='#d5bded';ctx.lineWidth=2;const imageKey=effect.result.spot==null?effect.target:null;if(D.targets[imageKey]&&!images[imageKey])preload(imageKey,`assets/0200/obj-${imageKey}.webp`);const im=images[imageKey];const ww=Math.min(w*.48,300),hh=ww*.65;const yoff=p[1]>h*.3?-hh-40:30;if(!custom&&im?.complete&&im.naturalWidth&&effect.result.title!=='Brak magicznego echa'){ctx.fillRect(-ww/2-5,yoff-5,ww+10,hh+10);ctx.strokeRect(-ww/2-5,yoff-5,ww+10,hh+10);let scale=Math.min(ww/im.naturalWidth,hh/im.naturalHeight);ctx.fillStyle='#eee6d6';ctx.fillRect(-ww/2,yoff,ww,hh);ctx.drawImage(im,-im.naturalWidth*scale/2,yoff+(hh-im.naturalHeight*scale)/2,im.naturalWidth*scale,im.naturalHeight*scale);}ctx.shadowBlur=15;ctx.shadowColor='#ddbcff';ctx.fillStyle='#f8e9be';ctx.font=`bold ${Math.max(22,w*.034)}px Georgia`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(icons[effect.action]||'✧',0,0);if(age<2500)for(let i=0;i<16;i++){const a=i*Math.PI/8+age/1500,r=12+age/35;ctx.globalAlpha=Math.max(0,1-age/2500);ctx.beginPath();ctx.arc(Math.cos(a)*r,Math.sin(a)*r,2.4,0,Math.PI*2);ctx.fill();}ctx.restore();}}}ctx.restore();}
function placeUI(t){if(!effect&&t<tapFreeze)return;const c=effect||candidate;if(!c)return;const f=$('#ar-frame'),btn=effect?$('#ar-result'):$('#ar-cast');if(!f||!btn)return;let p=H&&t-lastPose<POSE_MS?H.toScreen(c.point):null;if(p&&p.every(Number.isFinite)){if(!displayPoint||Math.hypot(p[0]-displayPoint[0],p[1]-displayPoint[1])>.22)displayPoint=p;else displayPoint=displayPoint.map((v,i)=>v+(p[i]-v)*.42);}if(!displayPoint)displayPoint=[.5,.5];if(effect||btn.hidden)return;const w=f.clientWidth,h=f.clientHeight,bw=btn.offsetWidth,bh=btn.offsetHeight;if(!w||!h||!bw||!bh)return;const px=Math.max(0,Math.min(w,displayPoint[0]*w)),py=Math.max(0,Math.min(h,displayPoint[1]*h));const x=Math.max(5,Math.min(w-bw-5,px-bw/2));let y=effect?.result?.animation?py+30:py-bh-16;if(y<5)y=py+16;if(y+bh>h-5)y=Math.max(5,h-bh-5);btn.style.transform=`translate3d(${Math.round(x)}px,${Math.round(y)}px,0)`;}
function loop(t){if(!overlay||!cameraLease||!reconcile())return;try{if(video.readyState>=2){if(video.videoWidth!==frameWidth||video.videoHeight!==frameHeight){frameWidth=video.videoWidth;frameHeight=video.videoHeight;layout();}scan(t);if(candidate&&!effect&&sending!==session&&t-lastSeen>candidateLock()&&t>=tapFreeze){
 resetCandidate();if(mode==='spell')status('Skieruj krąg na cel');
}if(mode!=='spell'&&candidate&&!effect&&sending!==session&&t-lastSeen>500){refreshButton();if(t-lastPose>500)status('Cel rozpoznany · dotknij, aby użyć');}if(t-lastDraw>=30){lastDraw=t;placeUI(t);const w=canvas.width,h=canvas.height;ctx.clearRect(0,0,w,h);draw(t,w,h);}}}catch(e){status('Błąd kamery: '+e.message);}raf=requestAnimationFrame(loop);}
root.ARMode={open,close:requestClose,isOpen:()=>!!overlay,chooseWorkshopForTest:(marks,opt)=>{options=opt;return chooseWorkshop(marks)}};})(window);

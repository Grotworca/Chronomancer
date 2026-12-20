(()=>{'use strict';const G=Game,$=document.querySelector.bind(document),app=$('#app');let s=G.initial(),started=false;let tab='spells',result=null,modal=null,order=[],runes=[],hint=false,recipeChoice='antidote',temp='medium',stir='left',power=1,virt=false,drawId='sun',drawEdges=[],connectionValue='';const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const can=a=>Case.can(s,Room.me,a),navCan=a=>['case','spells','journal','items'].includes(a)||a==='report'&&can('report')||a==='workshop'&&(can('workshop')||can('brew'))||a==='book'&&can('learnRune')||a==='time'&&can('timeline')||['draw','connect'].includes(a)&&can(a);const btn=(label,act,cls='',attrs='')=>`<button data-do="${act}" class="${cls}" ${attrs}>${label}</button>`;const icons={inspect:'⌕',vision:'◉',truth:'✧',identify:'◇',time:'◷',echo:'◌',bond:'∞',decode:'ᚱ',take:'⊕',use:'▣',hunt:'✧',water:'◒',herbs:'❧',antidote:'⚗',elixir:'✒',empty:'◈',crystal:'◆',essence:'☾'};const icon=(i)=>`<span class="sigil" aria-hidden="true">${i==='decode'?runeIcon('ᚱ'):icons[i]||'✦'}</span>`;
const runeIcon=r=>{const d={'ᚾ':'M7 25 V5 M19 25 V5 M7 9 L19 21','ᛟ':'M13 4 L21 12 L13 20 L5 12 Z M13 20 L5 28 M13 20 L21 28','ᛞ':'M5 26 V4 L21 26 V4 Z','ᚱ':'M8 28 V4 H16 L22 10 L8 17 L22 28','ᛉ':'M13 28 V4 M13 16 L4 5 M13 16 L22 5'}[r];return d?`<svg viewBox="0 0 26 32" width="27" height="32" aria-hidden="true"><path d="${d}" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round" stroke-linecap="round"/></svg>`:'·';};
const crew=()=>!!Room.state;
function sync(){s={...Room.state,mana:Room.state.pools[Room.me]}}
Room.begin=()=>{contactId='';lastReply='';speakerBusy=false;slots={};order=[];runes=[];drawEdges=[];sync();loadVote();started=true;modal=null;tab='spells';render()};
Room.refresh=()=>{
 const prevState=s;
 sync();
 if(s.ending)modal=null;
 if(modal==='talk'){
  const n=currentContact(),pos=window.scrollY||0;
  if(!n){leaveTalk();return}
  // A second player may be interviewing the same witness on another phone.
  // Show their latest reply here as well, without stealing an open local reply.
  const key=(s.asked||[]).slice(prevState.asked?.length||0).reverse().find(id=>id.startsWith(n.id+'/'));
  if(!speakerBusy&&key){
   recordReply(n,key.slice(n.id.length+1),prevState);
   render();window.scrollTo(0,0);return;
  }
  render();window.scrollTo(0,pos);return;
 }
 if(!s.ending&&!navCan(tab)){tab='spells';slots={};order=[];runes=[];drawEdges=[];render();window.scrollTo(0,0);return}
 if(!s.ending&&(modal||['draw','connect','report','workshop','book','time'].includes(tab))){
  if(!modal&&tab==='report'&&![...document.querySelectorAll('#reportform input')].some(x=>x.value||x===document.activeElement))render();
  if(!modal&&tab==='time'&&order.length<4)render();
  if(!modal&&tab==='book'&&!runes.length)render();if(!modal&&tab==='workshop')render();
  return;
 }
 const opened=[...app.querySelectorAll('details')].filter(x=>x.open).map(x=>x.querySelector('summary')?.textContent.split(' · ')[0]);
 render();
 app.querySelectorAll('details').forEach(x=>{if(opened.includes(x.querySelector('summary')?.textContent.split(' · ')[0]))x.open=true});
};
const prose40=Vision.prose;
let contactId='',lastReply='',speakerBusy=false,freshOptions=[],newLeads=[];
const sayKey=(n,q)=>n.id+'/'+q.id;
const currentContact=()=>Case.contacts(s).find(t=>t.id===contactId);
function spoken(n){
 const questions=new Map(n.questions.map(q=>[sayKey(n,q),q]));
 return (s.asked||[]).map(id=>questions.get(id)).filter(Boolean);
}
function exchange(q){
 return '<div class="exchange44"><b>'+esc(q.q)+'</b>'+prose40(q.a)+'</div>';
}
function transcript(n,except){
 const heard=spoken(n).filter(q=>q.id!==except).reverse();
 if(!heard.length)return '';
 return '<details class="transcript44"><summary>'+esc(except?'Wcześniejsze pytania':n.name)+' ('+heard.length+')</summary>'+heard.map(exchange).join('')+'</details>';
}
function talkList(kind='all'){
 const waiting=Case.pendingTalks(s);
 const latest=s.evidence.at(-1);
 const first=[],other=[];
 for(const n of Case.contacts(s)){
  const unseen=Case.topics(s,n.id);
  if(!unseen.length)continue;
  const key=waiting.includes(n);
  if(kind==='required'&&!key||kind==='optional'&&key)continue;
  const discovered=n.meet===latest||unseen.some(q=>q.need?.includes(latest));
  const tag=key?'Ważny trop':discovered?'Nowe pytania':'Pytania';
  const label='<span class="speech44" aria-hidden="true"></span><span><b>'+esc(n.name)+'</b><small>'+tag+' · '+unseen.length+'</small></span><i aria-hidden="true">›</i>';
  const tile=btn(label,'talk:'+n.id,'person44'+(key?' urgent44':''));
  if(key)first.unshift(tile);else if(discovered)first.push(tile);else other.push(tile);
 }
 if(!first.length&&!other.length)return '';
 return '<div class="people44">'+first.join('')+(other.length?'<details><summary>'+(kind==='optional'?'Dodatkowe pytania':first.length?'Pozostałe rozmowy':'Rozmowy ze świadkami')+' ('+other.length+')</summary>'+other.join('')+'</details>':'')+'</div>';
}
function openTalk(id){
 if(!Case.contacts(s).some(n=>n.id===id)||s.ending)return;
 contactId=id;lastReply='';freshOptions=[];newLeads=[];modal='talk';
 render();window.scrollTo(0,0);
}
function leaveTalk(){
 modal=null;contactId='';lastReply='';newLeads=[];freshOptions=[];
 if(!navCan(tab))tab='spells';
 render();window.scrollTo(0,0);
}
function conversation(){
 const person=currentContact(),topic=person.questions.find(q=>q.id===lastReply);
 const available=Case.topics(s,person.id),required=Case.requirements(s);
 const step=Case.story(s).steps.find(x=>x.id===person.meet);
 const qbuttons=available.slice().sort((a,b)=>+required.has(sayKey(person,b))-+required.has(sayKey(person,a))).map(q=>{
  const focus=required.has(sayKey(person,q));
  const caption=focus?'Ważny trop':freshOptions.includes(q.id)?'Nowe pytanie':q.need?.length?'Z dowodów':'';
  return btn((caption?'<small>'+caption+'</small>':'')+'<span>'+esc(q.q)+'</span>','ask:'+q.id,'question44'+(focus?' key44':''),speakerBusy?'disabled':'');
 }).join('');
 const revealed=Case.active(s).filter(x=>newLeads.includes(x.id));
 const bridge=revealed.map(x=>'<aside class="bridge44"><small>Nowy trop w Notatniku</small><b>'+esc(x.q)+'</b><small>'+esc(routeDetail(x))+'</small></aside>').join('');
 const log=transcript(person,topic?.id);
 return '<section class="conversation44" aria-labelledby="speaking44">'+
  '<header>'+Vision.portrait(step)+'<div><small>Echo świadka</small><h2 id="speaking44">'+esc(person.name)+'</h2></div>'+btn('×','leaveTalk','close44','aria-label="Wróć do śledztwa"')+'</header>'+
  '<div class="dialogBody44">'+
  '<article aria-live="polite" aria-atomic="true" class="reply44">'+(topic?exchange(topic):prose40(person.greeting))+'</article>'+bridge+
  (available.length?'<h3>O co zapytasz?</h3><div class="options44">'+qbuttons+'</div>':'')+
  log+'</div><footer>'+btn('Wróć do śledztwa','leaveTalk','primary wide')+'</footer></section>';
}
function recordReply(n,id,previous){
 const prev=Case.topics(previous,n.id),before=new Set(Case.active(previous).map(x=>x.id));
 lastReply=id;
 freshOptions=Case.topics(s,n.id).filter(opt=>!prev.includes(opt)||freshOptions.includes(opt.id)).map(opt=>opt.id);
 newLeads=Case.active(s).filter(x=>!before.has(x.id)||newLeads.includes(x.id)).map(x=>x.id);
}
async function ask(id){
 const n=currentContact(),q=n&&Case.topics(s,n.id).find(q=>q.id===id);
 if(!q||speakerBusy||modal!=='talk')return;
 const previous=s;
 speakerBusy=true;
 app.querySelectorAll('.question44').forEach(el=>{el.disabled=true});
 try{
  const r=await execute('talk',n.id,{question:q.id});
  if(s.ending||modal!=='talk'||contactId!==n.id)return;
  if(r.ok||Case.asked(s,n.id,q.id)){
   recordReply(n,q.id,previous);
  }else Room.notify(r.text);
 }finally{
  speakerBusy=false;
  if(modal==='talk'){render();window.scrollTo(0,0)}
 }
}
function talkArchive(){
 const seen=Case.contacts(s).filter(n=>spoken(n).length);
 if(!seen.length)return '';
 return '<section class="panel witnessLog44"><h2>Rozmowy</h2>'+seen.map(n=>transcript(n)).join('')+'</section>';
}
function actionLabel(a){
 const name=Case.title(s,a);
 if(can(a)||s.count===1)return name;
 const p=Case.owner(s,a);
 return p<0?name:name+' · '+Case.roles[s.count][p][0];
}

function passage40(st,name){
 const root=st.steps.find(t=>t.group===name);
 return st.chapters?.[root.chapter]?.[2]||st.beats?.[root.id]||st.desc;
}
function guild(){
 const st=Case.story(s),known=id=>s.evidence.includes(id);
 const groups=[...new Set(st.steps.map(t=>t.group))];
 const opened=groups.filter(name=>st.steps.some(t=>t.group===name&&!known(t.id)&&t.need.every(known)));
 if(Case.finished(s)){
  const note=Case.differingQuestions(s).length?Case.reportMessages.different:s.votes[Room.me]?Case.reportMessages.waiting:
   s.review?.questions?.length?'Rada prosi o poprawkę. Otwórz raport i sprawdź zaznaczone pytania.':Case.reportMessages.ready;
  return '<div class="guild"><b>Raport dla Rady</b>'+prose40(note)+'</div>';
 }
 return opened.map((name,i)=>{
  const label=(st.chapters?'Rozdział ':'Wątek ')+(groups.indexOf(name)+1)+' z '+groups.length;
  const copy=prose40(passage40(st,name));
  const started=st.steps.some(t=>t.group===name&&known(t.id));
  return i||started?`<details class="clue30 parallel40"><summary>${esc(name)}</summary>${copy}</details>`:
    `<div class="guild"><small>${label}</small><b>${esc(name)}</b>${copy}</div>`;
 }).join('');
}
function past40(){
 const st=Case.story(s),groups=Case.tracks(s).filter(row=>row.total>row.left);
 if(!groups.length)return '';
 return '<details class="log40"><summary>Wpisy z Notatnika</summary>'+groups.map(row=>'<article class="entry"><b>'+esc(row.name)+'</b>'+prose40(passage40(st,row.name))+'</article>').join('')+'</details>';
}
const roleFor=x=>Case.owner(s,Case.power(s,x.a));
function otherPlayer(x){
 const a=Case.power(s,x.a),p=roleFor(x);
 if(p<0||can(a))return '';
 const name=Case.roles[s.count][p][0];
 return name+(Room.host&&!Room.local&&!Link.connected(p)?' · poza grą':'');
}
function requiredConnection(tasks){
 if(Room.local||s.count===1)return '';
 if(!Room.host)return Link.connected(0)?'':btn('Połącz ponownie z gospodarzem','network','wide teamWarn46');
 const missing=[...new Set(tasks.map(roleFor).filter(p=>p>0&&!Link.connected(p)))];
 if(Case.finished(s))for(let i=1;i<s.count;i++)if(!Link.connected(i)&&!s.votes[i])missing.push(i);
 if(!missing.length)return '';
 const people=missing.map(p=>Case.roles[s.count][p][0]).join(', ');
 return btn('Zaproś ponownie · '+esc(people),'network','wide teamWarn46');
}
function routeDetail(x){
 const a=Case.power(s,x.a),who=otherPlayer(x);
 const action=x.id==='sealed'?Case.title(s,a)+' · 2 ◆':Case.title(s,a);
 return [action,who,Case.locationOf(x)].filter(Boolean).join(' · ');
}
function tipBody(x){
 const label=Case.subjectOf(x);
 const target=x.card==null&&label&&x.a!=='use'&&x.id!=='mail'?'<small class="find46">'+esc(label)+'</small>':'';
 const details=x.a==='use'?'<p>'+esc(Case.potionHint(s))+'</p>':'';
 return '<p>'+esc(x.note)+'</p>'+target+details;
}
function leadRow(x){
 return '<details class="clue30 active44"><summary>'+esc(x.q)+'<small>'+esc(routeDetail(x))+'</small></summary>'+tipBody(x)+'</details>';
}
function roomPanels(){
 return Case.activeCards(s).map(room=>{
  const rows=room.steps.map(x=>{
   if(room.remaining.includes(x))return '<li class="active"><details><summary>'+esc(Case.subjectOf(x))+'</summary><b>'+esc(x.q)+'</b>'+tipBody(x)+'</details></li>';
   if(room.found.includes(x))return '<li class="done"><span aria-hidden="true">✓</span>'+esc(Case.subjectOf(x))+' · zbadano</li>';
   if(room.id==='28'&&x.id==='post')return '<li class="later">Koperta · po zbadaniu pisarza</li>';
   return '';
  }).join('');
  const wait=room.waiting.length?'<p class="wait46">Kolejny ślad wymaga rozmowy oznaczonej „Ważny trop”.</p>':'';
  return '<section class="post45"><header><b>Karta wnętrza · '+esc(room.name)+'</b><span>'+room.found.length+'/'+room.steps.length+'</span></header>'+
   (room.remaining.length?'<small>Rozpoznanie na karcie</small>':'')+'<ul>'+rows+'</ul>'+wait+'</section>';
 }).join('');
}
function evidenceRead(list,caption='Powiązane dowody'){
 const clues=s.evidence.slice().reverse().filter(id=>list.includes(id)).map(id=>Case.story(s).steps.find(x=>x.id===id)).filter(Boolean);
 if(!clues.length)return '';
 return '<details class="proof46"><summary>'+esc(caption)+'</summary>'+clues.map(x=>'<article><b>'+esc(x.q)+'</b>'+prose40(x.text)+'</article>').join('')+'</details>';
}
function decisionCards(tasks){
 return tasks.filter(x=>x.a==='deduce').map(x=>{
  const post=s.mission==='01'&&x.id==='paper';
  const notice=post?'<p class="return45">Wszystkie ślady na karcie są zbadane. Wybierz wniosek, by wrócić do Rozpoznania na mapie.</p>':'';
  const decisions=x.options.map(([o],i)=>btn(esc(o),'reason:'+x.id+'-'+i,'wide')).join('');
  const relevant=[...new Set([...(x.sources||[]),...x.need].flatMap(k=>{const step=Case.story(s).steps.find(t=>t.id===k);return step?.a==='timeline'?[k,...step.need]:[k]}))];
  return '<article class="guild decision decision45"><small>'+(post?'Poczta · 3/3 · Wniosek':'Wniosek · '+esc(x.group))+'</small>'+notice+
   '<b>'+esc(x.q)+'</b>'+decisions+evidenceRead(relevant)+
   '<details class="tip44"><summary>Podpowiedź</summary><p>'+esc(x.note)+'</p></details></article>';
 }).join('');
}
function goToConclusion(){
 if(!s.ending&&Case.active(s).some(x=>x.a==='deduce')){
  tab='spells';modal=null;render();
  window.scrollTo(0,0);
 }
}
function blockedReason(){
 const note=Case.stageNote(s);
 return note?'<p class="wait46">'+esc(note)+'</p>':'';
}
function notebook(tasks){
 const decisions=decisionCards(tasks);
 const leads=tasks.filter(x=>x.a!=='deduce'&&x.card==null).map(leadRow).join('');

 const others=[...new Set(tasks.map(otherPlayer).filter(Boolean))];
 const team=others.length&&!Case.pendingTalks(s).length&&tasks.every(x=>!!otherPlayer(x))?'<p class="team44">Teraz działa '+esc(others.join(' lub '))+'.</p>':'';
 return requiredConnection(tasks)+decisions+talkList('required')+roomPanels()+team+guild()+leads+blockedReason()+talkList('optional');
}
function toolButtons(){
 const tools=[],add=(text,action)=>tools.push(btn(text,action,'tool'));
 if(can('workshop')||can('brew'))add('Pracownia · '+(can('workshop')?'stół':'butla'),'nav:workshop');
 if(can('draw'))add('Rysuj znak','nav:draw');
 if(can('learnRune'))add('Księga run · R01','nav:book');
 if(can('timeline'))add('Oś czasu','nav:time');
 if(can('use'))add('Użyj mikstury','token');
 if(can('connect'))add('Połącz tropy','nav:connect');
 if(can('report'))add(s.votes[Room.me]?'Sprawdź raport':s.review?'Popraw raport':'Raport dla Rady','nav:report');
 return tools.length?'<div class="tools">'+tools.join('')+'</div>':'';
}
function grimoire(){
 const deck=Case.deck(s,Room.me),ready=Case.sealReady(s),tasks=Case.active(s);
 const tiles=deck.map(k=>{
  const [name,what,symbol]=Case.powers[k],seal=ready&&['weave','thread'].includes(k);
  const cost=k==='eye'||k==='spark'?0:seal?2:1,low=s.mana<cost;
  const relevant=tasks.filter(t=>Case.power(s,t.a)===k);
  const rooms=[...new Set(relevant.filter(t=>t.card!=null).map(t=>Cards[t.t].name))];
  const map=relevant.some(t=>t.card==null);
  const hint=map&&rooms.length?'Mapa i karty':rooms.length===1?'Karta · '+rooms[0]:rooms.length?'Karty wnętrz':what;
  return btn(icon(symbol)+'<b>'+name.replace(' + ','<span class="duo">+</span>')+'</b><small>'+(low?'Odnów manę':seal?'Pieczęć · 2 ◆':esc(hint)+(cost?' · 1 ◆':''))+'</small>',low?'rest':'power:'+k,'charm '+(k==='eye'?'eye':''));
 }).join('');
 return '<section class="magic codex">'+
  (tiles?'<h2 class="rubric">Księga czarów</h2><div class="charms">'+tiles+'</div>':'')+
  toolButtons()+'<section class="notes"><h2 class="rubric">Notatnik</h2>'+notebook(tasks)+'</section></section>';
}
function dossier(){
 const tracks=Case.tracks(s),names=Case.roles[s.count],p=Room.me,tasks=Case.active(s);
 const cast=Case.deck(s,Room.me);
 return '<section class="panel dossier"><h2>'+esc(Case.story(s).title)+'</h2>'+
  toolButtons()+notebook(tasks)+
  (cast.length?btn('Księga czarów','nav:spells','wide'):'')+
  '<details class="thread"><summary>Postęp śledztwa</summary>'+
  tracks.filter(t=>t.total!==t.left||t.todo.length).map(t=>'<p>'+esc(t.name)+' · '+(t.total-t.left)+'/'+t.total+'</p>').join('')+'</details>'+
  (s.count>1?'<details class="thread" '+(Room.local?'open':'')+'><summary>Drużyna · '+s.count+'</summary>'+
    names.map(([n],i)=>'<article><b>'+esc(n)+' · '+s.pools[i]+' ◆ '+(i===p?' · Ty':'')+'</b>'+(Room.local&&i!==p?btn('Przekaż telefon','seat:'+i,'wide'):'')+'</article>').join('')+'</details>':'')+
  (!Room.local?btn(Room.host?'Połączenia · '+Room.online()+'/'+s.count:Link.connected(0)?'Połączono':'Połącz ponownie','network','wide'):'')+
  '</section>';
}
function crewReport(){
 if(!Case.finished(s))return '<section class="panel"><h2>Raport dla Rady</h2><p>'+esc(Case.reportMessages.incomplete)+'</p>'+btn('Akta','nav:case','wide')+'</section>';
 if(s.count===1)return report();
 const diff=Case.differingQuestions(s);
 const waiting=Case.roles[s.count].filter((_,i)=>!s.votes[i]).map(([name])=>name);
 return '<section class="panel"><h3>Raporty drużyny</h3>'+
  (diff.length?'<p class="wait46">Porównajcie odpowiedzi oznaczone poniżej. Każdy może poprawić swój raport.</p>':
    '<p>'+(s.votes[Room.me]?'Twój raport trafił do Rady. ':'')+'Pozostałe raporty · '+esc(waiting.join(', '))+'</p>')+
  requiredConnection([])+'</section>'+report();
}
function report(){
 const diff=Case.differingQuestions(s),review=diff.length||s.votes[Room.me]?[]:s.review?.questions||[];
 return '<section class="panel"><h2>Raport dla Rady</h2><p>'+esc(Case.reportMessages.instruction)+'</p>'+
 '<p class="sub46">Jeśli dowód pochodzi z wnętrza, wskaż budynek na mapie. Aby zmienić odpowiedź, zeskanuj cel ponownie.</p>'+
 '<form id="reportform">'+Case.fields.map((k,i)=>{
  const compare=diff.includes(i)?'<div class="compare46"><b>Różne odpowiedzi</b>'+Case.roles[s.count].map(([n],p)=>'<p>'+esc(n)+' · '+esc(placeName(s.votes[p].split(' · ')[i]))+'</p>').join('')+'</div>':
    review.includes(i)?'<small class="retry46">Rada prosi o ponowne sprawdzenie</small>':'';
  return '<p>'+(i+1)+'. '+esc(Case.story(s).questions[i])+'</p>'+compare+pickButton(k);
 }).join('')+'<button class="primary wide" '+(Case.fields.every(k=>slots[k])?'':'disabled')+'>'+(s.votes[Room.me]?'Zaktualizuj raport':'Złóż raport')+'</button></form></section>';
}
function loadVote(){
 const mine=s.votes?.[Room.me]?.split(' · ')||s.review?.answers;
 if(mine)Case.fields.forEach((k,i)=>{if(Case.selectable(s,'report',mine[i]))slots[k]=mine[i]});
}
async function execute(a,t='',extra={}){
 let response;
 if(crew()){
  const before=Case.chapter(s);
  response=Room.host?Room.commit(Room.me,a,t,extra):await Link.ask(a,t,extra);
  sync();if(before!==Case.chapter(s))tab='spells';
 }else return {ok:false,title:'Brak sesji',text:'Wybierz sprawę.'};
 if(crew()&&response.ok&&['draw','timeline','learnRune','connect','brew','use','deduce'].includes(a))tab='spells';
 if(a!=='talk')result=response;
 if(s.ending)modal=null;
 if(a!=='talk'||s.ending)render();return response;
}

function onReturn(){if(tab==='spells')window.scrollTo(0,0)}
function camera(opt){if(!can(opt.action||opt.spell||({hunt:'arEcho',token:'use'})[opt.mode]))return;ARMode.open({getState:()=>s,perform:(a,t,e)=>execute(a,t,e)},{...opt,onTalk:openTalk,onConclusion:goToConclusion,onReturn});}
function ritual(){if(can('rest'))ManaGame.open(async()=>{let r=await execute('rest','',{ritualWon:true});if(!r.ok)Room.notify(r.text)});}
let selecting=false,editionNotice=false;
Room.newEdition=()=>{
 selecting=true;editionNotice=true;render();window.scrollTo(0,0);
};
function missionPage(){
 const save=selecting?null:Room.latest();
 if(!selecting)return `<section class="mission-home title30">${sealFace()}<div class="overline">Gildia Czasu</div><h1>Chrono Detective</h1>
 <div class="choices30">${btn('Kontynuuj','continue',save?'primary':'',save?'':'disabled')}${btn('Nowa gra','new',save?'':'primary')}${btn('Dołącz do drużyny','join')}</div><small>0.46.0</small></section>`;
 const unlocked=Room.unlocked();
 const note=editionNotice?'<aside role="status" class="edition37"><b>Nowe wydanie gry</b><p>Ten zapis pochodzi z wersji sprzed 0.37.0. Zmieniły się sprawy i zagadki, więc śledztwo trzeba zacząć od początku.'+(unlocked?' Odblokowane sprawy są nadal dostępne.':'')+'</p></aside>':'';
 const cases=Object.entries(Stories).sort().filter(([id])=>id==='01'||unlocked)
   .map(([id,m])=>'<article class="mission-card"><div class="overline">Sprawa '+id+(id==='01'?' · Samouczek':'')+'</div><h2>'+esc(m.title)+'</h2>'+prose40(m.desc)+btn('Wybierz','story:'+id,'primary wide')+'</article>').join('');
 const unlockNote=unlocked?'':'<p class="unlock37">Kolejne sprawy odblokujesz po ukończeniu samouczka „'+esc(Stories['01'].title)+'”.</p>';
 return '<section class="mission-home cases30">'+btn('‹','home','icon-button','aria-label="Wróć"')+'<h1>Wybierz sprawę</h1>'+note+cases+unlockNote+'</section>'
}
function spellPage(){return grimoire()}
let slots={};
function placeName(k){const p=ARData.places[k];return p?p[0]+' · '+p[2]:'Skanuj cel'}
const pickButton=k=>btn(esc(placeName(slots[k])),'select:'+k,'wide','type="button"');
function connectionPage(){
 const x=Case.active(s).find(t=>t.a==='connect');
 return `<section class="panel deduction-page"><h2>Łączenie tropów</h2>
  <b>${esc(x.q)}</b><p>Wskaż na mapie oba tropy, każdy w osobnym skanie. Kolejność jest dowolna.</p>
  <form id="connectionform"><p>Pierwszy trop</p>${pickButton('left')}<p>Drugi trop</p>${pickButton('right')}
  <button class="primary wide" ${slots.left&&slots.right&&slots.left!==slots.right?'':'disabled'}>Sprawdź połączenie</button></form>
  <details class="proof46"><summary>Podpowiedź</summary><p>${esc(x.note)}</p></details>
  ${evidenceRead(['heel','drum'])}</section>`;
}
const nodeXY=n=>[35+(n%5)*60,30+Math.floor(n/5)*50];
function drawPage(){const ids=Case.active(s).filter(x=>x.a==='draw').map(x=>x.t);if(!ids.includes(drawId))drawId=ids[0];const p=G.drawingPatterns[drawId],known=s.evidence.includes(drawId==='sun'?'sunSketch':'sealSketch');const preview=p.paths.map(path=>`<polyline points="${path.map(n=>nodeXY(n).join(',')).join(' ')}"/>`).join('');return `<section class="panel draw-page"><h2>Rysuj znak</h2><div class="draw-options">${ids.map(id=>btn(esc(G.drawingPatterns[id].name),'drawselect:'+id,drawId===id?'active':'')).join('')}</div><p>${esc(p.description)}</p><div class="draw-reference"><span>Wzorzec</span><svg viewBox="0 0 310 310" aria-label="Wzorzec do przerysowania"><g fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">${preview}</g></svg></div><canvas id="glyph-canvas" width="620" height="620" aria-label="Plansza do rysowania znaku palcem"></canvas><p class="muted" id="draw-status">Przeciągaj palcem od punktu do punktu. Każdą linię możesz narysować osobno.</p>${btn('Cofnij linię','drawundo','wide')}<div class="draw-buttons">${btn('Wyczyść','drawclear','wide')}${btn(known?'Sprawdź ponownie':'Zapisz znak','drawsubmit','primary wide')}</div></section>`;}
function bindDrawing(){const cv=$('#glyph-canvas');if(!cv||tab!=='draw')return;const p=G.drawingPatterns[drawId],nodes=[...new Set(p.paths.flat())],ctx=cv.getContext('2d');let from=null,point=null,active=null;const edge=(a,b)=>[a,b].sort((x,y)=>x-y).join('-');const xy=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*310/r.width,(e.clientY-r.top)*310/r.height]};const nearest=q=>nodes.find(n=>Math.hypot(...nodeXY(n).map((v,i)=>v-q[i]))<23);function paint(){ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,310,310);ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='#51443d';ctx.lineWidth=1;for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(35+i*60,30);ctx.lineTo(35+i*60,280);ctx.stroke();}for(let i=0;i<6;i++){ctx.beginPath();ctx.moveTo(35,30+i*50);ctx.lineTo(275,30+i*50);ctx.stroke();}function line(a,b,color){ctx.strokeStyle=color;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke();}drawEdges.forEach(k=>{const [a,b]=k.split('-').map(Number);line(nodeXY(a),nodeXY(b),'#dcbf84');});if(from!==null&&point)line(nodeXY(from),point,'#d7a8ef');for(const n of nodes){ctx.beginPath();ctx.arc(...nodeXY(n),8,0,Math.PI*2);ctx.fillStyle=n===from?'#ffde9e':'#ac92cf';ctx.fill();ctx.strokeStyle='#eadcc0';ctx.lineWidth=1;ctx.stroke();}}function move(q){point=q;const to=nearest(q);if(from!==null&&to!==undefined&&to!==from){const k=edge(from,to);if(!drawEdges.includes(k))drawEdges.push(k);from=to;}paint();}cv.onpointerdown=e=>{if(active!==null)return;const q=xy(e),n=nearest(q);if(n===undefined)return;active=e.pointerId;from=n;point=q;cv.setPointerCapture(e.pointerId);paint();};cv.onpointermove=e=>{if(active===e.pointerId)move(xy(e));};cv.onpointerup=e=>{if(active!==e.pointerId)return;move(xy(e));active=null;from=null;point=null;paint();};cv.onpointercancel=()=>{active=null;from=null;point=null;paint();};paint();}
function journal(){
 const entries=(title,list)=>list.length?'<details><summary>'+title+' ('+list.length+')</summary>'+
   list.map(x=>'<article class="entry"><b>'+Room.name(x.player)+' · '+esc(x.title)+
     (!x.target||x.title===ARData.places[x.target]?.[0]?'':' · '+esc(ARData.places[x.target]?.[0]||''))+
     '</b>'+prose40(x.text)+'</article>').join('')+'</details>':'';
 const history=crew()?(can('connect')?btn('Połącz tropy','nav:connect','wide'):'')+
   (s.history.length?'<section class="panel"><h3>Ostatnie działania</h3>'+
     entries('Pokaż historię',s.history.filter(x=>!x.speaker))+'</section>':''):'';
 const steps=new Map(Case.story(s).steps.map(x=>[x.id,x]));
 const found=s.evidence.slice().reverse().map(k=>steps.get(k)).filter(Boolean);
 return talkArchive()+history+'<section class="panel"><h2>Kronika <span class="count">'+found.length+'</span></h2>'+
   past40()+(found.length?found.map(x=>'<article class="entry"><b>'+esc(x.q)+'</b>'+prose40(x.text)+'</article>').join(''):'<p class="muted">Pierwszy ślad trafi tu po rzuceniu czaru.</p>')+'</section>';
}
const guildCard=x=>esc(x.card+' · '+x.name);
function formula46(r){
 const names=r.physical.map(i=>G.itemNames[i]);
 const method=[r.temp==='low'?'niska':'wysoka',r.stir==='left'?'w lewo':'w prawo',r.power];
 return '<details class="proof46"><summary>'+guildCard(r)+'</summary>'+
 '<p>Baza · '+esc(names[0])+'<br>Dodatek · '+esc(names[1])+'</p>'+
 (r.virtual.length?'<p>Esencję echa zaznacz w aplikacji.</p>':'')+
 '<p>Temperatura · '+method[0]+'<br>Mieszanie · '+method[1]+'<br>Moc · '+method[2]+'</p></details>';
}
function items(){
 const rooms=Case.unlocked(s).map(id=>Case.cardState(s,id));
 const cards=rooms.map(r=>{
  const state=r.complete?'Zbadano':r.remaining.length?'Rozpoznanie':r.waiting.length?'Ważna rozmowa':'Wróć po kolejnych odkryciach';
  return '<li><b>'+esc(r.name)+' · '+r.found.length+'/'+r.steps.length+'</b><small>'+state+'</small></li>';
 }).join('');
 const notes=Object.values(G.recipes).filter(r=>s.evidence.includes(r.known)).map(formula46).join('');
 const x=Case.active(s).find(t=>t.a==='use');
 const token=x?'<p class="wait46">'+esc(Case.potionHint(s))+(can('use')?'':'<br>'+esc(routeDetail(x)))+'</p>'+(can('use')?btn('Użyj mikstury','token','primary wide'):''):'';
 const inventory=s.items.map(i=>'<div class="inventory-card">'+icon(i)+'<b>'+esc(G.itemNames[i])+'</b><small>'+(G.physicalItems.includes(i)?'Żeton':'W aplikacji')+'</small></div>').join('');
 return '<section class="panel"><h2>Torba</h2>'+token+blockedReason()+
 (cards?'<h3>Karty wnętrz</h3><ul class="rooms46">'+cards+'</ul>':'')+notes+
 (s.evidence.includes('runes')?'<p>'+guildCard(G.runeSpells.seal)+'</p>':'')+
 (inventory?'<h3>Przedmioty</h3><div class="inventory-grid">'+inventory+'</div>':(!cards&&!notes?'<p class="muted">Pusta</p>':''))+'</section>';
}
function book(){
 return `<section class="panel"><h2>Księga run</h2><div class="book-card"><h3>${guildCard(G.runeSpells.seal)}</h3>
 <p>Ułóż trzy runy z karty R01 od lewej do prawej. Dotknij runy w górnym rzędzie, żeby ją usunąć.</p><div class="rune-slots">${[0,1,2].map(i=>btn(runeIcon(runes[i]),'slot:'+i,'rune-choice')).join('')}</div><div class="rune-slots">${['ᚾ','ᛟ','ᛞ','ᚱ','ᛉ'].map(x=>btn(runeIcon(x),'pick:'+x,'rune-choice',`aria-label="Runa ${x}"`)).join('')}</div>${btn('Zapamiętaj formułę','learn','primary wide')}</div></section>`;
}
function work(){
 const known=Object.entries(G.recipes).filter(([id,r])=>s.evidence.includes(r.known)&&Case.active(s).some(x=>x.a==='brew'&&x.t===id));
 if(!known.some(([k])=>k===recipeChoice)&&known.length)recipeChoice=known[0][0];
 const r=can('brew')&&known.find(([k])=>k===recipeChoice)?.[1];
 const samples=Case.active(s).filter(x=>x.a==='workshop');
 const progress=Case.story(s).steps.filter(x=>x.a==='workshop').map(x=>{
  const done=s.evidence.includes(x.id),available=samples.includes(x),item=x.t.split(',')[0];
  return '<li class="'+(done?'done':available?'active':'later')+'">'+esc(G.itemNames[item])+' · '+(done?'zbadano':available?'do zbadania':'brak próbki')+'</li>';
 }).join('');
 const table=can('workshop')&&samples.length?`<div class="workcard"><span class="sigil">◇</span><div><b>Stół badawczy</b><p>PRÓBKA + NARZĘDZIE</p></div></div>
  <p>U góry połóż jedną próbkę z listy, na dole Pryzmat światła. Pokaż aparatowi cały stół z oboma żetonami.</p>
  <ul class="samples37">${progress}</ul>
  ${btn('Zbadaj próbkę','workscan','primary wide')}<div class="divider"></div>`:'';
 return `<section class="panel"><h2>Pracownia</h2>${table}${r?`<div class="workcard"><span class="sigil">⚗</span><div><b>Butla</b><p>BAZA + DODATEK</p></div></div><label class="formfield">Receptura<select id="recipe">${known.map(([k,a])=>`<option value="${k}" ${k===recipeChoice?'selected':''}>${esc(a.card+' · '+a.name)}</option>`).join('')}</select></label>${formula46(r)}<p>Ułóż żetony na polach Baza i Dodatek. Pokaż całą butlę z oboma żetonami.</p>${r.virtual.length?`<label class="virtual-option"><input id="virt" type="checkbox" ${virt?'checked':''} ${s.items.includes('essence')?'':'disabled'}> ☾ Dodaj esencję echa z Torby</label>`:''}<div class="alchemy-fields"><label class="formfield">Temperatura<select id="temp"><option value="low" ${temp==='low'?'selected':''}>Niska</option><option value="medium" ${temp==='medium'?'selected':''}>Średnia</option><option value="high" ${temp==='high'?'selected':''}>Wysoka</option></select></label><label class="formfield">Mieszanie<select id="stir"><option value="left" ${stir==='left'?'selected':''}>↺ Lewo</option><option value="right" ${stir==='right'?'selected':''}>↻ Prawo</option></select></label><label class="formfield">Moc<select id="power">${[1,2,3].map(x=>`<option value="${x}" ${power===x?'selected':''}>${x}</option>`).join('')}</select></label></div>${btn('Uwarz miksturę','brewscan','primary wide')}`:''}</section>`;}
function timeline(){const st=Case.story(s);
 const ids=st.order.map(id=>st.steps.find(t=>t.t===id&&s.evidence.includes(t.id)&&/^\d\d:\d\d/.test(t.text))?.id).filter(Boolean);
 if(!order.length){order=st.order.slice();do{for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}}while(order.join()===st.order.join())}return `<section class="panel"><h2>Oś czasu</h2><p>Ułóżcie zdarzenia od najwcześniejszego do najpóźniejszego.</p>${order.map((id,i)=>`<div class="time-row"><div><p>${esc(st.events[id])}</p></div><div>${btn('↑','up:'+i,'tiny','aria-label="Przesuń w górę" '+(i===0?'disabled':''))}${btn('↓','down:'+i,'tiny','aria-label="Przesuń w dół" '+(i===order.length-1?'disabled':''))}</div></div>`).join('')}${btn('Zatwierdź kolejność','timeline','primary wide')}${evidenceRead(ids,'Zapisy godzin')}</section>`;}
function modalHTML(){
 if(!modal)return '';
 const settings=modal==='settings';
 const revisit=!settings&&result?.ok&&result.step&&Case.nextConversation(s,result.step);
 const shortcut=revisit?btn('Wróć do rozmowy · '+esc(revisit.name),'talk:'+revisit.id,'primary wide'):'';
 return `<div class="sheet-back" data-do="dismiss"><section class="sheet" role="dialog" aria-modal="true"><div class="sheet-top"><span class="overline">${settings?'DRUŻYNA':'WYNIK'}</span>${btn('×','dismiss','tiny','aria-label="Zamknij"')}</div>
 ${settings?`<h2>${esc(Case.story(s).title)}</h2>${btn('Akta i role','mission','wide')}${globalThis.CameraSession?.connected()?btn('Rozłącz aparat','cameraOff','wide'):''}${btn('Opuść sesję','missions','wide')}`:result?`<h2>${esc(result.title)}</h2>${Vision.scene(result,result.target)}<div class="story-result">${prose40(result.text)}</div>${shortcut}${!revisit&&result.ok&&result.step&&Case.nextMove(s,result.step)?'<p class="wait46">'+esc(Case.nextMove(s,result.step))+'</p>':''}${btn('DALEJ','dismiss',revisit?'wide':'primary wide')}`:''}</section></div>`;
}
const sealFace=(running=true)=>'<div aria-hidden="true" class="orb '+(running?'flow':'held')+'"><img src="assets/chronos.svg" alt=""><i></i></div>';
function render(){
 if(!started){app.innerHTML=missionPage();return;}
 if(s.ending){modal=null;globalThis.CameraSession?.end()}
 if(modal==='talk'&&currentContact()){app.innerHTML=conversation();return;}
 if(!navCan(tab))tab='spells';
 const nav=crew()?[['spells','✦','Czary'],['case','☷','Akta'],['journal','▤','Kronika'],['items','◇','Torba']]:[['spells','✦','Czary'],['journal','▤','Kronika'],['items','◇','Torba'],['workshop','⚗','Pracownia'],['book','ᚱ','Księgi'],['time','◷','Czas'],['report','✓','Raport']];const pages={case:dossier,spells:spellPage,journal,items,workshop:work,book,time:timeline,report:crew()?crewReport:report,draw:drawPage,connect:connectionPage};app.innerHTML=`<div class="game-shell"><header class="game-top">${btn('‹','back','icon-button','aria-label="Wróć"')}<div class="top-title"><b>${crew()?Room.name(Room.me):'Chrono Detective'}</b><small>${crew()?(Room.local?'Wroni Bród · '+s.count+' os.':Room.host?'Drużyna · '+Room.online()+'/'+s.count:Link.connected(0)?'Połączono':'Rozłączono'):'Wroni Bród'}</small></div>${crew()?'':btn('☷','mission','icon-button mission-button','aria-label="Treść misji"')}${btn('⚙','settings','icon-button','aria-label="Ustawienia"')}</header><div class="compact-status"><div class="mana-count"><span>◆</span><b>${s.testMana?'∞':s.mana+'/8'}</b><div class="mana-dots">${Array.from({length:8},(_,i)=>`<i class="${s.testMana||i<s.mana?'lit':''}"></i>`).join('')}</div></div>${can('rest')&&s.mana<8?btn('✧ +5','rest','ritual-button','aria-label="Rytuał odnowy"'):''}<div class="chapter-count">${crew()?'Wątki '+Case.tracks(s).filter(x=>!x.left).length+'/'+Case.tracks(s).length:(0+1)+'/'+[].length}</div></div><div class="chapter-line">${(crew()?Case.tracks(s):[]).map((_,i)=>`<i class="${(crew()?!_.left:i<=0)?'lit':''}"></i>`).join('')}</div>${s.ending?`<section class="panel ending">${sealFace(false)}<div class="overline">RAPORT PRZYJĘTY</div><h2>${esc(Case.reportMessages.complete)}</h2>${Vision.scene({ok:true,step:s.reward?"reward":"report"})}${s.reward?'<b>10 srebrników · Pochwała Gildii</b>':""}${prose40(s.ending)}<p>${s.turn} działań · ${s.rests} odnowień many</p>${btn('Menu główne','missions','primary wide')}</section>`:`<div class="page-enter">${pages[tab]()}</div>`}</div><nav class="nav new-nav">${nav.filter(([k])=>navCan(k)).map(([k,i,l])=>btn(`<span>${i}</span><small>${l}</small>`,'nav:'+k,(tab===k||k==='spells'&&!['journal','items','case','spells'].includes(tab))?'active':'' )).join('')}</nav>${modalHTML()}`;if(tab==='draw'&&!s.ending)bindDrawing();}
function back(){if(!started){if(!$('#lobby').hidden){if($('#lobby [data-room=hide]'))$('#lobby').hidden=true;else location.reload();return}selecting=false;render();return}if(ManaGame.isOpen()){ManaGame.close();return;}if(ARMode.isOpen()){ARMode.close();return;}if(modal==='talk')return leaveTalk();if(modal){modal=null;render();return;}if(tab!=='spells'){tab='spells';render();return;}if(crew()){modal='settings';render();return}started=false;render();}
app.addEventListener('change',e=>{const x=e.target;if(x.id==='recipe'){recipeChoice=x.value;virt=false;render();return;}if(x.id==='temp')temp=x.value;if(x.id==='stir')stir=x.value;if(x.id==='power')power=Number(x.value);if(x.id==='virt')virt=x.checked;});app.addEventListener('click',async e=>{const b=e.target.closest('[data-do]');if(!b)return;if(b.classList.contains('sheet-back')&&e.target!==b)return;const [cmd,v]=b.dataset.do.split(':');if(cmd==='crew')return Room.choose();if(cmd==='join')return Room.join();if(cmd==='leaveTalk')return leaveTalk();
 if(cmd==='ask')return ask(v);
 if(cmd==='talk')return openTalk(v);
 if(cmd==='select'){
   const kind=['left','right'].includes(v)?'connect':'report';
   const valid=()=>tab===kind&&can(kind);
   if(!valid())return;
   const allow=id=>valid()&&Case.selectable(s,kind,id)&&(kind!=='connect'||slots[v==='left'?'right':'left']!==id);
   const pick=id=>{if(allow(id)){slots[v]=id;render()}};
   return ARMode.open({getState:()=>s},{mode:'spell',action:'select',kind,label:kind==='report'?'Raport':'Połącz tropy',instruction:kind==='report'?Case.story(s).questions[Case.fields.indexOf(v)]:Case.active(s).find(x=>x.a==='connect').q,pick,allow,valid});
 }if(cmd==='continue')return Room.resume();
 if(cmd==='new'||cmd==='home'){editionNotice=false;selecting=cmd==='new';render();window.scrollTo(0,0);return}
 if(cmd==='story'&&Stories[v]&&(v==='01'||Room.unlocked())){Room.mission=v;return Room.choose()}
if(crew()){
 if(cmd==='reason'){
  const cut=v.lastIndexOf('-'),id=v.slice(0,cut),choice=Number(v.slice(cut+1));
  await execute('deduce',id,{choice});modal='result';render();return
 }
 if(cmd==='power'&&Case.deck(s,Room.me).includes(v)){
 
 ARMode.open({getState:()=>s,perform:(a,t,e)=>execute(v,t,e)},{mode:'spell',action:v,label:Case.powers[v][0],onTalk:openTalk,onConclusion:goToConclusion,onReturn});
 return;
 }
 if(cmd==='seat'&&Room.local){Room.me=Number(v);slots={};order=[];drawEdges=[];runes=[];tab='spells';sync();loadVote();render();window.scrollTo(0,0);return}
 if(cmd==='network'){if(Room.host||!Link.connected(0))Room.roster();else Room.notify('Połączono · zapis '+s.rev);return}
 if(cmd==='mission'){tab='case';modal=null;render();window.scrollTo(0,0);return}
 if(cmd==='settings'){modal='settings';render();return}
 if(cmd==='cameraOff'){globalThis.CameraSession?.end();modal=null;render();Room.notify('Aparat rozłączony. Kolejny skan ponownie go włączy.');return}
 if(cmd==='missions'){if(s.ending||confirm('Wrócić do menu? Śledztwo można później wznowić.')){globalThis.CameraSession?.end();location.reload()}return}
 if(['toggle-mana','reset'].includes(cmd))return;
}
if(cmd==='back')back();else if(cmd==='dismiss'){modal=null;render();if(result?.ok&&tab==='spells')window.scrollTo(0,0)}else if(cmd==='rest')ritual();else if(cmd==='nav'){if(navCan(v)||(['draw','connect'].includes(v)&&can(v))){if(v==='draw'){drawId=Case.active(s).find(x=>x.a==='draw').t;drawEdges=[];}tab=v;modal=null;render();window.scrollTo(0,0)}}else if(cmd==='recipe'){recipeChoice=v;virt=false;tab='workshop';render();}else if(cmd==='drawselect'){drawId=v;drawEdges=[];render();}else if(cmd==='drawundo'){drawEdges.pop();render();}else if(cmd==='drawclear'){drawEdges=[];render();}else if(cmd==='drawsubmit'){await execute('draw','',{pattern:drawId,edges:[...drawEdges]});modal='result';render();}else if(cmd==='cast')camera({mode:'spell',spell:v});else if(cmd==='token')camera({mode:'token'});else if(cmd==='hunt')camera({mode:'hunt'});else if(cmd==='runecast'){let r=G.runeSpells[v];camera({mode:'spell',action:'rune',label:r.name,extra:{sequence:r.sequence}})}else if(cmd==='workscan')camera({mode:'workshop',action:'workshop',extra:{}});else if(cmd==='brewscan')camera({mode:'workshop',action:'brew',extra:{recipe:recipeChoice,virtual:G.recipes[recipeChoice].virtual.length&&virt?['essence']:[],temp,stir,power}});else if(cmd==='pick'){if(runes.length===3){Room.notify('Dotknij wybranej runy w górnym rzędzie, żeby ją usunąć.');return}runes.push(v);render()}else if(cmd==='slot'){runes.splice(Number(v),1);render()}else if(cmd==='learn'){await execute('learnRune','',{sequence:runes});modal='result';render()}else if(cmd==='up'||cmd==='down'){const i=Number(v),j=i+(cmd==='up'?-1:1);if(j>=0&&j<order.length){[order[i],order[j]]=[order[j],order[i]];render();}}else if(cmd==='timeline'){await execute('timeline','',{order:[...order]});modal='result';render();}});app.addEventListener('submit',async e=>{e.preventDefault();if(e.target.id==='connectionform'){const parts=[slots.left,slots.right];if(parts.every(Boolean)&&parts[0]!==parts[1]){delete slots.left;delete slots.right;await execute('connect','',{numbers:parts});modal='result';render();}return;}if(e.target.id==='reportform'){if(!Case.fields.every(k=>slots[k]))return;const a=Object.fromEntries(Case.fields.map(k=>[k,slots[k]]));await execute('report','',{answers:a});modal=s.ending?null:'result';render();}});
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal==='talk')leaveTalk()});
function guard(){if(history.state?.chronoGuard!==true){history.replaceState({chronoBase:true},'',location.href);history.pushState({chronoGuard:true},'',location.href)}}guard();window.addEventListener('popstate',()=>{back();history.pushState({chronoGuard:true},'',location.href)});render();Room.restore();if('serviceWorker'in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>{});
})();

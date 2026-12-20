(function(root){
'use strict';
const G=root.Game;
const skills={time:'Wizja przeszłości',timeline:'Oś czasu',truth:'Czytanie myśli',echo:'Czytanie myśli',identify:'Magiczna analiza',workshop:'Pracownia',brew:'Pracownia',use:'Mikstury',bond:'Badanie zaklęć',decode:'Badanie zaklęć',draw:'Runy',learnRune:'Runy',rune:'Pieczęć'};
const roles={
1:[['Mag śledczy',Object.keys(skills)]],
2:[['Strażnik czasu','time timeline bond decode draw learnRune rune'],['Badacz Czasu','truth echo identify workshop brew use']],
3:[['Kronikarz','time timeline echo truth'],['Alchemik','identify workshop brew use'],['Runista','bond decode draw learnRune rune']],
4:[['Chronomanta','time timeline'],['Alchemik','identify workshop brew'],['Medium','truth echo use'],['Runista','bond decode draw learnRune rune']]};
for(const list of Object.values(roles))for(const r of list)if(typeof r[1]==='string')r[1]=r[1].split(' ');
const interiors=root.Cards;
const powers={
 eye:['Rozpoznanie','Ślady i przedmioty','vision'],
 past:['Wizja przeszłości','Minione zdarzenia','time'],
 matter:['Magiczna analiza','Właściwości materii','identify'],
 spirit:['Czytanie myśli','Myśli i wspomnienia','echo'],
 thread:['Badanie zaklęć','Runy i więzi','bond'],
 weave:['Wizja przeszłości + Badanie zaklęć','Przeszłość i runy','time'],
 pulse:['Magiczna analiza + Czytanie myśli','Ludzie i materia','truth'],
 memory:['Wizja przeszłości + Czytanie myśli','Ludzie i zdarzenia','time'],
 spark:['Wyczuwanie magii','Ukryte ślady','hunt']
};
const byCount={1:['past','matter','spirit','thread'],2:['weave','pulse'],3:['memory','matter','thread'],4:['past','matter','spirit','thread']};
const unique=(n,p)=>n===1?byCount[1]:[byCount[n][p]];
function chapter(s){
 if(s.mission!=='01')return -1;
 return story(s).steps.find(x=>!s.evidence.includes(x.id))?.chapter??story(s).chapters.length;
}
function summary(n,p,mission){
 if(mission==='01'&&n>1)return 'Specjalność · '+[...new Set(roles[n][p][1].filter(k=>['time','truth','identify','bond','draw','workshop','use','timeline'].includes(k)).map(k=>skills[k]))].join(' · ');

 return n===1?'Wszystkie czary i narzędzia':[powers[byCount[n][p]][0],...roles[n][p][1].filter(k=>['timeline','workshop','draw','use'].includes(k)).map(k=>skills[k])].join(' · ');
}
// Dialogue is a shared part of the current investigation. Store only stable
// references in saves. A missing witness or unknown topic never starts a scene.
if(!root.Dialogues && typeof require==='function')require('./dialogues');
const story=s=>root.Stories[s.mission];
const initial=(count,mission='01')=>({...G.initial(),mission,tutorial:{stage:11},count,pools:Array(count).fill(8),votes:{},rev:0,asked:[]});
const castFor=s=>root.Dialogues[s.mission]||[];
const knows=(s,id)=>s.evidence.includes(id);
const asked=(s,npc,id)=>(s.asked||[]).includes(npc+'/'+id);
const contacts=s=>castFor(s).filter(n=>knows(s,n.meet));
const witnessFor=(s,step)=>step?contacts(s).find(n=>n.meet===step)||null:null;
const topics=(s,id)=>{
 if(s.ending)return [];
 const n=contacts(s).find(t=>t.id===id);
 return (n?.questions||[]).filter(q=>!asked(s,id,q.id)&&(q.need||[]).every(k=>knows(s,k))&&(q.after||[]).every(k=>asked(s,id,k)));
};
const gates=new WeakMap();
function locks(s){
 const cast=castFor(s);
 if(!gates.has(cast)){
  const map=new Map();
  for(const person of cast)for(const topic of person.questions)for(const step of topic.opens||[]){
   if(!map.has(step))map.set(step,[]);
   map.get(step).push({person,topic});
  }
  gates.set(cast,map);
 }
 return gates.get(cast);
}
function migrateDialogues(s){
 s.asked=[];
 // A pre-dialogue save can already contain the evidence gated by a question.
 // Preserve that progress and allow rereading the indispensable lines.
 function include(n,q){
  if(!q||asked(s,n.id,q.id))return;
  for(const prev of q.after||[])include(n,n.questions.find(t=>t.id===prev));
  s.asked.push(n.id+'/'+q.id);
 }
 for(const step of s.evidence)for(const {person,topic} of locks(s).get(step)||[])include(person,topic);
 return s;
}
const frontier=(s,x)=>!s.ending&&!knows(s,x.id)&&x.need.every(k=>knows(s,k));
const ready=(s,x)=>frontier(s,x)&&(locks(s).get(x.id)||[]).every(({person:n,topic:q})=>asked(s,n.id,q.id));
function requirements(s){
 const required=new Set();
 function find(n,q){
  if(!q||asked(s,n.id,q.id)||!knows(s,n.meet)||!(q.need||[]).every(k=>knows(s,k)))return;
  const before=(q.after||[]).filter(id=>!asked(s,n.id,id));
  if(!before.length)required.add(n.id+'/'+q.id);
  for(const id of before)find(n,n.questions.find(t=>t.id===id));
 }
 for(const x of story(s).steps)if(frontier(s,x))for(const {person,topic} of locks(s).get(x.id)||[])find(person,topic);
 return required;
}
function pendingTalks(s){
 const required=requirements(s);
 return contacts(s).filter(n=>n.questions.some(q=>required.has(n.id+'/'+q.id)));
}
function access(s,v){
 return !!interiors[v]&&story(s).steps.some(x=>x.t===v&&x.card!=null&&(knows(s,x.id)||x.need.every(k=>knows(s,k))));
}
const unlocked=s=>Object.keys(interiors).filter(k=>access(s,k)).sort((a,b)=>interiors[a].order-interiors[b].order);
const skill={past:'time',matter:'identify',spirit:'truth',thread:'bond'};
const roleOwner=(s,a)=>roles[s.count].findIndex(([,skills])=>skills.includes(a));
const power=(s,a)=>s.mission!=='01'&&skill[a]&&s.count>1?byCount[s.count][roleOwner(s,skill[a])]:a;
const active=s=>story(s).steps.filter(x=>ready(s,x));
const finished=s=>story(s).steps.every(x=>knows(s,x.id));
function available(s,a){
 if(!s||s.ending)return false;
 if(a==='talk')return contacts(s).some(n=>topics(s,n.id).length>0);
 if(a==='report')return finished(s);
 if(a==='rest')return s.pools.some(p=>p<8)&&!finished(s);
 return story(s).steps.some(x=>power(s,x.a)===a&&ready(s,x));
}
function permits(s,p,a){
 const role=roles[s.count]?.[p];
 if(!role||!Number.isInteger(p))return false;
 if(['talk','eye','spark','deduce','connect','report'].includes(a))return true;
 if(a==='rest')return s.pools[p]<8;
 if(Object.hasOwn(powers,a))return s.mission==='01'?role[1].includes(skill[a]):unique(s.count,p).includes(a);
 return role[1].includes(a);
}
const can=(s,p,a)=>permits(s,p,a)&&available(s,a);
const owner=(s,a)=>roles[s.count].findIndex((_,p)=>can(s,p,a));
const deck=(s,p)=>Object.keys(powers).filter(a=>can(s,p,a));
function selectable(s,kind,target){
 if(!s||s.ending)return false;
 const k=norm(target);
 if(!Object.hasOwn(root.ARData.places,k))return false;
 if(kind==='report')return finished(s)&&story(s).steps.some(x=>x.t===k&&knows(s,x.id));
 return kind==='connect'&&active(s).some(x=>x.a==='connect'&&x.t.split('+').includes(k));
}
function matches(s,x,a,v,e){
 if(power(s,x.a)!==a||!ready(s,x))return false;
 // An exterior can identify the office but cannot stand in for a card scan.
 if(e.spot==null)return x.card==null&&(x.t===v||a==='eye'&&x.mapAlternatives?.includes(v)===true);
 return x.t===v&&a==='eye'&&Number.isInteger(e.spot)&&access(s,v)&&(x.card===e.spot||!!x.also?.includes(e.spot));
}
// The same target filter is called by camera lock, touch confirmation and host.
function accepts(s,a,t,e={}){
 if(!s||s.ending||!e)return false;
 let v=norm(t);
 if(a==='workshop'||a==='brew'){
  if(!Array.isArray(e.items)||e.items.length!==2||!e.items.every(k=>s.items.includes(k)))return false;
  v=a==='brew'?e.recipe:e.items.join(',');
  if(a==='brew'&&G.recipes[v]?.physical?.join(',')!==e.items.join(','))return false;
 }else if(a==='use'){
  if(e.item!==(s.mission==='02'?'elixir':'antidote')||!s.items.includes(e.item))return false;
 }else if(!Object.hasOwn(powers,a))return false;
 return story(s).steps.some(x=>matches(s,x,a,v,e));
}
// Only show evidence which the party can act on now. Clues for later visits
// are counted, but their names and answers stay hidden until they open.
function cardState(s,id){
 if(!access(s,id))return null;
 const steps=story(s).steps.filter(x=>x.t===id&&x.card!=null);
 const found=steps.filter(x=>knows(s,x.id)),remaining=steps.filter(x=>ready(s,x));
 const waiting=steps.filter(x=>frontier(s,x)&&!ready(s,x));
 return {id,name:interiors[id].name,steps,found,remaining,waiting,complete:found.length===steps.length};
}
function activeCards(s){
 return unlocked(s).map(id=>cardState(s,id)).filter(r=>r.remaining.length||r.waiting.length);
}
function locationOf(x){
 if(x.card!=null)return 'Karta · '+interiors[x.t].name;
 const zone=root.ARData.places[x.t]?.[2];
 return zone?'Mapa '+zone:'';
}
function subjectOf(x){
 if(x.card!=null)return x.subject||interiors[x.t].spots[x.card][2];
 return root.ARData.places[x.t]?.[0]||'';
}
function nextConversation(s,step){
 return pendingTalks(s).find(n=>n.meet===step||n.questions.some(q=>q.need?.includes(step)&&
  (q.opens||[]).some(id=>story(s).steps.some(x=>x.id===id&&frontier(s,x)))))||null;
}
function stageNote(s){
 if(s.ending||finished(s))return '';
 const has=k=>knows(s,k);
 if(s.mission==='02'){
  if(has('ink')&&!has('fraud'))return 'Atrament jest gotowy. Zanim odczytacie podpis w rejestrze, ustalcie, co naprawdę przewiózł Bor.';
  if(has('fraud')&&!has('ink'))return 'Ładunek Bora jest już znany. Do odczytania podpisu w rejestrze brakuje Atramentu prawdy.';
  if(has('scale')&&!has('accounts'))return 'Waga jest już zbadana. Wczoraj Marta rozmawiała z bratem o plombach. Na nabrzeżu poznasz ją po liczydle.';
  if(has('clerk')&&!has('diary'))return 'Do sprawdzenia klucza potrzebne są jeszcze ustalenia z Ogrodów Popiołu.';
  if(has('fountain')&&has('key')&&!has('method'))return 'Oś czasu otworzy się po wyjaśnieniu, jak zadziałało zwierciadło.';
 }
 if(s.mission==='03'){
  if(has('chair')&&!has('voice'))return 'Pozostały ślad w Domu Echa wymaga ustalenia, skąd dobiegał dźwięk dzwonu.';
  if(has('witness')&&!has('proof')&&has('sister')&&has('linen')&&!has('wick'))return 'Zeznania są już w Kronice. Do ich oceny potrzebne są jeszcze ustalenia z osi czasu.';
  if(has('doctor')&&!has('ladder'))return 'Przed badaniem Bramy Snów trzeba ustalić, co wiedział latarnik.';
  if(has('ladder')&&!has('doctor'))return 'Zanim zbadasz Bramę Snów, poznaj wyniki badania Teo.';
 }
 return '';
}
function potionHint(s){
 if(s.mission==='02')return 'Połóż żeton Atramentu prawdy przy rejestrze na nabrzeżu. Wyceluj w rejestr.';
 if(s.mission==='01')return 'Połóż żeton Nalewki świtu obok gniazda na wieży. Wyceluj w gniazdo.';
 return 'Połóż żeton Nalewki świtu obok Teo na stołku przed Lecznicą. Wyceluj w chłopca.';
}
function nextMove(s,step){
 if(!s||s.ending||!step)return '';
 if(finished(s))return 'Wszystkie dowody są w Kronice. Czas na raport dla Rady.';
 const n=nextConversation(s,step);
 if(n)return 'Ważny trop · '+n.name;
 const tasks=active(s);
 const relevant=tasks.filter(x=>x.need.includes(step));
 if(relevant.some(x=>x.a==='deduce'))return 'W Notatniku czeka wniosek.';
 if(!relevant.length&&stageNote(s))return stageNote(s);
 const next=relevant.length?relevant:tasks;
 if(!next.length)return pendingTalks(s).length?'Ważny trop · '+pendingTalks(s)[0].name:'';
 if(next.length===1&&next[0].a==='use'){
  const p=owner(s,'use');
  return (s.count>1&&p>=0?roles[s.count][p][0]+' · ':'')+potionHint(s);
 }
 const labels=next.map(x=>{
  const a=power(s,x.a);
  if(x.card!=null)return 'Karta · '+interiors[x.t].name;
  if(x.a==='brew')return 'Pracownia · '+G.recipes[x.t].card;
  if(x.a==='learnRune')return 'Księga run · R01';
  return title(s,a);
 });
 if(new Set(labels).size>1)return 'W Notatniku czeka kilka tropów. Możecie je badać w dowolnej kolejności.';
 const a=power(s,next[0].a),role=owner(s,a);
 const person=s.count>1&&role>=0&&!['eye','spark','deduce','connect'].includes(a)?' · '+roles[s.count][role][0]:'';
 return labels[0]+person;
}
function differingQuestions(s){
 const reports=Object.values(s.votes||{}).map(v=>v.split(' · '));
 if(reports.length!==s.count)return [];
 return fields.flatMap((k,i)=>new Set(reports.map(a=>a[i])).size>1?[i]:[]);
}
const sealReady=s=>s.evidence.includes('learned')&&!s.evidence.includes('sealed');
const title=(s,a)=>powers[a]?.[0]||({deduce:'Wniosek',connect:'Połącz tropy',learnRune:'Księga run',draw:'Rysuj znak',use:'Użyj mikstury',brew:'Warzenie',workshop:'Stół badawczy'})[a]||skills[a]||a;
const hint=x=>x.note;
function tracks(s){
 const all=story(s).steps;
 return [...new Set(all.map(x=>x.group))].map(name=>{
  const list=all.filter(x=>x.group===name);
  return {name,total:list.length,left:list.filter(x=>!s.evidence.includes(x.id)).length,todo:list.filter(x=>ready(s,x)).map(x=>[false,power(s,x.a),x.q,hint(x)])};
 });
}
const norm=v=>String(v).trim().padStart(2,'0');
const fields=['origin','bell','culprit','maker'];
const reportMessages=Object.freeze({
 "ready": "Wszystkie dowody są w Kronice. Rada czeka na odpowiedzi na cztery pytania.",
 "incomplete": "Jeszcze nie pora na raport. Uzupełnijcie dowody i odpowiedzi na wszystkie cztery pytania.",
 "waiting": "Raport złożony. Rada czeka teraz na ustalenia pozostałych magów.",
 "different": "Raporty się różnią. Rada lubi zgodność, ale nade wszystko dowody. Porównajcie odpowiedzi i sprawdźcie Kronikę.",
 "wrong": "Rada zwróciła raport do poprawy. Przejrzyjcie dowody w Kronice i złóżcie go jeszcze raz.",
 "complete": "Sprawa zamknięta",
 "instruction": "Przy każdym pytaniu zeskanujcie jeden właściwy cel na mapie, a na końcu złóżcie raport."
});
const attempts=Object.freeze({
 "pair": "Te dwa tropy do siebie nie pasują. Sprawdźcie, co dokładnie odnotowaliście o każdym z nich w Kronice.",
 "drawing": "Porównaj znak ze wzorem. Połącz wszystkie zaznaczone punkty zgodnie z rysunkiem. Zbędną linię możesz cofnąć.",
 "runes": "Runy zgasły. Porównaj je z kartą R01 od lewej do prawej. Dotknij wybranej runy, żeby ją usunąć.",
 "brew": "Na dnie butli osiadł szary proszek, co nie wróży udanej mikstury. Składniki ocalały. Poprawcie parametry i spróbujcie ponownie.",
 "target": "Kropla wraca do fiolki. Na ten cel mikstura nie zadziała.",
 "potion": "Ani śladu reakcji. Wybrana mikstura nie nadaje się do tego zadania.",
 "mind": "Nie ma myśli do odczytania. Skierujcie czar na żywą osobę.",
 "empty": "W tym miejscu czas nie przechował niczego, co dałoby się odczytać.",
 "closed": "Zamknięte. Gildia musi najpierw zdobyć przepustkę."
});
function evidenceText(state,s,x){
 const st=story(s),c=chapter(s),next=st.chapters?.[c];
 const extra=unlocked(s).filter(id=>!access(state,id)).map(id=>
   '\n\nKarta wnętrza · '+interiors[id].name+'\nDalsze ślady zbadasz Rozpoznaniem na karcie „'+interiors[id].name+'”.').join('');
 const message=next&&c!==x.chapter&&next[4]?'\n\n'+next[4]:'';
 return x.text+extra+message+(x.after?'\n\n'+x.after:'');
}
function apply(state,p,a,t='',e={}){
 const fail=(text,title='Brak nowego tropu')=>({state,result:{ok:false,title,text,clues:[]}});
 if(!e||typeof e!=='object'||!can(state,p,a))return fail('W Notatniku znajdziesz bieżące tropy.','Ta czynność jest teraz niedostępna');
 const s=JSON.parse(JSON.stringify(state)),st=story(s);
 const finish=(title,text,target='',animation)=>{
  s.rev++;s.turn++;s.mana=s.pools[0];s.history.unshift({title,text,target,player:p});
  return {state:s,result:{ok:true,title,text,clues:[],target,action:a,animation:animation||a}};
 };
 if(a==='talk'){
  const n=contacts(s).find(w=>w.id===t),q=n&&topics(s,n.id).find(q=>q.id===e.question);
  if(!q)return fail('Zajrzyj do zapisanych rozmów lub wróć do Notatnika.','Pytanie jest niedostępne');
  s.asked??=[];
  s.asked.push(n.id+'/'+q.id);
  const out=finish(n.name,q.a);
  Object.assign(s.history[0],{speaker:n.id,question:q.id});
  Object.assign(out.result,{speaker:n.id,question:q.id,mission:s.mission});
  return out;
 }
 if(a==='rest'){
  if(!e.ritualWon||s.pools[p]>=8)return fail('Odnowa wymaga ukończonego rytuału i miejsca na dodatkową manę.');
  s.pools[p]=Math.min(8,s.pools[p]+5);s.rests++;return finish('Odnowa',s.pools[p]+' / 8');
 }
 if(a==='report'){
  const arr=fields.map(k=>norm(e.answers?.[k]));
  if(arr.some(v=>!selectable(s,'report',v)))return fail(reportMessages.incomplete);
  if(s.mission==='01'){if(arr[0]==='07')arr[0]='06';if(arr[2]==='03')arr[2]='44';}
  if(s.evidence.length!==st.steps.length||arr.some(v=>!root.ARData.places[v]))return fail(reportMessages.incomplete);
  s.votes[p]=arr.join(' · ');
  if(Object.keys(s.votes).length<s.count)return finish('Raport przyjęty',reportMessages.waiting);
  if(new Set(Object.values(s.votes)).size>1)return finish('Rozbieżne zeznania',reportMessages.different);
  if(arr.join()!=st.answers.join()){
   s.review={answers:arr,questions:fields.flatMap((k,i)=>arr[i]===st.answers[i]?[]:[i])};
   s.votes={};
   return finish('Rada prosi o wyjaśnienia',reportMessages.wrong+'\n\nDo ponownego sprawdzenia '+s.review.questions.map(i=>'nr '+(i+1)).join(', ')+'.');
  }
  delete s.review;
  if(s.mission==='01')s.reward={silver:10,commendation:true};s.ending=st.ending;s.report=arr;return finish(reportMessages.complete,s.ending);
 }
 let v=norm(t);
 if(a==='draw')v=e.pattern;
 if(a==='learnRune')v='R01';
 if(a==='workshop'||a==='brew'){
  if(!Array.isArray(e.items)||e.items.length!==2||e.items.some(i=>typeof i!=='string'))return fail('Na stole są potrzebne dwa właściwe żetony.');
  v=a==='workshop'?e.items.join(','):e.recipe;
 }
 if(a==='connect'){
  if(!Array.isArray(e.numbers)||e.numbers.length!==2||e.numbers.some(id=>!selectable(s,'connect',id)))return fail(attempts.pair);
  v=e.numbers.map(norm).sort((a,b)=>a-b).join('+');
 }
 if(a==='timeline'){
  if(!Array.isArray(e.order)||e.order.length!==4||!e.order.every(id=>st.order.includes(id)))return fail('Na osi powinny się znaleźć cztery wydarzenia z tej sprawy.');
  v=e.order.join(',');
 }
 const x=st.steps.find(x=>matches(s,x,a,v,e));
 if(!x){
  if(a==='connect')return fail(attempts.pair);
  if(a==='use')return fail(attempts.target);
  if(a==='timeline')return fail('Na osi czasu rozwiń „Zapisy godzin” i porównaj je z kolejnością zdarzeń. Strzałki przesuwają zdarzenie o jedno miejsce.','Sprawdź kolejność');
  if(e.spot!=null&&!access(s,v))return fail(attempts.closed,'Brak dostępu');
  return fail('Sprawdź pytanie w Notatniku.','Poza bieżącym tropem');
 }
 if((powers[a]||a==='use'||a==='workshop'||a==='brew')&&!accepts(s,a,t,e))
  return fail(a==='use'?attempts.potion:a==='brew'?attempts.brew:'Te składniki nie pasują do bieżącego badania.');
 if(a==='deduce'&&(!Number.isInteger(e.choice)||e.choice!==x.correct))return fail(x.options[e.choice]?.[1]||'Które wyjaśnienie pasuje do wszystkich śladów?','Dowody temu przeczą');
  if(a==='draw'&&!G.validDrawing(v,e.edges))return fail(attempts.drawing);
 if(a==='learnRune'&&(!Array.isArray(e.sequence)||e.sequence.join()!==G.runeSpells.seal.sequence.join()))return fail(attempts.runes);
 if(a==='workshop'&&!e.items.every(i=>s.items.includes(i)))return fail('Brakuje składnika.');
 if(a==='brew'){
  const r=G.recipes[v];
  if(r.virtual.length&&(!Array.isArray(e.virtual)||!e.virtual.includes('essence')))return fail('Brakuje Esencji echa. Zaznacz ją w Pracowni przed skanem. Składniki pozostały w Torbie.','Uzupełnij składniki');
  if(!Array.isArray(e.virtual||[])||e.items.join()!==r.physical.join()||(e.virtual||[]).join()!==r.virtual.join()||r.temp!==e.temp||r.stir!==e.stir||r.power!==e.power||![...r.physical,...r.virtual].every(i=>s.items.includes(i)))return fail(attempts.brew);
  s.items=s.items.filter(i=>!r.consume.includes(i));s.items.push(v);
 }
 if(a==='use'){
  if(!s.items.includes(e.item)||e.item!==(s.mission==='02'?'elixir':'antidote'))return fail(attempts.potion);
  s.items=s.items.filter(i=>i!==e.item);
 }
 if(a==='learnRune')s.runes=['seal'];
 if(a==='timeline')s.timeline=e.order.slice();
 if(['empty','water','herbs','crystal','essence'].includes(x.id))s.items.push(x.id);
 // Preserve a single clue and its illustration when either view was used.
 if(x.mapAlternatives?.includes(v))v=x.t;
 const cost=x.id==='sealed'?2:skill[x.a]?1:0;
 if(s.pools[p]<cost)return fail('Ten czar wymaga więcej many. Możesz ją odzyskać podczas rytuału odnowy.','Brak many');
 s.pools[p]-=cost;s.evidence.push(x.id);
 const c=chapter(s),next=st.chapters?.[c];
 if(s.mission==='01'&&x.id==='seed')s.items.push('goldseed');
 if(s.mission==='01'&&x.id==='delivery')s.items=s.items.filter(i=>i!=='goldseed');
 const done=finish(x.q,evidenceText(state,s,x),root.ARData.places[v]?v:'',x.id==='sealed'?'seal':x.a==='use'&&s.mission==='02'?'reveal':({past:'memory',thread:'bond',use:'reveal'})[x.a]||'reveal');
 s.history[0].step=x.id;
 done.result.nextChapter=!!next&&c!==x.chapter;
 done.result.fx=x.a;done.result.step=x.id;done.result.mission=s.mission;
 done.result.spot=e.spot;
 if(x.a==='connect')done.result.pair=x.t.split('+');
 if(x.a==='workshop')done.result.samples=e.items;
 if(x.a==='brew')done.result.brew=v;
 if(x.a==='timeline')done.result.sequence=st.order;
 if(x.id==='delivery')done.result.nextChapter=true;return done;
}
root.Case={cardState,activeCards,locationOf,subjectOf,nextConversation,stageNote,potionHint,nextMove,differingQuestions,reportMessages,attempts,evidenceText,accepts,selectable,ready,active,frontier,finished,contacts,topics,witnessFor,asked,requirements,pendingTalks,migrateDialogues,interiors,access,unlocked,chapter,deck,powers,summary,title,sealReady,initial,skills,roles,can,owner,tracks,apply,story,power,available,fields,hint};
if(typeof module!=='undefined')module.exports=root.Case;
})(globalThis);
(function(root){
'use strict';
const G=root.Game;
const skills={time:'Wizja przeszłości',timeline:'Oś czasu',truth:'Czytanie myśli',echo:'Czytanie myśli',identify:'Magiczna analiza',workshop:'Pracownia',brew:'Pracownia',use:'Mikstury',bond:'Badanie zaklęć',decode:'Badanie zaklęć',draw:'Runy',learnRune:'Runy',rune:'Pieczęć'};
const roles={
1:[['Mag śledczy',Object.keys(skills)]],
2:[['Strażnik czasu','time timeline bond decode draw learnRune rune'],['Medyk polowy','truth echo identify workshop brew use']],
3:[['Kronikarz','time timeline echo truth'],['Alchemik','identify workshop brew use'],['Runista','bond decode draw learnRune rune']],
4:[['Chronomanta','time timeline'],['Alchemik','identify workshop brew'],['Medium','truth echo use'],['Runista','bond decode draw learnRune rune']]};
for(const list of Object.values(roles))for(const r of list)if(typeof r[1]==='string')r[1]=r[1].split(' ');
const interiors={'01':2,'04':3,'05':5,'09':1,'17':4,'24':9,'28':0,'32':8,'36':6,'40':7,'49':5,'51':11,'55':4,'62':11,'65':5,'71':3,'74':11,'81':12,'97':14,'101':10,'113':14,'117':10,'124':12,'129':15,'140':10,'142':3,'145':7,'158':9,'160':3,'170':12,'174':13,'177':9,'185':9};
const common=['connect','rest','report'];
const powers={
 eye:['Rozpoznanie','Ślady i wnętrza','vision'],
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
function deck(s,p){
 if(s.mission==='01'){
  const c=chapter(s);
  return ['eye',...['spirit','past','thread','matter'].filter(a=>roles[s.count][p][1].includes(skill[a])&&c>=({spirit:5,past:2,thread:7,matter:4})[a]),...(c>=3&&s.evidence.includes('sunSketch')?['spark']:[])];
 }

 return ['eye',...unique(s.count,p),...(s.evidence.includes('sunSketch')&&!s.evidence.includes('secret')?['spark']:[])];
}
function summary(n,p,mission){
 if(mission==='01'&&n>1)return 'Specjalność · '+[...new Set(roles[n][p][1].filter(k=>['time','truth','identify','bond','draw','workshop','use','timeline'].includes(k)).map(k=>skills[k]))].join(' · ');

 return n===1?'Wszystkie czary i narzędzia':[powers[byCount[n][p]][0],...roles[n][p][1].filter(k=>['timeline','workshop','draw','use'].includes(k)).map(k=>skills[k])].join(' · ');
}
const can=(s,p,a)=>(s.mission!=='01'||chapter(s)>=({draw:5,connect:2,timeline:4,workshop:8,brew:8,use:8,learnRune:11,report:10}[a]??0))&&!!roles[s.count]?.[p]&&(common.includes(a)||roles[s.count][p][1].includes(a)||deck(s,p).includes(a));
const owner=(s,a)=>roles[s.count].findIndex((_,p)=>can(s,p,a));
const story=s=>root.Stories[s.mission], initial=(count,mission='01')=>({...G.initial(),mission,tutorial:{stage:11},count,pools:Array(count).fill(8),votes:{},rev:0});
const skill={past:'time',matter:'identify',spirit:'truth',thread:'bond'};
const power=(s,a)=>s.mission!=='01'&&skill[a]&&s.count>1?byCount[s.count][owner(s,skill[a])]:a;
const ready=(s,x)=>!s.evidence.includes(x.id)&&x.need.every(k=>s.evidence.includes(k));
const available=(s,a)=>story(s).steps.some(x=>x.a===a&&ready(s,x));
const sealReady=s=>s.evidence.includes('learned')&&!s.evidence.includes('sealed');
const title=(s,a)=>powers[a]?.[0]||({connect:'Połącz tropy',learnRune:'Księga run',draw:'Rysuj znak',use:'Użyj mikstury',brew:'Warzenie',workshop:'Stół badawczy'})[a]||skills[a]||a;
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
function apply(state,p,a,t='',e={}){
 const fail=(text,title='Brak nowego tropu')=>({state,result:{ok:false,title,text,clues:[]}});
 if(state.ending||!Number.isInteger(p)||!can(state,p,a))return fail('Sprawdź w Aktach, który mag może wykonać tę czynność.');
 const s=JSON.parse(JSON.stringify(state)),st=story(s);
 const finish=(title,text,target='',animation)=>{
  s.rev++;s.turn++;s.mana=s.pools[0];s.history.unshift({title,text,target,player:p});
  return {state:s,result:{ok:true,title,text,clues:[],target,action:a,animation:animation||a}};
 };
 if(a==='rest'){
  if(!e.ritualWon||s.pools[p]>=8)return fail('Masz już pełny zapas many albo rytuał jeszcze trwa.');
  s.pools[p]=Math.min(8,s.pools[p]+5);s.rests++;return finish('Odnowa',s.pools[p]+' / 8');
 }
 if(a==='report'){
  const arr=fields.map(k=>norm(e.answers?.[k]));
  if(s.mission==='01'){if(arr[0]==='07')arr[0]='06';if(arr[2]==='03')arr[2]='44';}
  if(s.evidence.length!==st.steps.length||arr.some(v=>!root.ARData.places[v]))return fail('Zbadaj wszystkie tropy i wskaż na mapie odpowiedź na każde pytanie.');
  s.votes[p]=arr.join(' · ');
  if(Object.keys(s.votes).length<s.count)return finish('Raport przyjęty','Czekamy na raporty pozostałych magów.');
  if(new Set(Object.values(s.votes)).size>1)return finish('Raporty się różnią','Porównajcie odpowiedzi i poprawcie te, w których się nie zgadzacie.');
  if(arr.join()!=st.answers.join()){s.votes={};return finish('Rada prosi o wyjaśnienia','Co najmniej jedna odpowiedź przeczy zebranym dowodom. Zajrzyj do Kroniki i złóż raport ponownie.');}
  if(s.mission==='01')s.reward={silver:10,commendation:true};s.ending=st.ending;s.report=arr;return finish('Sprawa rozwiązana',s.ending);
 }
 let v=norm(t);
 if(a==='draw')v=e.pattern;
 if(a==='learnRune')v='R01';
 if(a==='workshop')v=e.items?.join(',');
 if(a==='brew')v=e.recipe;
 if(a==='connect')v=e.numbers?.map(norm).sort((a,b)=>a-b).join('+');
 if(a==='timeline')v=e.order?.join(',');
 if((powers[a]||a==='use')&&!root.ARData.places[v])return fail('Wskaż obiekt na mapie.','Brak takiego celu');
 const candidates=st.steps.filter(x=>x.t===v&&power(s,x.a)===a);
 const x=candidates.find(x=>ready(s,x));
 if(!x){
  const old=candidates.findLast(x=>s.evidence.includes(x.id));
  if(old)return {state,result:{ok:true,cached:true,title:old.q,text:old.text,clues:[],step:old.id,action:a,target:v,animation:old.a,room:a==='eye'?interiors[v]:undefined}};
  const place=root.ARData.places[v];
  const echoes={
   '01':'Wskazówki stoją. Kiedy przykładasz ucho do tarczy, słyszysz, jak zegar odmierza twój puls.',
   '22':'W każdej z piłek błazna widzisz własną twarz. W jednej z nich właśnie mrugasz.',
   '42':'Pod mostem zastygła fala. Odbija się w niej zegar z rynku. Spóźnia się o minutę.',
   '62':'Za półksiężycem na Wieży Snu ktoś przewraca kartki. Im uważniej słuchasz, tym ciszej szeleści papier.',
   '89':'Zbierasz na palec kroplę z fontanny. Kiedy cofasz dłoń, kropla zostaje w powietrzu.',
   '94':'W łuku widać trzy mosty Wroniego Brodu. W wodzie odbija się jeszcze czwarty.',
   '103':'W latarni śpi błędny ognik. Na widok odznaki Gildii przymyka drugie oko.',
   '131':'Na belkach śluzy wyryto wszystkie fazy księżyca. Pod znakiem pełni drewno jest mokre.',
   '143':'Kotwica leży na brzegu, a pachnie otwartym morzem. Na trzonie ktoś wyrył imię statku i starannie je przekreślił.',
   '172':'W wylocie ula utknęła pszczoła oblepiona pyłkiem. Jej skrzydła stoją w miejscu, ale w środku wciąż huczy cały rój.',
   '176':'Na krawędzi tarczy widnieje dopisek zegarmistrza. „W dni pochmurne proszę pytać na rynku”.',
   '190':'Na kamieniu widać setki drobnych liter. Z bliska rozpoznajesz pierwsze słowa snów, które mieszkańcy zdążyli już zapomnieć.'
  };
  if(a==='eye'&&interiors[v]!==undefined&&(!echoes[v]||candidates.length)){
    const text=['W przegródkach piętrzą się listy. Na ladzie czeka przewiązana sznurkiem paczka.','Z półek patrzą na ciebie dziesiątki szklanych oczu. Pachnie szałwią i spirytusem.','Zęby przekładni zastygły o włos od siebie.','Z bliska widać drobne rysy na krawędzi dzwonu.','Wzdłuż półek stoi drabina. Ktoś zostawił na pulpicie otwartą księgę.','Krzesła wokół stołu stoją puste.','W prasie tkwi jeszcze świeży arkusz.','Pod szkłem nawet zimą pachnie wiosną.','Piana na piwie zastygła tuż nad brzegiem kufla.','Światło wpada przez wysokie okna.','Skrzynie stoją w równych rzędach.','Na biurku połyskuje kryształ.','W alembiku zawisła kropla destylatu.','Za parawanem czeka świeżo posłane łóżko.','Na stole obok wagi leży księga rachunkowa.','Mąka wisi w powietrzu nad żarnami.'][interiors[v]];
    return {state,result:{ok:true,title:place[0],text,clues:[],target:v,action:a,animation:'inside',room:interiors[v]}};
  }
  if(a==='eye'&&echoes[v]&&!candidates.length){
   if(s.seen[v])return {state,result:{ok:true,cached:true,title:place[0],text:echoes[v],clues:[],action:a,target:v,room:interiors[v]}};
   s.seen[v]=true;const z=finish(place[0]+' · Echo miasta',echoes[v],v,'memory');z.result.room=interiors[v];return z;
  }
  return fail(place?'Na razie nic więcej nie udaje się ustalić.':'Ta wersja nie zgadza się z zebranymi dowodami.',place?place[0]:'Trop się urywa');
 }
 if(a==='draw'&&!G.validDrawing(v,e.edges))return fail('Porównaj swój znak ze wzorem. Sprawdź, czy zgadzają się wszystkie kreski.');
 if(a==='learnRune'&&e.sequence?.join()!==G.runeSpells.seal.sequence.join())return fail('Runy gasną, zanim znak zdąży się domknąć.');
 if(a==='workshop'&&!e.items.every(i=>s.items.includes(i)))return fail('Brakuje składnika.');
 if(a==='brew'){
  const r=G.recipes[v];
  if(e.items?.join()!==r.physical.join()||(e.virtual||[]).join()!==r.virtual.join()||r.temp!==e.temp||r.stir!==e.stir||r.power!==e.power||![...r.physical,...r.virtual].every(i=>s.items.includes(i)))return fail('Z butli unosi się kwaśny zapach. Ten wywar nie będzie miał właściwości opisanych w recepturze.');
  s.items=s.items.filter(i=>!r.consume.includes(i));s.items.push(v);
 }
 if(a==='use'){
  if(!s.items.includes(e.item)||e.item!==(s.mission==='02'?'elixir':'antidote'))return fail('Mikstura nie reaguje.');
  s.items=s.items.filter(i=>i!==e.item);
 }
 if(a==='learnRune')s.runes=['seal'];
 if(a==='timeline')s.timeline=e.order.slice();
 if(['empty','water','herbs','crystal','essence'].includes(x.id))s.items.push(x.id);
 const cost=x.id==='sealed'?2:skill[x.a]?1:0;
 if(s.pools[p]<cost)return fail('Odpraw rytuał odnowy, żeby odzyskać manę.','Brak many');
 s.pools[p]-=cost;s.evidence.push(x.id);
 const c=chapter(s),next=st.chapters?.[c];
 const message=next&&c!==x.chapter&&next[4]?'\n\n'+next[4]:'';
 if(s.mission==='01'&&x.id==='seed')s.items.push('goldseed');
 if(s.mission==='01'&&x.id==='delivery')s.items=s.items.filter(i=>i!=='goldseed');
 const done=finish(x.q,x.text+message,root.ARData.places[v]?v:'',x.id==='sealed'?'seal':x.a==='use'&&s.mission==='02'?'reveal':({past:'memory',thread:'bond',use:'reveal'})[x.a]||'reveal');
 done.result.nextChapter=!!next&&c!==x.chapter;
 done.result.step=x.id;done.result.mission=s.mission;
 if(x.a==='eye')done.result.room=interiors[v];
 if(x.a==='connect')done.result.pair=x.t.split('+');
 if(x.a==='workshop')done.result.samples=e.items;
 if(x.a==='brew')done.result.brew=v;
 if(x.a==='timeline')done.result.sequence=st.order;
 if(x.id==='delivery')done.result.nextChapter=true;return done;
}
root.Case={interiors,chapter,deck,powers,summary,title,sealReady,initial,skills,roles,can,owner,tracks,apply,story,power,available,fields,hint};
if(typeof module!=='undefined')module.exports=root.Case;
})(globalThis);

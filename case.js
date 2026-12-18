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
function access(s,v){
 const req=story(s).steps.find(x=>x.t===v&&x.card!=null);
 if(req)return req.need.every(k=>s.evidence.includes(k));
 const card=interiors[v];if(!card||card.order<=6)return false;
 return s.evidence.includes({'01':'pair','02':'scale','03':'relay'}[s.mission]);
}
const unlocked=s=>Object.keys(interiors).filter(k=>access(s,k)).sort((a,b)=>interiors[a].order-interiors[b].order);
const common=['connect','rest','report'];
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
 const card=interiors[v],inside=e.spot!=null;
 if(inside){
  if(!card||a!=='eye'||!Number.isInteger(e.spot)||!card.spots[e.spot])return fail('Tego miejsca nie ma na karcie.');
  if(!access(s,v))return fail('Drzwi są zamknięte.','Brak dostępu');
 }
 const candidates=st.steps.filter(x=>x.t===v&&power(s,x.a)===a&&(inside?x.card===e.spot:x.card==null));
 if(inside&&!candidates.length){
  const [x,y,n]=card.spots[e.spot],key='W'+v+'-'+e.spot;
  const notes=[
 ['W worku zostały same zwroty. Na żadnej z kopert nie ma znaku złotolista.','Przegródka Hilarego jest pusta. Z sąsiedniej wystaje wezwanie do zapłaty.','Do drewna przywarła kropla czerwonego laku.'],
 ['Na etykietach widać same nazwy trucizn. Aptekarka trzyma je daleko od leków.','Suszone liście kruszą się w palcach. Na sznurkach wiszą przepisy na kaszel.','Na desce została odrobina startej kory. Pachnie cynamonem.'],
 ['W butelkach są próbki oleju do konserwacji odważników.','Z bliska widać, że szalki pokrywa kurz. Iwo zwykle ważył towar na placu.','Z oprawy wysunęła się lniana nić.'],
 ['Na drabinie wiszą kapcie archiwisty. Zdejmuje je przed wspinaczką.','Każda półka ma swój rok. Najstarsze tomy przewiązano tasiemką.','Ktoś rozlał tu atrament.'],
 ['W drabinę wciśnięto kartkę z nazwiskiem czytelnika, który wciąż zalega ze zwrotem atlasu.','Na grzbietach ksiąg osiadł pył. Z tej części zbiorów od dawna nikt nie korzystał.','W szczelinie między deskami tkwi stalówka.'],
 ['Na parapecie dziecko wyrysowało palcem siedem kresek.','Pościel wciąż jest ciepła.','Za parawanem stoi miska chłodnej wody. Na dnie widać mleczny osad.']
  ];
  const text=card.traces?.[e.spot]||card.people?.[e.spot-3]||notes[Number(card.code.slice(1))-1]?.[e.spot]||[card.hint,'Pył podnosi się na chwilę. Pod nim nie ma śladu zaklęcia.','W tym miejscu nie zachowało się żadne wspomnienie.'][(e.spot+card.order)%3];
  const title=card.name+' · '+n;
  if(s.seen[key])return {state,result:{ok:true,cached:true,title,text,target:v,spot:e.spot,action:a}};
  s.seen[key]=true;const out=finish(title,text,v);out.result.spot=e.spot;return out;
 }
 if(card&&a==='eye'&&!inside&&!candidates.length&&!['01','62'].includes(v)){
  return {state,result:{ok:true,target:v,action:a,title:card.name,text:access(s,v)?'Masz dostęp do tego miejsca. Karta '+card.name+'.':'Drzwi są zamknięte. Na zewnątrz nie widać niczego niezwykłego.'}};
 }
 const x=candidates.find(x=>ready(s,x));
 if(!x){
  const old=candidates.findLast(x=>s.evidence.includes(x.id));
  if(old)return {state,result:{ok:true,cached:true,title:old.q,text:old.text,clues:[],step:old.id,action:a,target:v,animation:old.a,spot:e.spot}};
  const place=root.ARData.places[v];
  const veiled={
   '01':{'03':['coat','Rozpostarty płaszcz zasłania to, co człowiek trzyma w dłoni. Jeszcze przed chwilą musiał stać bokiem do rynku.']},
   '02':{'102':['guilt','Zaciśnięta pięść znika pod płaszczem. Ktoś próbuje zapomnieć o tym, czego już nie ma na palcu.']},
   '03':{'57':['confession','Spod kaptura wystaje warkocz. Palce bezwiednie wystukują krótki rytm na drzewcu laski.'],'59':['master','Rondo kapelusza zasłania twarz. Starzec bezgłośnie powtarza to samo zdanie.']}
  }[s.mission]?.[v];
  if(a==='eye'&&!inside&&veiled){
   const [id,observation]=veiled,known=s.evidence.includes(id);
   const text=known?st.steps.find(t=>t.id===id).text:observation;
   return {state,result:{ok:true,cached:true,title:place[0],text,target:v,action:a,clues:[]}};
  }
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
  if(a==='eye'&&echoes[v]&&!candidates.length){
   if(s.seen[v])return {state,result:{ok:true,cached:true,title:place[0],text:echoes[v],clues:[],action:a,target:v}};
   s.seen[v]=true;const z=finish(place[0]+' · Echo miasta',echoes[v],v,'memory');return z;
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
 const granted=st.steps.find(t=>t.card!=null&&t.t!==x.t&&t.need.includes(x.id));
 const extra=granted?'\n\nKarta '+interiors[granted.t].name:
 (x.id==={'01':'pair','02':'scale','03':'relay'}[s.mission]?'\n\nStraż wystawiła Gildii przepustkę do miejskich budynków. Możesz teraz badać także pozostałe wnętrza miejskie.':'');
 const message=next&&c!==x.chapter&&next[4]?'\n\n'+next[4]:'';
 if(s.mission==='01'&&x.id==='seed')s.items.push('goldseed');
 if(s.mission==='01'&&x.id==='delivery')s.items=s.items.filter(i=>i!=='goldseed');
 const done=finish(x.q,x.text+extra+message,root.ARData.places[v]?v:'',x.id==='sealed'?'seal':x.a==='use'&&s.mission==='02'?'reveal':({past:'memory',thread:'bond',use:'reveal'})[x.a]||'reveal');
 done.result.nextChapter=!!next&&c!==x.chapter;
 done.result.step=x.id;done.result.mission=s.mission;
 done.result.spot=e.spot;
 if(x.a==='connect')done.result.pair=x.t.split('+');
 if(x.a==='workshop')done.result.samples=e.items;
 if(x.a==='brew')done.result.brew=v;
 if(x.a==='timeline')done.result.sequence=st.order;
 if(x.id==='delivery')done.result.nextChapter=true;return done;
}
root.Case={interiors,access,unlocked,chapter,deck,powers,summary,title,sealReady,initial,skills,roles,can,owner,tracks,apply,story,power,available,fields,hint};
if(typeof module!=='undefined')module.exports=root.Case;
})(globalThis);

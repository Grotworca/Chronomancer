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
 return story(s).steps.find(x=>!s.evidence.includes(x.id))?.chapter??8;
}
function deck(s,p){
 if(s.mission==='01'){
  const c=chapter(s);
  return ['eye',...['spirit','past','thread','matter'].filter(a=>roles[s.count][p][1].includes(skill[a])&&c>=({spirit:1,past:2,thread:4,matter:6})[a]),...(c>=3&&s.evidence.includes('sunSketch')?['spark']:[])];
 }

 return ['eye',...unique(s.count,p),...(s.evidence.includes('sunSketch')&&!s.evidence.includes('secret')?['spark']:[])];
}
function summary(n,p,mission){
 if(mission==='01'&&n>1)return 'W toku nauki · '+[...new Set(roles[n][p][1].filter(k=>['time','truth','identify','bond','draw','workshop','use','timeline'].includes(k)).map(k=>skills[k]))].join(' · ');

 return n===1?'Wszystkie czary i narzędzia':[powers[byCount[n][p]][0],...roles[n][p][1].filter(k=>['timeline','workshop','draw','use'].includes(k)).map(k=>skills[k])].join(' · ');
}
const can=(s,p,a)=>(s.mission!=='01'||chapter(s)>=({draw:3,connect:3,timeline:4,workshop:6,brew:6,use:6,learnRune:7,report:8}[a]??0))&&!!roles[s.count]?.[p]&&(common.includes(a)||roles[s.count][p][1].includes(a)||deck(s,p).includes(a));
const owner=(s,a)=>roles[s.count].findIndex((_,p)=>can(s,p,a));
const story=s=>root.Stories[s.mission], initial=(count,mission='01')=>({...G.initial(),mission,tutorial:{stage:11},count,pools:Array(count).fill(8),votes:{},rev:0});
const skill={past:'time',matter:'identify',spirit:'truth',thread:'bond'};
const power=(s,a)=>s.mission!=='01'&&skill[a]&&s.count>1?byCount[s.count][owner(s,skill[a])]:a;
const ready=(s,x)=>!s.evidence.includes(x.id)&&x.need.every(k=>s.evidence.includes(k));
const available=(s,a)=>story(s).steps.some(x=>x.a===a&&ready(s,x));
const sealReady=s=>s.evidence.includes('learned')&&!s.evidence.includes('sealed');
const title=(s,a)=>powers[a]?.[0]||({connect:'Połącz tropy',learnRune:'Księga run',draw:'Rysuj znak',use:'Użyj mikstury',brew:'Warzenie',workshop:'Stół badawczy'})[a]||skills[a]||a;
const look={"01": "tarcza wieży na lewo od ratusza", "02": "hełm i halabarda pod wieżą zegara", "03": "na lewo od Oda, wskazuje w prawo", "06": "na prawo od błazna, torba i paczka przy piersi", "04": "dzwonnica na prawo od ratusza", "47": "wysoki obelisk po lewej stronie bramy", "20": "mniejszy kamień po prawej stronie bramy", "16": "pod dzwonnicą, na prawo od radnej", "11": "na podstawce między apteką a archiwum", "10": "roślina przy szklarni", "08": "studnia obok kramu", "50": "broda i uniesione dłonie, przed gabinetem", "57": "kaptur i kryształ w dłoni", "59": "szata w gwiazdy i długa laska", "98": "futrzany kołnierz i mała waga przed Domem Miar", "111": "chusta na głowie, wiosło przy targu rybnym", "102": "szeroki pas, rękawice i uniesiona ręka", "148": "lusterko w dłoni, na lewo od sadzawki", "149": "owalne lustro na stojaku pod sadzawką", "175": "siedzi na stołku przed lecznicą", "191": "mały zbiornik nad Bramą Snów", "192": "pęknięcie po lewej stronie Bramy Snów", "76": "na południe od laboratorium", "115": "księga pod komorą celną", "69": "studnia w prawym górnym rogu dzielnicy", "64": "otwarta księga poniżej biblioteki"};
const hint=x=>{
 const v=root.ARData.places[x.t];
 if(v)return v[2]+' · '+v[0]+(look[x.t]?' · '+look[x.t]:'');
 if(x.a==='connect')return x.t.split('+').map(k=>root.ARData.places[k][0]).join(' + ');
 if(x.a==='workshop')return x.t.split(',').map(k=>G.itemNames[k]).join(' + ');
 if(x.a==='brew')return x.t==='antidote'?'A01 · rosa + ziele + esencja · niska, w prawo, 2':'A02 · rosa + pryzmat · wysoka, w lewo, 1';
 if(x.a==='timeline')return 'Porównaj godziny w Kronice.';
 if(x.a==='draw')return G.drawingPatterns[x.t].description;
 return x.a==='learnRune'?'R01 · ᚾ ᛟ ᛞ':x.t;
};
function tracks(s){
 const all=story(s).steps;
 return [...new Set(all.map(x=>x.group))].map(name=>{
  const list=all.filter(x=>x.group===name);
  return {name,total:list.length,left:list.filter(x=>!s.evidence.includes(x.id)).length,todo:list.filter(x=>ready(s,x)).map(x=>[false,power(s,x.a),x.q,title(s,x.a)+' · '+hint(x)])};
 });
}
const norm=v=>String(v).trim().padStart(2,'0');
const fields=['origin','bell','culprit','maker'];
function apply(state,p,a,t='',e={}){
 const fail=(text,title='Brak nowego tropu')=>({state,result:{ok:false,title,text,clues:[]}});
 if(state.ending||!Number.isInteger(p)||!can(state,p,a))return fail('Sprawdź role w Aktach.');
 const s=JSON.parse(JSON.stringify(state)),st=story(s);
 const finish=(title,text,target='',animation)=>{
  s.rev++;s.turn++;s.mana=s.pools[0];s.history.unshift({title,text,target,player:p});
  return {state:s,result:{ok:true,title,text,clues:[],animation}};
 };
 if(a==='rest'){
  if(!e.ritualWon||s.pools[p]>=8)return fail('Maksymalnie 8 many.');
  s.pools[p]=Math.min(8,s.pools[p]+5);s.rests++;return finish('Odnowa',s.pools[p]+' / 8');
 }
 if(a==='report'){
  const arr=fields.map(k=>norm(e.answers?.[k]));
  if(s.evidence.length!==st.steps.length||arr.some(v=>!root.ARData.places[v]))return fail('Zamknij wątki i wskaż cztery obiekty na mapie.');
  s.votes[p]=arr.join(' · ');
  if(Object.keys(s.votes).length<s.count)return finish('Głos zapisany','Pozostali gracze muszą złożyć raport.');
  if(new Set(Object.values(s.votes)).size>1)return finish('Różne odpowiedzi','Porównajcie raporty i poprawcie głosy.');
  if(arr.join()!=st.answers.join()){s.votes={};return finish('Rada odrzuca raport','Sprawdźcie ponownie odpowiedzi w Kronice.');}
  s.ending=st.ending;s.report=arr;return finish('Sprawa rozwiązana',s.ending);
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
  if(old)return {state,result:{ok:true,cached:true,title:old.q,text:old.text,clues:[]}};
  const place=root.ARData.places[v];
  const echoes={
   '01':'Wskazówki zamarły, lecz pod szklaną tarczą słychać cichy stuk.',
   '22':'Piłki błazna wiszą nad rynkiem. W każdej widzisz swoje odbicie, o ułamek sekundy starsze od poprzedniego.',
   '42':'Pod deskami mostu zastygła fala. W jej grzbiecie widzisz odbicie zegara z rynku.',
   '62':'Półksiężyc na Wieży Snu drży pod dotykiem magii. W ciszy słychać szelest piór.',
   '89':'Zdejmujesz z fontanny kroplę wody. Gdy puszczasz ją wolno, wraca dokładnie na swoje miejsce.',
   '94':'W łuku widać trzy mosty Wroniego Brodu. W wodzie odbija się jeszcze czwarty.',
   '103':'W latarni zamiast płomienia śpi ognik. Pod twoją dłonią na chwilę otwiera oko.',
   '131':'Na belkach śluzy wyryto fazy księżyca. Woda w kanale przypomina szkło.',
   '143':'Kotwica tkwi w cieniu pomostu. To nią magowie cumują statki, które potrafią żeglować przez sny.',
   '172':'Nad ulem zawisł rój. Między skrzydłami jednej z pszczół dostrzegasz pojedyncze ziarno złotego czasu.',
   '176':'Cień wskazówki obraca się za twoją dłonią. W tej chwili tylko ty rzucasz ruchomy cień.',
   '190':'Spod obelisku dochodzi cichy szelest. To sny mieszkańców, uwięzione w jednej chwili.'
  };
  if(a==='eye'&&echoes[v]&&!candidates.length){
   if(s.seen[v])return {state,result:{ok:true,cached:true,title:place[0],text:echoes[v],clues:[]}};
   s.seen[v]=true;return finish(place[0]+' · Echo miasta',echoes[v],v,'memory');
  }
  return fail(candidates.length?'Najpierw zbierz brakujące tropy. Sprawdź Akta.':place?'Ten wybór nie ujawnia nic nowego.': 'Sprawdź układ lub kolejność w Aktach.',place?place[0]:'Spróbuj ponownie');
 }
 if(a==='draw'&&!G.validDrawing(v,e.edges))return fail('Porównaj wszystkie linie ze wzorem.');
 if(a==='learnRune'&&e.sequence?.join()!==G.runeSpells.seal.sequence.join())return fail('Sprawdź kolejność na karcie R01.');
 if(a==='workshop'&&!e.items.every(i=>s.items.includes(i)))return fail('Brakuje składnika.');
 if(a==='brew'){
  const r=G.recipes[v];
  if(e.items?.join()!==r.physical.join()||(e.virtual||[]).join()!==r.virtual.join()||r.temp!==e.temp||r.stir!==e.stir||r.power!==e.power||![...r.physical,...r.virtual].every(i=>s.items.includes(i)))return fail('Sprawdź składniki, temperaturę, kierunek i moc według karty.');
  s.items=s.items.filter(i=>!r.consume.includes(i));s.items.push(v);
 }
 if(a==='use'){
  if(!s.items.includes(e.item)||e.item!==(s.mission==='02'?'elixir':'antidote'))return fail('Wybierz właściwą miksturę.');
  s.items=s.items.filter(i=>i!==e.item);
 }
 if(a==='learnRune')s.runes=['seal'];
 if(a==='timeline')s.timeline=e.order.slice();
 if(['empty','water','herbs','crystal','essence'].includes(x.id))s.items.push(x.id);
 const cost=x.id==='sealed'?2:skill[x.a]?1:0;
 if(s.pools[p]<cost)return fail('Ukończ rytuał +5.','Brak many');
 s.pools[p]-=cost;s.evidence.push(x.id);
 const c=chapter(s),next=st.chapters?.[c];
 const message=next&&c!==x.chapter?'\n\n'+(c===5?'Zlecenie Gildii':'Gildia udostępnia: '+next[1])+'. '+next[2]:'';
 const done=finish(x.q,x.text+message,root.ARData.places[v]?v:'',x.id==='sealed'?'seal':x.id==='stop'?'shadow':x.a==='use'&&s.mission==='02'?'reveal':({past:'memory',thread:'bond',use:'restore'})[x.a]||'reveal');
 done.result.nextChapter=!!message;return done;
}
root.Case={chapter,deck,powers,summary,title,sealReady,initial,skills,roles,can,owner,tracks,apply,story,power,available,fields,hint};
if(typeof module!=='undefined')module.exports=root.Case;
})(globalThis);

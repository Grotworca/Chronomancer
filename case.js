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
const common=['inspect','vision','take','connect','rest','report','arEcho'];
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
function deck(s,p){
 return ['eye',...unique(s.count,p),...(s.evidence.includes('sunSketch')&&!s.evidence.includes('secret')?['spark']:[])];
}
function summary(n,p){
 return n===1?'Wszystkie czary i narzędzia':[powers[byCount[n][p]][0],...roles[n][p][1].filter(k=>['timeline','workshop','draw','use'].includes(k)).map(k=>skills[k])].join(' · ');
}
const can=(s,p,a)=>!!roles[s.count]?.[p]&&(common.includes(a)||roles[s.count][p][1].includes(a)||deck(s,p).includes(a));
const owner=(s,a)=>roles[s.count].findIndex((_,p)=>can(s,p,a));
function title(s,a){
 if(['inspect','take','vision'].includes(a))return powers.eye[0];
 if(a==='arEcho')return powers.spark[0];
 if(['time','echo','truth','identify','bond','decode','rune'].includes(a)){
  
  return a==='rune'?powers.thread[0]:skills[a];
 }
 return skills[a]||'Połączenia';
}
function sealReady(s){
 const t=tracks(s);
 return !s.flags.portalSealed&&t.slice(0,5).every(x=>!x.left)&&!t[5].todo.some(x=>['time','echo','identify'].includes(x[1]));
}
function resolve(s,a,t){
 const has=k=>s.evidence.includes(k);
 if(a==='eye')return ['01','09','17'].includes(t)?'vision':'inspect';
 if(a==='spark')return 'arEcho';
 if(a==='weave')a=['13','20'].includes(t)||t==='04'&&(!has('bellBond')||!s.timeline.length||!has('glassLink'))?'thread':'past';
 if(a==='memory')a=['02','07','19'].includes(t)?'spirit':'past';
 if(a==='pulse')a=['02','07','19'].includes(t)?'spirit':'matter';
 if(a==='thread')return t==='20'?'decode':t==='13'&&sealReady(s)?'rune':'bond';
 if(a==='spirit')return t==='07'?'echo':'truth';
 return a==='matter'?'identify':a==='past'?'time':a;
}
const initial=count=>({...G.initial(),tutorial:{stage:11},count,pools:Array(count).fill(8),votes:{},rev:0});
const extraClues={
 anchor:['Cisza między uderzeniami','W krótkiej przerwie po dwunastym uderzeniu można zatrzymać drgania dzwonu.'],
 voice:['Hasło straży','Strażnik szepcze „Świt”. Na dźwięk tego słowa nić puszcza jego nadgarstek.'],
 stone:['Próg z czarnego szkła','Pod warstwą zaprawy tkwi zwierciadło. Pryzmat wskazuje bezpieczne miejsce na pieczęć.']
};
Object.assign(G.clues,extraClues);
G.clues.control[1]='Drugi strażnik ma cień. Klątwę rzucono na jedną osobę.';
G.clues.recoveryTruth[1]='Cień ponownie wiąże strażnika ze światem żywych.';
G.clues.sealCheck[1]='Pieczęć odcięła przepływ cieni.';
const checks={anchor:['time','04'],voice:['echo','02'],stone:['identify','13']};
function tracks(s){
 const h=k=>s.evidence.includes(k),f=s.flags,seen=k=>!!s.seen[k],all=(...keys)=>keys.every(h);
 const T=[];
 function branch(name,steps){
  const todo=steps.filter(x=>!x[0]).map(([ok,a,q,hint])=>{
   const label=title(s,a);
   if(['time','truth','vision','inspect','echo','bond','identify','decode','take','rune'].includes(a)){
    const targets=hint.match(/\d{2}/g)||[];
    if(a==='time'&&targets.length>1)hint=label+' · 04';
    else if(a==='identify'&&targets.length>1)hint=label+' · 13';
    else hint=label+' · '+targets.join(' lub ');
   }
   if(a==='arEcho')hint='Wyczuwanie magii · na lewo od 13';
   return [ok,a,q,hint];
  });
  T.push({name,total:steps.length,left:todo.length,todo})
 }
 branch('Strażnik bez cienia',[
 [seen('inspect:02'),'inspect','Co widać u stóp ofiary?','Oględziny 02'],
 [h('witnesses'),'inspect','Co zauważyli przechodnie?','Oględziny 03'],
 [h('origin'),'truth','Sprawdź, co więzi strażnika.','Prawda 02'],
 [h('control'),'truth','Porównaj klątwę z innym wartownikiem.','Prawda 19'],
 [h('maker'),'echo','Kto przekazał przesyłkę? Posłuchaj handlarki.','Echo głosu 07'],
 [h('chapelTrace'),'inspect','Zbadaj próg opuszczonej kaplicy.','Oględziny 24'],
 [h('chapelLink'),'connect','Porównaj zeznanie z miejscem pochodzenia paczki.','07+24']]);
 branch('Droga kuriera',[
 [h('timeline06'),'time','Sprawdź, z czym kurier wszedł do miasta.','Cofnięcie czasu 06'],
 [h('timeline21'),'time','Kiedy zmieniła się zawartość torby?','Cofnięcie czasu 21'],
 [h('timeline15'),'time','Co zrobił kurier przy wieży?','Cofnięcie czasu 15'],
 [h('gateEcho'),'time','Odtwórz czynności strażniczki.','Cofnięcie czasu 14'],
 [h('chestEcho'),'time','Co zapisano w skrzyni celnej?','Cofnięcie czasu 18'],


 [s.timeline.length,'timeline','Ustaw trzy echa i moment utraty cienia.','Oś czasu · 06, 21, 15, 02'],
]);
 branch('Szkło i lekarstwo',[
 [h('bell'),'identify','Co nadało dźwiękowi moc?','Identyfikacja 04'],
 [s.taken.includes('16'),'identify','Jakie właściwości ma rozbite szkło?','Identyfikacja 16'],
 [s.taken.includes('11'),'identify','Znajdź bezpieczne narzędzie optyczne.','Identyfikacja 11'],

 [h('sample'),'workshop','Wyodrębnij esencję ze szkła.','Stół - odłamek nad pryzmatem'],
 [h('glassLink'),'connect','Skąd przyszedł impuls zapisany w szkle?','04+16'],
 [h('recipe'),'vision','Szukaj receptury w zapiskach alchemiczki lub archiwum.','Wizja 09 lub 17'],
 [h('pureWater')||s.items.includes('water'),'take','Zdobądź rosę po odkryciu receptury.','Weź 08 lub 12'],
 [s.taken.includes('10'),'take','Zbierz księżycowe ziele.','Weź 10'],
 [h('pureWater'),'workshop','Sprawdź czystość rosy.','Stół - rosa nad pryzmatem'],
 [h('herbTest'),'workshop','Zbadaj liście.','Stół - ziele nad pryzmatem'],
 [s.items.includes('antidote')||f.restored,'brew','Uwarz Nalewkę świtu według karty A01.','Butla - rosa, ziele, esencja, niska, prawo, II']]);
 branch('Odwrócone słońce',[
 [h('diary'),'vision','Poszukaj ukrytych zapisków zegarmistrza.','Wizja 01'],
 [h('sunSketch'),'draw','Skopiuj znak z dziennika.','Rysuj znak - odwrócone słońce'],
 [h('secret'),'arEcho','Ze szkicem szukaj śladu przy murach.','Szukaj ech tuż na lewo od 13'],
 [h('bellBond'),'bond','Dokąd biegnie nić z dzwonu?','Więź 04'],
 [h('portal'),'bond','Po znalezieniu echa zbadaj drugi koniec nici.','Więź 13'],
 [h('portalLink'),'connect','Połącz oba końce obwodu.','04+13'],
 [h('runes'),'decode','Odczytaj kamień ochronny.','Odczyt 20'],
 [h('sealSketch'),'draw','Przerysuj wzór z kamienia.','Rysuj znak - znak zamknięcia'],
 [s.runes.length,'learnRune','Odtwórz formułę z karty R01.','Księga run · ᚾ ᛟ ᛞ']]);
 branch('Powrót cienia',[
 [f.restored,'use','Po diagnozie podaj strażnikowi nalewkę.','Żeton A01 obok 02'],

 [h('recoveryTruth')&&h('voice'),'truth','Usłysz szept ocalonego strażnika.','Prawda 02 ponownie']]);
 branch('Ostatni rytuał',[
 [h('anchor'),'time','Po rekonstrukcji sprawdź, kiedy uciszyć dzwon.','Po chronologii i 04+16 cofnij czas na 04'],

 [h('stone'),'identify','Zbadaj materiał progu przejścia.','Po 04+13 użyj Identyfikacji na 13'],
 [f.portalSealed&&h('sealCheck'),'rune','Gdy wszystkie tropy są potwierdzone, zamknij przejście.','Pieczęć zmierzchu na 13'],

]);
 return T;
}
function apply(state,p,a,t='',e={}){
 const fail=text=>({state,result:{ok:false,title:'Sprawdź trop',text,clues:[]}});
 if(!can(state,p,a)||state.ending)return fail('Ta czynność nie należy do Twojej roli lub sprawa jest zamknięta.');
 t=String(t).padStart(2,'0');
 const spell=deck(state,p).includes(a)?a:null;
 a=resolve(state,a,t);
 if(!can(state,p,a))return fail('To zadanie innej roli.');
 if(spell&&a==='rune')e={sequence:G.runeSpells.seal.sequence};
 const s=JSON.parse(JSON.stringify(state)),h=k=>s.evidence.includes(k),f=s.flags;
 s.mana=s.pools[p]; t=String(t).padStart(2,'0');
 if(a==='inspect'&&['08','10','12'].includes(t)&&h('recipe')&&!s.taken.includes(t)&&!s.items.includes(t==='10'?'herbs':'water'))a='take';
 if(a==='brew'&&e.recipe==='elixir'&&!s.items.includes('antidote')&&!f.restored)return fail('Zachowaj pierwszą porcję rosy na lekarstwo. Najpierw przygotuj A01.');
 if(a==='take'&&((['11','16'].includes(t)&&!s.seen['identify:'+t])||(['08','10','12'].includes(t)&&!h('recipe'))))return fail('Najpierw zidentyfikuj przedmiot lub odkryj recepturę na nalewkę.');
 if(a==='use'&&e.item==='antidote'&&(!s.seen['inspect:02']||!h('origin')||!h('control')))return fail('Zastosuj Rozpoznanie na ofierze i porównaj obu strażników czarem klasowym.');
 if(a==='arEcho'&&!h('sunSketch'))return fail('Najpierw skopiuj znak z dziennika.');
 if(a==='bond'&&t==='13'&&!h('secret'))return fail('Użyj Wyczuwania magii pod murami.');
 const tasks=tracks(s);
 if(a==='rune'&&!f.portalSealed){
  // The final three steps are the seal, its verification and the victim link.
  const missing=tasks.slice(0,5).flatMap(x=>x.todo)[0]||tasks[5].todo.find(x=>['time','echo','identify'].includes(x[1]));
  if(missing)return fail('Brakuje przygotowania. '+missing[2]);
 }
 if(a==='report'&&tasks.some(x=>x.left))return fail('Dokończ wszystkie wątki w Aktach.');
 const clue=Object.keys(checks).find(k=>checks[k][0]===a&&checks[k][1]===t);
 if(clue==='anchor'&&(!s.timeline.length||!h('glassLink')))return fail('Ułóż chronologię i powiąż szkło ze źródłem impulsu.');
 if(clue==='voice'&&(!h('recovery')||!h('recoveryTruth')))return fail('Potwierdź powrót cienia oględzinami i Prawdą.');
 if(clue==='stone'&&!h('portalLink'))return fail('Najpierw ustal oba końce obwodu.');
 let out;
 if(clue){
  if(h(clue))return {state,result:{ok:true,cached:true,title:G.clues[clue][0],text:G.clues[clue][1],clues:[]}};
  const cost=1;if(s.mana<cost)return fail('Za mało many. Ukończ rytuał odnowy.');
  s.mana-=cost;s.evidence.push(clue);s.turn++;
  const [title,text]=G.clues[clue];s.history.unshift({turn:s.turn,action:a,target:t,title,text});
  out={state:s,result:{ok:true,title,text,clues:[clue]}};
 }else if(a==='report'){
  const answers=['origin','bell','culprit','maker'].map(k=>String(e.answers?.[k]||''));
  if(!answers.every(x=>/^\d\d$/.test(x)))return fail('Podaj cztery numery.');
  s.votes[p]=answers.join(' · ');
  const agree=Object.keys(s.votes).length===s.count&&new Set(Object.values(s.votes)).size===1;
  if(agree)out=G.execute(s,a,t,e);
  if(!agree||!out.result.ok){
   const text=agree?'Rada odrzuciła raport. Sprawdźcie dowody i zgłoście nowe odpowiedzi.':'Zapisano odpowiedź. Po zebraniu głosów porównajcie hipotezy w Raporcie. Każdy może poprawić swój wybór.';
   if(agree)s.votes={};
   out={state:s,result:{ok:true,title:agree?'Raport niespójny':'Głos oddany',text,clues:[]}};
  }
 }else {
  // All class powers cost one point. Scouting and collecting are free.
  const fee=spell?(spell==='eye'||spell==='spark'?0:a==='rune'?2:1):null;
  const before=s.mana;
  if(fee!==null&&fee<2)s.mana+=2;
  out=G.execute(s,a,t,e);
  if(fee!==null&&out.result.ok&&!out.result.cached){
   if(before<fee)return fail('Odnów manę przyciskiem +5.');
   out.state.mana=before-fee;
  }
 }
 if(spell&&out.result.ok){
  // Apply consequences in one transaction, including recovery of older saves.
  let z=out.result.cached?JSON.parse(JSON.stringify(state)):out.state;
  const has=k=>z.evidence.includes(k);
  function add(k){if(!has(k)){z.evidence.push(k);out.result.clues.push(k)}}
  if(a==='identify'&&['11','16'].includes(t)&&!z.taken.includes(t)){
   z.taken.push(t);const item=t==='16'?'empty':'crystal';
   if(!z.items.includes(item))z.items.push(item);
   out.result.text+=' Weź żeton: '+G.itemNames[item]+'.';
   out.result.cached=false;out.state=z;
  }
  if(a==='truth'&&t==='02'&&z.flags.restored&&!has('voice')){
   add('recovery');add('voice');out.result.text='Cień wraca. Strażnik szepcze „Świt”. Nić puszcza jego nadgarstek.';
   out.result.cached=false;out.state=z;
  }
  if(a==='rune'&&z.flags.portalSealed){add('sealCheck');out.result.text='Pieczęć zamyka szczelinę. Przepływ cieni ustał.'}
  if(a==='bond'&&t==='13'&&z.flags.portalSealed)add('sealCheck');
  if(a==='identify'&&t==='13'&&has('stone'))out.result.text='Pod zaprawą tkwi lustro. To bezpieczne miejsce na pieczęć.';
  if(a==='truth'&&t==='02'&&!z.flags.restored)out.result.text='Czarna nić urywa się u stóp strażnika. Ktoś oderwał cień, który trzyma go przy życiu.';
  
 }
 if(out.result.ok&&!out.result.cached){
  if(a==='learnRune')out.result.text='Formuła zapamiętana. Po przygotowaniu rytuału użyj czaru klasy przy szczelinie.';
  if(a==='workshop'&&out.result.title==='Ekstrakcja')out.result.text='Esencja cienia trafia do Torby. Odłóż oba żetony na półkę.';
  if(a==='vision'&&t==='01')out.result.text='W dzienniku zegarmistrza widnieje odwrócone słońce. Ktoś podszył się pod Radę i kazał kurierowi dostarczyć lustro do wieży.';
  const z=out.state;
  for(const k of ['14+18','06+21','01+15','02+13']){
   const c=G.connections[k];
   if(!z.evidence.includes(c.clue)&&c.need.every(x=>z.evidence.includes(x))){
    z.evidence.push(c.clue);(out.result.clues??=[]).push(c.clue)
   }
  }
  if(z.turn>state.turn)z.history[0].text=out.result.text;
 }
 if(!out.result.ok||out.result.cached)return {state,result:out.result};
 const next=out.state;next.pools[p]=next.mana;next.mana=next.pools[0];next.rev++;
 if(next.turn>state.turn)next.history[0].player=p;
 return out;
}
root.Case={deck,powers,summary,title,sealReady,initial,skills,roles,can,owner,tracks,apply};
if(typeof module!=='undefined')module.exports=root.Case;
})(globalThis);

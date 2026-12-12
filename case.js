(function(root){
'use strict';
const G=root.Game;
const skills={time:'Cofnięcie czasu',timeline:'Chronologia',vision:'Wizja',truth:'Prawda',echo:'Echo głosu',identify:'Identyfikacja',workshop:'Stół',brew:'Butla',use:'Przedmioty',bond:'Więź',arEcho:'Szukanie ech',decode:'Odczyt',draw:'Znaki',learnRune:'Księga run',rune:'Pieczęć'};
const roles={
1:[['Mag śledczy',Object.keys(skills)]],
2:[['Strażnik czasu','time timeline vision bond arEcho decode draw learnRune rune'],['Medyk polowy','truth echo identify workshop brew use']],
3:[['Kronikarz','time timeline echo arEcho'],['Alchemik','identify workshop brew use truth'],['Runista','vision bond decode draw learnRune rune']],
4:[['Chronomanta','time timeline arEcho'],['Alchemik','identify workshop brew'],['Medium','truth echo vision use'],['Runista','bond decode draw learnRune rune']]};
for(const list of Object.values(roles))for(const r of list)if(typeof r[1]==='string')r[1]=r[1].split(' ');
const common=['inspect','take','connect','rest','report'];
const can=(s,p,a)=>!!roles[s.count]?.[p]&&(common.includes(a)||roles[s.count][p][1].includes(a));
const owner=(s,a)=>roles[s.count].findIndex((_,p)=>can(s,p,a));
const initial=count=>({...G.initial(),tutorial:{stage:11},count,pools:Array(count).fill(8),votes:{},rev:0});
const extraClues={
 anchor:['Cisza między uderzeniami','W krótkiej przerwie po dwunastym uderzeniu można zatrzymać drgania dzwonu.'],
 voice:['Hasło straży','Strażnik szepcze „Świt”. Na dźwięk tego słowa nić puszcza jego nadgarstek.'],
 stone:['Próg z czarnego szkła','Pod warstwą zaprawy tkwi zwierciadło. Pryzmat wskazuje bezpieczne miejsce na pieczęć.']
};
Object.assign(G.clues,extraClues);
const checks={anchor:['time','04'],voice:['echo','02'],stone:['identify','13']};
function tracks(s){
 const h=k=>s.evidence.includes(k),f=s.flags,seen=k=>!!s.seen[k],all=(...keys)=>keys.every(h);
 const T=[];
 function branch(name,steps){let todo=steps.filter(x=>!x[0]);T.push({name,total:steps.length,left:todo.length,todo})}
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
 [h('gateLink'),'connect','Kto otwierał skrzynię celną?','14+18'],
 [h('courierLink'),'connect','Potwierdź tożsamość kuriera przed i po odbiorze.','06+21'],
 [s.timeline.length,'timeline','Ustaw trzy echa i moment utraty cienia.','Czas - 06, 21, 15, 02'],
 [h('orderLink'),'connect','Porównaj rozkaz z czynem kuriera.','01+15']]);
 branch('Szkło i lekarstwo',[
 [h('bell'),'identify','Co nadało dźwiękowi moc?','Identyfikacja 04'],
 [seen('identify:16'),'identify','Jakie właściwości ma rozbite szkło?','Identyfikacja 16'],
 [h('prism'),'identify','Znajdź bezpieczne narzędzie optyczne.','Identyfikacja 11'],
 [s.taken.includes('16')&&s.taken.includes('11'),'take','Zbierz rozpoznane szkło i narzędzie.','Weź 16 i 11'],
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
 [s.runes.length,'learnRune','Odtwórz formułę z karty R01.','Księgi - ᚾ ᛟ ᛞ']]);
 branch('Powrót cienia',[
 [f.restored,'use','Po diagnozie podaj strażnikowi nalewkę.','Żeton A01 obok 02'],
 [h('recovery'),'inspect','Zbadaj strażnika po leczeniu.','Oględziny 02 ponownie'],
 [h('recoveryTruth'),'truth','Potwierdź ustąpienie klątwy.','Prawda 02 ponownie']]);
 branch('Ostatni rytuał',[
 [h('anchor'),'time','Po rekonstrukcji sprawdź, kiedy uciszyć dzwon.','Po chronologii i 04+16 cofnij czas na 04'],
 [h('voice'),'echo','Odtwórz szept uleczonego wartownika.','Po obu kontrolach użyj Echa głosu na 02'],
 [h('stone'),'identify','Zbadaj materiał progu przejścia.','Po 04+13 użyj Identyfikacji na 13'],
 [f.portalSealed,'rune','Gdy wszystkie tropy są potwierdzone, zamknij przejście.','Pieczęć zmierzchu na 13'],
 [h('sealCheck'),'bond','Sprawdź przepływ po zamknięciu.','Więź 13 ponownie'],
 [h('victimLink'),'connect','Powiąż ofiarę z odbiornikiem energii.','02+13']]);
 return T;
}
function apply(state,p,a,t='',e={}){
 const fail=text=>({state,result:{ok:false,title:'Sprawdź trop',text,clues:[]}});
 if(!can(state,p,a)||state.ending)return fail('Ta czynność nie należy do Twojej roli lub sprawa jest zamknięta.');
 const s=JSON.parse(JSON.stringify(state)),h=k=>s.evidence.includes(k),f=s.flags;
 s.mana=s.pools[p]; t=String(t).padStart(2,'0');
 if(a==='brew'&&e.recipe==='elixir'&&!s.items.includes('antidote')&&!f.restored)return fail('Zachowaj pierwszą porcję rosy na lekarstwo. Najpierw przygotuj A01.');
 if(a==='take'&&((['11','16'].includes(t)&&!s.seen['identify:'+t])||(['08','10','12'].includes(t)&&!h('recipe'))))return fail('Najpierw zidentyfikuj przedmiot lub odkryj recepturę na nalewkę.');
 if(a==='use'&&e.item==='antidote'&&(!s.seen['inspect:02']||!h('origin')||!h('control')))return fail('Potrzebne są oględziny ofiary i porównanie obu strażników Prawdą.');
 if(a==='arEcho'&&!h('sunSketch'))return fail('Najpierw skopiuj znak z dziennika.');
 if(a==='bond'&&t==='13'&&!h('secret'))return fail('Odszukaj echo znaku pod murami.');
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
  const cost=G.spells[a][2];if(s.mana<cost)return fail('Za mało many. Ukończ rytuał odnowy.');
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
 }else out=G.execute(s,a,t,e);
 if(!out.result.ok||out.result.cached)return {state,result:out.result};
 const next=out.state;next.pools[p]=next.mana;next.mana=next.pools[0];next.rev++;
 if(next.turn>state.turn)next.history[0].player=p;
 return out;
}
root.Case={initial,skills,roles,can,owner,tracks,apply};
if(typeof module!=='undefined')module.exports=root.Case;
})(globalThis);

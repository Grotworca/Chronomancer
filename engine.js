/* Data-driven, deterministic prototype. No backend, camera or external APIs. */
(function(root){
const objects={
'01':['Dom pasterza','Pasterz słyszał krzyk nad rzeką. Wcześniej owce były zdrowe.','Dom, w którym mieszka pasterz.'],
'02':['Dwa potwory','Stworzenia mają przy szyjach resztki wełny.','Potwory krążą po pastwisku.'],
'03':['Stado owiec','Owce przy brzegu piły z rzeki. Pozostałe były dalej od wody.','Trzy spokojne owce.'],
'04':['Srebrna rzeka','Przy zakolu widać ślady nienaturalnego osadu.','Rzeka przepływa przez dolinę.'],
'05':['Młyn','Młynarz widział zakapturzoną postać z okrągłym pakunkiem.','Koło młyna obraca się w nurcie.'],
'06':['Wędrowiec przy wieży','Czarna szata, okrągły pakunek. Nie ma fiolki.','Postać idzie w kierunku targu.'],
'07':['Kupiec','Kupiec sprzedaje mikstury; jego ubranie jest inne niż szata wędrowca.','Kupiec stoi obok straganu.'],
'08':['Beczka','Beczka zawiera czystą wodę.','Drewniana beczka.'],
'09':['Alchemik i kocioł','Alchemik warzy coś w kotle; obok leżą zioła.','Alchemik pracuje przy kotle.'],
'10':['Zioła','Srebrnik - zioło o rozgałęzionych liściach.','Roślina lecznicza.'],
'11':['Kryształ many','Kryształ pulsuje magią.','Źródło magicznej energii.'],
'12':['Studnia','Woda jest czysta; studnia nie ma połączenia z rzeką.','Kamienna studnia.'],
'13':['Portal','Portal ma niestabilną magiczną aurę.','Kamienny portal.'],
'14':['Wieża strażnicza','Strażnik widział, jak postać w czarnej szacie przyszła od strony ruin.','Wieża stoi przy drodze.'],
'15':['Wędrowiec przy rzece','Czarna szata, okrągły pakunek, przechylona fiolka i krople nad wodą.','Postać stoi tuż nad rzeką.'],
'16':['Porzucona fiolka','Pusta fiolka z resztką osadu.','Fiolka leży na brzegu.'],
'17':['Namiot','Wewnątrz słychać cichy brzęk szkła.','Namiot przy obozie.'],
'18':['Zamknięta skrzynia','Na zamku wyryto trzy znaki runiczne.','Skrzynia jest zabezpieczona zaklęciem.'],
'19':['Wojownik','Wojownik obserwuje potwory z bezpiecznej odległości.','Uzbrojony strażnik.'],
'20':['Kamień runiczny','Na kamieniu widać trzy połączone symbole.','Stary kamień z inskrypcją.'],
'21':['Wędrowiec przy targu','Czarna szata, okrągły pakunek i pełna fiolka.','Postać odchodzi od kupca.'],
'22':['Stragan','Na straganie jest wiele butelek i towarów.','Stragan z towarami.'],
'23':['Most','Na moście nie ma żadnych śladów osadu.','Most łączy oba brzegi.'],
'24':['Ruiny','Stare kamienie i ślady obecności magii.','Ruiny dawnej budowli.']};
const spells={inspect:['Oględziny','⌕',0,'Przyjrzyj się obiektowi.'],vision:['Wizja','◉',1,'Odsłoń ukryte wnętrza.'],time:['Cofnięcie czasu','◷',2,'Zobacz wcześniejsze zdarzenie.'],truth:['Prawda','✧',1,'Rozprosz iluzję lub przemianę.'],mind:['Myśli','☁',1,'Odczytaj zamiary postaci.'],tracks:['Ślady','⌇',1,'Ujawnij tropy.'],identify:['Identyfikacja','◇',1,'Poznaj magiczne właściwości.']};
const clues={
 'arcache':['Ukryty depozyt','Odnaleziono magiczny depozyt na mapie.'],
 'origin':['Pochodzenie potworów','Potwory są przemienionymi owcami.'], 'water':['Skażenie rzeki','Magiczny eliksir dostał się do rzeki; studnia nie jest skażona.'], 'culprit':['Sprawca','Wędrowiec w czarnej szacie wylał miksturę przy rzece.'], 'maker':['Twórca mikstury','Alchemik przy kotle przygotował eliksir transmutacji.'], 'motive':['Motyw','Wędrowiec otrzymał polecenie przetestowania eliksiru. Za sprawą stoi ktoś z ruin.'], 'merchant':['Zakup eliksiru','Kupiec sprzedał wędrowcowi eliksir przygotowany przez alchemika.'], 'recipe':['Receptura','Srebrnik i czysta woda odwracają transmutację.'], 'runes':['Magia run','ᛟ ᚾ ᛞ = Odczarowanie; ᚾ ᛟ ᛞ = Przemiana; ᛞ ᚾ ᛟ = Uwięzienie.'], 'portal':['Ślad większej intrygi','Wędrowiec miał kontakt z kimś, kto korzysta z portalu.'], 'timeline06':['Echo: przybycie','Wędrowiec przybywa od strony wieży bez fiolki.'], 'timeline21':['Echo: zakup','Wędrowiec odchodzi od targu z pełną fiolką.'], 'timeline15':['Echo: skażenie','Wędrowiec wylewa zawartość fiolki do rzeki.'], 'timeline02':['Echo: przemiana','Owce zmieniają się w potwory po wypiciu wody.']};
// response: title, text, evidence ids, items (optional). Each target/action combination has an authored response or a neutral fallback.
const events={
 'truth:02':['Prawdziwa forma','Magiczna powłoka znika. Przed Tobą dwie zwykłe owce; wizja powoli gaśnie.',['origin','timeline02']],
 'time:02':['Przed przemianą','Dwie owce piją wodę z rzeki. Po chwili ich ciała zaczynają się zmieniać.',['origin','water','timeline02']],
 'time:04':['Echo nurtu','Woda była czysta, dopóki na brzegu nie pojawiła się zakapturzona postać.',['water']],
 'identify:04':['Osad magiczny','W wodzie wykryto eliksir transmutacji. Nie pochodzi ze studni.',['water']],
 'tracks:04':['Ślady nad rzeką','Magiczny ślad urywa się przy postaci z okrągłym pakunkiem, na północnym brzegu.',['water']],
 'mind:01':['Wspomnienie pasterza','Widziałem, jak owce piły z rzeki, a potem... zmieniły się nie do poznania!',['origin','water','timeline02']],
 'vision:01':['Wnętrze domu','Na stole leży szkic dwóch owiec; pasterz zanotował, że przemiana nastąpiła po napojeniu stada.',['origin','water']],
 'tracks:03':['Trop stada','Dwa ślady owiec prowadzą do potworów.',['origin']],
 'mind:05':['Wspomnienie młynarza','Człowiek w czarnej szacie niósł fiolkę od targu, potem szedł wzdłuż rzeki.',['merchant']],
 'time:06':['Pierwsze echo','Postać przychodzi od ruin. Nie niesie fiolki.',['timeline06']],
 'mind:06':['Zlecenie','Mam kupić miksturę, a potem sprawdzić, co zrobi ze zwierzętami. Zleceniodawca czeka przy portalu.',['motive','portal','timeline06']],
 'tracks:06':['Ślady drogi','Ślady prowadzą w stronę targu.',['timeline06']],
 'mind:07':['Handel','Sprzedałem miksturę wędrowcowi w czarnej szacie. Przygotował ją alchemik w obozie.',['merchant','maker']],
 'vision:08':['Zawartość beczki','W środku jest zwykła, czysta woda.',[],['water']],
 'time:09':['Warzenie','Alchemik napełnia fiolkę i przekazuje ją pomocnikowi kupca.',['maker']],
 'mind:09':['Myśli alchemika','Eliksir przemiany jest gotowy. Na szczęście srebrnik i czysta woda odwracają jego działanie.',['maker','recipe']],
 'identify:09':['Analiza kotła','W kotle znajduje się eliksir transmutacji, przygotowany przez alchemika.',['maker']],
 'identify:10':['Srebrnik','Roślina neutralizuje eliksir transmutacji po zmieszaniu z czystą wodą.',['recipe']],
 'vision:11':['Kryształ','Kryształ może przywrócić Ci manę. Możesz go zebrać przez akcję Weź.',[]],
 'vision:12':['Wnętrze studni','Czysta woda bez magicznego osadu.',[],['water']],
 'time:13':['Echo portalu','W ruinach otwiera się portal. Z jego wnętrza wychodzi tajemnicza postać.',['portal']],
 'mind:14':['Zeznanie strażnika','Wędrowiec przy wieży szedł od ruin, zanim dotarł do targu.',['timeline06','portal']],
 'time:15':['Moment skażenia','Postać z czarną szatą przechyla fiolkę. Eliksir spływa do wody.',['culprit','water','timeline15']],
 'mind:15':['Rozkaz','Wyleję eliksir tutaj. Szef chce wiedzieć, jak zareagują zwierzęta.',['culprit','motive','timeline15']],
 'identify:16':['Pozostałości eliksiru','Resztki mikstury odpowiadają magicznemu osadowi w rzece.',['water']],
 'vision:17':['Ukryta notatka','W namiocie znajduje się notatka: „Srebrnik + czysta woda = antidotum”.',['recipe']],
 'vision:18':['Magiczny zamek','W środku jest mała butelka i kryształ. Skrzynię otwiera Odczarowanie.',[]],
 'mind:19':['Plan wojownika','Nie chcę skrzywdzić zwierząt. Jeżeli da się je uratować, zróbmy to.',['origin']],
 'vision:20':['Inskrypcja runiczna','Odsłaniasz pełny zapis trzech zaklęć.',['runes']],
 'identify:20':['Odczyt run','Kamień przechowuje formuły Odczarowania, Przemiany i Uwięzienia.',['runes']],
 'time:21':['Zakup','Kupiec podaje wędrowcowi pełną fiolkę. Czarna szata i okrągły pakunek zgadzają się z wcześniejszym echem.',['merchant','timeline21']],
 'mind:21':['Plan wędrowca','Mam wylać tę miksturę do rzeki. Potem wrócę do ruin.',['culprit','motive','timeline21']],
 'vision:22':['Towar pod ladą','Na rachunku widnieje znak alchemika i opis: eliksir transmutacji.',['merchant','maker']],
 'tracks:23':['Ślady na moście','Większość śladów należy do mieszkańców. Żaden nie wskazuje na skażenie.',[]],
 'time:24':['Spotkanie w ruinach','Wędrowiec otrzymuje polecenie od zamaskowanej postaci. Za nią migoce portal.',['motive','portal']],
};
const itemNames={water:'Czysta woda',herbs:'Srebrnik',antidote:'Antidotum',crystal:'Kryształ many',empty:'Pusta fiolka',sword:'Magiczny miecz'};
Object.assign(itemNames,{"shield": "Tarcza", "key": "Klucz", "elixir": "Eliksir", "scroll": "Zwój", "gold": "Złoto", "book": "Księga", "chain": "Łańcuch", "torch": "Pochodnia", "hammer": "Młot", "poison": "Trucizna", "amulet": "Amulet", "parcel": "Paczka", "letter": "List", "bone": "Kość", "axe": "Topór"});
const initial=()=>({version:1,mana:8,paradox:0,turn:0,rests:0,seen:{},evidence:[],items:[],taken:[],history:[],runes:[],timeline:[],flags:{},report:null,ending:null});
const clone=s=>JSON.parse(JSON.stringify(s)); const add=(arr,x)=>{if(!arr.includes(x))arr.push(x)};
function execute(state,action,target='',extra={}){const s=clone(state);target=String(target).padStart(2,'0');let result={title:'',text:'',target,ok:true,clues:[]};let change=false;
const say=(t,d)=>{result.title=t;result.text=d}; const fail=(t,d)=>{say(t,d);result.ok=false;return {state,result}};
const grant=ids=>{for(const id of ids||[]){if(!s.evidence.includes(id)){s.evidence.push(id);result.clues.push(id)}}};const item=i=>add(s.items,i);const spend=n=>{if(s.testMana)return true;if(s.mana<n)return false;s.mana-=n;return true};
if(s.ending && !['inspect','review'].includes(action))return fail('Sprawa zamknięta','Rozpocznij nowe śledztwo, aby zmienić wynik.');
if(action==='rest'){if(extra.ritualWon!==true)return fail('Rytuał odnowy','Ukończ minigrę, aby odzyskać manę.');const recovered=Math.min(5,8-s.mana);s.mana+=recovered;s.rests++;say('Rytuał zakończony',recovered?'Odzyskujesz '+recovered+' many (nagroda do 5, maksymalnie 8).':'Rytuał udany. Mana jest już pełna.');change=true;}
else if(action==='arEcho'){const k=extra.echo;const echoes={a:['Ukryte echo: znak portalu','W powietrzu pojawia się znak związany z ruinami. To kolejny ślad większej intrygi.',['portal']],b:['Ukryte echo: magiczny osad','Odsłaniasz świetlistą smugę eliksiru. Jej kierunek potwierdza skażenie rzeki.',['water']],c:['Ukryty depozyt','Pod magiczną pieczęcią znajdujesz kryształ many.',['arcache']]};if(!Object.hasOwn(echoes,k))return fail('Brak echa','Zbadaj ukrytą anomalię w trybie AR.');s.flags.arEchoes=s.flags.arEchoes||[];if(s.flags.arEchoes.includes(k))return fail('Echo już odkryte','To echo jest już zapisane w kronice.');s.flags.arEchoes.push(k);const e=echoes[k];say(e[0],e[1]);grant(e[2]);if(k==='c'){s.mana=Math.min(8,s.mana+3);result.text+=' Odzyskujesz do 3 many.';}change=true;}
else if(action==='combine'){const pair=(extra.items||[]).slice().sort().join(',');if(!Array.isArray(extra.items)||extra.items.length!==2||new Set(extra.items).size!==2||extra.items.some(i=>!s.items.includes(i)))return fail('Brak przedmiotów','Oba przedmioty muszą znajdować się w torbie.');if(target==='09'&&pair==='herbs,water')return execute(state,'craft');if(target==='19'&&pair==='shield,sword'){if(s.flags.armed)return fail('Już uzbrojony','Wojownik jest gotowy.');s.flags.armed=true;s.items=s.items.filter(i=>!extra.items.includes(i));say('Wojownik uzbrojony','Wojownik zabezpiecza pastwisko, ale musisz jeszcze odwrócić transmutację.');change=true;}else if(target==='13'&&pair==='book,crystal'){if(s.flags.portalStabilized)return fail('Portal stabilny','Rytuał wykonano wcześniej.');s.flags.portalStabilized=true;s.items=s.items.filter(i=>i!=='crystal');grant(['portal']);say('Portal ustabilizowany','Kryształ zasila portal, a księga wskazuje wzór połączenia.');change=true;}else return fail('Brak połączenia','Te przedmioty nie tworzą tutaj działającej kombinacji.');}
else if(action==='craft'){if(!s.evidence.includes('recipe'))return fail('Brak receptury','Najpierw poznaj recepturę antidotum.');if(!s.items.includes('water')||!s.items.includes('herbs'))return fail('Brak składników','Potrzebujesz srebrnika i czystej wody.');if(s.items.includes('antidote'))return fail('Już przygotowane','Antidotum jest w ekwipunku.');s.items=s.items.filter(i=>!['water','herbs'].includes(i));item('antidote');say('Antidotum gotowe','Możesz odwrócić transmutację, używając go na ofiarach.');change=true;}
else if(action==='crystal'){if(!s.items.includes('crystal'))return fail('Brak kryształu','Najpierw znajdź kryształ many.');if(s.mana===8)return fail('Pełna mana','Zachowaj kryształ na później.');s.items=s.items.filter(i=>i!=='crystal');s.mana=Math.min(8,s.mana+4);say('Odnowienie','Kryształ przywraca do 4 punktów many.');change=true;}
else if(action==='report'){const a=extra.answers||{};const missing=['origin','water','culprit','maker'].filter(i=>!s.evidence.includes(i));if(missing.length)return fail('Brak dowodów','Kronika nie zawiera jeszcze wszystkich czterech kluczowych dowodów.');if(a.origin!=='02'||a.culprit!=='15'||a.maker!=='09'||a.water!=='04')return fail('Raport niespójny','Co najmniej jedna odpowiedź nie zgadza się z dowodami. Wróć do kroniki i mapy.');if((s.timeline||[]).join(',')!=='06,21,15,02')return fail('Chronologia niespójna','Ułóż cztery echa we właściwej kolejności w zakładce Czas.');if(!s.flags.solution)return fail('Zagrożenie nadal trwa','Uratuj ofiary lub zapobiegnij skażeniu.');s.report=a;s.ending={method:s.flags.solution,mana:s.mana,paradox:s.paradox,rests:s.rests};say('Sprawa rozwiązana','Raport przyjęty. Dolina jest bezpieczna. Tajemniczy portal pozostaje tropem do kolejnego śledztwa.');change=true;}
else if(action==='timeline'){if(!Array.isArray(extra.order)||extra.order.length!==4||new Set(extra.order).size!==4||extra.order.some(x=>!s.evidence.includes('timeline'+x)))return fail('Niepełna chronologia','Najpierw odkryj cztery echa.');s.timeline=extra.order;const correct=s.timeline.join(',')==='06,21,15,02';say(correct?'Historia zrekonstruowana':'Historia niespójna',correct?'Kolejność zgadza się z dowodami.':'Porównaj obecność i stan fiolki oraz owiec.');change=true;}
else {if(!objects[target])return fail('Nieznany cel','Wpisz numer od 01 do 24 z mapy.');
 if(spells[action]){const k=action+':'+target;const cached=s.seen[k];if(cached){let text=cached.text.split(' Aktualna linia czasu:')[0];if(s.flags.solution&&['02','04','15','21'].includes(target))text+=' Aktualna linia czasu: '+(s.flags.solution==='Podmiana fiolki'?'wędrowiec nie skaził rzeki, a owce pozostały zdrowe.':'owce zostały odczarowane; pierwotne skażenie pozostaje zapisane w mapie.');return {state,result:{...cached,text,cached:true,clues:[]}}}if(!spend(spells[action][2]))return fail('Za mało many','Użyj kryształu lub ukończ rytuał odnowy w grymuarze.');
 if(action==='inspect'){say(objects[target][0],objects[target][1]);if(['06','21','15','02'].includes(target))grant(['timeline'+target]);if(target==='15')grant(['culprit']);}
 else {const e=events[k];if(e){say(e[0],e[1]);grant(e[2]);(e[3]||[]).forEach(item);}else say('Brak magicznego echa','Zaklęcie nie ujawniło tutaj nic istotnego. Spróbuj innego tropu.');}
 if(s.flags.solution&&['02','04','15','21'].includes(target)){result.text+=' Aktualna linia czasu: '+(s.flags.solution==='Podmiana fiolki'?'wędrowiec nie skaził rzeki, a owce pozostały zdrowe.':'owce zostały odczarowane; pierwotne skażenie pozostaje zapisane w mapie.');}
 s.seen[k]={...result};change=true;
 }else if(action==='take'){const available={'08':'water','10':'herbs','11':'crystal','12':'water','16':'empty','14':'shield','19':'sword','22':'gold','17':'book','24':'key','23':'chain','05':'hammer','01':'torch','06':'parcel','07':'elixir','13':'amulet','20':'scroll','21':'letter','03':'bone','15':'poison','04':'axe'};let i=available[target];if(target==='18'&&s.flags.chest)i='antidote';if(!i)return fail('Nie można zabrać','Ten obiekt nie jest dostępnym przedmiotem.');if(s.taken.includes(target))return fail('Już zabrano','Ten przedmiot został już zebrany.');if(s.items.includes(i))return fail('Już masz przedmiot','Nie potrzebujesz drugiej kopii.');s.taken.push(target);item(i);say('Przedmiot zdobyty',itemNames[i]+' trafia do ekwipunku.');change=true;
 }else if(action==='use'){const i=extra.item;if(!s.items.includes(i))return fail('Brak przedmiotu','Nie masz tego przedmiotu.');if(i==='key'&&target==='18'){if(s.flags.chest)return fail('Skrzynia otwarta','Zabierz zawartość.');s.flags.chest=true;say('Skrzynia otwarta','Klucz pasuje do mechanicznego zamka. Możesz zabrać antidotum.');change=true;}else if(i==='crystal'&&target==='13'){if(s.flags.portalStabilized)return fail('Portal stabilny','Portal jest już zasilony.');s.flags.portalStabilized=true;s.items=s.items.filter(x=>x!==i);grant(['portal']);say('Portal zasilony','Portal ujawnia magiczną sygnaturę.');change=true;}else if(i==='gold'&&target==='07'){s.items=s.items.filter(x=>x!==i);item('key');say('Zakup klucza','Kupiec oddaje stary klucz.');change=true;}else if(i==='sword'&&target==='19'){if(s.flags.armed)return fail('Już uzbrojony','Wojownik jest gotowy.');s.flags.armed=true;s.items=s.items.filter(x=>x!==i);say('Wojownik uzbrojony','Wojownik chroni pasterza i stado.');change=true;}else if(i==='chain'&&target==='15'){if(!s.evidence.includes('culprit'))return fail('Brak dowodu','Najpierw ustal winę.');if(s.flags.captured)return fail('Już uwięziony','Sprawca jest zabezpieczony.');s.flags.captured=true;s.items=s.items.filter(x=>x!==i);say('Sprawca związany','Wędrowiec nie może uciec.');change=true;}else if(s.flags.solution)return fail('Już uratowano owce','Zagrożenie zostało już usunięte.');else if(i==='antidote'&&target==='02'){s.items=s.items.filter(x=>x!==i);s.flags.solution='Antidotum';s.paradox+=1;grant(['origin']);say('Przemiana odwrócona','Potwory wracają do postaci owiec. Udało Ci się uratować ofiary.');change=true;}
 else if(i==='water'&&target==='21'){if(!s.evidence.includes('culprit')||!s.evidence.includes('water'))return fail('Brak uzasadnienia','Najpierw ustal, kto i czym skaził rzekę.');if(!spend(2))return fail('Za mało many','Podmiana w przeszłości wymaga 2 many.');s.items=s.items.filter(x=>x!==i);s.flags.solution='Podmiana fiolki';s.paradox+=3;grant(['origin']);say('Historia zmieniona','Podmieniasz eliksir na wodę, zanim wędrowiec dociera nad rzekę. Owce nigdy nie ulegają przemianie.');change=true;}
 else return fail('Brak efektu','Ten przedmiot nie pasuje do tego celu.');
 }else if(action==='rune'){if(!s.evidence.includes('runes'))return fail('Nieznana magia','Odszukaj inskrypcję runiczną i odczytaj ją zaklęciem.');const combos={'ᛟᚾᛞ':'Odczarowanie','ᚾᛟᛞ':'Przemiana','ᛞᚾᛟ':'Uwięzienie'};const name=combos[(extra.sequence||[]).join('')];if(!name)return fail('Nieprawidłowa formuła','Sprawdź kolejność run w kronice.');if(name==='Odczarowanie'&&target==='18'){if(s.flags.chest)return fail('Skrzynia otwarta','Zabierz antidotum akcją Weź.');if(!spend(2))return fail('Za mało many','Runy wymagają 2 many.');s.flags.chest=true;s.paradox++;say('Skrzynia otwarta','Możesz teraz zabrać antidotum ze skrzyni.');change=true;}
 else if(name==='Odczarowanie'&&target==='02'){if(s.flags.solution)return fail('Już rozwiązano','Ofiary zostały uratowane.');if(!s.evidence.includes('origin'))return fail('Nieznana natura','Najpierw odkryj prawdziwą formę potworów.');if(!spend(2))return fail('Za mało many','Runy wymagają 2 many.');s.flags.solution='Odczarowanie runiczne';s.paradox+=2;say('Klątwa zdjęta','Runy rozpraszają transmutację. Dwie owce są bezpieczne.');change=true;}
 else if(name==='Uwięzienie'&&target==='15'){if(s.flags.captured)return fail('Już uwięziony','Sprawca jest zabezpieczony.');if(!s.evidence.includes('culprit'))return fail('Brak dowodu','Nie możesz uwięzić postaci bez dowodu winy.');if(!spend(2))return fail('Za mało many','Runy wymagają 2 many.');s.flags.captured=true;s.paradox+=2;say('Sprawca uwięziony','Wędrowiec zostaje związany magiczną pieczęcią. Nadal musisz uratować ofiary.');change=true;}
 else return fail('Zaklęcie nie pasuje','Ta kombinacja nie zadziała na wybranym celu.');
 }else return fail('Nieznana akcja','Wybierz akcję z grymuaru.');}
 if(change){s.turn++;s.history.unshift({turn:s.turn,action,target,title:result.title,text:result.text,ok:result.ok});}
 return {state:s,result};}
root.Game={objects,spells,clues,itemNames,initial,execute};if(typeof module!=='undefined')module.exports=root.Game;
})(typeof window!=='undefined'?window:globalThis);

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
 const card=interiors[v];if(!card)return false;
 return s.evidence.includes({'01':'pair','02':'scale','03':'relay'}[s.mission]);
}
const unlocked=s=>Object.keys(interiors).filter(k=>access(s,k)).sort((a,b)=>interiors[a].order-interiors[b].order);
const common=['deduce','connect','rest','report'];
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
 "drawing": "Linie po kolei gasną. Czar nie rozpoznał znaku. Przyjrzyjcie się wzorowi i spróbujcie ponownie.",
 "runes": "Runy zamigotały i zgasły. W tej kolejności pieczęć się nie otworzy. Sprawdźcie wzór.",
 "brew": "Na dnie butli osiadł szary proszek, co nie wróży udanej mikstury. Składniki ocalały. Poprawcie parametry i spróbujcie ponownie.",
 "target": "Kropla wraca do fiolki. Na ten cel mikstura nie zadziała.",
 "potion": "Ani śladu reakcji. Wybrana mikstura nie nadaje się do tego zadania.",
 "mind": "Nie ma myśli do odczytania. Skierujcie czar na żywą osobę.",
 "empty": "W tym miejscu czas nie przechował niczego, co dałoby się odczytać.",
 "closed": "Zamknięte. Gildia musi najpierw zdobyć przepustkę."
});
// The order of per-case descriptions is 01, 02, 03. Narrative clues take
// priority over these observations when a required action is available.
const mapReadings={
 "10": {
  "description": [
   "Z nadłamanej łodygi wycieka sok, pachnie jak świeża mięta. To księżycowe ziele.",
   "Jedna z butelek nosi odręczną uwagę aptekarki o tym, ile dni można przechowywać sok po otwarciu.",
   "Rozchylone płatki są aż zimne. Na szyjce stojącej przy nich butelki osiadła mgiełka."
  ]
 },
 "11": {
  "description": [
   "Trzy drobne plamki pod pryzmatem, choć wpada do niego tylko jeden promień.",
   "Na mosiężnej oprawie jest sygnatura szlifierza, taka sama jak na jego soczewkach i szkłach do czytania.",
   "Odbity od kryształu promień trafia przez okno Archiwum prosto na grzbiety ksiąg. Bez świecy też można tam czytać tytuły."
  ]
 },
 "12": {
  "description": "Wróżka przysłania kulę dłońmi; w ostrym słońcu zamiast wróżby widzi własne odbicie.",
  "thought": "„Przeniosę stolik w cień. Wróżyć w tym słońcu to mordęga, nawet jeśli przyszłość zapowiada się pogodnie.”"
 },
 "13": {
  "description": [
   "Mokry odcisk rękawa na szerokim brzegu misy. Tuż obok na bruku stoi koszyk.",
   "W wodzie wciąż słychać głosy z licytacji: każda oferta za łódź wyższa od poprzedniej.",
   "Spod misy dobiega głuche brzmienie. Przy wylocie rury słychać je znacznie lepiej niż na placu."
  ]
 },
 "14": {
  "description": "Celniczka przeszukuje worek, który tragarz trzyma przed sobą. Na plecach mężczyzny nadal spoczywa ciężka skrzynia.",
  "thought": "„Jeszcze jedna skrzynia. Niech ją postawi, bo zaraz będę ważyć i tragarza.”"
 },
 "15": {
  "description": "Tragarz rozchyla brzegi worka, by celniczka mogła zajrzeć do środka. Skrzynia na plecach zsuwa mu się na kark.",
  "thought": "„Niech mnie złapie! Byle zdążyła, zanim polecę jak worek ziemniaków.”"
 },
 "16": {
  "description": [
   "Otwarty zeszyt z nutami leży obok lutni. Podmuch wiatru zagiął róg kartki.",
   "Kredowy rachunek na odwrocie lutni zdradza zarobek grajka z poprzedniej licytacji.",
   "Dzwon rynku odezwał się i najgrubsza struna odpowiedziała mu, chociaż lutnista ani jej tknął."
  ]
 },
 "17": {
  "description": "Na stopniach Archiwum można dostrzec ślad po wielkiej powodzi. Od tamtej pory najstarsze księgi przechowuje się na piętrze.",
  "entrance": true
 },
 "18": {
  "description": [
   "Z ziemi w doniczce sterczy tabliczka z napisem „Mięta”. Pierwsze listki sięgają już jej dolnej krawędzi.",
   "Korzonek wyrósł przez dziurkę w dnie doniczki i sięgnął aż do wody w podstawce. Roślina sama poradziła sobie z podlewaniem.",
   "Liście od ulicy spłowiały na słońcu. W głębi szklarni zachowały soczystą zieleń."
  ]
 },
 "19": {
  "description": [
   "Na daszku latarni siedzi sroka. Coś w jej dziobie aż się prosi, by przyjrzeć się temu z bliska.",
   "Sroka przechyla łebek i z zaciekawieniem przygląda się tłumowi przy fontannie.",
   "Ptak nastroszył kark. Pod jego łapkami w szkle latarni odbija się dzwonnica."
  ]
 },
 "20": {
  "description": [
   "Koniec chorągwi zawinął się wokół drzewca; od bramy wiatr wieje w stronę straganów.",
   "Na chorągwi straży jest lilia z miejskiego herbu. Ten sam znak zdobi bramę.",
   "Przez dziurę w chorągwi widać dach bramy. Wiatr postrzępił brzegi materiału."
  ]
 },
 "21": {
  "description": "Pisarka zeskrobuje i poprawia datę ślubu. W tym miejscu pergamin jest już niemal przezroczysty.",
  "thought": "„Jeszcze jedna zmiana terminu ślubu, a na przepisanie zwoju policzę im jak za następny ślub.”"
 },
 "22": {
  "description": [
   "Na mankiecie biała plama, okrągła jak placki kredy na dłoniach kuglarza.",
   "Kuglarz znalazł sobie widownię dokładnie przy drodze z portu na rynek.",
   "Portowy dzwon. Kuglarz na moment zamiera w samym środku występu."
  ],
  "thought": "„Kto mnie trącił? Oho, zaraz legnę jak długi!”"
 },
 "23": {
  "description": [
   "Sroka omija komin gospody. W ciasno zaciśniętym dziobie nadal coś trzyma.",
   "Na podwórzu gospody otwarto beczkę ryb. Sroka zniża nieco lot, jakby doceniła ten pomysł.",
   "Musnęła skrzydłami komin. Na końcach lotek widać odrobinę sadzy."
  ]
 },
 "24": {
  "description": "Na kamiennym progu kaplicy w szczelinach zbiera się wosk z ofiarnych świec przynoszonych przez wiernych.",
  "entrance": true
 },
 "25": {
  "description": [
   "Na wysokości Archiwum sroka bierze zakręt. Nad kominem miga ostatni raz, nim za kalenicą stracicie ją z oczu.",
   "Wiatr poderwał z parapetu świstek, który wiruje tuż pod ptasim skrzydłem.",
   "Dym z kominów wiatr niesie na południe. Sroka wybiera drugą połać dachu."
  ]
 },
 "26": {
  "description": [
   "Najmniejsze jabłka sadowniczka pakuje do osobnej skrzynki. Codziennie odbierają ją szkolne dzieci.",
   "Waga wisi pod daszkiem. Belka pociemniała w miejscu, gdzie od lat ociera się o nią żelazny hak.",
   "Od spodu markizy można dostrzec drobne, cerowane dziurki. Przy każdej płótno jest lekko nadpalone."
  ]
 },
 "27": {
  "description": "Hilary wstał od szachów. Jedna dłoń na biodrze, druga gestem żąda od siedzącego mężczyzny wyjaśnień.",
  "thought": "„Nie ruszyłem się stąd choćby na krok. Jakim cudem kurier miałby mnie nie zastać?”"
 },
 "28": {
  "description": "Klatki z gołębiami stoją obok wejścia na Pocztę. Ptaki roznoszą po całym mieście pokwitowania z sortowni.",
  "entrance": true
 },
 "29": {
  "description": "Radna pokazuje wagę wekslarza. Zapewnia, że dała mu pełnowartościową monetę. Wekslarz natomiast dopomina się o dopłatę.",
  "thought": "„Dziwny ten pieniądz. Przecież wczoraj sama wyjęłam go z miejskiej kasy.”"
 },
 "30": {
  "description": [
   "Z worka sterczą pliki listów przewiązane sznurkiem. Na przywieszce jest napis „Korespondencja”.",
   "Nazwę przystani wyhaftowano na worku. Cała korespondencja w środku przeznaczona jest dla portu.",
   "W fałdzie płótna pokruszył się wosk z pieczęci; przy jednym z okruchów został kawałek czerwonej nitki."
  ]
 },
 "31": {
  "description": [
   "Aksamit w środku zmoczyła woda, a mosiężne okucie przy zamku jest wgniecione. Szkatułka przeżyła niezbyt spokojną podróż.",
   "W środku wieczka złotnik wybił własny znak i wagę mosiężnych okuć.",
   "Metal wieczka grzeje się na słońcu. Wyściółka pod nim nadal pozostaje chłodna."
  ]
 },
 "32": {
  "description": "Przy gospodzie Pod Trzema Groszami okna kuchni wychodzą na rzekę. Z progu można dostrzec drogę od mostu.",
  "entrance": true
 },
 "33": {
  "description": "Archiwistka zsuwa okulary z oczu i chwyta nowiutką oprawę księgi za rogi, żeby jej nie pobrudzić.",
  "thought": "„Oby atrament już wysechł. Na poprzednim egzemplarzu do dziś figuruję jako odcisk kciuka.”"
 },
 "34": {
  "description": [
   "W rejestrze ocalał pełny podpis Hilarego. Kupiec starannie wykaligrafował każdą literę nazwiska.",
   "Pisarz zaczął nową stronę od spisu towarów wystawionych na licytację; atrament jeszcze nie wysechł.",
   "W połowie wpisu o sprzedaży świec ktoś potrącił stół. Kropla atramentu zamarła w locie nad księgą."
  ]
 },
 "35": {
  "description": "Drukarz w poplamionym fartuchu podaje archiwistce księgę. Świeża farba na okładce nadal lśni.",
  "thought": "„Mokra, a niech to. Tylko żeby się tytuł nie rozmazał.”"
 },
 "36": {
  "description": "Na stopniu Drukarni lepka farba. Świeże gazety musiały dopiero co opuścić warsztat.",
  "entrance": true
 },
 "37": {
  "description": "Zegarmistrz obraca małą zębatkę, aż jeden z ząbków znajdzie się dokładnie pod lupą złotniczki.",
  "thought": "„Przy każdym obrocie zgrzyta tak samo. Coś pękło, tylko gdzie?”"
 },
 "38": {
  "description": [
   "Na daszku latarni drobne ptasie ślady. W zagłębieniach tkwi złoty pył.",
   "Na szybach, zwłaszcza od rzeki, widać zaschnięte krople.",
   "Oliwa sięga kreski na zbiorniku. Od wypalonego knota ciągnie zapachem dymu."
  ]
 },
 "39": {
  "description": "Złotniczka schyla się nad dłonią zegarmistrza. Przesuwa lupę od ząbka do ząbka.",
  "thought": "„O, lut u podstawy ząbka puścił! Nic dziwnego, że przy każdym obrocie się zacinało.”"
 },
 "40": {
  "description": [
   "Na szybach szklarni skropliła się para. Jedynie przy drzwiach, gdzie przez szparę wpada chłodne powietrze, szkło jest przejrzyste.",
   "Szyba służy ogrodnikowi za kalendarz siewu i zbiorów. Rachubę zaczyna od ostatnich przymrozków.",
   "Gliniane rury u fundamentu szklarni doprowadzają zimą gorącą wodę. Rośliny nie muszą przejmować się pogodą."
  ],
  "entrance": true
 },
 "41": {
  "description": [
   "Pod łukiem bramy można dostrzec wyraźne ślady butów. Ciągną się przez plac w stronę grajków.",
   "Na bruku pod bramą można dostrzec dwa głębokie rowki. Zostawiły je szeroko rozstawione koła wozów z portu.",
   "Sadza z miejsc na pochodnie poczerniła mur aż po sklepienie bramy."
  ],
  "entrance": true
 },
 "42": {
  "description": [
   "Z kosza na grzbiecie osła sterczy wiecheć siana. Na deskach za zwierzęciem leżą suche źdźbła.",
   "Poziom rzeki jest na wysokości najniższego rzędu sworzni. Kapitanowie muszą dziś złożyć maszty przed przeprawą pod mostem.",
   "Pod hakiem lampy stwardniała kropla smoły. Drewno przy haku nie zdążyło jeszcze ostygnąć."
  ]
 },
 "43": {
  "description": [
   "Powróz na obu beczkach zaciśnięto aż do odciśnięcia splotu na drewnianych klepkach.",
   "Na klepce bednarz wypalił liczbę garnców, które mieści beczka; na drugiej beczce część napisu zasłania obręcz.",
   "Z beczek ciągnie zapachem oleju lnianego. Drukarze obok wyrabiają z niego farbę."
  ]
 },
 "44": {
  "description": "Przy fontannie mężczyzna z łatą na plecach sprawdza każdą bułkę, jedną po drugiej. Chyba nie wybiera najładniejszej.",
  "thought": "„Przecież widziałem błysk między bułkami. Wszystkie przejrzałem. Gdzie się to podziało?”"
 },
 "45": {
  "description": [
   "Spod wieka sterczą przycięte frędzle koca. Resztę materiału przytrzymuje zamknięta klamra.",
   "Kawałek sznurka po kwicie z odprawy został na uchwycie. Resztę odcięto równo przy węźle.",
   "Zamki są ciepłe od słońca; w cieniu, pod uchwytem, metal jest zimny."
  ]
 },
 "46": {
  "description": "Strażniczka chwyciła za ramię chwiejącego się tragarza. Skrzynia na jego plecach ma wyraźnie własne zdanie na temat równowagi.",
  "thought": "„Złapię go, nim runie na celniczkę. I wyłożę mu później zasady równowagi.”"
 },
 "47": {
  "description": [
   "Kredowe pola do gry na pierwszym stopniu. Deszcz oszczędził wyłącznie połowę zapisanych cyfr.",
   "Wysokość wielkiej powodzi upamiętnia linia w kamieniu. Dorosłemu sięga do pasa.",
   "Pozłacany grot lśni na szczycie obelisku. Po stronie zwróconej ku wieży złoto już się wytarło."
  ]
 },
 "48": {
  "description": [
   "Kawałki suszonego jabłka i cynamonu zostały na szalce. Obok pachnie niedawno odważoną mieszanką na napar.",
   "Na podstawie wagi jest znak cechu kupców. Na tej wadze odmierza się przyprawy i suszone owoce.",
   "Do łańcuszka przylgnął wosk. Na jarmarku świece sprzedaje się według wagi, nie na sztuki."
  ]
 },
 "49": {
  "description": "Na tablicy przy wejściu do Kolegium są nazwiska mistrzów i godziny ich wykładów.",
  "entrance": true
 },
 "50": {
  "description": "Erazm uniósł obie dłonie, ale nie pojawia się nawet najmniejsza iskra. Dziewczyna z miotłą cofa się odruchowo.",
  "thought": "„Nic. Ani odrobiny ciepła. Nawet w palcach, co za...!”"
 },
 "51": {
  "description": "Na drzwiach Gabinetu mistrza Erazma jest znak płomienia. Zwykle rozgrzewa metalową klamkę.",
  "entrance": true
 },
 "52": {
  "description": "Wystarczy uniesiony palec rektorki. Skryba od razu szuka wolnego wiersza na następne rozporządzenie.",
  "thought": "„Dopisać godziny wykładów. Wczoraj dwie grupy przyszły do jednej sali. Póki co żadna nie opanowała sztuki mnożenia przestrzeni.”"
 },
 "53": {
  "description": [
   "Na obręczach wymieniono nazwy gwiazd. Siewcą ogrodnicy nazywają tę, która wschodzi w porze przednówka.",
   "Na jednej z obręczy wyryto datę ostatniego zaćmienia. Zaraz obok astronom zaznaczył położenie Księżyca w chwili obserwacji.",
   "Krążek okopconego szkła ze śladem kciuka przy krawędzi tkwi między obręczami."
  ]
 },
 "55": {
  "description": "Regulamin przy drzwiach Biblioteki wymaga własnoręcznego podpisu przy odbiorze każdego tomu.",
  "entrance": true
 },
 "57": {
  "description": "Osoba w kapturze przy szermierzach zerka ku Erazmowi. Oburącz ściska laskę.",
  "thought": "„Powinnam była od razu z nim porozmawiać. Jak ja mu teraz to powiem?”"
 },
 "58": {
  "description": [
   "W szkle można dostrzec skraj sceny i ramię aktora. Za kotarą szykuje się właśnie zmiana dekoracji.",
   "Wilgoć podeszła pod srebrną warstwę lustra; przy dolnej krawędzi obraz rwie się na ciemne plamy.",
   "Kiedy na placu odezwał się dzwonek, zadrżało szkło w drewnianej ramie; na podłogę osypał się pył z górnej listwy."
  ]
 },
 "59": {
  "description": "W rozmowie profesora w spiczastym kapeluszu z palaczem fajki uczestniczy też dym. Przy każdym podmuchu znika w nim cała twarz uczonego.",
  "thought": "„Stanę po drugiej stronie. Jeszcze chwila tego dymu i będę wykładał przez kaszel.”"
 },
 "60": {
  "description": [
   "W trzech sąsiednich ściankach kryształu widać tę samą tarczę zegara na Starym Rynku.",
   "Złotnik oznaczył srebro pod skrzydłami oprawy. Ktoś starł z oznaczenia zaśniedziały nalot.",
   "Na srebrze u podstawy skrzydeł jest świeża rysa, w drobnych zagłębieniach obok osiadł pył."
  ]
 },
 "62": {
  "description": "Na murze przy wejściu do Wieży Snu zaznaczono strony świata; z tego miejsca obserwatorzy śledzą ruch gwiazd.",
  "entrance": true
 },
 "64": {
  "description": [
   "Między kartami zasuszony listek, na marginesie zaś jego rysunek, sporządzony z dokładnością aż po najmniejsze żyłki.",
   "Księgę otwarto na tablicy pór roku; obok każdej pory skryba dopisał, ile zapasów potrzebuje miasto.",
   "Księga jest otwarta na rozdziale o oświetlaniu ulic. Obok rysunków różnych knotów wpisano, jak długo każdy z nich się pali."
  ]
 },
 "65": {
  "description": "Pod ulicami biegną rury Domu Echa. Docierają nimi do mieszkańców sygnały miejskich dzwonów.",
  "entrance": true
 },
 "66": {
  "description": "Strażnik w hełmie przysiada na ugiętych kolanach i odbija cios przeciwnika.",
  "thought": "„Ramię go zdradza. Z tej strony zamachnie się do ciosu.”"
 },
 "67": {
  "description": [
   "Między zębami dwóch kółek znieruchomiała mucha. Zostało jej ledwie tyle miejsca, by rozłożyć skrzydła.",
   "Zegarmistrz sprawdza kreski na obydwu kołach. Jeśli w południe się pokrywają, mechanizm nie spóźnia się.",
   "Młoteczek uniósł się zaraz nad blaszką. Z tej odległości można dostrzec, jak cienki jest metal w miejscu uderzenia."
  ]
 },
 "68": {
  "description": "Ogrodnik niesie donicę na wysokości piersi; woda przelewa się przez brzeg wprost na przechodzącą obok laborantkę.",
  "thought": "„Fartuch już jej zmoczyłem. Oby nie dołączyła do tego rozbita donica.”"
 },
 "69": {
  "description": [
   "Uchwyt wiadra oplata mocny sznur; po drewnianym słupie studni wspina się bluszcz.",
   "Co dziesiąte ogniwo łańcucha jest grubsze od pozostałych; po liczbie zanurzonych ogniw studenci poznają poziom wody.",
   "Ostatnie ogniwo łańcucha brzęczy o uchwyt wiadra; z głębi studni odpowiada mu znacznie niższy ton."
  ]
 },
 "70": {
  "description": "Dzwonniczka unosi niewielki dzwonek przy uchu flecisty. Muzyk raz po raz powtarza tę samą nutę.",
  "thought": "„Dwie nuty. Flet odrobinę za wysoko, jeszcze nie to.”"
 },
 "71": {
  "description": "Filc w przejściu dzwonnicy tłumi wstrząsy od zatrzaskiwanych ciężkich drzwi. Szklany dzwon jest na nie szczególnie wrażliwy.",
  "entrance": true
 },
 "72": {
  "description": "Badacz zerka przez lunetę, powoli przesuwając ją po niebie. Raz po raz wraca do pewnego miejsca.",
  "thought": "„Na rycinie cztery księżyce. Tutaj trzy. Albo rysownik kłamie, albo czwarty się schował.”"
 },
 "73": {
  "description": "Mentorka przytrzymała zwój i wskazuje uczniowi dwie litery, których zabrakło już w samym tytule.",
  "thought": "„Znów w pośpiechu! Wystarczyłoby przeczytać własny tytuł.”"
 },
 "74": {
  "description": "Na futrynie Sali prób można dostrzec parę przypalonych miejsc. Najświeższe ślady są na wysokości dłoni uczniów.",
  "entrance": true
 },
 "75": {
  "description": "Alchemiczka podnosi kolbę do światła. Pokazuje szklarce parę ostatnich kropli na dnie.",
  "thought": "„Jedną kroplę miałam dodać, nie strumień. Potrzebuję fiolki z wąskim dzióbkiem.”"
 },
 "76": {
  "description": [
   "Promień przechodzi przez pryzmat, zostawiając wąski tęczowy pasek na butelce pod stołem.",
   "Przez oszlifowane szkło widać na papierze nawet bardzo płytkie rowki po piórze.",
   "Jedyny płomień palnika odbija się w dwóch ściankach. Oba obrazy drgają dokładnie razem."
  ]
 },
 "78": {
  "description": [
   "Spomiędzy tomów sterczy zeszyt z rysunkami tej samej siewki. Pod każdym rysunkiem jest inna data.",
   "Najstarszy tom ma nowy grzbiet; spod skóry wyziera kawałek dawnej oprawy z datą pierwszego wydania.",
   "Na okładce od środka biblioteczne upomnienie: po zmroku czytamy wyłącznie przy osłoniętych lampach."
  ]
 },
 "80": {
  "description": [
   "W lunecie można dostrzec jaskółkę z rozpostartymi skrzydłami. Ptak właśnie przelatywał nad dachami.",
   "Mosiężna luneta nosi nazwę portu i numer dawnego stanowiska obserwacyjnego na przystani.",
   "Brzeg soczewki jest okopcony. Szklarz ogrzewał oprawę, by osadzić w niej nowe szkło."
  ]
 },
 "81": {
  "description": "Wykaz przyrządów wisi przy drzwiach Laboratorium. Badacze mogą wypożyczać je do swoich pracowni.",
  "entrance": true
 },
 "83": {
  "description": [
   "Runę wykuto na podobieństwo młodego, zwiniętego liścia paproci.",
   "Korzenie kwiatów rosnących u głazu weszły głęboko w rowki runy.",
   "Runę można dostrzec najlepiej po zmroku. Kamień oddaje wtedy światło, które wchłonął za dnia."
  ]
 },
 "84": {
  "description": [
   "Na fiolce apteczna etykieta z nazwą lekarstwa i dawką dla pacjenta.",
   "Na karcie oględzin lekarz zestawił wiek Iwa z dokumentów z pozornym wiekiem ciała zmarłego.",
   "We fiolce kropla drga regularnie, niemal jak bijące serce."
  ],
  "thought": "„Dłoń trzymam nieruchomo, a kropla pulsuje. Co to u licha jest?”"
 },
 "85": {
  "description": [
   "Z najniższych pęczków na rozłożone płótno sypią się nasiona kopru. Zielarka zbiera je skrzętnie.",
   "W jednym z pęczków są liście laurowe i koper; w porcie dodaje się je do zalewy do śledzi.",
   "Między ziołami suszą się łodygi dziewanny. Po zanurzeniu w łoju będą z nich pochodnie."
  ]
 },
 "87": {
  "description": [
   "Każda soczewka ma w futerale osobne wgłębienie. Jedynie najmniejsza leży jeszcze na swoim miejscu.",
   "Wśród szkieł jest lupa do badania monet; na jej rączce ktoś wyrył wagę złotego dukata.",
   "Szkło powiększające spoczywa pod skórzaną klapką. Klapka osłania je przed słońcem, by skupione światło nie przypaliło wyściółki."
  ]
 },
 "88": {
  "description": "Kobieta zasłania policzek i odwraca głowę, gdy lotki sokoła muskają jej włosy.",
  "thought": "„Wylądował już? Nie otworzę oczu. Jeszcze nie.”"
 },
 "89": {
  "description": [
   "Ze szczytu gwiazdy kapie woda. W kamiennej misie poniżej kąpią się wróble, niewzruszone działalnością magów.",
   "Woda w górnej misie jest czysta; na dnie dolnej pobłyskują monety, które studenci wrzucają tu przed egzaminem.",
   "Ciche gwizdanie nad górną misą nie pochodzi od ptaka. Wiatr wciska się w szczelinę metalowej gwiazdy."
  ]
 },
 "90": {
  "description": "Kupiec wypatruje kogoś z drugiej strony mostu. Za jego plecami chłopak w czapce sięga po sakiewkę przy pasie.",
  "thought": "„Miał tu czekać! Może przez most rozumiał drugi brzeg?”"
 },
 "91": {
  "description": [
   "Na tarczy znieruchomiały wskazówki. Zaraz obok wisi na sznurze metalowy ciężarek.",
   "Zegarmistrz założył zegarowi zeszyt. W południe zapisuje w nim, o ile minut należy poprawić wskazówki.",
   "Młoteczek raz na godzinę uderza w metalową płytkę. Studenci wiedzą wówczas, że wykład się skończył."
  ]
 },
 "92": {
  "description": [
   "Przy samych deskach kiełkuje rzeżucha. Na brzegu grządki dotąd można dostrzec drobne dołki od palców botaniczki.",
   "Każdy rząd siewek oznaczono datą. Te posiane najwcześniej dosięgły już brzegu grządki.",
   "Sadzonki od strony muru są wyższe od reszty; pod deską doprowadzono do nich rurkę z ciepłą wodą."
  ]
 },
 "93": {
  "description": "Bibliotekarz przycisnął do piersi wieżę ksiąg. Żeby dostrzec krawężnik, wychyla głowę na bok.",
  "thought": "„Tu gdzieś był stopień. Pamiętam, jak go poprzednim razem nie zauważyłem.”"
 },
 "94": {
  "description": [
   "Dookoła kamiennego słońca wykonano znaki kolejnych miesięcy. Żniwa symbolizują trzy kłosy.",
   "Nad łukiem można dostrzec dwanaście znaków. Ostatniego dnia każdego miesiąca dozorca przesuwa wskaźnik o jedno pole.",
   "Po zachodzie gwiazdy nad przejściem świecą dość jasno, by przechodnie trafili na most."
  ]
 },
 "95": {
  "description": [
   "Z okapu studni zwieszają się długie łodygi bluszczu. Jedna uczyniła sobie podporę z korby.",
   "Pod daszkiem zebrała się rosa. Kropelki zwisają z brzegu gontu prosto nad wiadrem.",
   "Gonty pokryła cienka warstwa sadzy. Deszcz obmywa je po zewnętrznych bokach, z dala od studni."
  ]
 },
 "96": {
  "description": [
   "Na najwyższym promieniu gwiazdy w rękach astronoma ptaki pozostawiły trawę i puch.",
   "Pod ramieniem posągu kula z datami przesileń zapisanymi według starej rachuby miesięcy.",
   "Złocona gwiazda od świtu odbija światło w stronę okien Gabinetu."
  ]
 },
 "97": {
  "description": "Przy wejściu do Domu Miar wykuto urzędowy łokieć. Kupcy przykładają do niego własne miarki.",
  "entrance": true
 },
 "98": {
  "description": [
   "Księga dotyczy transportu rzecznego. Przesyłki pocztowe mają rejestr na rynku, a mieszania jednego z drugim urząd surowo nie poleca.",
   "Iwo ołówkiem postawił znak zapytania przy dacie najnowszej dostawy.",
   "To wykaz ładunków z portu, bez informacji o sygnałach dzwonów."
  ],
  "thought": "„Cztery skrzynie miały przypłynąć wczoraj. Czemu Marta tak długo patrzy w ten wpis?”"
 },
 "99": {
  "description": [
   "Waga służy do całych worków towaru. Najdrobniejszy odważnik i tak waży pełny funt.",
   "Na belce wagi jest znak Domu Miar i data ostatniej kontroli. Tą wagą sprawdza się ciężar towarów przed rozładunkiem.",
   "Na mosiężnej szalce można dostrzec okrągłe ślady po ciężkich beczkach. Przy krawędzi zaschła kropla żywicy."
  ]
 },
 "100": {
  "description": "Ślusarka klęczy przy kłódce. Wsuwa do zamka drucik, by wyciągnąć ułamany koniec klucza.",
  "thought": "„Już go czuję. Niech tylko klucznik ani drgnie z tą kłódką.”"
 },
 "101": {
  "description": "Rybie łuski i kryształki soli tkwią między deskami przy wejściu do magazynu.",
  "entrance": true
 },
 "102": {
  "description": "Mężczyzna w pelerynie stoi plecami do Magazynu, wzrokiem na rzece. W zaciśniętych za sobą dłoniach trzyma złożony papier.",
  "thought": "„Za postój mam rachunek. Za przewóz... gdzie jest, do diabła, tamten kwit?”"
 },
 "103": {
  "description": [
   "Szybki latarni zaparowały od strony wody. Przez szybkę od strony miasta wciąż można dostrzec knot.",
   "Na słupie ktoś ponacinał kreski. Przy najwyższej, zaraz pod lampą, wyrył rok wielkiej powodzi.",
   "Zwęglone końcówki knotów leżą na pomoście. W lampie tkwi już równo przycięty knot."
  ]
 },
 "104": {
  "description": "Rybaczka opiera jedną dłoń na biodrze, a drugą prezentuje dorodny połów. Trzymana za ogon ryba sięga aż do kolan.",
  "thought": "„Dwa srebrniki za taką śliczną sztukę. I ani miedziaka mniej.”"
 },
 "105": {
  "description": "Przewoźnik wsparty na wiośle wyjaśnia kapitanowi, którędy trafi na przystań.",
  "thought": "„Drugi raz pyta o drogę. Zaznaczę ją na mapie, bo słowa widocznie toną.”"
 },
 "106": {
  "description": [
   "Rosa zebrała się w wyrzeźbionych na burcie liściach. Mokre drewno ściemniało wzdłuż ich żyłek.",
   "Burta nosi zaschniętą smugę błota. Jej górny brzeg wskazuje poziom wody z wczoraj.",
   "Pióro wiosła zaledwie muska powierzchnię rzeki. Obok odbija się portowa dzwonnica."
  ]
 },
 "108": {
  "description": [
   "Spomiędzy śledzi sterczy listek laurowy. Gdy jedynie uchylono wieko, zapach przypraw rozszedł się wokół beczki.",
   "Nazwę handlarza z targu rybnego wypalono na obręczy. W beczce każdą warstwę śledzi przesypano osobno solą.",
   "Solanka spłynęła po obręczy i wyschła na słońcu; na blasze został biały pas soli."
  ]
 },
 "110": {
  "description": [
   "Brzeg płóciennego zadaszenia sprzedawca opuścił niżej, żeby z góry mewy nie dostrzegły ryb.",
   "Rybacy układają połów w oddzielnych skrzynkach. Na każdej jest nazwa łodzi, z której ją wyładowano.",
   "W chwili, gdy rozległo się bicie dzwonu, sprzedawczyni przerwała targowanie. Kupiec nadal czeka na odpowiedź."
  ]
 },
 "111": {
  "description": "Nieopodal młyna zatrzymała się kobieta w welonie. Kieruje wzrok ku ławce nad kanałem.",
  "thought": "„Zawsze stawałam właśnie tutaj, kiedy wracał mój mąż. Stąd najlepiej widać pomost.”"
 },
 "112": {
  "description": [
   "Na wieku dostrzec można ślady po kilkunastu nalepkach. Pod najstarszą ocalał adres farbiarni na południu.",
   "Kwit za składowanie wisi na żelaznym uchu. Pierwsza noc w magazynie jest bezpłatna.",
   "Okucia parzą w palce; po stronie zwróconej ku rzece żelazo jest jeszcze chłodne."
  ]
 },
 "113": {
  "description": "Na placu przed Komorą przewoźnicy potwierdzają podpisem, że pobrali zapłatę za dostarczony towar.",
  "entrance": true
 },
 "114": {
  "description": "Celnik podnosi małą wagę na wysokość oczu. Dno dzbana garncarza jest większe od obu szalek razem. Niekiedy i urzędnik musi przyznać, że coś się nie mieści.",
  "thought": "„Ten dzban trzeba ponieść na wagę przed Domem Miar.”"
 },
 "115": {
  "description": [
   "Kupcy kwitują tutaj odbiór towarów z barek. Przy niektórych nazwiskach zamiast podpisów odciski kciuków.",
   "Rozlany olej zakrył podpisy przy wypłatach. Pod światło można dostrzec bruzdy po stalówce.",
   "Wczorajszy wpis: trzy barki węgla dla huty szkła. Taka ilość wystarcza do zasilania pieców przez tydzień."
  ]
 },
 "116": {
  "description": [
   "Kobieta na liczydle sumuje opłaty portowe. Poszczególne rzędy paciorków odpowiadają różnym jednostkom wagi.",
   "Marta zagląda do księgi i porównuje ostatni wpis z liczbą skrzyń w magazynie.",
   "Trzy uderzenia od strony dzwonnicy. Paciorki na liczydle na moment przestają się przesuwać."
  ],
  "thought": "„Cztery w księdze, cztery w magazynie. Liczby nienaganne. Tylko coś jest bardzo nie tak.”"
 },
 "117": {
  "description": "Krople zastygłej smoły przy drzwiach szopy to pamiątka po uszczelnianiu rybackich łodzi.",
  "entrance": true
 },
 "119": {
  "description": [
   "Dyszle oparto o bruk. Na drewnie można dostrzec przetarcia w miejscach, gdzie woźnica mocuje uprząż.",
   "Rysy na podłodze urywają się przy burcie. Beczki wtaczano na pokład po dwóch pochyłych belkach.",
   "Beczki obłożono słomą. Na wybojach zapobiegnie obijaniu się jednej o drugą."
  ]
 },
 "120": {
  "description": "Klucznik ujmuje ciężką kłódkę w obie dłonie, by ślusarce łatwiej było wsunąć drut do zamka.",
  "thought": "„Chwilę jeszcze. Łapy mi już drżą, tak to ciąży.”"
 },
 "122": {
  "description": [
   "W jednym z oczek utkwiło białe pióro mewy. Przy samej linie lśnią rybie łuski.",
   "Drewniane pływaki wiszą na górnej lince. Każdy nosi ten sam wycięty nożem znak rybaka.",
   "Sieć od strony rzeki nadal jest mokra, część od miasta zdążyła stwardnieć na słońcu."
  ]
 },
 "123": {
  "description": "Bednarz klęczy przy beczce i dobija obręcz; po każdym uderzeniu sprawdza, czy spomiędzy klepek nadal sączy się woda.",
  "thought": "„Jeszcze uderzyć tutaj. Prawie nie przecieka.”"
 },
 "124": {
  "description": "Od drzwi destylarni aż do rynsztoka ciągnie się strużka wody o zapachu jałowca; z zakładu wypływają popłuczyny po myciu kadzi.",
  "entrance": true
 },
 "125": {
  "description": "Zielarka zrywa list z gałązki i podaje go wędrowcowi. Ten już zbliża go do ust.",
  "thought": "„Szybko, muszę mu powiedzieć, że to ma przyłożyć do odcisków, nie włożyć do ust!”"
 },
 "126": {
  "description": [
   "Pod wiązkami ziół rozłożone płótno wyłapuje osypujące się nasiona kopru.",
   "Najbliżej rybnego targu wisi koper; po zapachu łatwo poznać, skąd kupcy biorą przyprawy do zalewy.",
   "Na kartce przy suszącej się szałwii jest zamówienie z klasztoru na trzy pęczki."
  ]
 },
 "127": {
  "description": "Szlifierz oderwał rękę od tarczy. Podnosi lupę, spoglądając z zaciekawieniem na ślusarkę i jej kłódkę.",
  "thought": "„Pożyczę jej lupę. Lepiej zobaczy ułamany klucz w zamku.”"
 },
 "128": {
  "description": [
   "Oszlifowana kropla bursztynu wisi na stojaku. W środku zachowało się malutkie skrzydło muchy.",
   "Wisiorek ma wypukłą powierzchnię, która działa jak lupa. Przez kamień można dostrzec delikatne rysy na łańcuszku.",
   "Dość obrócić wisior ku słońcu, by po blacie przemknęła plamka miodowego światła."
  ]
 },
 "129": {
  "description": "W rowkach kamiennego progu młyna zalega mąka. Od strony kanału można dostrzec, gdzie zamokła od rozprysków wody.",
  "entrance": true
 },
 "130": {
  "description": "Młynarz próbuje zasłonić rozdarcie w worku; między jego palcami sypią się białe kryształki.",
  "thought": "„Sól! A gdzie jest moje ziarno?”"
 },
 "131": {
  "description": [
   "Woda naparła na łupinę zakleszczoną między deskami zasuwy i odwróciła ją do góry dnem.",
   "Świeże opiłki żelaza leżą na osi korby. W miejscu po wyjętym sworzniu został pusty otwór.",
   "Spod zasuwy tryska woda; w szumie ledwo da się rozróżnić głosy ludzi nad kanałem."
  ]
 },
 "132": {
  "description": "Szkutnik stawia wiosło sztorcem; za jego plecami ludzie ciągnący sieć cofają się wprost na łódź.",
  "thought": "„Trzeba ich ostrzec, nim któryś wyląduje w wodzie.”"
 },
 "133": {
  "description": [
   "Zwinięta sieć leży pod skrzyżowanymi wiosłami. Ze sznurka wisi parę zielonych nitek wodorostów.",
   "Przy burcie można dostrzec przetarcia po wyciąganej z wody sieci. Pod ławką leżą drewniane pływaki.",
   "Burta łodzi przylega do pomostu. W środku słychać kroki każdego, kto przechodzi po deskach."
  ]
 },
 "135": {
  "description": [
   "W szczelinie wyrosła paprotka, pod nierozwiniętym listkiem przemyka żuk.",
   "Poniżej runy w kamieniu wyryto drobny napis. Wygląda na to, że niedawno oczyszczono go z mchu.",
   "W zagłębieniach znaku zachował się wosk. Ktoś musiał robić tu odcisk runy na miękkiej tabliczce."
  ]
 },
 "137": {
  "description": [
   "Kropla wody zawisła pod dnem kubła; na kamieniach poniżej wygrzewa się jaszczurka.",
   "Od wewnątrz na ściance wiadra wycięto podziałkę. Przy każdej kresce jest liczba kwart.",
   "Skrzypienie korby schodzi w głąb kamiennej studni, a potem wraca w postaci echa."
  ]
 },
 "138": {
  "description": "Ochroniarz wykonał wypad, po którym ostrze jego miecza utkwiło w zębach trójzębu.",
  "thought": "„Obróci drzewce i po moim mieczu. Muszę uważać.”"
 },
 "139": {
  "description": [
   "Okruchy na stole przypominają ziarnka maku. Pod szkłem można dostrzec ostre krawędzie każdego z nich.",
   "Szlifierz segreguje kamienie wagowo. Kawałek rudy, choć niewielki, dorównuje ciężarem dwóm sporym kryształom.",
   "Na powierzchni surowego kryształu można dostrzec drobne pęknięcia. Każde z nich odbija światło pod innym kątem."
  ]
 },
 "140": {
  "description": "Pod drzwiami spichlerza można dostrzec rozsypane ziarno i niewielkie ślady mysich łapek.",
  "entrance": true
 },
 "142": {
  "description": "Od strony portowej wąskie drzwi prowadzą do dzwonnicy. Dzwonnik tędy chodzi do liny Dzwonu Mgły.",
  "entrance": true
 },
 "143": {
  "description": [
   "Na ramieniu kotwicy zaschła rzeczna glina. W glinie blisko liny są skorupki muszli.",
   "Na linie zawiązano supły co sążeń. Sternik może z ich pomocą zmierzyć głębokość przy brzegu.",
   "Lina wyżłobiła w żelaznym uchu głęboki rowek. Jedynie w tym miejscu metal jest wypolerowany do połysku."
  ]
 },
 "144": {
  "description": [
   "Oba proporce zdobi haftowany żaglowiec. Jeden wiatr właśnie rozwinął, pokazując cały wzór.",
   "W bramie w kamieniu pozostały dwa głębokie tory po kołach licznych wozów z portu.",
   "Nocą straż rozpala przy bramie ognisko. Nad paleniskiem kamień ściemniał od dymu."
  ],
  "entrance": true
 },
 "145": {
  "description": "Na szybach oranżerii skrapla się para. Przez prześwity można dostrzec posadzone w rzędach drzewka.",
  "entrance": true
 },
 "146": {
  "description": "Elza sięga różdżką nad ramieniem wieszczki, celując w sam środek kryształowej kuli.",
  "thought": "„Rozjaśnię kulę. Może wróżbę zobaczymy obie, a nie tylko ta, która siedzi najbliżej.”"
 },
 "147": {
  "description": [
   "Ważka na szerokim liściu lilii zanurza w wodzie czubki skrzydeł.",
   "Cztery kwitnące lilie. Pod każdą w wodzie lśni srebrna, niemal włosowata nić.",
   "Od brzegu przy dzwonnicy rozchodzą się fale, zatrzymane na wodzie przez czar czasu."
  ]
 },
 "148": {
  "description": "Kobieta obraca małe lustro w dłoni. W srebrnej tafli przemyka brzeg sadzawki.",
  "thought": "„Trochę na lewo. Jeszcze. Wszystkie cztery lilie muszą się zmieścić w tafli.”"
 },
 "149": {
  "description": [
   "Zwierciadło pochylono ku wodzie. Widać w nim sadzawkę oraz lilie przy brzegu.",
   "Na cokole znak kotwicy. Pod ramą, od strony sadzawki, niewielka dziurka od klucza.",
   "Srebrzenie odłazi w jednym rogu. Zamiast odbicia prześwituje zza szkła fragment muru."
  ]
 },
 "150": {
  "description": "Strażnik kuca za kamiennym słupkiem i ostrożnie wychyla głowę. Po drugiej stronie słupka sterczy czubek miecza.",
  "thought": "„Ostrze wystaje zza słupka! Cofnąć, zanim mnie spostrzegą.”"
 },
 "151": {
  "description": [
   "Róża znalazła sobie drogę między kamieniami. Najniższy kwiat rozkwitł po wewnętrznej stronie studni.",
   "Na dnie lśnią monety. Na najstarszych nadal da się odczytać imię dawnego króla.",
   "Do mokrych kamieni przylgnęły płatki róż. Parę wpadło do wiadra i woda nabrała kwiatowego zapachu."
  ]
 },
 "153": {
  "description": "Zielarka klęczy przy kępce ziół. Do koszyka odkłada jedynie najmłodsze listki z samych czubków.",
  "thought": "„Jeszcze dwie gałązki, nim zacznie podlewać. Byle zdążyć.”"
 },
 "154": {
  "description": [
   "Na skraju liścia tkwi lepka kropla o zapachu roztartej mięty.",
   "Ogrodnik na dwóch osobnych tabliczkach zanotował dzień siewu i dzień przesadzenia do donicy.",
   "Spod liści bije chłód. W cieniu na kamiennym brzegu donicy wciąż utrzymuje się szron."
  ]
 },
 "156": {
  "description": [
   "Pryzmat maluje na bruku barwną smugę, przez którą biegnie kolumna mrówek.",
   "Mosiężna stopka nosi datę wykonania oprawy. Data na szkle jest o dziesięć lat późniejsza.",
   "W lewej ściance w pełni rozwinięta róża. W prawej ten sam kwiat, lecz dopiero otwiera płatki."
  ]
 },
 "157": {
  "description": "Za plecami lutnisty kroczy mniszka, osłaniając dłonią świecę przed podmuchem wiatru.",
  "thought": "„Jeszcze kawałek do bramy. Potem pod murem, gdzie wiatr nie zdmuchnie świecy.”"
 },
 "158": {
  "description": "Kosze na chleb stoją przy furcie klasztornej. Bracia wypiekają go dla mieszkańców dzielnicy.",
  "entrance": true
 },
 "160": {
  "description": "Od dzwonnicy przez staw aż po szklarnię niesie się sygnał zmiany dla ogrodników.",
  "entrance": true
 },
 "161": {
  "description": [
   "Między pędami bluszczu utkwiła cienka gałązka z wieńca. Przy jej końcu wciąż można dostrzec węzełek ze wstążki.",
   "Bluszcz zarósł nazwisko. Każdej wiosny rodzina wycina go z liter i przywraca im złotą barwę.",
   "Świeży wieniec leży na grobie. Na wstędze nadal można dostrzec zagięcia w miejscach, w których ją złożono."
  ]
 },
 "162": {
  "description": "Kamieniarz przykłada dłuto do kamiennego bloku; przed każdym uderzeniem zerka na grabarza, który pozuje obok posągu.",
  "thought": "„Jeśli jeszcze wyżej uniesie brodę, będę rzeźbić nie twarz, tylko gardło.”"
 },
 "163": {
  "description": [
   "Z jednej łodyżki kamieniarz wyprowadził trzy spirale, naśladując skręcone młode pędy paproci.",
   "W najgłębszym rowku rośnie mech. Pod nim ślad dłuta ocalał lepiej niż na całej reszcie kamienia.",
   "W najgłębszym załamaniu spirali dłuto pozostawiło miejsce, gdzie ocalała resztka złocenia."
  ]
 },
 "164": {
  "description": "Rzeźbiarka z przymkniętym okiem zestawia kamienną twarz z profilem grabarza. Ręką wskazuje kamieniarzowi miejsca do poprawienia.",
  "thought": "„Odrobinkę ująć z nosa. Reszta już podobna.”"
 },
 "165": {
  "description": [
   "Rycerz opiera dłonie na mieczu; we wgłębieniu między jego kciukami zebrała się deszczówka.",
   "Na ramieniu posągu można dostrzec jaśniejszy szew. Kamieniarz wstawił nowy kawałek płaszcza w miejsce utrąconego.",
   "Dotyk przechodniów wygładził brzeg miecza na połysk. Podobno kto go dotknie, nie straci odwagi w potrzebie."
  ]
 },
 "167": {
  "description": [
   "Darczyńca podarował miastu sześć jabłoni. Dochód z owoców ma finansować dzieciom śniadania w szkole.",
   "Pod znakiem wagi wyszczególniono dary każdego młynarza. Sumę worków zboża dopisano na marginesie.",
   "Księga otwarta na znaku wagi. Zakładka rozdziela dary czynione za życia od darów wchodzących w życie po śmierci."
  ]
 },
 "168": {
  "description": "Kondukt ruszył w stronę klasztoru, a wdowiec nadal stoi obok grobu. Wtula twarz w futrzany kołnierz płaszcza.",
  "thought": "„Jeszcze wczoraj śpiewała przy śniadaniu. Jak to szło? Dlaczego nie pamiętam?”"
 },
 "170": {
  "description": "W szczelinach progu warsztatu lśnią mosiężne opiłki. Czeladnik wymiótł je spod stołu na ulicę.",
  "entrance": true
 },
 "171": {
  "description": "Pszczelarz unosi jeden koniec ramki; przez siatkę kapelusza wypatruje na plastrze pszczelej matki.",
  "thought": "„Była tu przed chwilą. Gdzie teraz poleciała?”"
 },
 "172": {
  "description": [
   "Pod wylotem ula zawisła pszczoła; na każdej tylnej nóżce niesie sporą kulkę pyłku.",
   "W słomianym splocie lśnią resztki wosku. W tym miejscu pszczoły przymocowały plastry do ściany ula.",
   "Od wylotu ciągnie dymem z próchna. Przed otwarciem ula pszczelarze uspokajają nim rój."
  ]
 },
 "173": {
  "description": "Pielęgniarka uklękła przy uzdrowicielce. Przytrzymując jej dłoń, owija nadgarstek płótnem.",
  "thought": "„Palce bledną. Bandaż za ciasny, trzeba go poluzować.”"
 },
 "174": {
  "description": "Futrynę po obu stronach wytarto na wysokości bioder, gdy sanitariusze latami przeciskali tędy nosze z chorymi.",
  "entrance": true
 },
 "175": {
  "description": "Przed Lecznicą Teo siedzi na stołeczku. Kobieta podsuwa mu bukiet, nad którym się pochyla.",
  "thought": "„Chciałbym wziąć kwiaty. Tylko ta ręka tak okropnie piecze.”"
 },
 "176": {
  "description": [
   "Na tarczy srebrzysta smuga po ślimaku ciągnie się od brzegu aż do wskazówki.",
   "Między godzinami wyryto drobniejsze kreski; w pogodny dzień zegar pozwala odmierzać kwadranse.",
   "Dwa dzwonki wycięte na tarczy oznaczają porę porannych i wieczornych modlitw."
  ]
 },
 "177": {
  "description": "Z boku Świątyni stoi drabina; z najwyższego szczebla można dosięgnąć lampy na murze.",
  "entrance": true
 },
 "178": {
  "description": "Kapłanka ze słoneczną laską prowadzi kondukt, ale zwalnia, widząc wdowca pozostającego przy grobie.",
  "thought": "„Zaczekamy za zakrętem. Niech pobędzie z nią jeszcze chwilę sam.”"
 },
 "179": {
  "description": [
   "Pod znakiem słońca ktoś zostawił złożoną chustkę. Przez cienki len można dostrzec zarys kilku kłosów.",
   "Na brzegu obrusa wyhaftowano nazwiska ofiarodawców. Dwa ostatnie wyróżniają się barwą użytej nici.",
   "O świcie światło wędruje wzdłuż złotych promieni słonecznej tarczy i jako pierwszą oświetla środkową świecę."
  ]
 },
 "180": {
  "description": [
   "Na szczeblach drabiny nie ma ani złotego pyłu, ani odcisków ptasich łapek.",
   "Z najwyższego szczebla rozciąga się widok na drogę przez Ogrody. Sadzawki zza muru nie sposób zobaczyć.",
   "Latarnik nosi u pasa zapasowy knot i szczypce do zdejmowania gorących kloszy."
  ],
  "thought": "„Jeszcze jeden szczebel. Tylko bez patrzenia w dół.”"
 },
 "181": {
  "description": [
   "W miękkim wosku ugrzęzło nasionko mniszka. Nad powierzchnię sterczy jedynie kępka białego puchu.",
   "Równomierne nacięcia na świecy pozwalają odmierzać czas. Wosk spala się między kreskami przez jedną wartę.",
   "Płomień ciągnie do wyjścia z wnęki. Przeciąg wpada przez szczelinę z tyłu kapliczki."
  ]
 },
 "183": {
  "description": [
   "Zakrywałoby oliwny płomyk: wygięte szkło, grubsze przy podstawie. Odłamek małej lampki.",
   "Na spodzie obręczy ocalała sygnatura huty, odciśnięta jeszcze w miękkim szkle.",
   "W najgrubszym kawałku szkła coś się żarzy. Kiedy osłoni się go dłonią, blask nie znika."
  ]
 },
 "184": {
  "description": "Szaman umyka przed różdżką Elzy, chroniąc poroże dłonią. Do stolika wieszczki zostało mu bardzo niewiele miejsca.",
  "thought": "„Tu za ciasno na moje poroże. Zaraz przewrócę stolik.”"
 },
 "185": {
  "description": "Przy wejściu do Krypty wywieszono przepisy spadkowe; w tym miejscu Gildia rozpatruje sprzeciwy wobec wykonania testamentu.",
  "entrance": true
 },
 "187": {
  "description": [
   "W podróżnym kufrze pachnie suszonymi jabłkami. Parę plasterków wpadło pod podszewkę.",
   "Pękniętą deskę od spodu połatano kawałkiem wieka po skrzyni wina.",
   "Pod wiekiem można dostrzec szyjki szklanych flaszek. Podróżnik owinął je wełną, by się nie potłukły."
  ]
 },
 "188": {
  "description": [
   "Wróble wcisnęły trawę i puch w zagłębienia między wyrzeźbionymi kamiennymi piórami. Znalazły sobie świetne miejsce.",
   "Środek przejścia pod łukiem wytarły lata chodzenia. Po bokach są jeszcze wyraźne ślady dłuta.",
   "Między skrzydłami rozbłyskuje kryształ. Za każdym błyskiem kamień poniżej na chwilę robi się ciepły."
  ],
  "entrance": true
 },
 "189": {
  "description": "Wieszczka schyla się nad stolikiem. Osłania kulę, gdy Elza wyciąga różdżkę.",
  "thought": "„Oby z tym żarem nie przesadziła. Kula pęknie mi w dłoniach.”"
 },
 "190": {
  "description": [
   "W kamieniu odcisnęła się muszla; w jej rowkach wiatr osadził drobiny piasku z ogrodowych alejek.",
   "Kamienne stopnie obelisku osiadły z jednej strony; w najniższym miejscu po deszczu stoi woda.",
   "U podstawy kamień od strony bramy jest cieplejszy. Różnica zanika stopniowo ku górze."
  ]
 },
 "191": {
  "description": [
   "Woda wyżłobiła w piasku oczko, w którym kręci się łupinka bukowego orzeszka.",
   "Pod progiem źródła odkładały się cienkie warstwy wapienia. W każdej zostały ślady niewielkich liści.",
   "Pod występem skalnym, na mchu ponad poziomem wody, błyszczą krople rosy."
  ]
 },
 "192": {
  "description": [
   "W spoinach między płytami rośnie trawa. Świeże pęknięcie jest jeszcze zupełnie puste.",
   "Przez szczelinę widać starszą drogę pod brukiem. Drobniejsze kamienie ułożono w jodełkę.",
   "Smuga światła biegnie od bramy do pęknięcia w ziemi. Przez chwilę niknie pod kamieniem, potem wychodzi z drugiej strony."
  ]
 },
 "193": {
  "description": [
   "Pod gałązkami widnieją trzy nakrapiane jajka. Pomiędzy nimi błyska złoty pył.",
   "Gniazdo wyścielono między innymi gazetą. W ocalałym kawałku rubryki portowej widać ceny zboża sprzed tygodnia.",
   "Gdy zegar bije, zewnętrzne gałązki drżą. W środku trzy jajka na grubej warstwie puchu mają o wiele spokojniej."
  ]
 },
 "201": {
  "description": "Piekarz podaje zakonnicy ciepły bochenek. Przekłada go z dłoni na dłoń, by nie poparzyć palców.",
  "thought": "„Następnym razem odczekam, aż chleb ostygnie. Własne palce też mam tylko jedne.”"
 },
 "202": {
  "description": "Uczeń walczy z jasnymi okruchami na bruku. Przy każdym pociągnięciu miotły drobiny wyskakują spomiędzy witek.",
  "thought": "„Zmiatam, zmiatam, a na bruku same białe smugi. To nie zamiatanie, to rozprowadzanie kredy.”"
 },
 "203": {
  "description": "Skrzypek gra coraz szybciej. Zerka na tancerkę, by sprawdzić, czy nadąża za melodią.",
  "thought": "„Ręka mi już odpada, a ją najwyraźniej wciąż bawi mój los.”"
 },
 "204": {
  "description": "Pieśniarz odchyla głowę i rozkłada ramiona; za jego plecami marionetka naśladuje każdy jego ruch.",
  "thought": "„Najsmutniejsza zwrotka całej pieśni. Z czego, na litość, oni się śmieją?”"
 },
 "205": {
  "description": "Krawiec otoczył pas klienta miarką i cierpliwie czeka, aż rymarz przestanie wciągać brzuch.",
  "thought": "„Dwa palce więcej w pasie. Klient założy kaftan także po obiedzie, a nie tylko przed.”"
 },
 "206": {
  "description": "Kwiaciarka przypina kwiat do sukni karczmarki. Ostrze szpilki przechodzi zaraz obok palców trzymających kufel.",
  "thought": "„Niechże odłoży kufel. Do zapinania szpilki potrzebuję, żeby choć raz stała bez ruchu.”"
 },
 "207": {
  "description": "Herold przykłada trąbkę do ust, nadyma policzki. Koniec instrumentu z chorągiewką wypada niebezpiecznie blisko kuglarza.",
  "thought": "„Już się kłaniają! Dmuchać, moja kolej.”"
 },
 "208": {
  "description": "Tancerka unosi spódnicę i obraca się na palcach; z każdym obrotem jest o krok bliżej skrzypka.",
  "thought": "„Znów przyspiesza. No, zobaczymy, kto pierwszy usiądzie ze zmęczenia.”"
 },
 "209": {
  "description": "Karczmarka nachyla się ku kwiaciarce; w przechylonym kuflu piana sięga już samego brzegu.",
  "thought": "„Jeszcze jeden krok i całe piwo będę miała w butach.”"
 },
 "210": {
  "description": "Hodowca próbuje zagrodzić kurze drogę rozłożonymi rękami. Kura wybiera drogę pod parasolem.",
  "thought": "„Co rano ta sama kura! Gdy znajdę dziurę w płocie, osobiście ją zatkam.”"
 },
 "211": {
  "description": "Szachista pochylił się nad kwitem, który chwilę temu zdjął z nogi pocztowego gołębia.",
  "thought": "„Gram z Hilarym od rana. Kurier? Przecież żadnego przy stoliku nie było.”"
 },
 "212": {
  "description": "Parasolarz opuszcza otwarty parasol aż do ziemi. Spod płótna sterczy łebek kury.",
  "thought": "„Spokojnie, tylko nie przytnąć jej ogona.”"
 },
 "213": {
  "description": "Chłopiec trzyma obręcz przy nodze. Od lalkarza dzieli go niewielka odległość, a twarzą zwrócony jest ku kuglarzowi.",
  "thought": "„Stąd widzę kukiełki i kuglarza. Cudownie, niczego nie przegapię!”"
 },
 "214": {
  "description": "Dziewczyna obu dłońmi przytrzymuje pergamin, pilnując każdej cyfry w zaproszeniu ślubnym.",
  "thought": "„Niech ten ślub wreszcie się odbędzie. Goście już w drodze, a przecież nie każę im zawracać.”"
 },
 "215": {
  "description": "Lalkarz porusza palcami, a pajac rozkłada ramiona zupełnie jak pieśniarz.",
  "thought": "„Na ostatnim słowie kukiełka łapie się za serce. Żeby tylko zdążyć pociągnąć sznurek.”"
 },
 "216": {
  "description": "Zakonnica odsłoniła serwetę i obraca bochenek w koszu tak, by zmieścić także drugi.",
  "thought": "„Dla wszystkich wystarczy. Siostrze kucharce dam obie piętki, zasłużyła.”"
 },
 "217": {
  "description": "Moneta radnej na jednej szalce, odważnik na drugiej. Wekslarz pokazuje, że moneta okazuje się lżejsza.",
  "thought": "„Za mało srebra. Ktoś chyba opiłował monetę przy brzegu.”"
 },
 "218": {
  "description": "Rymarz wciąga brzuch i opiera dłonie na biodrach. Miarka krawca na razie luźno otacza jego pas.",
  "thought": "„Jeszcze mierzy? Ile części ciała trzeba człowiekowi wymierzyć, żeby wreszcie skończyć?”"
 },
 "219": {
  "description": "Sędzia usiłuje przywrócić porządek młotkiem. Radna i wekslarz zagłuszają się nawzajem, z uporem godnym lepszej sprawy.",
  "thought": "„Po kolei! Przysięgam, jeszcze raz im to powiem i sam nie będę pamiętał, o co się sądzą.”"
 },
 "220": {
  "description": "Skryba oparł kartkę na kolanie. Pod koniec strony stawia już tak drobne litery, że ledwie da się je odczytać.",
  "thought": "„Jeszcze jeden wiersz się zmieści. Oby rektorce skończyły się rozkazy, bo mnie kończy się papier.”"
 },
 "221": {
  "description": "Iluzjonista prezentuje królika ponad kapeluszem, przy okazji bardzo troskliwie chroniąc palce przed jego siekaczami.",
  "thought": "„Oho, już tak patrzy. Dam mu marchewkę, póki jeszcze chce współpracować.”"
 },
 "222": {
  "description": "Dziewczyna przerwała zamiatanie. Okruchy pod miotłą lśnią dokładnie tak jak palce Erazma.",
  "thought": "„Dopiero co zamiatałam! Czy ten bruk zaczął sam produkować kurz?”"
 },
 "223": {
  "description": "Laborantka odskakuje przed strumieniem wody z donicy; na szkłach okularów ma już kilkanaście kropel.",
  "thought": "„Nic nie widzę. Chusteczka! Gdzie ją schowałam?”"
 },
 "224": {
  "description": "Astronom wspiera się na lasce; na drugiej dłoni trzyma model nieba i kciukiem przesuwa jedną z planet.",
  "thought": "„Za miesiąc zaćmienie, jeżeli rachunki się zgadzają.”"
 },
 "225": {
  "description": "Rycerz wykonuje wypad. Jego klinga ślizga się wzdłuż miecza przeciwnika aż niebezpiecznie blisko dłoni.",
  "thought": "„Niech odsłoni lewe ramię. Wtedy mam szansę.”"
 },
 "226": {
  "description": "Flecista przymknął oczy i uwalnia kolejny otwór instrumentu. Próbuje dopasować nutę do dźwięku dzwonka.",
  "thought": "„Jeszcze lekko przyciszyć oddech. Już niemal ta sama nuta.”"
 },
 "227": {
  "description": "Łucznik klęczy przy pękniętym łuku. Wodzi palcem wzdłuż szczeliny, aż trafia na malutki sęk.",
  "thought": "„Drzazga pod paznokciem, łuk pęknięty aż po uchwyt. Wspaniale.”"
 },
 "228": {
  "description": "Krasnolud zadziera głowę, by zajrzeć pod łapy królika. Rozpoznaje wstążkę wokół ronda kapelusza.",
  "thought": "„Miała być jedna sztuczka. Jak królik pogryzie podszewkę mojego kapelusza, iluzjonista zapłaci.”"
 },
 "229": {
  "description": "Szklarka unosi wazon obiema rękami i przypatruje się szyjce kolby, którą pokazuje jej alchemiczka.",
  "thought": "„Rozgrzeję sam brzeg szkła, wyciągnę wąski dzióbek. W gruncie rzeczy proste.”"
 },
 "230": {
  "description": "Uczeń rozwija przed mentorką zwój. Na razie dostrzec można jedynie tytuł pracy i nazwisko autora.",
  "thought": "„Dwie litery! Już w pierwszym słowie. A obliczenia sprawdzałem trzy razy.”"
 },
 "231": {
  "description": "Łuczniczka przykuca przy drugim końcu złamanego łuku; na szczęk mieczy odruchowo chowa głowę między ramionami.",
  "thought": "„Jeszcze jeden ich wypad i nas staranują. Pod mur, i to zaraz.”"
 },
 "232": {
  "description": "Gdy sokół zbliża wyciągnięte szpony, sokolniczka wystawia rękawicę i ugina odrobinę łokieć.",
  "thought": "„Mam cię, mała. Spokojnie, schowaj skrzydła.”"
 },
 "233": {
  "description": "Filozof odlicza kolejne kule modelu, po czym wskazuje pustą przestrzeń pomiędzy dwiema planetami.",
  "thought": "„Wszystko pięknie, tylko zapomnieli o jednej planecie. Tej pod naszymi nogami.”"
 },
 "234": {
  "description": "Goniec przysiadł za kupcem na moście i ostrożnie podważa paznokciem węzeł na sakiewce kupca.",
  "thought": "„Jeszcze supeł. Nie odwracaj się, proszę, nie teraz.”"
 },
 "235": {
  "description": "Palacz wypuścił kółko dymu. Minę profesora dostrzegł na tyle wcześnie, by szybko odsunąć fajkę.",
  "thought": "„Skąd ten wiatr? Stanę z drugiej strony, bo wypalę pół fajki profesorowi w nosie.”"
 },
 "236": {
  "description": "Rybak zapiera się piętami i mozolnie nawija wyciągnięte odcinki sieci na przedramię.",
  "thought": "„Jak na same ryby, stanowczo za ciężka. Sieć chyba zaczepiła o coś na dnie.”"
 },
 "237": {
  "description": "Woda wylewana z wiadra strumykiem po kamieniach zmierza pod buty kapitana.",
  "thought": "„Trzeci raz proszę! Mapa go pochłonęła bez reszty. Niech się odsunie.”"
 },
 "238": {
  "description": "Marynarz wsparty na kuli pokazuje Róży wrota śluzy, a następnie bardzo wymownie unosi pojedynczy palec.",
  "thought": "„Różo! A niech to, przez huk wody chyba mnie nie słyszy.”"
 },
 "239": {
  "description": "Kapitan wczytuje się w mapę, prawie dotykając jej nosem. U jego nóg rośnie kałuża wylanej wody.",
  "thought": "„Aha. Mapa do góry nogami. Przystań, z grubsza rzecz biorąc, jest tam.”"
 },
 "240": {
  "description": "Karczmarka przytrzymuje beczkę za brzeg. Młotek bednarza uderza zaraz obok jej palców.",
  "thought": "„Przytrzymam z drugiej strony. Może wtedy da się to zrobić.”"
 },
 "241": {
  "description": "Powroźniczka pomaga rybakowi. Oboje przechylili się w tył, napinając sieć własnym ciężarem.",
  "thought": "„Jeszcze trochę i sieć wreszcie będzie na brzegu.”"
 },
 "242": {
  "description": "Garncarz ostrożnie podsuwa celnikowi zdobiony dzban; na widok maleńkiej wagi zatrzymuje się w pół kroku.",
  "thought": "„Dwa tygodnie malowałem te kwiaty. Na takiej szalce dzbana nie postawię.”"
 },
 "243": {
  "description": "Róża nad balią wyczuwa przez mokre płótno coś w kieszeni koszuli. Wyciąga złożoną kartkę.",
  "thought": "„Jak dobrze, że zajrzałam do kieszeni, nim wzięłam się za pranie.”"
 },
 "244": {
  "description": "Żaglomistrzyni schyla się nad rozdarciem w sieci. Ledwie przewlekła nić przez pierwsze oczko, a rybak już ciągnie za drugi koniec.",
  "thought": "„Niechże przestaną ciągnąć, choć przez sekundę. Jak mam zrobić ten węzeł?”"
 },
 "245": {
  "description": "Żniwiarz w słomkowym kapeluszu podnosi swój koniec worka. Szew tymczasem rozchodzi się coraz szerzej.",
  "thought": "„Im wyżej worek, tym więcej z niego leci. Zaraz połowę ziarna zostawię na placu.”"
 },
 "246": {
  "description": "Kuszniczka rozgląda się na boki. Trzyma broń w poprzek piersi, by o nikogo nie zawadzić.",
  "thought": "„Miałam od bramy prosto do Spichlerza. Prosto, jasne. Tylko którędy?”"
 },
 "247": {
  "description": "Handlarz solą zbiera z ziemi odrobinę białych kryształków przy młynarzu i rozciera je między palcami.",
  "thought": "„To moja sól! Młynarz dostał worek dla gospody.”"
 },
 "248": {
  "description": "Wędrowiec wsparty na kiju wyciąga wolną dłoń ku listkowi podawanemu przez zielarkę.",
  "thought": "„Żuć czy przyłożyć do pięty? Trzeba było dopytać zielarkę.”"
 },
 "249": {
  "description": "Harpunnik zacisnął obie dłonie na trójzębie, w którego rozwidlenie złapał ostrze miecza. Teraz obraca drzewce.",
  "thought": "„Wystarczy obrócić drzewce o ćwierć obrotu. Puści wtedy rękojeść.”"
 },
 "250": {
  "description": "Muzykant chowa się za bębnem. Wychyla głowę jedynie na tyle, by widzieć walczących.",
  "thought": "„Jak przedziurawią skórę, dziś wieczorem będę grał chyba na własnym brzuchu.”"
 },
 "251": {
  "description": "Bosman wysuniętą ręką wskazuje rybakom wolny kawałek nabrzeża.",
  "thought": "„Odprowadzę ich od łodzi. Jeden fałszywy krok i któryś wpadnie do wody.”"
 },
 "252": {
  "description": "Dziewczyna z konewką podlewa zioła przy koszyku. Rękaw zielarki mija strumień wody dosłownie o włos.",
  "thought": "„Poczekam, aż skończy zbierać. Wczoraj i tak podlałam jej oba rękawy.”"
 },
 "253": {
  "description": "Uzdrowicielka nadstawia obolały nadgarstek do opatrzenia, mocno trzymając się drugą ręką krzesła.",
  "thought": "„Teraz poczułam, jak mocno uciska taki opatrunek.”"
 },
 "254": {
  "description": "Koźlarz przyciąga kozę do siebie, ale zwierzę wyciąga szyję i wącha obrożę psa.",
  "thought": "„Zaraz ją odciągnę. Wczoraj zeżarła mi pasek od sandała.”"
 },
 "255": {
  "description": "Bartniczka trzyma z drugiej strony ramkę plastra i wypatruje wśród robotnic pszczołę o długim odwłoku.",
  "thought": "„Mam matkę! O, siedzi tuż przy jego kciuku.”"
 },
 "256": {
  "description": "Idący za kapłanką lutnista pochylił głowę i cichutko powtarza od początku melodię na strunach.",
  "thought": "„Ostatnią zwrotkę zawsze śpiewała ze mną. Dzisiaj zaśpiewam ją dla niej sam.”"
 },
 "257": {
  "description": "Pomocnik obładowany płótnem biegnie tak energicznie, że najwyższa warstwa zaczyna się zsuwać.",
  "thought": "„Nic zza tych płócien nie widzę. Mogłem zrobić dwa kursy, ale nie, trzeba było być bohaterem.”"
 },
 "258": {
  "description": "Kadzielnica mnicha porusza się w takt kroków. Niesiony wiatrem dym uparcie zmierza ku mniszce ze świecą.",
  "thought": "„Przejdę na drugą stronę, bo zaraz okadzę ją prosto w oczy.”"
 },
 "259": {
  "description": "Grabarz z łopatą u boku prezentuje wypiętą pierś i dumnie podniesioną brodę. Poza wymaga niemało cierpliwości.",
  "thought": "„Grób wykopię bez słowa skargi, ale taki kwadrans stania bez ruchu to tortura.”"
 },
 "260": {
  "description": "Kobieta pochyla się nad Teo i trzyma bukiet pod jego nosem, by nie musiał poruszać ręką.",
  "thought": "„Jeden kwiatek zostawię chłopcu. Resztę dostanie jego siostra.”"
 },
 "261": {
  "description": "Mężczyzna skraca smycz, nawijając ją na dłoń. Pies tymczasem nieśmiało zbliża nos do pyska kozy.",
  "thought": "„Tyle czasu, a on nawet nie szczeknął. Mój pies? Dziwne.”"
 },
 "301": {
  "description": [
   "Na skrzynce mosiężny liść. Poczta odciska taki sam na kwitach odbioru.",
   "Na dnie list dla rodziny rybaka. Z koperty wypadło parę ziaren grubego piasku.",
   "Przy klapce skrzynki zastygł wosk, obok wypisano godziny odbioru korespondencji."
  ]
 },
 "302": {
  "description": [
   "Ogrodnik zaznaczył na planie, gdzie posadził młode drzewa; przy każdej sadzonce wpisał jej nazwę.",
   "Drobne strzałki pokazują, którędy woda z rzeki zasila sadzawkę; przy ostatnim rozwidleniu narysowano zastawkę.",
   "Drobne płomyki wzdłuż głównej alei na planie Ogrodów oznaczają rozmieszczenie ulicznych latarni."
  ]
 },
 "303": {
  "description": [
   "W kuble lśnią drobne rybki. Rybak trzyma je w wodzie, by zostały żywe do czasu połowu.",
   "Mokre płótno przykrywa drobne rybki. Bez takiej osłony w upale przynęta nie przetrwałaby do południa.",
   "Krople wody zastygły w locie nad brzegiem przechylonego kubła."
  ]
 },
 "304": {
  "description": [
   "W donicy są dwa młode pędy. Ogrodnik związał je miękką wstążką, by rosły prosto.",
   "Na pniu pod koroną można dostrzec ślad szczepienia. Gałęzie pełne owoców są o wiele młodsze niż samo drzewko.",
   "Skórka jednej z cytryn pękła przy ogonku; z tak bliska zapach olejku aż szczypie w nos."
  ]
 },
 "305": {
  "description": [
   "Na tych paczkach można dostrzec daty nadania i nazwy ulic. Wszystkie czekają na popołudniowy kurs.",
   "Kartka z wagą i należną opłatą wisi przy każdej paczce. Pieczęć pisarza zachodzi na obie rubryki.",
   "Krzesiwo i krzemień leżą w jednej z paczek. Nadawca owinął je osobno, by nie uderzały o siebie po drodze."
  ]
 },
 "306": {
  "description": [
   "Gołębi puch został między prętami. Pod klatką można dostrzec zapas pustych tulejek na wiadomości.",
   "Na klatce rozpisano gołębie loty. Pierwsze ptaki przylatują z portu o świcie z wiadomością o poziomie rzeki.",
   "Gołąb na daszku napuszył pióra. Klatka nadal kołysze się na haku."
  ]
 },
 "307": {
  "description": [
   "Na nóżce gołębia można dostrzec pustą tulejkę. W środku został skrawek papieru z pocztową pieczęcią.",
   "Na obrączce jest znak portu. Tutejsi kupcy przesyłają gołębiami wiadomości o cenach zboża.",
   "Gołąb przywarł do daszku klatki. Parę kroków dalej na rękawicy sokolniczki ląduje sokół."
  ]
 },
 "308": {
  "description": [
   "Sól na dnie skrzynki zbiła się w grudki; przy ściankach drewno jest wilgotne.",
   "Drewniana miarka leży w skrzynce. Nacięcie na jej brzegu wyznacza porcję soli na jedną warstwę śledzi.",
   "Sól pod wiekiem pozostaje sucha. W promieniu wpadającym przez szparę jasno błyszczy."
  ]
 },
 "309": {
  "description": [
   "W szczelinie między kamieniami pod ławką wyrosła młoda trawa; przy brzegu ławki źdźbła są przygniecione.",
   "Oparcie ławki nosi datę otwarcia mostu. Dopisano obok, jaka była wtedy opłata za przejazd wozem.",
   "Z ławki można dostrzec oba brzegi. Cichy plusk wiosła niesie się tutaj znacznie dalej niż turkot wozów z mostu."
  ]
 },
 "310": {
  "description": [
   "Parę okruszków chleba leży pod zwojem płótna. Na tkaninie odcisnęły się deski ławki.",
   "Zewnętrzna warstwa płótna jest sucha, ale między kolejnymi zwojami nadal tkwi wilgoć.",
   "Z jednego końca płótna ktoś odpruł krajkę; z takich pasków gospodynie skręcają knoty do lampek."
  ]
 },
 "311": {
  "description": [
   "Tuż przy listku na skórze bębna jest nowe wgniecenie. Obie pałeczki grzecznie leżą obok.",
   "Bębniarz nacina obręcz po każdym występie. Wieczorem wypłacają mu po srebrniku za kreskę. Nadzwyczaj praktyczna rachunkowość.",
   "Kurz na membranie ułożył się w kręgi. Skóra nadal drży, choć nikt nie trzyma pałeczek."
  ]
 },
 "312": {
  "description": [
   "Oba miecze mają tępe krawędzie. Na drewnianych rękojeściach można dostrzec ślady wielogodzinnych ćwiczeń.",
   "Ołowiany krążek przy lżejszej głowicy wyrównał masę obu mieczy.",
   "Tuż nad rękojeścią można dostrzec ślady młota. Płatnerz wyprostował klingę, póki metal był gorący."
  ]
 },
 "313": {
  "description": [
   "Dwie połówki orzecha tkwią w hełmie kukły. Jedna zaklinowała się w szczelinie przyłbicy.",
   "Na tarczy kukły można dostrzec parę trafień. Wszystkie są na tej samej wysokości, ledwie pół łokcia nad ziemią.",
   "Blaszany hełm pękł przy krawędzi; przy każdym uderzeniu słychać krótki, chrapliwy brzęk."
  ]
 },
 "314": {
  "description": [
   "Przewieszona przez brzeg gałązka zachowała wszystkie pąki. Kwiaty rozwinęły się jedynie po słonecznej stronie wazonu.",
   "Pod spodem kamiennej czaszy można dostrzec pęknięcie spięte dwiema klamrami. Trzymają już od kilku zim.",
   "Od strony ulicy na kwiatach osiadły drobiny sadzy; od strony rzeki płatki są czyste."
  ]
 },
 "315": {
  "description": [
   "Kredowe kreski na końcach desek pokazują, jak cieśla zamierza złożyć dziób łodzi.",
   "Cienkie listewki leżą między deskami. Dzięki nim drewno schnie równomiernie i nie paczy się w stosie.",
   "Długie wióry cieśla odkłada osobno; kiedy wyschną, posłużą za rozpałkę w piecu."
  ]
 },
 "316": {
  "description": [
   "Na drogowskazie do rynku dopisek: w dni targowe wozy mają jeździć objazdem.",
   "Ktoś uzupełnił nazwę nabrzeża o wskazówkę, którym mostem wolno przeprawiać się z ładunkiem.",
   "Złocone litery na desce wytarły się od deszczu; po zmroku drogę do kaplicy łatwiej znaleźć po świetle świec."
  ]
 },
 "317": {
  "description": [
   "W kolbie pływają płatki róż; na końcu zwiniętej rurki pachnie już wodą różaną.",
   "Kreska na menzurce mówi, do jakiej wysokości ma się zebrać płyn w ciągu godziny pracy aparatu.",
   "W miedzianej wężownicy ciepła para zamienia się w wodę; przy samym wylocie metal jest już zimny."
  ]
 },
 "318": {
  "description": [
   "Z dziurki w worku wysypało się ziarno. Pierwszy wróbel już je zauważył.",
   "Każdy worek ma sznurek swojej barwy. Taki sam odcinek przędzy młynarz mocuje do kwitu właściciela ziarna.",
   "W świetle poranka nad workami można dostrzec obłok mąki. Na belce młyna wypalono przestrogę przed otwartym ogniem."
  ]
 },
 "319": {
  "description": [
   "Jedna ze strzałek wskazuje drogę z Ogrodów do miasta; obok napisu wyryto liczbę mil do rynku.",
   "Stary kamień milowy stoi pod słupem. Droga, której długość podaje, kończy się dziś przy murze Krypty.",
   "Każda deska wskazuje inną drogę. Pod napisami są też wypukłe znaki, które da się odczytać palcami po zmroku."
  ]
 },
 "320": {
  "description": [
   "Za oparciem ławki dojrzewają owoce róż. Drozdy wydziobały miąższ, a pestki zostały na deskach.",
   "Spod ławki sterczy tabliczka ogrodnika. Obok nazwy odmiany róż zapisał na niej rok posadzenia krzewów.",
   "Ciepły ślad dłoni został na kamieniu. Ktoś przed chwilą podparł się tu przy wstawaniu."
  ]
 },
 "321": {
  "description": [
   "W szczelinie między wiekiem a zamkiem utkwiła kość do gry; na chuście obok ławy leżą jeszcze dwie.",
   "Przy zamku można dostrzec półkoliste rysy. Układają się dokładnie tak, jak obraca się klucz.",
   "Na okuciu skrzynki zostało parę wełnianych nitek. Ktoś zahaczył tu połą płaszcza, wstając z ławki."
  ]
 },
 "322": {
  "description": [
   "Dwa mokre ślady po niewielkich bucikach zostały na wieku. Czubki są zwrócone w stronę rzeki.",
   "Kufer jest za ciężki, by unieść go za jeden uchwyt. W środku stukają o siebie gliniane dzbanki.",
   "Na zawiasie można dostrzec ciemną smugę smaru. Zaschnięte krople ciągną się wzdłuż krawędzi wieka."
  ]
 },
 "323": {
  "description": [
   "Owsiane łuski tkwią w fałdzie płótna. Jeszcze niedawno chroniło ładunek zboża.",
   "Rogi płótna wzmocniono skórą. Na metalowych oczkach ocalały strzępy liny.",
   "Woda ścieka po warstwie wosku jak po kaczce, a materiał pod spodem jest zupełnie suchy."
  ]
 },
 "324": {
  "description": [
   "Z kieszeni płaszcza szeleszczący rozkład kursów promu, złożony na osiem równych części.",
   "Na dole płaszcza zaschła jasna smuga rzecznego mułu. Zaczyna się zaraz nad dolnym szwem.",
   "U dołu szwu wełna jest nadpalona. Z całego płaszcza ciągnie dymem."
  ]
 },
 "325": {
  "description": [
   "Ze szwu worka wysypało się ziarno; między kamieniami bruku leżą ziarenka żyta i plewy.",
   "Młynarz wypisuje na workach dni mielenia. Najstarsze odstawia z przodu, jako pierwsze do wydania.",
   "Mąka wychodzi ze szwów worków, a od pieca płótno ciągle jest ciepłe."
  ]
 },
 "326": {
  "description": [
   "Na rumianym jabłku można dostrzec jasny ślad w kształcie listka. W tym miejscu owoc przez całe lato był osłonięty od słońca.",
   "Warstwa słomy leży na spodzie skrzynki. Dzięki niej jabłka przetrwały podróż bez wgnieceń.",
   "Między świeżymi jabłkami można dostrzec parę z pomarszczoną skórką. Leżały na wierzchu, w pełnym słońcu."
  ]
 },
 "327": {
  "description": [
   "Pod przyłbicą można dostrzec grubą warstwę płótna. Wyścieła wnętrze hełmu i łagodzi siłę uderzeń.",
   "Na wewnętrznej stronie napierśnika płatnerz zaznaczył ciężar całego rynsztunku. Sam hełm waży niemal trzy funty.",
   "Od ostatniego ciosu na blasze została mała gwiazdka; metal w tym miejscu dzwoni wyżej niż na brzegach."
  ]
 },
 "328": {
  "description": [
   "Na smarze przy piaście zebrał się topolowy puch.",
   "Zaschnięte błoto na dolnej części obręczy zdradza, że wóz podjeżdżał po samą rzekę.",
   "Woźnica dolał oliwy do skrzypiącej osi. Nadmiar spływa w dół szprychy."
  ]
 },
 "329": {
  "description": [
   "Listek mięty przylgnął do mokrego dziobka. Woda w dzbanku również nabrała miętowej woni.",
   "Pod uchem dzbanka zostało wgłębienie po kciuku garncarza. Glinę wygładzono jedynie od zewnątrz.",
   "Glina wypuszcza z wolna wilgoć, dzięki czemu dzbanek chłodzi wodę nawet na pełnym słońcu."
  ]
 },
 "330": {
  "description": [
   "Na odwrocie notatek z wykładu ktoś naszkicował jaskółkę; pod rysunkiem zapisał datę jej przylotu.",
   "Profesor naniósł na arkusze głębokość rzeki i wytyczył najbezpieczniejszą trasę do portu.",
   "Jedynie wierzchni zwój ściemniał przy brzegu. Z lampki na biurku profesora osypała się sadza."
  ]
 },
 "331": {
  "description": [
   "Podwinięty brzeg odsłania drugą stronę haftu. Pod każdym kwiatem można dostrzec malutki supełek.",
   "Barwna nitka ciągnie się wzdłuż całej tkaniny. Tkaczka poznaje dzięki niej, z której partii pochodzi przędza.",
   "Próbki farbowanej wełny wiszą przy krajce. Jedynie jedna wyblakła w słońcu."
  ]
 },
 "332": {
  "description": [
   "Pod herbem fundatora wykuto też niewielki kwiat. Resztki złoceń ocalały w zagłębieniach między płatkami.",
   "Na cokole pod herbem są dwie daty. Kolegium otwarto dwadzieścia lat przed odsłonięciem pomnika.",
   "Tarczę nawoskowano przed świtem. Teraz w zagłębieniach zaczyna się zbierać placowy kurz."
  ]
 },
 "333": {
  "description": [
   "Na siedzisku zostało parę okruszków. Gołębie wyzbierały już wszystkie większe kawałki.",
   "W fałdach płaszcza na ławce przyschło trochę mąki. Tuż za kanałem obraca się obok młyna.",
   "Na ławce można dostrzec wilgotny krąg po kubku. Między deskami utkwił listek zaparzonej mięty."
  ]
 },
 "334": {
  "description": [
   "Młoda roślina przecisnęła się przez pęknięte drewno i oplotła najbliższy gwóźdź.",
   "Przy ziemi pnącze ma pień gruby jak nadgarstek. Pod starą korą można dostrzec pozostałości sznurka, którym przymocowano je do podpory.",
   "Ćma zawisła nad kwiatami, a słońce przenika przez jej cienkie skrzydła."
  ]
 },
 "335": {
  "description": [
   "Rybie łuski lśnią na brzegu skrzynki. Parę przykleiło się do mokrej deski.",
   "Świeży lód pod rybami, jasne oczy i czerwone skrzela. Rybaczka ma świeży towar.",
   "Lód w skrzynce topnieje od spodu; z rogu skrzynki kapie woda."
  ]
 },
 "336": {
  "description": [
   "Na płótnie powtarzają się rzędy drobnych kwiatów; w ostatnim rzędzie jeden kwiat ma o płatek mniej.",
   "Na ramie krosna zaznaczono miarę łokcia; drewno między kreskami wygładziło się od ciągłego odmierzania tkaniny.",
   "W drewnianej prowadnicy czółenka zostało trochę łoju; drewno ślizga się teraz bez skrzypienia."
  ]
 },
 "337": {
  "description": [
   "Spod tarczy sterczy pęk słomy. Wróble wyciągają z niego źdźbła i znoszą je na pobliskie drzewo.",
   "Obręcz nosi wyniki z turnieju. Zwyciężczyni poprawiła ubiegłoroczny rekord o dwa punkty.",
   "Środkowe pole okopciła płonąca strzała; po drugiej stronie drewno jest całe."
  ]
 },
 "338": {
  "description": [
   "W szwie worka zostało parę ziaren gorczycy. Od jednego, rozgniecionego, aż kręci w nosie.",
   "Kupiec wyszył na boku ciężar pustego worka; przy ważeniu zboża odejmuje go od wskazania wagi.",
   "Na sznurku zawiązano podwójny węzeł. Końce starannie opalono, by się nie strzępiły."
  ]
 },
 "339": {
  "description": [
   "Papierowy stateczek z gazety przytrzasnął się za oparciem ławki.",
   "Na środkowej desce ktoś wydrapał dwie litery; przez lata wygładziły je plecy odpoczywających tu ludzi.",
   "Słońce grzeje jedynie sam brzeg siedziska. Reszta ławki pozostaje pod cienistym pnączem."
  ]
 },
 "340": {
  "description": [
   "Do boków taczki przylgnęła bryła ziemi z korzeniami i połówką orzechowej łupiny.",
   "Ta brunatna ziemia jest z głębszego wykopu. Tuż poniżej trawy ziemia ogrodowa jest prawie czarna.",
   "Na blasze pod ziemią ocalały grudki popiołu. Tą samą taczką wywożą resztki z klasztornego pieca."
  ]
 },
 "341": {
  "description": [
   "Drobne koraliki rozsypały się wokół stołka. Jeden zdążył się zaklinować między kostkami bruku.",
   "Miedziak pod krótszą nogą stołka. Niewielka inwestycja w bardzo skuteczny sposób poziomowania mebli.",
   "Ślad po gorącym tyglu został na siedzisku. Złotniczka położyła na nim kawałek skóry."
  ]
 },
 "342": {
  "description": [
   "Pokrywka podniosła się od pary; ze szczeliny wydobywa się zapach jabłek z goździkami.",
   "Piana na ściance kociołka zdążyła zaschnąć o dwa palce wyżej niż obecny poziom wywaru.",
   "Pod kociołkiem dogasa węgielek. Trzy żelazne nóżki trzymają naczynie zaraz nad żarem."
  ]
 },
 "343": {
  "description": [
   "Muzykant przycisnął dzbankiem kartkę z nutami. Wiatr zdążył przewrócić jedynie jeden róg.",
   "W jednym kubku leżą miedziaki, w drugim srebrniki; na desce przy kubkach grajek wypisał ceny pieśni na życzenie.",
   "Po ostatnim uderzeniu bębna zadrżał blat stolika. W dzbanku nadal można dostrzec kręgi na powierzchni piwa."
  ]
 },
 "344": {
  "description": [
   "Pod stołek wpadł drewniany bączek. Na deskach obok można dostrzec okręgi wyżłobione jego metalową końcówką.",
   "Stołek zrobiono z pustej beczułki; między klepkami leży zapomniany miedziak.",
   "Żelazna obręcz zgrzytnęła na kamieniach, gdy ktoś bardzo gwałtownie odsunął stołek."
  ]
 },
 "345": {
  "description": [
   "Na afiszu drukarz podał godzinę występu kuglarza. Obok można dostrzec program pozostałych występów na rynku.",
   "Na cenniku z ostatniego targu rybnego drukarz rozpisał osobne ceny śledzi świeżych i solonych.",
   "Wśród porannych druków są też ogłoszenia żałobne. Farba na czarnych obwódkach jest nadal wilgotna."
  ]
 },
 "346": {
  "description": [
   "W dolnym rogu tablicy szkoła dziękuje mieszkańcom za datki na drzewo; pod ogłoszeniem podpisała się cała klasa.",
   "Spis przedmiotów z porannej licytacji na rynku wisi na tablicy. Obok każdej pozycji pisarz zostawił miejsce na cenę sprzedaży.",
   "Zakaz używania otwartego ognia wisi nad wejściem do Archiwum. Zamiast pochodni wolno tu nosić osłonięte latarnie."
  ]
 },
 "347": {
  "description": [
   "W szyjce kolby utkwiło parę nasion anyżu. Pęcherzyk pary właśnie unosi je ku górze.",
   "Na szkle uczennica zapisała godzinę rozpoczęcia doświadczenia. Co kwadrans nanosi poziom cieczy kolejną ryską.",
   "Pod kolbą równy błękitny żar. Zapas płynu w zbiorniku wystarczy jeszcze na jakiś czas."
  ]
 },
 "348": {
  "description": [
   "Rysik przywiązano sznurkiem do pulpitu, a w desce zrobiono na niego rowek. Gdy ktoś składa skargę na brak rysika, przynajmniej wiadomo, gdzie szukać.",
   "Ktoś w lewym rogu karty tak przycisnął pióro, że zrobił dziurę.",
   "Skarga mieszkańców portu dotyczy pękniętych szyb w ulicznych latarniach. Proszą o wymianę."
  ]
 },
 "349": {
  "description": [
   "W szczelinę pod księgą wsunęła się cienka koperta; w środku są zasuszone niezapominajki.",
   "Na spodzie pulpitu można dostrzec parę wyżłobień. Stolarz przesuwa podpórkę zależnie od grubości księgi.",
   "Od strony świecy drewno nabrało ciemnej barwy; przez lata wosk wsiąkał w ten sam narożnik pulpitu."
  ]
 },
 "350": {
  "description": [
   "Buteleczki z olejkami stoją na półce. Na każdej zielarka namalowała inny kwiat.",
   "Pod ladą suszą się korzonki tataraku. Nadal czuć od nich muł z brzegu rzeki.",
   "Kosz przy ladzie pachnie lawendą sprzedawaną przez zielarkę w woreczkach do szaf."
  ]
 },
 "351": {
  "description": [
   "Kamienna wnęka osłania świecę od wiatru. Na czubku knota lśni kropla roztopionego wosku.",
   "Świecę owinięto paskiem papieru z imionami ludzi, którzy zaginęli na rzece. Nadal są czytelne.",
   "Nowa świeca stoi obok starego ogarka. Oba knoty stykają się w jednym płomieniu."
  ]
 },
 "352": {
  "description": [
   "Spod tabliczki wygląda źdźbło. Wróble zgromadziły między deskami już pół garści słomy.",
   "Pod strzałką wskazującą przystań jest rozkład kursów promu. Ostatni odpływa przed zmierzchem.",
   "Na słupie zawieszono niewielki hak. Po zmroku stróż wiesza tu lampę dla wracających z zajęć."
  ]
 },
 "353": {
  "description": [
   "Na mapie przy kilku przystaniach można dostrzec znak koperty. W tych portach kapitan przekazuje pocztę na ląd.",
   "Kapitan poprawił głębokość toru przy zakolu. Najpłytsze miejsce wypada bezpośrednio przed śluzą.",
   "Latarnie na mapie oznaczono złotą farbą; w blasku świecy sternik widzi je wszystkie naraz."
  ]
 },
 "354": {
  "description": [
   "Nad lampionem zawieszono sierp księżyca. Wróble wypolerowały pazurkami sam szczyt łuku.",
   "Szyby są świeżo przetarte, nawet w trudno dostępnych miejscach przy ramie.",
   "W zbiorniku nadal jest oliwa, a gruby knot pozostaje biały aż po sam koniec. Nie zapalano go."
  ]
 },
 "355": {
  "description": [
   "Z pokładu statku można dostrzec cyfry wycięte na ramieniu żurawia. Oznaczają największy ciężar, jaki wolno nim podnosić.",
   "Na linie dźwigu ktoś narysował kredą jasną kreskę; gdy dojdzie do krążka, skrzynia znajdzie się na wysokości pomostu.",
   "Krążek piszczy przy każdym obrocie. Zaraz obok leży otwarta puszka ze smarem."
  ]
 },
 "356": {
  "description": [
   "Złotniczka rozłożyła na ciemnym suknie szlifowane kamienie. Najmniejszy pasuje do oczka pierścienia.",
   "Najdrobniejsze odważniki wymagają pęsety. Złotniczka nie zakłada ich na szalkę palcami.",
   "Pod lupą można dostrzec drobne pęcherzyki powietrza. Złotniczka oprawiła w srebro kawałek barwionego szkła."
  ]
 },
 "357": {
  "description": [
   "Jedno ziarenko przylgnęło od wewnątrz do szkła. Wszystkie pozostałe są już w dolnej bańce.",
   "Pod klepsydrą znak Domu Miar. Mierzony przez nią czas to równy kwadrans.",
   "W wypukłym szkle odbija się plac przed Gabinetem. Widać nawet podstawę kryształu ze skrzydłami."
  ]
 },
 "358": {
  "description": [
   "Resztki mąki i parę ciemnych łusek zostały na kamieniu. Ostatnio mielono tu grykę.",
   "Garść zboża leży obok żaren. Zanim młynarz przyjmie cały ładunek, rozciera próbkę w palcach.",
   "Kamień żarnowy pozostaje ciepły od tarcia. Z otworu płynie zapach świeżo mielonego ziarna."
  ]
 },
 "359": {
  "description": [
   "Pszczoły wracają z jasnym pyłkiem. Taką samą barwę ma pyłek kwiatów w sąsiednim sadzie.",
   "Na słomianym daszku można dostrzec dwa odcienie słomy. Jaśniejszą część pszczelarz dołożył tej wiosny.",
   "U wylotu ula pszczoły poruszają skrzydłami; w ten sposób chłodzą wnętrze w upalne dni."
  ]
 },
 "360": {
  "description": [
   "W zagłębieniach kamiennego kwiatu zebrała się deszczówka. Na mokrej krawędzi można dostrzec ślady wróblich łapek.",
   "Ktoś poprawił datę pod imieniem rycerza; pod ostatnią cyfrą da się jeszcze wyczuć starą kreskę.",
   "Spod podstawy cokołu sterczy żelazny klin. To on dzwoni, gdy po bruku przejeżdża ciężki wóz."
  ]
 },
 "361": {
  "description": [
   "Na dolnym kamieniu żaren można dostrzec rozgniecione żyto. W rowkach zostały jeszcze łuski ziaren.",
   "Przy osi obręcz jest wytarta nieomal do dziury. Młynarz założył już świeży klin.",
   "Kamień jest ciepły tam, gdzie ocierał się o drugi; w rowkach na brzegu mąka zdążyła już ostygnąć."
  ]
 },
 "362": {
  "description": [
   "Na sitku konewki utkwiły źdźbła trawy. Spod każdego wisi kropla wody.",
   "Na blasze botaniczka wydrapała miarki. Po jednej porcji wody przypada na każdy z trzech rzędów.",
   "Słońce nagrzało uchwyt konewki. Dłoń ogrodniczki od gorącej blachy oddziela nawinięty na nią pasek skóry."
  ]
 },
 "363": {
  "description": [
   "Pod młotkiem szkutnik przytrzymuje karteczkę z wymiarami desek na łodzi.",
   "Zardzewiały gwóźdź tkwi przy dnie skrzynki. Po drewnie wokół niego można dostrzec, jak wysoko sięgnęła kiedyś woda.",
   "Osełka leży między dłutami. Na mokrej powierzchni lśnią drobinki stali."
  ]
 },
 "364": {
  "description": [
   "Spomiędzy gałązek sterczą dojrzałe strąki. Na ścieżce za taczką można dostrzec rozsypane nasiona.",
   "Pod niedawno ściętymi gałązkami kryje się gruba warstwa zwiędłych liści. Ogrodnik zbierał je od rana.",
   "Na trzonku łopaty wytarte miejsce. Narzędzie obija się właśnie tam o burtę taczki przy każdym wyboju."
  ]
 },
 "365": {
  "description": [
   "Ułamek drukowanego afisza kręci się między szprychami koła.",
   "Rzeczne błoto przylepiło się do obręczy kół i znaczy trasę wozu dwoma ciemnymi pasami.",
   "Oś nasmarowano tuż przed wyruszeniem. Z piasty wypływa nadmiar smaru."
  ]
 },
 "366": {
  "description": [
   "Na planie rynku zaznaczono miejsca dla kupców; w pobliżu bramy zostawiono wolny plac na występy artystów.",
   "Przerywana kreska na planie wskazuje dawny bieg brzegu. Według niej woda płynęła kiedyś przez dzisiejszy skład towarowy.",
   "Na marginesie planu kartograf podliczył wysokości wież, ze szczególną starannością mierząc dzwonnice."
  ]
 },
 "367": {
  "description": [
   "Na występie kolumny można dostrzec świeże ślady pazurków. Gołębie siadają tu osłonięte od wiatru.",
   "Ołówkowy rachunek u podstawy filaru podlicza transport kamienia. Największą pozycją okazała się przeprawa.",
   "Na filarze ocalał uchwyt po starej lampie. Od spodu kamień ściemniał od sadzy."
  ]
 },
 "368": {
  "description": [
   "Jeden koniec liny ciasno owinięto sznurkiem; na drugim włókna zaczynają się rozplatać.",
   "Od spodu lina wciąż jest wilgotna; drzazgi przylgnęły do niej w miejscu zetknięcia z pomostem.",
   "Lina pachnie sosnową smołą. Marynarze nacierają nią konopne włókna, by wolniej chłonęły wodę."
  ]
 },
 "369": {
  "description": [
   "Wokół korzeni sadzonek ogrodnik ułożył wilgotny mech, by ziemia nie wyschła w drodze.",
   "Z uchwytu wisi tabliczka z datą siewu. Sadzonki z jednego dnia różnią się wysokością o pół dłoni.",
   "Wiklinę od środka wyłożono mokrym płótnem. Ziemia przy korzeniach nadal jest chłodna."
  ]
 },
 "370": {
  "description": [
   "W wiklinowej budce śpi kot; pod łapką trzyma sznurek, którym jeszcze przed chwilą się bawił.",
   "Same ości zostały na miseczce. Kot zwinął się w kłębek i zasłonił nos ogonem.",
   "Dzwon poruszył jedynie kocie ucho. Zwierzę nie uznało hałasu za wystarczający powód do otwarcia oczu."
  ]
 },
 "371": {
  "description": [
   "Między deskami ławki utkwił zwiędły płatek; nad oparciem kwitnie krzew róży.",
   "Zeschłe kwiaty obcięto zaraz nad pierwszym liściem. Spod każdego cięcia wyrasta nowy pęd.",
   "Pierwsze promienie słońca ogrzewają płatki róż. W cieniu pod ławką na kolcu nadal wisi kropla rosy."
  ]
 },
 "372": {
  "description": [
   "Otwarty zielnik leży na kramie. Przy ilustracji dębu ktoś zostawił prawdziwy żołądź.",
   "Podręcznik rachunków dla kupców leży na kramie. Książkę otwarto na tabeli miar i wag portowych.",
   "Przy brzegu otwartej książki można dostrzec ślad po świecy. Płomień przepalił trzy kartki na wylot."
  ]
 },
 "373": {
  "description": [
   "Na dole wisi mały klucz do skrytki z listami z barek, wygładzony przez niezliczone palce.",
   "Pod haczykami opisano zamki, do których klucze pasują. Godziny wydania i zwrotu dyżurny zapisuje na drzwiczkach.",
   "Najdłuższe klucze skrobią o drewno. Widać pod nimi wąskie, wyżłobione łuki."
  ]
 },
 "374": {
  "description": [
   "Między witkami miotły rozpięta jest pajęczyna. Zaplątały się w nią malutkie nasiona brzozy.",
   "Jeden z zębów wideł skrzywił się przy samej końcówce; w załamaniu tkwi drobny kamień.",
   "Znak klasztoru wypalono i na trzonku miotły, i na widłach, które stoją przy niej."
  ]
 },
 "375": {
  "description": [
   "Między deskami sterczy słoma, którą kupcy obkładają kruche towary na czas podróży.",
   "Znak na wieku informuje, która strona skrzyni ma być na górze. Dwie liny utrzymują ją we właściwym położeniu.",
   "Wewnątrz dźwięczą gliniane dzbanki. Zza jednej z desek sterczy słoma, którą wyłożono skrzynię."
  ]
 },
 "376": {
  "description": [
   "Z kurka beczki wisi kropla piwa. Na stołku obok stoi niedawno napełniony kufel.",
   "Na pokrywach wpisano daty warzenia. Gospodarz najpierw otwiera najstarszą beczkę.",
   "Nad szynkiem pachnie dębowym dymem. W gospodzie nadal suszą słód nad ogniem."
  ]
 },
 "377": {
  "description": [
   "Igła kompasu pokazuje północ; na obrzeżu astronom dopisał nazwy wiatrów z każdej strony świata.",
   "Mosiężna pokrywa nosi ślad słonej wody. Przy zawiasie można dostrzec imię statku, na którym służył dawny właściciel.",
   "Uderzenie dzwonu wprawiło szkiełko kompasu w drżenie. Igła wytrwale wskazuje północ."
  ]
 },
 "378": {
  "description": [
   "Wokół szpuntu pachnie wiśniami; na wieku gorzelnik zapisał rok zbioru owoców.",
   "Na klepce wyryto pojemność beczułki. Obok jest znak kontroli Domu Miar.",
   "Kurek przecieka spirytusem. Wypalony na drewnie napis przestrzega przed zbliżaniem ognia."
  ]
 },
 "379": {
  "description": [
   "Dwie pszczoły przyleciały do zapachu miodu, którym dosłodzono wodę w dzbanku.",
   "Na dnie kubków pozostały listki mięty. Resztkę tego samego naparu znajdziecie w dzbanku.",
   "Na polewie dzbanka można dostrzec sieć drobnych pęknięć. Ktoś nalał do zimnego naczynia wrzątku."
  ]
 },
 "380": {
  "description": [
   "Pajęczyna przy uchwycie uwięziła pomiędzy nitkami trochę topolowego puchu.",
   "Łożysko korby wymieniono na wiosnę; na świeżym drewnie kołodziej zostawił swój znak.",
   "Ktoś puścił korbę w połowie obrotu. Nad studnią nadal słychać cichy zgrzyt zapadki."
  ]
 },
 "381": {
  "description": [
   "Spod serwety sterczy kawałek ciemnego chleba. Z koszyka pachnie kminkiem.",
   "Znaczek przewoźnika wisi pod uchwytem. Za tak niewielki bagaż pasażer nie płaci na promie.",
   "Do wikliny przyczepiła się garść wełny; w środku ktoś starannie zabezpieczył na drogę szklane naczynie."
  ]
 },
 "382": {
  "description": [
   "Ze szwu na ramieniu manekina sterczy słoma. Płótno rozdarło się przy ostatnim ciosie.",
   "Na piersi manekina starsi uczniowie narysowali tarczę; po śladach ciosów można odtworzyć przebieg ostatniej lekcji.",
   "Hełm na drewnianej głowie głośno brzęczy od każdego trafienia; na skroni blacha już się wgięła."
  ]
 },
 "383": {
  "description": [
   "Na sznurze schną chustki i koszule. Z jednej kieszeni sterczy źdźbło słomy.",
   "Róża odróżnia pranie według barwy nici wszytej wewnątrz ubrania przy mankiecie.",
   "W zagłębieniu mokrego płótna zebrała się woda; słońce prześwieca przez nią jak przez cienkie szkło."
  ]
 },
 "384": {
  "description": [
   "Mała koszula leży na samym wierzchu. Ktoś starannie wyhaftował na kołnierzyku dwa zające.",
   "Pościel jest posegregowana według sal, których numery widnieją na tasiemkach. W powietrzu zapach ługu.",
   "Rozgrzana cegła owinięta lnianym ręcznikiem leży na dnie kosza. Siostry ogrzewają w ten sposób stopy chorych."
  ]
 },
 "385": {
  "description": [
   "Na stołku czekają dwa kufle; na uchu jednego z nich został odcisk palca pobrudzonego mąką.",
   "Po kresce naciętej w każdym kuflu karczmarz odmierza ilość piwa, a dopiero później dolewa pianę.",
   "Przy uderzeniu dzwonu w obu kuflach zadrżała piana. Na stołek spłynęło parę kropel piwa."
  ]
 },
 "386": {
  "description": [
   "Najmniejszy odważnik waży jeden łut. Na jego podstawie wciąż można dostrzec nitki szafranu z ostatniego ważenia.",
   "Dom Miar zatwierdził odważniki tego roku. Największy ma mosiężny uchwyt, bez którego trudno go podnieść.",
   "Zagłębienie w podstawie ciężarka wypełnia ołów. Nadal można dostrzec ślad po kropli, która zastygła na brzegu formy."
  ]
 },
 "387": {
  "description": [
   "Z węższego dzbanka sterczy gałązka mięty. Liście ledwie dotykają wody.",
   "Duży dzban służy do noszenia wody, mniejszy do rozdzielania jej na porcje według wewnętrznej podziałki.",
   "Po stuknięciu jeden dzban dzwoni czysto, drugi głucho. W podstawie drugiego widać pęknięcie."
  ]
 },
 "388": {
  "description": [
   "Na wodzie pływają plewy. Przy samym brzegu koryta można dostrzec parę niepogryzionych ziaren owsa.",
   "Na wewnętrznej stronie desek osiadł jasny nalot. Można dostrzec po nim, do jakiej wysokości zwykle nalewają wody.",
   "Zanurzony w wodzie koniec deski zamienił się w próchno. Na wierzchu drewno nadal wygląda zdrowo."
  ]
 },
 "389": {
  "description": [
   "Na dolnych płatkach osiadła rosa. W każdej kropli można dostrzec żółte ziarenka pyłku.",
   "Jasny nalot na łodyżkach pozostawił ślad zwykłego wiosennego poziomu wody.",
   "Na kwiatach tuż przy źródle krople rosy zamieniły się w lód. Parę kroków dalej płatki są już suche."
  ]
 },
 "390": {
  "description": [
   "Wyrzeźbiony nad studnią kwiat ma cztery płatki; pod jednym jaskółki zaczęły lepić gniazdo.",
   "Na głazie przy studni rok budowy oraz dwa lata remontów. Ostatni remont przypadł na wielką powódź.",
   "W zworniku osadzono żelazne ucho; gdy wiadro uderza o cembrowinę, cały łańcuch drży aż po sam łuk."
  ]
 },
 "391": {
  "description": [
   "Lampka wisi pod daszkiem kramu. Jej uchwyt nosi ślady sadzy, a w zbiorniku zostało jeszcze trochę oliwy.",
   "Na kloszu lampki odbicie liter. Drukarz widać pomylił świeżą kartkę ze ściereczką i przetarł nią szkło.",
   "Knot przycięto krótko. Na płótnie nad lampką można dostrzec łatę ze śladami nadpalenia wokół szwów."
  ]
 },
 "392": {
  "description": [
   "W spoinie płyt cokołu wyrosła kępka trawy. Spływająca z dolnej misy woda troszczy się o jej nawadnianie.",
   "Kamień pokrył jasny osad. Bliżej misy warstwa osadu robi się grubsza.",
   "Wnęka poniżej misy niesie z wodą także odległe echo kroków na placu."
  ]
 },
 "393": {
  "description": [
   "Skrawki lnu leżą na skraju lady. Przekupka sprzedaje je ogrodnikom, którzy szyją z nich woreczki na nasiona.",
   "Łokieć kupiecki przymocowano do lady. Na obu końcach jest wypalony znak Domu Miar.",
   "W najcieńszym płótnie widać nawet poszczególne węzełki. Z takiego lnu szyje się koszule dla chorych."
  ]
 },
 "394": {
  "description": [
   "Na kamieniu wykuto lilię. W głębi środkowego płatka ocalała odrobina błękitnej farby.",
   "Pod znakiem kwiatu kamieniarz zostawił swoje inicjały. W zagłębieniach liter ocalała resztka farby.",
   "Wosk z kapliczki nabrał kształtu zagłębień w kamieniu. Wygładził płatki wyrzeźbionego kwiatu do połysku porcelany."
  ]
 },
 "395": {
  "description": [
   "Osa przysiadła na kuflu, skuszona słodkim miodem pozostałym na dnie.",
   "Kufle z zewnątrz są równe. Ale w jednym dno grubieje aż na dwa palce.",
   "Ktoś stuknął kuflem o kufel; z rysy na brzegu jednego z nich właśnie odpada okruszek gliny."
  ]
 },
 "396": {
  "description": [
   "W obu donicach kwitną te same kwiaty; na jednym kielichu wisi pszczoła oblepiona pyłkiem.",
   "Ciemna wilgotna ziemia w obu donicach. Ogrodnik podlał je jeszcze przed rozpoczęciem targu.",
   "Wśród kwiatów na skraju cokołu można dostrzec niewielką wnękę. Na jej dnie zastygł wosk z wypalonej świecy."
  ]
 },
 "397": {
  "description": [
   "Spod liści wisi cienki wąs pnącza. Okręcił się już dwa razy wokół szczebla oparcia.",
   "Na ławce ktoś wyciął trzy daty. Przy pierwszej są dwa imiona, przy drugiej trzy, przy ostatniej cztery.",
   "Z ławki można dostrzec dach Domu Echa. Łuk nad siedziskiem odbija nawet ciche tony dochodzące zza muru."
  ]
 },
 "398": {
  "description": [
   "W wełnie zostało parę rzepów. Jeden zaczepił się o krawędź kosza i wyciągnął na zewnątrz długie pasmo runa.",
   "Z wierzchu wełna jest sucha, a na dnie kosza nadal mokra. Po wysuszeniu będzie ważyć znacznie mniej.",
   "Kosz stoi zaraz pod okapem kramu. Na białym runie osiadła garść sadzy z kominów."
  ]
 },
 "399": {
  "description": [
   "U podstawy świecy ktoś zatopił w wosku zasuszony bratek; przez cienką warstwę wosku prześwitują płatki.",
   "Świeca płonęła przez dużą część nocy. Jej wydłużony knot zdążył się skręcić w małą pętelkę.",
   "Płomyk chyli się ku nagrobkowi. W zagłębieniu kamiennego krzyża można dostrzec nikły odblask."
  ]
 },
 "400": {
  "description": [
   "Na ziemi wokół łodyżek można dostrzec łupiny nasion. Wśród kwiatów wyrosło parę źdźbeł żyta.",
   "Otwór w dnie donicy zatkał się ziemią. Między łodygami nadal stoi woda po porannym podlewaniu.",
   "Liście chronione przez obelisk są jędrne. Pozostałe od słońca już się zwijają."
  ]
 },
 "401": {
  "description": [
   "Z dzbana pachnie jabłkami i miętą. Na powierzchni unosi się cienki plasterek jabłka.",
   "Na glinianym uchu jest znak garncarza. Tak samo oznacza on dzbany dla gospód na nabrzeżu.",
   "Para nad szyjką zdradza, że przed chwilą do wina dolano gorącą wodę z imbirem."
  ]
 },
 "402": {
  "description": [
   "Trzmiel wsunął się między płatki róży. Z kwiatu sterczy jedynie prążkowany odwłok.",
   "Na różach osiada mgiełka z fontanny; po jednej stronie ławki deski są już całkiem mokre.",
   "Na młodym pędzie zaczepił się skrawek nut. Na zachowanym fragmencie można dostrzec ostatnie dwa takty."
  ]
 },
 "403": {
  "description": [
   "Z samego dna kosza pachnie miętą; na wierzchu leżą pęczki związane po trzy.",
   "Zielarka przekłada świeże listki wilgotną tkaniną, by nie zwiędły przed wieczorem.",
   "Garść rumianku została na dnie kosza. Przy uchwycie wisi kwit za zioła odebrane rano przez siostry z Lecznicy."
  ]
 },
 "404": {
  "description": [
   "W mydlanej bańce na powierzchni wody odbijają się dachy domów z drugiej strony placu.",
   "Najniższa obręcz wżarła się w drewno. Po każdej wymianie bednarz zakładał ją trochę wyżej.",
   "Praczka rozpuściła w ciepłej wodzie kawałki szarego mydła. Nad balią wisi para."
  ]
 },
 "405": {
  "description": [
   "O wystającą obręcz beczułki zaczepił się skrawek fartucha; na płótnie bieleje mąka.",
   "Na spodzie beczułki ocalał napis „Sól”. W szczelinach między klepkami można dostrzec białe kryształki.",
   "Na klepkach można dostrzec wypalony znak gospody. Kiedyś beczułka służyła do przewozu piwa."
  ]
 },
 "406": {
  "description": [
   "Gałązka szałwii zaczepiła o róg ogłoszenia; przy każdym podmuchu liście ocierają się o papier.",
   "Z kilku łodyżek oberwano dolne liście; w porcie naciera się nimi ryby przed wędzeniem.",
   "Kamień przy murze grzeje się od rana. Szałwia od tej strony donicy wydziela najwięcej aromatu."
  ]
 },
 "407": {
  "description": [
   "Na sznurze zawiązano dodatkowy węzeł niżej, na wysokości rąk młodszych uczniów.",
   "Na drewnie pod gwiazdą ktoś rozpisał zajęcia. Dzisiaj od rana prawo rzeczne.",
   "Serce dzwonka niemal muska brzeg kielicha. Spiż pamięta jeszcze pojedyncze uderzenie."
  ]
 },
 "408": {
  "description": [
   "Kosmyk końskiej grzywy tkwi za pierścieniem w kamieniu. Tu czekają wierzchowce posłańców.",
   "Rdzawy zaciek pod pierścieniem sięga aż do bruku. Przy samej ziemi ocalała druga, dawno zamurowana obręcz.",
   "Gdy przez most przejeżdża ciężki wóz, luźny pierścień uderza o kamień; na filarze zostało po nim płytkie wgłębienie."
  ]
 },
 "409": {
  "description": [
   "Od najwyższej świecy ciągnie wonią lipowego miodu. W wosku zastygło ziarenko pyłku.",
   "Początkowo trzy świece były równe. Ta, która dopala się najniżej, płonie od świtu.",
   "Płomień środkowej świecy jest wyższy od pozostałych; na białym obrusie osiadły dwie drobinki sadzy."
  ]
 },
 "410": {
  "description": [
   "Na tablicy zaproszenie dla uczniów szkoły ze Starego Rynku: lekcja botaniki w szklarni.",
   "Na zaproszeniu na wykład o konserwowaniu żywności ktoś dopisał, że zostały już jedynie miejsca stojące.",
   "Zawiadomienie o odwołaniu porannego wykładu mistrza Erazma wisi na tablicy. Kartkę przypięto na ogłoszeniu o egzaminach."
  ]
 },
 "501": {
  "description": "Dziewczyna biegnie przez rynek ze zwojem w uniesionej ręce; na końcu wstążki podskakuje pieczęć cechu tkaczy.",
  "thought": "„Zdałam! Oby nikt nie powiedział mamie przede mną.”"
 },
 "502": {
  "description": "Klient ściska w dłoni miedziaka. Choć już wybrał jabłko, nadal stoi przy straganie i zerka na sadowniczkę.",
  "thought": "„Imię znam. Teraz najtrudniejsze: zwyczajnie zapytać o spacer.”"
 },
 "503": {
  "description": "Sadowniczka podaje jabłko nad koszem, uprzednio obróciwszy je najładniejszym rumieńcem ku klientowi.",
  "thought": "„Zostawiam mu najlepsze owoce. Codziennie. Zauważy w końcu czy nie?”"
 },
 "504": {
  "description": "Na bruku po turecku siedzi staruszek. Potrząsa kośćmi nad rozłożoną chustką.",
  "thought": "„Mała od tygodnia mnie ogrywa. Jeden rzut na rozgrzewkę, zanim wróci ze szkoły.”"
 },
 "505": {
  "description": "Bosonogi chłopiec zapiera się piętami o bruk; na drugim końcu napiętego postronka koza dobiera się do kosza z bułkami.",
  "thought": "„Ja trzymam kozę, a koza zjada mi śniadanie! Tak się nie umawialiśmy.”"
 },
 "506": {
  "description": "Dziewczyna jedną ręką przytrzymuje dzban na głowie. Drugą wyciąga w bok, by utrzymać równowagę.",
  "thought": "„Ani kropli. Siostra przegra zakład, choćbym szła do domu do wieczora.”"
 },
 "507": {
  "description": "Krawcowa dopadła złodziejaszka i przytrzymała go za kaptur. Chłopak zachwiał się i wypuścił z dłoni sakiewkę.",
  "thought": "„Moja sakiewka! Otworzę ją zaraz, żeby sprawdzić, czy pieniądze też są moje.”"
 },
 "508": {
  "description": "Kieszonkowiec upada na bruk; przed nim rozsypują się monety ze skradzionej sakiewki.",
  "thought": "„Byłem już przy bramie! Przecież nie mogła mnie dogonić. A jednak.”"
 },
 "509": {
  "description": "Czarodziejka klęczy przy kredowym kręgu; między sierpem księżyca a najbliższą gwiazdą dorysowuje ostatnią kreskę.",
  "thought": "„Najpierw zamknąć krąg. Bez tego gwiazdy ani myślą świecić.”"
 },
 "510": {
  "description": "Uczony umyka przed smokiem wielkości kociaka; spod pachy wypada mu otwarta książka.",
  "thought": "„Pół zaklęcia, pół smoka? Dobrze, że wyszedł taki malutki.”"
 },
 "511": {
  "description": "Młody astronom wskazuje koleżance drobny druk pod rysunkiem słońca. Ta, niestety, już podnosi dłonie nad księgą.",
  "thought": "„Cały wiersz pominęła! Jeśli nie przestanie, atrament nam zamarznie.”"
 },
 "512": {
  "description": "Adeptka rozpościera dłonie nad księgą; na brzegach kart pojawiają się pierwsze igiełki szronu.",
  "thought": "„Miałam podgrzać atrament, nie wystawić palce na mróz!”"
 },
 "513": {
  "description": "Botaniczka przykuca przy roślinie na stołku; do świeżego liścia przykłada zasuszony okaz z zielnika.",
  "thought": "„Te same żyłki, ten sam kształt! Dwie przełęcze przeszłam za tą rośliną.”"
 },
 "514": {
  "description": "Zakonnik niesie na ramieniu ogromną mapę księstwa. Rulon sterczy z obu stron na długość ramienia.",
  "thought": "„Obrócić mapę pionowo. Drzwi nie mają zamiaru zrobić się szersze.”"
 },
 "515": {
  "description": "Kusznik przy stojaku klęczy z policzkiem opartym o łoże. Cierpliwie czeka, aż tarcza będzie nieruchoma.",
  "thought": "„Nie ma mowy o strzelaniu, póki chłopak stoi przy tarczy.”"
 },
 "516": {
  "description": "Pomocnik wyciąga przed siebie kij z niewielką tarczą. Usiłuje utrzymać ją nieruchomo.",
  "thought": "„Kij za krótki. Wbić go w ziemię i odsunąć się, póki jeszcze mogę.”"
 },
 "517": {
  "description": "Tragarz podbija ramieniem ciężki worek; za nim na bruku ciągnie się wąski ślad mąki.",
  "thought": "„Za kołnierzem pełno mąki. Szlag by trafił te szwy.”"
 },
 "518": {
  "description": "Doker w chuście napiera na beczkę obiema rękami; z przodu drugi doker ciągnie za linę.",
  "thought": "„Jeszcze beczka i kości! Przegrany płaci za kolację.”"
 },
 "519": {
  "description": "Doker schyla się do przodu, napinając linę opasaną wokół beczki. Zerka na kolegę, który pcha ją z drugiej strony.",
  "thought": "„Kości już grzechoczą mu w kieszeni. Doczekać się nie może.”"
 },
 "520": {
  "description": "Rybak ceruje sieć. Zaraz obok mewa przymierza się do porwania ostatniej ryby.",
  "thought": "„Odwrócę się na moment, a mewa już czyha na ryby. Nie ma wstydu.”"
 },
 "521": {
  "description": "Handlarka poprawia nosidło. Cięższy kosz od wdzięczności uderza ją w kolano.",
  "thought": "„Przerzucę okonia do drugiego kosza. Inaczej na targ nie dojdę.”"
 },
 "522": {
  "description": "Doker w chuście sięga ku trzem kościom, których ostatni rzut skończył się na wieku skrzyni.",
  "thought": "„Przegrałem. Na dwie zupy mnie jeszcze stać. Oby nie zamawiał niczego więcej.”"
 },
 "523": {
  "description": "Gracz w czapce podpiera brodę i jeszcze raz przelicza oczka; na twarzy rozlewa mu się uśmiech.",
  "thought": "„Pierwszy raz kolację funduje on! Piwo chyba też sobie zamówię.”"
 },
 "524": {
  "description": "Cieśla ciągnie wózek z pękiem desek przewiązanych grubą liną. Jedno obok chwieje się na osi.",
  "thought": "„Najpierw koło. Z tym drewnem na wózku inaczej nie dotrę do warsztatu.”"
 },
 "525": {
  "description": "Ogrodnik klęczy przed różą i ostrożnie wsuwa rozwarte nożyce między dwa splątane pędy.",
  "thought": "„Uschnięta gałązka do przycięcia. Druga ma pąk, tej nie tknę.”"
 },
 "526": {
  "description": "Przez ogrody spieszy zakonnica z tacą. Niesie ją oburącz, bo na wierzchu leży gorący placek.",
  "thought": "„Dwanaście porcji. Jeden placek i dwunastu braci. Będzie sprawiedliwie, choć cienko.”"
 },
 "527": {
  "description": "Dozorczyni podniosła miotłę, a z wykopu wychyla się głowa człowieka, który najwyraźniej z nią podpadł.",
  "thought": "„Miał kopać przy murze! Zaraz pożegnam się z całą grządką.”"
 },
 "528": {
  "description": "Mężczyzna w kapturze wychyla się z wykopu. Na widok miotły tuli do piersi skrzynkę z narzędziami.",
  "thought": "„Rura jest pod kwiatami. Jak ją naprawić, żeby ogrodniczka nie zakopała mnie obok?”"
 },
 "529": {
  "description": "Podróżnik siedzi na ziemi z rozłożoną mapą. Spod dolnej krawędzi papieru sterczą mu jedynie kolana.",
  "thought": "„Na starej mapie tędy prosto do studni. Widocznie muru wtedy jeszcze nie było.”"
 },
 "530": {
  "description": "Kobieta ma na rękach śpiącą córeczkę. Drepcze bardzo delikatnie, kołysząc ją na boki.",
  "thought": "„Śpi. Wreszcie. Teraz tylko dojść do domu bez budzenia.”"
 },
 "531": {
  "description": "Chłopak z ziołami prowadzi partnerkę w tańcu wokół młodego drzewka. Schyla się ku niej, jak gdyby chciał o coś zapytać.",
  "thought": "„Jeszcze jedno kółko wokół drzewka. Potem zapytam, czy mogę ją odprowadzić.”"
 },
 "532": {
  "description": "Dziewczyna odchyla się w tańcu. Wianek zsuwa jej się na ucho, ale ona patrzy jedynie na partnera.",
  "thought": "„Może poprosi mnie do następnego tańca? Oby.”"
 },
 "533": {
  "description": "Tkaczka ciągnie postronek na środku mostu. Osioł zastawił przednimi nogami całą drogę i nie zamierza ustępować.",
  "thought": "„Mam tylko ogryzek. Może da się na niego skusić?”"
 },
 "534": {
  "description": "Poławiacz przytrzymuje wiosło pod pachą; z małży leżących na dnie łódki wybiera jednego o prążkowanej muszli.",
  "thought": "„Córka nie ma takiej muszli. Ta wyląduje na parapecie, jestem pewien.”"
 },
 "535": {
  "description": "Urzędnik odczytuje miejski edykt. Dolny brzeg pergaminu waha się na wysokości jego kolan.",
  "thought": "„Bogowie, czy w tym zarządzeniu w ogóle jest kropka? Muszę wziąć oddech.”"
 },
 "536": {
  "description": "Jeźdźczyni poddaje się kołysaniu siodła, wystukując palcami na łęku rytm kopyt na deskach mostu.",
  "thought": "„Całą zwrotkę już ułożyłam. Oby nie uciekła mi melodia, zanim dotrę do lutni.”"
 },
 "537": {
  "description": "Wioślarka przy koszu z rybami ma jednego podejrzanie zainteresowanego pasażera: kota na drugim końcu łodzi.",
  "thought": "„Przy odbijaniu miałam sześć ryb. Z kotem w łodzi warto je policzyć jeszcze raz.”"
 },
 "538": {
  "description": "Łowczy z łukiem idzie ku Ogrodom, podczas gdy jego ogar węszy tuż nad samym brukiem.",
  "thought": "„Na piasku trop zająca był czytelny. Na kamieniach niech węszy pies.”"
 },
 "01": {
  "description": "Nad tarczą zegara gromadzą się ptaki. Na gzymsie można dostrzec gałązki, które przyniosły na gniazdo.",
  "entrance": true
 },
 "02": {
  "description": "Odo zatrzymał się przy studni. Nad muzyką z rynku słychać kogoś, kto woła za biegnącym mężczyzną.",
  "thought": "„Ktoś tam woła. Pięknie, tylko temu z trąbką zdaje się, że jest sam na rynku!”"
 },
 "03": {
  "description": "Mężczyzna w połatanym kaftanie wymachuje wolną ręką za kurierem. Drugą nie puszcza kosza z pieczywem. Trudno mu się dziwić.",
  "thought": "„Hej! Do stu diabłów, za szybko biegnie. Z koszem pełnym bułek nie mam szans.”"
 },
 "04": {
  "description": "Przed wami dzwon targowy. Jedno uderzenie otwiera handel na rynku, a dwa oznaczają koniec targu.",
  "entrance": true
 },
 "05": {
  "description": "Na drzwiach Ratusza wywieszono porządek obrad. Pod każdym punktem jest nazwisko urzędnika odpowiedzialnego za sprawę.",
  "entrance": true
 },
 "06": {
  "description": "Kurier mija wóz z beczkami. Przytula papierowy pakunek do piersi tak, jakby od tego zależało całe doręczenie.",
  "thought": "„Papier trzymać od spodu. Jeden dziurawy pakunek na dziś mi wystarczy.”"
 },
 "07": {
  "description": "Czapka z piórem miga przy bramie. Kurier przeskakuje nierówności bruku, a torba skacze mu na plecach.",
  "thought": "„Na ukos będzie szybciej. Jeśli, rzecz jasna, ludzie uprzejmie przestaną tam stać.”"
 },
 "08": {
  "description": [
   "Na samym dole pędu bluszczu wisi kropla rosy, pod nią czeka cienka szklana rurka.",
   "Trzy mokre kręgi na cembrowinie znaczą miejsca po cebrach. Handlarze myją w studni deski przed każdym targiem.",
   "Przyłóżcie ucho bliżej. W głębi studni wciąż dźwięczy echo ostatniego uderzenia dzwonu."
  ]
 },
 "09": {
  "description": "Przy wejściu do Apteki suszą się zioła. Do każdego pęczka przymocowano karteczkę z nazwą rośliny i datą zbioru.",
  "entrance": true
 }
};
function observation(s,v,a,spot){
 const m=+s.mission-1,card=interiors[v];
 if(spot!=null){
  if(!card?.spots[spot])return attempts.empty;
  if(spot===card.spots.length-2)return card.detail[m];
  if(spot===card.spots.length-1)return card.near[m];
  if(spot<3)return card.traces[spot];
  return card.people[spot-3];
 }
 const entry=mapReadings[v];
 if(!entry)return attempts.empty;
 if(a==='spirit'&&!root.ARData.places[v]?.[1])return attempts.mind;
 if(entry.thought&&['spirit','pulse','memory'].includes(a)&&!story(s).steps.some(x=>x.t===v&&x.a==='spirit'))return entry.thought;
 const text=Array.isArray(entry.description)?entry.description[m]:entry.description;
 if(entry.entrance)return text+'\n\n'+(access(s,v)?'Karta wnętrza · '+card.name:attempts.closed);
 return text;
}
function evidenceText(state,s,x){
 const st=story(s),c=chapter(s),next=st.chapters?.[c];
 const granted=st.steps.find(t=>t.card!=null&&!access(state,t.t)&&access(s,t.t)&&t.need.includes(x.id));
 const extra=granted?'\n\nKarta wnętrza · '+interiors[granted.t].name:
 (x.id==={'01':'pair','02':'scale','03':'relay'}[s.mission]?'\n\nStraż przepuszcza już Gildię do miejskich budynków. Niektóre drzwi wymagają jednak osobnej przepustki.':'');
 const message=next&&c!==x.chapter&&next[4]?'\n\n'+next[4]:'';
 return x.text+extra+message+(x.after?'\n\n'+x.after:'');
}
function apply(state,p,a,t='',e={}){
 const fail=(text,title='Brak nowego tropu')=>({state,result:{ok:false,title,text,clues:[]}});
 if(state.ending||!Number.isInteger(p)||!can(state,p,a))return fail('Ten czar lub przyrząd jest poza twoim zasięgiem. W Aktach znajdziesz specjalności drużyny.');
 const s=JSON.parse(JSON.stringify(state)),st=story(s);
 const finish=(title,text,target='',animation)=>{
  s.rev++;s.turn++;s.mana=s.pools[0];s.history.unshift({title,text,target,player:p});
  return {state:s,result:{ok:true,title,text,clues:[],target,action:a,animation:animation||a}};
 };
 if(a==='rest'){
  if(!e.ritualWon||s.pools[p]>=8)return fail('Odnowa wymaga ukończonego rytuału i miejsca na dodatkową manę.');
  s.pools[p]=Math.min(8,s.pools[p]+5);s.rests++;return finish('Odnowa',s.pools[p]+' / 8');
 }
 if(a==='report'){
  const arr=fields.map(k=>norm(e.answers?.[k]));
  if(s.mission==='01'){if(arr[0]==='07')arr[0]='06';if(arr[2]==='03')arr[2]='44';}
  if(s.evidence.length!==st.steps.length||arr.some(v=>!root.ARData.places[v]))return fail(reportMessages.incomplete);
  s.votes[p]=arr.join(' · ');
  if(Object.keys(s.votes).length<s.count)return finish('Raport przyjęty',reportMessages.waiting);
  if(new Set(Object.values(s.votes)).size>1)return finish('Rozbieżne zeznania',reportMessages.different);
  if(arr.join()!=st.answers.join()){s.votes={};return finish('Rada prosi o wyjaśnienia',reportMessages.wrong);}
  if(s.mission==='01')s.reward={silver:10,commendation:true};s.ending=st.ending;s.report=arr;return finish(reportMessages.complete,s.ending);
 }
 let v=norm(t);
 if(a==='draw')v=e.pattern;
 if(a==='learnRune')v='R01';
 if(a==='workshop')v=e.items?.join(',');
 if(a==='brew')v=e.recipe;
 if(a==='connect')v=e.numbers?.map(norm).sort((a,b)=>a-b).join('+');
 if(a==='timeline')v=e.order?.join(',');
 if((powers[a]||a==='use')&&!root.ARData.places[v])return fail('W kręgu nie widać celu.','Brak takiego celu');
 const card=interiors[v],inside=e.spot!=null;
 if(inside){
  if(!card||a!=='eye'||!Number.isInteger(e.spot)||!card.spots[e.spot])return fail('W kręgu nie widać żadnego szczegółu z tej karty.');
  if(!access(s,v))return fail(attempts.closed,'Brak dostępu');
 }
 const candidates=st.steps.filter(x=>x.t===v&&power(s,x.a)===a&&(inside?(x.card===e.spot||x.also?.includes(e.spot)):x.card==null));
 const x=candidates.find(x=>ready(s,x));
 if(!x){
  const old=candidates.findLast(x=>s.evidence.includes(x.id));
  if(old)return {state,result:{ok:true,cached:true,title:old.q,text:old.text,clues:[],step:old.id,action:a,target:v,animation:old.a,mission:s.mission,fx:old.a,spot:e.spot}};
  const place=root.ARData.places[v];
  if(!place)return fail(attempts.pair,'Trop się urywa');
  if(a==='use')return fail(attempts.target);
  const key=[inside?'W37':'M37',s.mission,v,a,e.spot,card&&access(s,v)].join('/');
  const title=inside?card.name+' · '+card.spots[e.spot][2]:place[0];
  const text=observation(s,v,a,e.spot);
  if(s.seen[key]||candidates.length)return {state,result:{ok:true,cached:!!s.seen[key],title,text,target:v,spot:e.spot,action:a,animation:a,mission:s.mission}};
  s.seen[key]=true;const out=finish(title,text,v);out.result.spot=e.spot;out.result.mission=s.mission;return out;
 }
 if(a==='deduce'&&(!Number.isInteger(e.choice)||e.choice!==x.correct))return fail(x.options[e.choice]?.[1]||'Które wyjaśnienie pasuje do wszystkich śladów?','Dowody temu przeczą');
  if(a==='draw'&&!G.validDrawing(v,e.edges))return fail(attempts.drawing);
 if(a==='learnRune'&&e.sequence?.join()!==G.runeSpells.seal.sequence.join())return fail(attempts.runes);
 if(a==='workshop'&&!e.items.every(i=>s.items.includes(i)))return fail('Brakuje składnika.');
 if(a==='brew'){
  const r=G.recipes[v];
  if(e.items?.join()!==r.physical.join()||(e.virtual||[]).join()!==r.virtual.join()||r.temp!==e.temp||r.stir!==e.stir||r.power!==e.power||![...r.physical,...r.virtual].every(i=>s.items.includes(i)))return fail(attempts.brew);
  s.items=s.items.filter(i=>!r.consume.includes(i));s.items.push(v);
 }
 if(a==='use'){
  if(!s.items.includes(e.item)||e.item!==(s.mission==='02'?'elixir':'antidote'))return fail(attempts.potion);
  s.items=s.items.filter(i=>i!==e.item);
 }
 if(a==='learnRune')s.runes=['seal'];
 if(a==='timeline')s.timeline=e.order.slice();
 if(['empty','water','herbs','crystal','essence'].includes(x.id))s.items.push(x.id);
 const cost=x.id==='sealed'?2:skill[x.a]?1:0;
 if(s.pools[p]<cost)return fail('Ten czar wymaga więcej many. Możesz ją odzyskać podczas rytuału odnowy.','Brak many');
 s.pools[p]-=cost;s.evidence.push(x.id);
 const c=chapter(s),next=st.chapters?.[c];
 if(s.mission==='01'&&x.id==='seed')s.items.push('goldseed');
 if(s.mission==='01'&&x.id==='delivery')s.items=s.items.filter(i=>i!=='goldseed');
 const done=finish(x.q,evidenceText(state,s,x),root.ARData.places[v]?v:'',x.id==='sealed'?'seal':x.a==='use'&&s.mission==='02'?'reveal':({past:'memory',thread:'bond',use:'reveal'})[x.a]||'reveal');
 done.result.nextChapter=!!next&&c!==x.chapter;
 done.result.fx=x.a;done.result.step=x.id;done.result.mission=s.mission;
 done.result.spot=e.spot;
 if(x.a==='connect')done.result.pair=x.t.split('+');
 if(x.a==='workshop')done.result.samples=e.items;
 if(x.a==='brew')done.result.brew=v;
 if(x.a==='timeline')done.result.sequence=st.order;
 if(x.id==='delivery')done.result.nextChapter=true;return done;
}
root.Case={reportMessages,attempts,evidenceText,observation,interiors,access,unlocked,chapter,deck,powers,summary,title,sealReady,initial,skills,roles,can,owner,tracks,apply,story,power,available,fields,hint};
if(typeof module!=='undefined')module.exports=root.Case;
})(globalThis);
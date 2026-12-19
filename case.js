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
const locals35={"12": ["Wróżka podsuwa sędziemu kryształową kulę. W odbiciu widać minę człowieka, który właśnie usłyszał cenę porady.", "Przepowiednia jest bezpłatna. Objaśnienie kosztuje."], "219": ["Wróżka podsuwa sędziemu kryształową kulę. W odbiciu widać minę człowieka, który właśnie usłyszał cenę porady.", "Czy świadka, który widział przyszłość, można przesłuchać już dziś?"], "14": ["Celniczka zanurzyła ręce w worku. Tragarz zapiera się piętami o bruk.", "Na dnie zawsze jest coś ciekawego."], "15": ["Celniczka zanurzyła ręce w worku. Tragarz zapiera się piętami o bruk.", "Niech się pospieszy. Zaraz puszczą szwy."], "21": ["Pisarka wskazuje jedno zdanie w liście. Adresatka czyta je po raz trzeci.", "Przecież napisałam wyraźnie „nie wracam”."], "214": ["Pisarka wskazuje jedno zdanie w liście. Adresatka czyta je po raz trzeci.", "A kto tu dopisał „jeszcze dziś”?"], "29": ["Radna rozkłada ręce. Wekslarz pokazuje, że obie szalki wiszą równo.", "Zeszłej wiosny za tę samą monetę kupiłam dwie gęsi."], "217": ["Radna rozkłada ręce. Wekslarz pokazuje, że obie szalki wiszą równo.", "Pani radna, to gęsi podrożały."], "33": ["Archiwistka oddaje drukarzowi cienki tom. On już niesie cały stos odbitek.", "Znowu brakuje ostatniej strony."], "35": ["Archiwistka oddaje drukarzowi cienki tom. On już niesie cały stos odbitek.", "Na szczęście to spis rzeczy zaginionych."], "37": ["Zegarmistrz trzyma kółko zębate pod lupą złotniczki. Jeden ząbek jest jaśniejszy od pozostałych.", "Jeszcze rano zegar chodził bez zarzutu."], "39": ["Zegarmistrz trzyma kółko zębate pod lupą złotniczki. Jeden ząbek jest jaśniejszy od pozostałych.", "Pod lutem jest pęknięcie."], "46": ["Strażniczka wyciąga rękę, żeby zatrzymać chłopca. Obręcz zdążyła już przemknąć obok niej.", "Za tą bramą zaczyna się most!"], "213": ["Strażniczka wyciąga rękę, żeby zatrzymać chłopca. Obręcz zdążyła już przemknąć obok niej.", "Tylko nie do rzeki…"], "201": ["Piekarz podaje zakonnicy bochenek. Z koszyka wygląda drugi, jeszcze ciepły.", "Ten jest dla kucharki."], "216": ["Piekarz podaje zakonnicy bochenek. Z koszyka wygląda drugi, jeszcze ciepły.", "A ten w koszu miał być dla kucharki."], "203": ["Skrzypek przyspiesza. Tancerka podchwytuje rytm i unosi brzeg sukni.", "Spróbuj zatańczyć do tego."], "208": ["Skrzypek przyspiesza. Tancerka podchwytuje rytm i unosi brzeg sukni.", "Wreszcie gra w moim tempie."], "204": ["Pieśniarz śpiewa z zamkniętymi oczami, a lalkarz prowadzi kukiełkę za sznurki. Kukiełka kłania się za nich obu.", "Słuchają jak zaczarowani."], "215": ["Pieśniarz śpiewa z zamkniętymi oczami, a lalkarz prowadzi kukiełkę za sznurki. Kukiełka kłania się za nich obu.", "Cały kapelusz drobnych. Połowa dla lalki."], "205": ["Krawiec opina miarką brzuch rymarza. Rymarz wciąga powietrze.", "Dodam dwa palce na obiad."], "218": ["Krawiec opina miarką brzuch rymarza. Rymarz wciąga powietrze.", "Jeszcze chwilę wytrzymam."], "206": ["Kwiaciarka przypina różę do sukni karczmarki. Kufel niebezpiecznie się przechyla.", "Oby tylko nie trafić szpilką w skórę."], "209": ["Kwiaciarka przypina różę do sukni karczmarki. Kufel niebezpiecznie się przechyla.", "Za tę różę należy się piwo."], "210": ["Kura wymknęła się hodowcy. Parasolarz odruchowo otwiera parasol, a ptak przebiega pod nim.", "Zagrodź jej drogę!"], "212": ["Kura wymknęła się hodowcy. Parasolarz odruchowo otwiera parasol, a ptak przebiega pod nim.", "Na deszcz daję gwarancję. Na drób nie."], "52": ["Rektorka dyktuje okólnik. Skryba oparł księgę na kolanie i próbuje za nią nadążyć.", "Od dziś ograniczamy liczbę zarządzeń."], "220": ["Rektorka dyktuje okólnik. Skryba oparł księgę na kolanie i próbuje za nią nadążyć.", "To już czwarta strona."], "66": ["Strażnik i rycerz skrzyżowali broń. Oba ostrza są stępione do ćwiczeń.", "Tym razem nie dam się podejść."], "225": ["Strażnik i rycerz skrzyżowali broń. Oba ostrza są stępione do ćwiczeń.", "Jeszcze krok i odsłoni bok."], "68": ["Ogrodnik trzyma doniczkę, a laborantka odmierza płyn z kolby. Jeden z kwiatów obraca się w stronę kolby.", "Miała wystarczyć jedna kropla."], "223": ["Ogrodnik trzyma doniczkę, a laborantka odmierza płyn z kolby. Jeden z kwiatów obraca się w stronę kolby.", "W protokole stoi „jedna na kwiat”."], "70": ["Dzwonniczka podaje ton małym dzwonkiem. Flecista próbuje dopasować do niego ostatnią nutę.", "Za nisko."], "226": ["Dzwonniczka podaje ton małym dzwonkiem. Flecista próbuje dopasować do niego ostatnią nutę.", "Za wysoko."], "72": ["Badacz wskazuje niebo, po czym nachyla się do niewidomego astronoma. Ten obraca w ręku model sfery.", "Jak mu opisać ten układ?"], "224": ["Badacz wskazuje niebo, po czym nachyla się do niewidomego astronoma. Ten obraca w ręku model sfery.", "Niech wreszcie poda kąt."], "73": ["Mentorka rozwija przed uczniem listę poprawek. Zwój sięga niemal ziemi.", "Tym razem oszczędziłam mu uwag o pisowni."], "230": ["Mentorka rozwija przed uczniem listę poprawek. Zwój sięga niemal ziemi.", "To dopiero wstęp?"], "75": ["Alchemiczka przelewa odczynnik do kolby szklarki. Obie patrzą na szyjkę naczynia.", "Jeszcze odrobinę."], "229": ["Alchemiczka przelewa odczynnik do kolby szklarki. Obie patrzą na szyjkę naczynia.", "Tylko nie gorący. Szkło jeszcze stygnie."], "88": ["Sokół opada na rękawicę. Obserwatorka cofa się przed uderzeniem skrzydła.", "Pazury miałam o włos od nosa."], "232": ["Sokół opada na rękawicę. Obserwatorka cofa się przed uderzeniem skrzydła.", "Dobrze, że wrócił na pierwszy gwizd."], "90": ["Goniec sięga do sakiewki kupca. Ten odwrócił głowę dokładnie w chwili, gdy palce dotknęły rzemyka.", "Gdzie się podział ten chłopak od przesyłek?"], "234": ["Goniec sięga do sakiewki kupca. Ten odwrócił głowę dokładnie w chwili, gdy palce dotknęły rzemyka.", "Wystarczy rozluźnić pętlę…"], "93": ["Bibliotekarz pokazuje filozofowi otwartą księgę. Filozof unosi palec, zanim zdążył przeczytać pierwsze zdanie.", "Tu jest czarno na białym."], "233": ["Bibliotekarz pokazuje filozofowi otwartą księgę. Filozof unosi palec, zanim zdążył przeczytać pierwsze zdanie.", "Zależy, co rozumiemy przez biel."], "221": ["Iluzjonista wyciąga z kapelusza królika. Krasnolud najwyraźniej spodziewał się czegoś innego.", "Byle dziś nie ugryzł."], "228": ["Iluzjonista wyciąga z kapelusza królika. Krasnolud najwyraźniej spodziewał się czegoś innego.", "A gdzie mój kapelusz?"], "227": ["Łucznik klęczy nad pękniętym łukiem. Towarzyszka trzyma drugi kawałek.", "Pękł wzdłuż słojów."], "231": ["Łucznik klęczy nad pękniętym łukiem. Towarzyszka trzyma drugi kawałek.", "Mówiłam, że drewno jest za suche."], "100": ["Ślusarka bada zamek ogromnej kłódki. Klucznik podtrzymuje ją oburącz.", "Złamany ząbek tkwi w środku."], "120": ["Ślusarka bada zamek ogromnej kłódki. Klucznik podtrzymuje ją oburącz.", "I po co ja noszę te wszystkie klucze?"], "104": ["Rybaczka podnosi rybę za ogon. Handlarz otwiera worek soli i zaczyna się targować.", "Za tę sztukę należy mi się pół worka."], "247": ["Rybaczka podnosi rybę za ogon. Handlarz otwiera worek soli i zaczyna się targować.", "Znam tę rybę. Wczoraj była świeższa."], "105": ["Przewoźnik pokazuje kierunek wiosłem i wolną ręką. Kapitan usiłuje odnaleźć ten sam zakręt na mapie.", "Za drugim pomostem w lewo."], "239": ["Przewoźnik pokazuje kierunek wiosłem i wolną ręką. Kapitan usiłuje odnaleźć ten sam zakręt na mapie.", "Trzymam mapę do góry nogami."], "114": ["Celnik unosi wagę, garncarz zaś przymierza do niej dzban większy od obu szalek razem.", "Opłata od wagi. Przepis to przepis."], "242": ["Celnik unosi wagę, garncarz zaś przymierza do niej dzban większy od obu szalek razem.", "Niech spróbuje zważyć go w kawałkach, a doliczę robociznę."], "123": ["Bednarz dobija obręcz. Właścicielka gospody przytrzymuje beczkę za brzeg.", "Jeszcze jedno uderzenie."], "240": ["Bednarz dobija obręcz. Właścicielka gospody przytrzymuje beczkę za brzeg.", "Byle nie w palce."], "125": ["Zielarka kładzie listek na otwartej dłoni wędrowca.", "Niech rozgryzie dopiero pod górę."], "248": ["Zielarka kładzie listek na otwartej dłoni wędrowca.", "Jeśli to znowu mięta, wracam."], "127": ["Szlifierz ogląda szkło pod światło. Kuszniczka czeka z bronią opartą o przedramię.", "Soczewka jest dobra."], "246": ["Szlifierz ogląda szkło pod światło. Kuszniczka czeka z bronią opartą o przedramię.", "Więc to ja chybiam?"], "130": ["Młynarz i żniwiarz podnoszą ten sam worek. Każdy czeka, aż drugi zrobi pierwszy krok.", "Na trzy."], "245": ["Młynarz i żniwiarz podnoszą ten sam worek. Każdy czeka, aż drugi zrobi pierwszy krok.", "Czy on powiedział „trzy”?"], "132": ["Szkutnik pokazuje rozdarcie w żaglu. Żaglomistrzyni rozciąga płótno, odsłaniając postrzępiony szew.", "Właśnie tu zahaczyło o maszt."], "244": ["Szkutnik pokazuje rozdarcie w żaglu. Żaglomistrzyni rozciąga płótno, odsłaniając postrzępiony szew.", "To już trzecia łata w tym miejscu."], "138": ["Ochroniarz naciera z mieczem. Harpunnik przyjmuje cios między zęby trójzębu.", "Wypuść broń!"], "249": ["Ochroniarz naciera z mieczem. Harpunnik przyjmuje cios między zęby trójzębu.", "Jeszcze obrót nadgarstka i miecz będzie mój."], "236": ["Rybak i powroźniczka rozciągają sieć. Ciężarki u dołu splątały się z liną.", "Z tej strony ciągle trzyma."], "241": ["Rybak i powroźniczka rozciągają sieć. Ciężarki u dołu splątały się z liną.", "Gdyby na chwilę przestał ciągnąć…"], "237": ["Kobieta chlusnęła wodą z wiadra. Bosman odchyla się, ale pierwsze krople dosięgły już nosa.", "Przecież wołałam, żeby się odsunął."], "251": ["Kobieta chlusnęła wodą z wiadra. Bosman odchyla się, ale pierwsze krople dosięgły już nosa.", "A mówiłem, że dziś nie będzie padać."], "250": ["Muzykant kuli się za wielkim bębnem. Wystaje tylko rondo kapelusza i para oczu skierowanych na walczących.", "Jak skończą, zażądam zapłaty z góry."], "146": ["Elza unosi kostur nad kryształową kulą. Wieszczka wyciąga rękę, żeby ją powstrzymać.", "Lekkie stuknięcie wystarczy."], "189": ["Elza unosi kostur nad kryształową kulą. Wieszczka wyciąga rękę, żeby ją powstrzymać.", "Dopiero ją spłaciłam!"], "150": ["Strażnik zastępuje szamanowi drogę. Ostrze zatrzymało się na sękatym kosturze.", "Z tym porożem nie przejdzie."], "184": ["Strażnik zastępuje szamanowi drogę. Ostrze zatrzymało się na sękatym kosturze.", "To moja odznaka."], "153": ["Zielarz klęczy przy małej roślinie. Dziewczyna przechyla konewkę tuż nad jego ręką.", "Korzenie są całe."], "252": ["Zielarz klęczy przy małej roślinie. Dziewczyna przechyla konewkę tuż nad jego ręką.", "Trafię między palce."], "157": ["Mnich zatacza łuk kadzielnicą. Mniszka zasłania nos rękawem.", "Jeszcze jedno okrążenie."], "258": ["Mnich zatacza łuk kadzielnicą. Mniszka zasłania nos rękawem.", "Jeszcze jedno i kichnę."], "162": ["Kamieniarz bierze zamach. Rzeźbiarka w ostatniej chwili kładzie palec na nosie popiersia.", "Za długi o cal."], "164": ["Kamieniarz bierze zamach. Rzeźbiarka w ostatniej chwili kładzie palec na nosie popiersia.", "Ani odrobiny. To portret mojego ojca."], "168": ["Wdowiec podaje grabarzowi monetę. Ten przenosi ciężar ciała na trzonek łopaty.", "Niech zasadzi tam bez."], "259": ["Wdowiec podaje grabarzowi monetę. Ten przenosi ciężar ciała na trzonek łopaty.", "W tej ziemi przyjmie się bez trudu."], "171": ["Pszczelarz z bartniczką wyjmują ramkę pełną miodu. Z podkurzacza sączy się dym.", "Trzymaj równo."], "255": ["Pszczelarz z bartniczką wyjmują ramkę pełną miodu. Z podkurzacza sączy się dym.", "Widzę królową."], "173": ["Pielęgniarka klęczy przed uzdrowicielką. Razem naciągają bandaż na jej nadgarstek.", "Wystarczy jeden węzeł."], "253": ["Pielęgniarka klęczy przed uzdrowicielką. Razem naciągają bandaż na jej nadgarstek.", "Lepiej mi idzie po drugiej stronie bandaża."], "178": ["Kapłanka wznosi ręce i śpiewa. Lutnista pochyla głowę, żeby usłyszeć zmianę tonacji.", "Teraz refren."], "256": ["Kapłanka wznosi ręce i śpiewa. Lutnista pochyla głowę, żeby usłyszeć zmianę tonacji.", "Przecież przed chwilą był refren."], "180": ["Latarnik wspiął się po drabinie na boczną ścianę świątyni. W jednej ręce trzyma lampę, drugą szuka oparcia.", "Nie spojrzę w dół."], "27": ["Hilary wskazuje wolną ręką w stronę rynku. Szachista ani na chwilę nie przerywa partii.", "Zaraz stracę i nasiono, i królową."], "211": ["Hilary wskazuje wolną ręką w stronę rynku. Szachista ani na chwilę nie przerywa partii.", "Jeszcze dwa ruchy."], "22": ["Kuglarz próbuje utrzymać piłki w powietrzu, choć herold trąbi mu prosto do ucha.", "Tylko nie teraz!"], "207": ["Kuglarz próbuje utrzymać piłki w powietrzu, choć herold trąbi mu prosto do ucha.", "Miałem dać znak, kiedy podrzuci trzecią."], "50": ["Erazm wyciąga dłonie. Uczennica odskakuje, ciągnąc za sobą miotłę.", "Przecież to tylko iskra."], "222": ["Erazm wyciąga dłonie. Uczennica odskakuje, ciągnąc za sobą miotłę.", "Niech chociaż uprzedzi!"], "59": ["Starzec nachyla się nad dymem z fajki. Palacz patrzy, jak obłok zwija się w spiralę.", "Wiatr idzie od rzeki."], "235": ["Starzec nachyla się nad dymem z fajki. Palacz patrzy, jak obłok zwija się w spiralę.", "Chyba nie zamierza go łapać?"], "98": ["Iwo czyta liczby z księgi. Księgowa sprawdza każdą na liczydle. To odcisk chwili sprzed kontroli.", "O jedną wypłatę za dużo."], "116": ["Iwo czyta liczby z księgi. Księgowa sprawdza każdą na liczydle. To odcisk chwili sprzed kontroli.", "Niech już zamknie tę księgę."], "243": ["Praczka podnosi głowę znad balii. Marynarz o kuli podkreśla słowa jednym uniesionym palcem.", "W tej kieszeni coś zostało."], "238": ["Praczka podnosi głowę znad balii. Marynarz o kuli podkreśla słowa jednym uniesionym palcem.", "Jedna łódź. Jedna!"], "175": ["Teo wyciąga ręce po kwiaty. Kobieta pochyla się, żeby mógł powąchać bukiet.", "Pamiętam ten zapach."], "260": ["Teo wyciąga ręce po kwiaty. Kobieta pochyla się, żeby mógł powąchać bukiet.", "Może choć na chwilę się uśmiechnie."], "254": ["Koza i pies obwąchują się z wielką ostrożnością. Właściciele skracają smycze.", "Nie zjedz mu obroży."], "261": ["Koza i pies obwąchują się z wielką ostrożnością. Właściciele skracają smycze.", "Pierwszy raz widzę, żeby tak długo milczał."], "02": ["Odo trzyma halabardę przy boku. Zamiast patrzeć na występ, zerka na człowieka, który wskazuje drogę.", "Na lewo czy na prawo? Zdecyduj się, człowieku."], "03": ["Mężczyzna z łatą wyciąga rękę w stronę tłumu. Próbuje zwrócić czyjąś uwagę.", "Nie słyszy mnie!"], "44": ["Przy fontannie mężczyzna zagląda do kosza, osłaniając go ramieniem.", "Coś tu tak słodko pachnie…"], "06": ["Kurier mija wóz. Torbę przyciska teraz mocniej do boku.", "Byle zdążyć przed obiadem."], "07": ["Biegacz omija wagę. Klapa torby podskakuje za jego plecami.", "Kto urządza pokaz na środku drogi?"], "202": ["Chłopak zamiata skraj placu, zanim publiczność rozniesie śmieci na butach.", "Dopiero co tu sprzątałem."], "57": ["Zakapturzona postać wspiera się na lasce. Spod kaptura obserwuje pokaz Erazma.", "Tak nie miało być."], "84": ["Lekarz w masce unosi fiolkę, żeby dostrzec osad na dnie.", "Jeszcze tylko obchód."], "102": ["Bor idzie w stronę nabrzeża. Peleryna zasłania mu dłonie.", "Chyba znowu czegoś zapomniałem."], "111": ["Kobieta w welonie przystaje przy młynie. Nasłuchuje głosów od strony pomostu.", "Jak tu cokolwiek usłyszeć przy tym kole?"], "148": ["Lustrzarka ustawia zwierciadło pod światło. Przygląda się odbiciu sadzawki.", "Jeszcze odrobinę w lewo."], "257": ["Stos bielizny zasłania nosicielowi oczy. Ostrożnie omija dwie kobiety przed Lecznicą.", "Proszę o drogę!"]};
function observation(s,v,a,spot){
 const person=root.ARData.places[v][1],m=+s.mission-1,card=interiors[v],who=spot!=null?spot>=3:person;
 if(spot!=null){
  if(spot===card.spots.length-1)return card.detail[m];
  if(spot<3)return card.traces[spot];
  return card.people[spot-3];
 }
 const actor=locals35[v];
 if(actor&&a==='spirit'&&!story(s).steps.some(x=>x.t===v&&x.a==='spirit'))return '„'+actor[1]+'”';
 const pose=actor&&a==='eye'?actor[0]+' ':'';
 const special={
 '13':['W szczelinie odpływu coś utkwiło. Woda napina zieloną nitkę, ale nie może jej wyrwać.','Strumień płynie równo. Na osobnej rurze prowadzącej do portu wisi tabliczka o przerwie w przekazie.','Woda faluje w rytm muzyki. Po kilku nutach rozlega się ciche kichnięcie.'],
 '22':['Jedna piłka jest biała od kredy. Pozostałe wypolerowano na wysoki połysk.','Na piłkach zostały ślady kredy. Brak srebra z warsztatu luster.','Kuglarz liczy rzuty. Za każdym razem melodia z wodociągu przerywa mu w tym samym miejscu.'],
 '115':['W wykazie przewozów są wyłącznie towary, które przypłynęły rzeką.','Na papierze widać grubą plamę. Suche włókna są wciąż wgniecione w miejscu podpisu.','Kolegium opłaciło przewóz skrzyni z pustymi płytkami. Przesyłka trafiła do Biblioteki.'],
 '149':['W odbiciu gałęzi widać puste rozwidlenie. Nie ma tu gniazda.','Srebrna powłoka odchodzi płatami. Pod ramą znalazły się mokre liście.','Tafla drży, gdy po drugiej stronie rzeki odzywa się dzwon.'],
 '193':['Między gałązkami lśni szkło. Z dołu nie sposób ocenić, co je tam przyniosło.','Ptaki znoszą tu sreberka po cukierkach. Metal na papierkach to cyna.','Trzy jajka drżą w rytm melodii.'],
 '60':['W krysztale odbija się zegar rynku. Szkło jest bezbarwne, bez złotego pyłu.','Kryształ załamuje światło. Jego powierzchnia nie ma srebrnej powłoki.','Smuga światła biegnie od podstawki ku rzece.'],
 '31':['Na wieczku została zielona nić.','W zawiasie jest woda z fontanny. Nie ma w niej roślin z sadzawki.','Otwarte wieczko stuka w rytm drgań fontanny.'],
 '84':['W torbie lekarza pobrzękują fiolki. Każda ma nienaruszoną plombę.','Na karcie oględzin lekarz podkreślił słowo „utonięcie”.','Na dziobie maski widać odprysk zielonego wosku.']
 };
 if(a==='spirit'&&!who)return 'Czytanie myśli wymaga żywego świadka.';
 if(spot==null&&special[v])return pose+special[v][m];
 if(card&&spot==null&&a==='eye'&&!story(s).steps.some(x=>x.t===v&&x.card==null&&ready(s,x)))return access(s,v)?'Przepustka jest ważna. Wnętrze można zbadać na karcie „'+card.name+'”.':'Drzwi są zamknięte. Gildia nie ma jeszcze przepustki.';
 if(spot==null&&story(s).steps.some(x=>x.t===v&&x.card==null)){
  const clue=story(s).steps.find(x=>x.t===v&&x.card==null&&ready(s,x));
  if(clue)return pose+'Ten ślad wymaga innego podejścia. '+clue.q;
  return pose+['Sam widok tego miejsca nie rozstrzyga, co stało się z L7.','Sam ten ślad nie wyjaśnia śmierci inspektora.','Ten szczegół nie wyjaśnia jeszcze, dokąd trafia moc maga.'][m];
 }
 const i=(Number(v)+(spot??0))%3;
 const detail=[["Na kopertach widać fioletowy stempel zwrotów.", "W środku są wezwania dla właścicieli barek.", "Ktoś zaadresował list do pacjenta, podając numer łóżka zamiast nazwiska."], ["Na zawiasie widać puch kanarka.", "Dno wyłożono wczorajszą gazetą z cenami żyta.", "Ptak powtarza pierwsze dwa takty porannego hejnału."], ["Membrana jest cała, bez śladów po metalowych okuciach.", "Na obręczy wyryto stawkę za godzinę grania przy rozładunku.", "Na napiętej skórze drży odległe echo dzwonów."], ["Pod tabliczką tkwi wykaz tras kurierów.", "Wykaz opłat dotyczy listów przewożonych drogą lądową.", "Na wykazie tras wciąż figuruje zamknięta już poczta przy Kolegium."], ["Na pokrywie leży kurz. Zamek dawno zardzewiał.", "Na wieku widać odcisk stempla z poprzedniego miesiąca.", "Zamek otwiera się wyłącznie na klucz z trzema zębami."], ["Wśród pestek śliwek próżno szukać złotolista.", "Sprzedawca płaci cło od skrzynki. Przynajmniej w teorii.", "Pod płótnem brzęczą pszczoły zwabione sokiem."], ["Pod godłem cechu widnieje cennik przesyłek.", "Cech gwarantuje każdemu prawo wglądu do rachunków.", "Pod godłem wisi ogłoszenie o lekcjach śpiewu."], ["Nić jest lniana, za gruba na wstążkę.", "Wrzeciono nosi znak miejscowej przędzalni.", "Nić plącze się przy każdym uderzeniu dzwonu."], ["W garnku stygnie klej introligatorski.", "Osad na dnie pachnie wywarem rybnym.", "Na pokrywie skrapla się para. Palenisko dawno wygasło."], ["W rozłożonej księdze zapisano opłaty za wynajem stoisk.", "Na desce nie ma dokumentów Komory Celnej.", "Na marginesie ktoś rozpisał melodię na dwa głosy."], ["Klosz jest osmalony od środka. Na zewnątrz nie ma piór.", "Paliwo wyciekło na bruk, zostawiając tłustą plamę.", "Płomień pochodzi ze zwykłego knota."], ["W dolnej bańce utkwiło kilka ziarenek piasku.", "Czasomierz odmierza kwadrans pracy tragarza.", "Szkło milczy. Nie zachowało dźwięku pieśni."], ["Na dnie leży trochę ziemi z rozsady.", "Na obręczy koła zaschła glina.", "W skrzyni widać wióry po naprawie dachu."], ["Każdy koniec opasano grubą nicią konopną.", "Na splocie zaschła sól z portu.", "W środku splotu są tylko konopie."], ["Wszystkie haczyki mają numery domów.", "Brak tu kluczy do urządzeń pomiarowych.", "Pod tabliczką ktoś wyrył „Zapasowy też zgubiono”."], ["Z beczki pachnie octem jabłkowym.", "Na drewnie czytelne jest oznaczenie pojemności.", "Pod klepkami bulgocze młode wino."], ["Z wierzchu leży fartuch z mącznym odciskiem dłoni.", "Na tkaninie nie ma numerów kasy portowej.", "W koszu pachnie świeżo wygotowanym lnem."], ["Na brzegu widać odciski kocich łap.", "Woda pochodzi z wodociągu, na dnie zebrał się piasek.", "Z powierzchni unosi się zapach mięty."], ["Strużka deszczówki wymyła z rynny resztki liści.", "Pod blachą została zeszłoroczna rdza.", "Krople uderzają o blachę w nierównym rytmie."], ["Dym pachnie jałowcem.", "Popiół nie zawiera opiłków srebra.", "W popiele leży niedopalony kawałek kadzidła."], ["W mydle odcisnęła się mała moneta.", "Na dnie leży spinka z matowej miedzi.", "Na brzegu zastygła bańka mydlana."], ["Sznurek przetarł się od częstego dzwonienia.", "Na obudowie wyryto znak odlewni portowej.", "Wewnątrz jest zwykłe metalowe serce. Brak uchwytu na płytkę."]] ;
 const byObject=detail[Math.floor((+v-301)/5)];
 if(byObject)return byObject[m];
 const lines=who?[
 ['Nie widać drugiej torby z godłem poczty.','Żaden z widocznych tu śladów nie pasuje do narożnika L7.','W tej chwili nikt tutaj nie przekazuje paczki.'],
 ['Nie widać dokumentu z numerem 48.','Na ubraniu nie ma drobin srebra z ramy.','Nie widać śladów kontaktu z wodą z sadzawki.'],
 ['Nie widać tu nikogo z płytką w dłoni.','W tej chwili nikt tutaj nie obsługuje przekaźnika.','W pobliżu nie widać śladów przewodu z Lecznicy.']
 ]:[
 ['Nie zachował się tu odcisk narożnika szkatułki.','W tym miejscu nie ma śladu zielonej wstążki.','Brak pozostałości złotego pyłu.'],
 ['Nie widać tu odłamków posrebrzanej tafli.','Nie ma tu oznaczenia pary numer osiem.','W tym miejscu nie zachował się ślad podwójnej wypłaty.'],
 ['Nie przebiega tędy czynna linia zasilania.','Nie ma tu śladów zielonego wosku.','To miejsce nie przechowało głosu Erazma.']
 ];
 return pose+lines[m][i]
}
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
 const candidates=st.steps.filter(x=>x.t===v&&power(s,x.a)===a&&(inside?(x.card===e.spot||x.also?.includes(e.spot)):x.card==null));
 const x=candidates.find(x=>ready(s,x));
 if(!x){
  const old=candidates.findLast(x=>s.evidence.includes(x.id));
  if(old)return {state,result:{ok:true,cached:true,title:old.q,text:old.text,clues:[],step:old.id,action:a,target:v,animation:old.a,mission:s.mission,fx:old.a,spot:e.spot}};
  const place=root.ARData.places[v];
  if(!place)return fail('Ten układ nie zgadza się z dowodami. Porównaj szczegóły w Kronice.','Trop się urywa');
  if(a==='use')return fail('Mikstura została w Torbie. Ten cel nie odpowiada recepturze.');
  const key=[inside?'W34':'M35',s.mission,v,a,e.spot,card&&access(s,v)].join('/');
  const title=inside?card.name+' · '+card.spots[e.spot][2]:place[0];
  const text=candidates.length&&v!=='13'?'Brakuje jeszcze dowodu, który pozwoli odczytać ten ślad. Otwarte pytania znajdziesz w Notatniku.':observation(s,v,a,e.spot);
  if(s.seen[key]||candidates.length)return {state,result:{ok:true,cached:!!s.seen[key],title,text,target:v,spot:e.spot,action:a,animation:a,mission:s.mission}};
  s.seen[key]=true;const out=finish(title,text,v);out.result.spot=e.spot;out.result.mission=s.mission;return out;
 }
 if(a==='deduce'&&(!Number.isInteger(e.choice)||e.choice!==x.correct))return fail(x.options[e.choice]?.[1]||'Który wniosek wynika z materiału dowodowego?','Dowody temu przeczą');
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
 const granted=st.steps.find(t=>t.card!=null&&!access(state,t.t)&&access(s,t.t)&&t.need.includes(x.id));
 const extra=granted?'\n\nKarta '+interiors[granted.t].name:
 (x.id==={'01':'pair','02':'scale','03':'relay'}[s.mission]?'\n\nStraż wystawiła Gildii przepustkę do miejskich budynków. Możesz teraz badać także pozostałe wnętrza miejskie.':'');
 const message=next&&c!==x.chapter&&next[4]?'\n\n'+next[4]:'';
 if(s.mission==='01'&&x.id==='seed')s.items.push('goldseed');
 if(s.mission==='01'&&x.id==='delivery')s.items=s.items.filter(i=>i!=='goldseed');
 const done=finish(x.q,x.text+extra+message,root.ARData.places[v]?v:'',x.id==='sealed'?'seal':x.a==='use'&&s.mission==='02'?'reveal':({past:'memory',thread:'bond',use:'reveal'})[x.a]||'reveal');
 done.result.nextChapter=!!next&&c!==x.chapter;
 done.result.fx=x.a;done.result.step=x.id;done.result.mission=s.mission;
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
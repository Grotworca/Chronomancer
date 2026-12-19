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
const locals37={"12":["Wróżka pochyla się nad małym stolikiem. Zagląda w kulę, mruży oczy i zagląda jeszcze raz.","Widzę, że dzisiaj nikt nie przyjdzie. Mogłam zostać w domu."],"14":["Celniczka zagląda na dno worka, który tragarz z trudem utrzymuje nad ziemią.","Według spisu w środku ma być drugi worek."],"15":["Tragarz dźwiga na plecach skrzynię. Obiema rękami trzyma worek otwarty dla celniczki.","Gdyby chociaż pozwolili mi to postawić."],"21":["Pisarka pochyla się nad rozwiniętym zwojem. Na zaproszeniu ślubnym dopisuje datę.","Przynajmniej imiona się zgadzają."],"22":["Kuglarz wspiął się na palce. Piłki wiszą w powietrzu tuż przed wylotem trąbki.","Tylko nie trąb. Tylko nie teraz."],"27":["Hilary stoi przy szachownicy. Jedną rękę trzyma na biodrze, drugą wskazuje coś za plecami przeciwnika.","Zaraz stracę hetmana, a on nawet nie spojrzy, co mu pokazuję."],"29":["Radna z oburzeniem wylicza wekslarzowi, co przed rokiem można było kupić za jedną monetę.","Dwie tłuste gęsi! I jeszcze wydali mi resztę."],"33":["Archiwistka w okularach wyciąga ręce po świeżo oprawioną księgę.","Oby tym razem zdążyła wyschnąć."],"35":["Drukarz ostrożnie podaje archiwistce księgę. Na fartuchu ma plamy atramentu.","Byle nie dotknęła tytułu."],"37":["Zegarmistrz trzyma kółko zębate pod lupą złotniczki. Jeden ząbek jest jaśniejszy od pozostałych.","Jeszcze rano zegar chodził bez zarzutu."],"39":["Złotniczka przymyka jedno oko i przybliża lupę do dłoni zegarmistrza.","Pod lutem jest pęknięcie."],"44":["Przy fontannie mężczyzna zagląda do kosza, osłaniając go ramieniem.","Coś tu tak słodko pachnie…"],"46":["Strażniczka z mieczem u pasa zatrzymuje tragarza za ramię. Kontrola jeszcze trwa.","Gdy go puszczę, przewróci się razem ze skrzynią."],"50":["Erazm w szacie usianej gwiazdami wyciąga obie dłonie. Pomocnica przyciska do siebie miotłę.","Przecież prosiłem tylko o iskierkę."],"52":["Rektorka unosi palec. Skryba posłusznie zaczyna kolejny akapit.","Po szóste, zarządzenia mają być krótkie."],"57":["Zakapturzona postać wspiera się na lasce. Spod kaptura obserwuje pokaz Erazma.","Tak nie miało być."],"59":["Starzec nachyla się nad dymem z fajki. Palacz patrzy, jak obłok zwija się w spiralę.","Wiatr idzie od rzeki."],"66":["Strażnik w hełmie nadstawia drzewce włóczni pod cios ćwiczebnego miecza.","W lewo, jak zawsze."],"68":["Ogrodnik odchyla ciężką donicę. Z kielichów kwiatów tryska woda prosto na laborantkę.","A w szklarni stał taki grzeczny."],"70":["Dzwonniczka podaje ton małym dzwonkiem. Flecista próbuje dopasować do niego ostatnią nutę.","Za nisko."],"72":["Badacz przyłożył oko do lunety. Od świtu wypatruje na niebie brakującej planety.","Wczoraj jeszcze tu była."],"73":["Mentorka przytrzymuje zwój ucznia i wskazuje błąd na samym początku.","Już w tytule zgubił dwie litery."],"75":["Alchemiczka unosi kolbę pod światło i pokazuje szklarce, ile płynu zostało na dnie.","Wystarczy na jeden kwiat. Najlepiej taki, który nie pluje."],"84":["Lekarz w masce unosi fiolkę, żeby dostrzec osad na dnie.","Jeszcze tylko obchód."],"88":["Sokół opada na rękawicę. Obserwatorka cofa się przed uderzeniem skrzydła.","Pazury miałam o włos od nosa."],"90":["Goniec sięga do sakiewki kupca. Ten odwrócił głowę dokładnie w chwili, gdy palce dotknęły rzemyka.","Gdzie się podział ten chłopak od przesyłek?"],"93":["Bibliotekarz dźwiga stos ksiąg. Przez grzbiety ledwo widzi, gdzie stawia nogi.","Następnym razem sami sobie przyniosą lektury."],"98":["Mężczyzna w berecie odczytuje liczby z otwartej księgi. To obraz sprzed kontroli w Domu Miar.","Jeszcze raz od początku. Powoli."],"100":["Ślusarka klęczy przy wielkiej kłódce. Wsuwa cienkie narzędzie do otworu na klucz.","Ktoś złamał klucz i wepchnął go jeszcze głębiej."],"102":["Bor idzie w stronę nabrzeża. Peleryna zasłania mu dłonie.","Chyba znowu czegoś zapomniałem."],"104":["Rybaczka trzyma rybę za ogon i woła, ile za nią chce. Wolną rękę oparła na biodrze.","Skoro wszyscy się targują, zacznę od dwóch srebrników."],"105":["Przewoźnik opiera wiosło o bruk i wskazuje kapitanowi przystań.","Jak to nie ma jej na mapie? Przecież na niej stoimy."],"111":["Kobieta w welonie przystaje przy młynie. Nasłuchuje głosów od strony pomostu.","Jak tu cokolwiek usłyszeć przy tym kole?"],"114":["Celnik trzyma wagę na wysokości oczu. Zerka z maleńkich szalek na olbrzymi dzban.","Przepis mówi wyraźnie, żeby zważyć."],"116":["Kobieta przesuwa paciorki liczydła w rytm słów mężczyzny z księgą. Tak liczyli przed kontrolą.","Byle już zamknął tę księgę."],"120":["Klucznik podtrzymuje kłódkę obiema rękami. Z pasa zwisa mu pęk olbrzymich kluczy.","Po co ja to wszystko noszę?"],"123":["Bednarz klęczy przy beczce i dobija górną obręcz krótkimi uderzeniami młotka.","Jeszcze odrobinę i przestanie cieknąć."],"125":["Zielarka kładzie listek na otwartej dłoni wędrowca.","Niech rozgryzie dopiero pod górę."],"127":["Szlifierz podnosi lupę wysoko nad tarczę. Ślusarka już trzeci raz pyta, kto ją zabrał.","Dziurkę widać z drugiego brzegu. Ząbków już nie."],"130":["Młynarz chwyta worek od spodu. Z rozprutego końca sypią się białe kryształki.","Gdybym to wsypał do mąki…"],"132":["Szkutnik podniósł wiosło, żeby ludzie ciągnący sieć mieli gdzie się cofnąć.","Jeszcze krok i wpadną mi do łodzi."],"138":["Ochroniarz naciera z mieczem. Harpunnik przyjmuje cios między zęby trójzębu.","Wypuść broń!"],"146":["Elza wyciąga różdżkę nad głową wieszczki. Celuje w jej kryształową kulę.","Tylko odrobinę ją rozjaśnię."],"148":["Lustrzarka ustawia zwierciadło pod światło. Przygląda się odbiciu sadzawki.","Jeszcze odrobinę w lewo."],"150":["Strażnik z mieczem u pasa przycupnął za kamiennym słupkiem. Ostrożnie wygląda zza krawędzi.","Szkoda, że przy wyborze kryjówki nie pomyślałem o mieczu."],"153":["Zielarka klęczy przy kępce ziół. Zrywa tylko młode listki i odkłada je do kosza.","Najpierw zbieramy, potem podlewamy. Jak co rano."],"157":["Mniszka idzie za lutnistą. Osłania dłonią płomień świecy.","Jeszcze tylko do bramy. Nie gaśnij."],"162":["Kamieniarz przykłada dłuto do kamiennej szyi. Zerka na modela, który znów uniósł brodę.","Jeśli jeszcze trochę się wyciągnie, zabraknie mi kamienia."],"164":["Rzeźbiarka wskazuje nos grabarza. Porównuje jego profil z wyłaniającą się z kamienia twarzą.","Z profilu od razu widać, że to mój brat."],"168":["Wdowiec został przy grobie, choć kondukt już odchodzi. Spod futrzanego kołnierza płaszcza ledwie widać jego pochyloną głowę.","Wczoraj jeszcze śpiewała przy śniadaniu."],"171":["Pszczelarz w kapeluszu z siatką unosi jeden brzeg ramki. Pszczoły krążą nad plastrem.","Trzymaj równo. Królowa gdzieś tu była."],"173":["Pielęgniarka klęczy przy uzdrowicielce i owija jej nadgarstek płótnem.","Teraz sama się przekona, co znaczy „odrobinę ściśnie”."],"175":["Teo wyciąga ręce po kwiaty. Kobieta pochyla się, żeby mógł powąchać bukiet.","Pamiętam ten zapach."],"178":["Kapłanka z laską zwieńczoną słońcem prowadzi kondukt. Idzie powoli, w takt lutni.","Za zakrętem zwolnię. Niech zdąży się pożegnać."],"180":["Latarnik wspiął się po drabinie na boczną ścianę świątyni. W jednej ręce trzyma lampę, drugą szuka oparcia.","Nie spojrzę w dół."],"184":["Szaman w porożu cofa się z uniesioną dłonią. Pilnuje, żeby nie zahaczyć o stolik wieszczki.","Ostatnio przez tydzień świeciły mi rogi."],"189":["Wieszczka nachyla się nad kulą i osłania ją przed zaklęciem Elzy.","Dopiero ją spłaciłam!"],"201":["Piekarz podaje zakonnicy bochenek. Z koszyka wygląda drugi, jeszcze ciepły.","Ten jest dla kucharki."],"202":["Chłopak zamiata skraj placu, zanim publiczność rozniesie śmieci na butach.","Dopiero co tu sprzątałem."],"203":["Skrzypek przyspiesza, zerkając spod smyczka na wirującą tancerkę.","Ciekawe, kto pierwszy poprosi o przerwę."],"204":["Pieśniarz rozkłada ramiona i bierze tak wysoką nutę, że aż staje na palcach.","Teraz wszyscy patrzą na mnie."],"205":["Krawiec opina miarką brzuch rymarza. Rymarz wciąga powietrze.","Dodam dwa palce na obiad."],"206":["Kwiaciarka przypina różę do sukni karczmarki. Kufel niebezpiecznie się przechyla.","Oby tylko nie trafić szpilką w skórę."],"207":["Herold dmie w trąbkę z takim zapałem, że kuglarz aż odchylił głowę.","Miałem dać znak przy trzeciej piłce. To już chyba trzecia."],"208":["Tancerka chwyta spódnicę za oba brzegi. W obrocie ledwie omija smyczek.","Jeszcze dwa obroty i wyląduję mu na kolanach."],"209":["Kwiaciarka przypina różę do sukni karczmarki. Kufel niebezpiecznie się przechyla.","Za tę różę należy się piwo."],"210":["Kura wymknęła się hodowcy. Parasolarz odruchowo otwiera parasol, a ptak przebiega pod nim.","Zagrodź jej drogę!"],"211":["Szachista siedzi przy stoliku. Nawet kiedy Hilary wyciąga rękę nad planszą, nie odrywa wzroku od figur.","Jeszcze dwa posunięcia i będzie po partii."],"212":["Kura wymknęła się hodowcy. Parasolarz odruchowo otwiera parasol, a ptak przebiega pod nim.","Na deszcz daję gwarancję. Na drób nie."],"213":["Chłopiec zatrzymał obręcz i wpatruje się w pajaca.","Jak on to robi, że lalka zna słowa?"],"214":["Czytelniczka trzyma zwój za oba brzegi i uważnie śledzi ruch pióra.","Trzeci termin. Tym razem pójdę, choćby padały żaby."],"215":["Lalkarz porusza palcami. Mały pajac na sznurkach naśladuje pieśniarza.","Poczekaj, aż zacznie się kłaniać."],"216":["Piekarz podaje zakonnicy bochenek. Z koszyka wygląda drugi, jeszcze ciepły.","A ten w koszu miał być dla kucharki."],"217":["Wekslarz trzyma wagę w jednej ręce, a drugą próbuje uspokoić radną.","Moneta waży tyle samo. To gęsi podrożały."],"218":["Krawiec opina miarką brzuch rymarza. Rymarz wciąga powietrze.","Jeszcze chwilę wytrzymam."],"219":["Sędzia w wysokim kapeluszu uderza młotkiem obok otwartego kodeksu. Oboje dalej się kłócą.","Zaraz wezwę te gęsi na świadków."],"220":["Skryba oparł księgę na kolanie. Ledwie nadąża za rektorką.","To już czwarta strona."],"221":["Iluzjonista wyciąga z kapelusza królika. Krasnolud najwyraźniej spodziewał się czegoś innego.","Byle dziś nie ugryzł."],"222":["Pomocnica odchyla się od wyciągniętych dłoni Erazma. Spod jej miotły sypie się pył.","Mógłby chociaż uprzedzić, kiedy zaczyna."],"223":["Laborantka robi unik. Kilka kropel zdążyło już rozprysnąć się na jej okularach.","Dobrze, że dziś włożyłam okulary."],"224":["Astronom wspiera się na lasce. Wolną ręką unosi model z maleńkimi planetami.","Wystarczy obrócić tę jedną. O, teraz się zgadza."],"225":["Rycerz robi długi wypad. Miecz krzyżuje się z włócznią strażnika.","Tym razem spróbuję z prawej."],"226":["Flecista przykłada instrument do ust. Spośród wszystkich dźwięków rynku próbuje wyłowić ton małego dzwonka.","Za wysoko."],"227":["Łucznik klęczy nad łukiem. Przygląda się miejscu, w którym drewno pękło wzdłuż słojów.","Mogliby ćwiczyć o dwa kroki dalej."],"228":["Iluzjonista wyciąga z kapelusza królika. Krasnolud najwyraźniej spodziewał się czegoś innego.","A gdzie mój kapelusz?"],"229":["Szklarka przytrzymuje wazon obiema rękami. Porównuje go z maleńką kolbą alchemiczki.","Zmieszczę tam całą kolbę."],"230":["Uczeń trzyma drugi koniec zwoju. Odwrócił go tak, żeby mentorka mogła czytać.","Dobrze, że na razie pokazałem jej tylko tytuł."],"231":["Łuczniczka z kołczanem przykucnęła przy drugim końcu łuku. Na szczęk stali odruchowo schyla głowę.","Za chwilę sama ich pogodzę."],"232":["Sokół opada na rękawicę. Obserwatorka cofa się przed uderzeniem skrzydła.","Dobrze, że wrócił na pierwszy gwizd."],"233":["Filozof rozkłada ręce nad modelem. Usiłuje przekonać astronoma, że brakuje jednej planety.","Przecież gdzieś trzeba stać, żeby na to wszystko patrzeć."],"234":["Goniec sięga do sakiewki kupca. Ten odwrócił głowę dokładnie w chwili, gdy palce dotknęły rzemyka.","Wystarczy rozluźnić pętlę…"],"235":["Mężczyzna wypuścił z ust kółko dymu. Starzec w spiczastym kapeluszu przygląda mu się z zawodowym zainteresowaniem.","Chyba nie zamierza go łapać?"],"236":["Rybak zapiera się nogami i wybiera sieć garść po garści.","Jeśli to znowu kotwica, wracam do domu."],"237":["Kobieta przechyla wiadro. Strużka spływa po bruku w stronę kapitana.","Trzy razy prosiłam, żeby się odsunął."],"238":["Praczka podnosi głowę znad balii. Marynarz o kuli podkreśla słowa jednym uniesionym palcem.","Jedna łódź. Jedna!"],"239":["Kapitan wpatruje się w mapę tak pilnie, że nie widzi, jak pod butami rośnie kałuża.","A gdyby tak obrócić mapę?"],"240":["Karczmarka trzyma beczkę za krawędź. Po każdym uderzeniu młotka przesuwa dłonie nieco dalej.","Dziesięć. Wciąż mam dziesięć."],"241":["Powroźniczka ciągnie razem z rybakiem. U pasa ma zapas liny.","Bosman też ma dwie ręce."],"242":["Garncarz wyciąga ku celnikowi zdobiony dzban, szerszy od całej wagi.","Jak mu przyjdzie do głowy ważyć po kawałku, doliczę robociznę."],"243":["Praczka przerwała szorowanie. Z rękawów koszuli, którą trzyma nad balią, woda kapie na but marynarza.","W tej kieszeni coś zostało."],"244":["Żaglomistrzyni klęczy przy poszarpanym brzegu sieci. Ledwo zdążyła przewlec nić, a już ciągną.","Czy ktoś im wytłumaczy, co znaczy „chwila”?"],"245":["Żniwiarz w słomkowym kapeluszu podnosi drugi koniec worka. Dziura robi się coraz większa.","Który z nas trzyma za zły koniec?"],"246":["Kuszniczka trzyma broń w poprzek tułowia, z dala od przechodniów. Zerka w bok.","Na strzelnicę było chyba w drugą stronę."],"247":["Handlarz solą rozciera w palcach szczyptę tego, co sypie się z worka.","Moja najlepsza sól. A oni chcieli ją jeszcze zemleć."],"248":["Zielarka kładzie listek na otwartej dłoni wędrowca.","Jeśli to znowu mięta, wracam."],"249":["Ochroniarz naciera z mieczem. Harpunnik przyjmuje cios między zęby trójzębu.","Jeszcze obrót nadgarstka i miecz będzie mój."],"250":["Muzykant kuli się za wielkim bębnem. Wystaje tylko rondo kapelusza i para oczu skierowanych na walczących.","Jak skończą, zażądam zapłaty z góry."],"251":["Bosman wyciągniętą ręką pokazuje, dokąd przeciągnąć sieć.","Gdybym im teraz pomógł, kto by dowodził?"],"252":["Dziewczyna przechyla konewkę. Strumień wody omija dłonie zielarki o włos.","Powiedziała, że jak obleję ją jeszcze raz, zamienimy się miejscami."],"253":["Uzdrowicielka wyciąga rękę do opatrunku. Drugą mocno trzyma się krzesła.","Zdecydowanie wolę być po drugiej stronie bandaża."],"254":["Koza i pies obwąchują się z wielką ostrożnością. Właściciele skracają smycze.","Nie zjedz mu obroży."],"255":["Bartniczka trzyma drugi brzeg ramki. Przez siatkę wypatruje wśród pszczół tej największej.","Jest! Tuż przy jego kciuku."],"256":["Lutnista pochyla głowę nad strunami. Gra cicho, tuż za kapłanką.","Zawsze prosiła o tę melodię."],"257":["Mężczyzna biegnie ze stosem złożonego płótna. Z wierzchu zaczyna zsuwać się pierwszy kawałek.","Mówiła, że wystarczy jeden. Ale który?"],"258":["Z rękawa mnicha zwiesza się łańcuszek. Przy każdym kroku kadzielnica zatacza mały łuk.","Oby wiatr nie zawrócił dymu na ludzi."],"259":["Grabarz pozuje z łopatą. Wypiął pierś, uniósł brodę i czeka na pozwolenie, żeby odetchnąć.","Łatwiej wykopać dół, niż ustać nad nim bez ruchu."],"260":["Teo wyciąga ręce po kwiaty. Kobieta pochyla się, żeby mógł powąchać bukiet.","Może choć na chwilę się uśmiechnie."],"261":["Mężczyzna zbiera w dłoni smycz. Pies wciąż nie może zdecydować, czy ma się z kozą przywitać, czy ją zagonić.","Pierwszy raz widzę, żeby tak długo milczał."],"501":["Dziewczyna biegnie przez rynek, wymachując dyplomem z pieczęcią cechu tkaczy.","Oby mama akurat nie obsługiwała klientów. Musi to zobaczyć!"],"502":["Mężczyzna wyciąga ku sadowniczce dłoń z jednym miedziakiem.","Jeszcze zapytam, czy w niedzielę też tu będzie."],"503":["Sadowniczka wyciąga rękę ponad koszem dojrzałych jabłek.","Od tygodnia kupuje po jednym. Dziś wreszcie spytał, jak mam na imię."],"504":["Staruszek siedzi po turecku i przymierza się do kolejnego rzutu kostkami na chuście.","Jeszcze raz poćwiczę, zanim wnuczka wróci ze szkoły."],"505":["Bosonogi chłopiec ciągnie za postronek, a koza już wyciąga bułkę z kosza.","Miałem przynieść śniadanie i wyprowadzić kozę. Trzeba było zrobić to osobno."],"506":["Dziewczyna podtrzymuje dzban na głowie i wolną ręką łapie równowagę.","Jak dojdę do domu z pełnym dzbanem, siostra przez tydzień nosi wodę."],"507":["Krawcowa chwyta za kaptur kieszonkowca, który właśnie wyrwał jej sakiewkę.","Dobrze, że mu wczoraj przyszyłam ten kaptur podwójną nicią."],"508":["Chłopak podpiera się dłońmi, a przed nim toczą się monety z upuszczonej sakiewki.","Ze wszystkich krawcowych w mieście musiałem trafić na swoją."],"509":["Czarodziejka na kolanach domyka krąg z księżycem i gwiazdami.","Niech chociaż raz przyjdzie ten kot, którego wołam."],"510":["Uczony ucieka przed małym smokiem i po drodze gubi książki.","Następnym razem poczytam bestiariusz po cichu."],"511":["Chłopak wskazuje koleżance drobny przypis pod rysunkiem słońca.","Ciekawe, czy ona wie, co znaczy ta mała gwiazdka."],"512":["Dziewczyna unosi dłonie nad księgą, z której kart zaczyna wiać chłodem.","Co on mi tam pokazuje? Przecież znam to na pamięć."],"513":["Wędrowna botaniczka porównuje liść ze swojego zielnika z liśćmi rośliny na stołku.","Przeszłam dwie przełęcze po coś, co tu rośnie między deskami."],"514":["Zakonnik niesie oburącz zwiniętą w rulon mapę całego księstwa.","Oby tylko otworzyli oba skrzydła drzwi."],"515":["Kusznik przyłożył policzek do łoża kuszy i przymknął jedno oko.","Mógłby przestać ruszać tą tarczą."],"516":["Młodzieniec trzyma tarczę na krótkim kiju i odsuwa ją od siebie na długość ramienia.","Przy następnej próbie wezmę dłuższy kij."],"517":["Tragarz podciąga na ramieniu worek, z którego przy każdym kroku sypie się mąka.","Do młyna mogę wrócić po własnych śladach."],"518":["Doker w chuście całym ciężarem napiera na beczkę.","Ostatnia. Potem zagramy o to, kto stawia kolację."],"519":["Jego towarzysz ciągnie beczkę na linie i co chwila zerka przez ramię.","Znów ma kości w kieszeni. Słyszę, jak stukają."],"520":["Rybak łata sieć, a tuż pod jego nosem mewa dobiera się do ostatniej ryby.","Tę dziurę mi wczoraj wydziobałaś, ślicznotko."],"521":["Handlarka poprawia nosidło na ramionach, żeby cięższy kosz nie obijał jej kolan.","Przełożę jednego okonia i powinnam iść prosto."],"522":["Doker w chuście wyciąga rękę nad skrzynią, na której znieruchomiały trzy kości.","No dobrze, na dwie miski zupy jeszcze mi wystarczy."],"523":["Jego kompan podpiera brodę i po raz drugi liczy oczka na kościach.","Ciekawe, czy pamięta, że do kolacji należy mi się też piwo."],"524":["Cieśla wiezie deski związane grubą liną, a jedno z kół chwieje się na osi.","Najpierw sobie z tych desek zrobię porządny wózek."],"525":["Ogrodnik ukląkł przy krzaku róży i wsunął ostrza nożyc między dwa pędy.","Tę zostawię. Wczoraj pierwszy raz zakwitła."],"526":["Zakonnica śpieszy przez ogrody z parującym plackiem na tacy.","Najpierw kroję, potem wołam braci. Wczoraj zdążyłam tylko zawołać."],"527":["Dozorczyni unosi miotłę nad głową mężczyzny, który właśnie wyłonił się spod ziemi.","Znowu on! A ja całą wiosnę przeklinałam krety."],"528":["Z dołu wystaje zakapturzony mężczyzna, który kurczowo ściska skrzynkę z narzędziami.","Może i źle skręciłem, ale do piwnicy stąd już blisko."],"529":["Podróżnik siedzi po turecku, a rozłożona mapa zasłania mu całą twarz.","Tu rzeka, tu góry, tu zamek. Gdzie ja mam tu zmieścić miasto?"],"530":["Kobieta kołysze śpiące niemowlę, stawiając drobne kroki w miejscu.","Śpi. Teraz tylko muszę jakoś wrócić do domu, nie przestając jej kołysać."],"531":["Chłopak prowadzi partnerkę dookoła drzewka, uważając, żeby go nie przydepnąć.","Jeszcze jedno okrążenie i spróbuję zapytać."],"532":["Dziewczyna odchyla się w tańcu tak daleko, że wianek zsuwa się jej na ucho.","Już siódmy raz nabrał powietrza. Ciekawe, kiedy wreszcie zapyta."],"533":["Osioł przystanął na moście. Tkaczka ciągnie za postronek, ale z każdym krokiem jej ręka robi się dłuższa.","Obiecałam mu jabłko po drugiej stronie. Skąd on wie, że zjadłam ostatnie?"],"534":["W łódce przybywa muszli. Jedną z nich poławiacz ukradkiem chowa do kieszeni.","Różowa, w prążki. Takiej jeszcze moja córka nie ma."],"535":["Urzędnik po raz trzeci czyta ten sam ustęp. Zwój rozwija się niemal do ziemi.","Jeśli wezmę oddech w połowie zdania, podatek będzie dotyczył również kóz."],"536":["Kucyk stawia kopyta na deskach mostu. Jeźdźczyni odruchowo liczy stuknięcia.","Kiedy wrócę do domu, muszę to zagrać na lutni."],"537":["Z każdym pociągnięciem wioseł ryby w koszu podskakują. Kot otwiera jedno oko.","Jeszcze dwie znikną i zacznę mu potrącać z pensji."],"538":["Ogar ciągnie w stronę ogrodów. Łowczy próbuje wypatrzyć na bruku ślady zwierzyny.","Zając potrafi przepłynąć rzekę. Ale żeby poszedł po schodach do piekarza?"],"02":["Odo trzyma halabardę przy boku. Zamiast patrzeć na występ, zerka na człowieka, który wskazuje drogę.","Na lewo czy na prawo? Zdecyduj się, człowieku."],"03":["Mężczyzna z łatą wyciąga rękę w stronę tłumu. Próbuje zwrócić czyjąś uwagę.","Nie słyszy mnie!"],"06":["Kurier mija wóz. Torbę przyciska teraz mocniej do boku.","Byle zdążyć przed obiadem."],"07":["Biegacz omija wagę. Klapa torby podskakuje za jego plecami.","Kto urządza pokaz na środku drogi?"]};
const objects39={
 "10": [
  "Każdy ząbek na brzegu liścia błyszczy jak kropla rosy, choć liście są suche.",
  "Po roztarciu w palcach liście pachną jak jabłka w chłodnej piwnicy.",
  "Aptekarka sprzedaje tutejsze liście w małych butelkach. Na każdej każe wypisać godzinę zbioru."
 ],
 "11": [
  "Ogrodnicy codziennie przecierają kryształ. Na szczyt nie sięgają nawet ze schodków.",
  "Pod pryzmatem stłoczyły się kolorowe plamy światła. Można je rozdzielić końcem palca.",
  "Promień załamuje się w krysztale i pada na stopnie wąskim pasmem błękitu."
 ],
 "13": [
  "W dolnej misie pływają okruszki chleba. Jeden przywarł do brzegu dokładnie na wysokości kosza.",
  "W szumie wody co pewien czas odzywa się głos człowieka, który próbuje kogoś przekrzyczeć.",
  "Pod kamieniem biegnie miedziana rura. Ucho przyłożone do misy wyłapuje odległe głosy."
 ],
 "16": [
  "Na szyjce przywiązano nitkę. Uczeń wie dzięki niej, gdzie zacząć najtrudniejszy akord.",
  "Na pudle lutni zaschły kropelki wody. Muzyk grał przy fontannie, dopóki licytant go nie przekrzyczał.",
  "Na odwrocie nut lutnista zanotował, ile bierze za marsz żałobny. Za powrót w weselszym tempie liczy sobie drugie tyle."
 ],
 "18": [
  "W doniczce przy wejściu rośnie mięta. Na najmłodszym listku śpi ślimak.",
  "Liście mięty od strony rzeki są większe. Co rano osiada na nich mgła znad nabrzeża.",
  "Spomiędzy liści wystaje gliniana tabliczka z napisem „Na chrypkę po egzaminach”. Poniżej ktoś dopisał „Dla wykładowców”."
 ],
 "19": [
  "W dziobie sroki lśni drobina wielkości grochu.",
  "Sroka próbowała siąść na wskazówce zegara. Tym razem wybrała latarnię.",
  "Skrzydła drgnęły na dźwięk pierwszego uderzenia."
 ],
 "20": [
  "Na odwrocie płótna ktoś naszył drugą lilię, żeby miasto równie godnie witało gości i ich żegnało.",
  "Herbową lilię wyszyto grubą nicią żaglomistrza. Reszta chorągwi zdążyła się już dwa razy podrzeć.",
  "Na skraju płótna lśni szereg drobnych cekinów. Z wieży widać je przy pierwszych promieniach słońca."
 ],
 "23": [
  "Nad gontami na chwilę zawirowały drobiny złotego pyłu.",
  "W dziobie ptaka błyszczy coś okrągłego. Gliniane plomby mają kanciaste brzegi.",
  "Sroka zerwała się do lotu jeszcze przed pierwszym uderzeniem."
 ],
 "25": [
  "Za sroką ciągnie się w powietrzu cieniutka smuga.",
  "Z komina Archiwum sroki wyciągnęły dwa pokwitowania i przepis na śledzia.",
  "Wiatr nad Archiwum niesie dźwięk dzwonów od strony Kolegium."
 ],
 "26": [
  "Płótno nad owocami pachnie dymem. W chłodne noce sadowniczka suszy je przy piecu.",
  "Sadowniczka podniosła skraj daszku. Teraz ze swojego miejsca widzi całą licytację przy fontannie.",
  "Na drążku pod płótnem suszą się plasterki jabłek. Zimą trafią do kompotu dla chorych."
 ],
 "30": [
  "Wosk na worku pachnie goździkami. Poczta przestała go używać na listach, odkąd zaczęły je nadgryzać myszy.",
  "Do szwu przywarły drobinki piasku. Gońcy odkładają worki na tym samym stopniu przy przystani.",
  "Do worka przyszyto łatę z akademickiej togi. Wyhaftowana gwiazdka wypadła akurat na rozdarciu."
 ],
 "31": [
  "Na aksamicie błyszczy cienki kawałek szkła. Z daleka wygląda jak klejnot.",
  "Na metalowej klamerce zostało kilka kropli z fontanny.",
  "W okuciu wieczka można się przejrzeć. Przy odrobinie szczęścia z obojgiem uszu."
 ],
 "34": [
  "W kolejce po pozwolenie na handel można od razu złożyć podanie o jego przedłużenie.",
  "Przy stoiskach z widokiem na licytację doliczono opłatę za miejsca siedzące. Na jednym straganie jest tylko drabina.",
  "Pod nazwiskiem handlarza świecami zabrakło miejsca na kolejne zamówienia. Urzędnik oddał mu pół swojej kolumny."
 ],
 "38": [
  "Na daszku siada tyle ptaków, że latarnik przestał polerować górną blachę.",
  "Latarnik znaczy poziom oliwy paznokciem. Dzisiejsza kreska jest świeża.",
  "Na szybce widnieje mała gwiazda. Tak szklarz podpisuje każdą naprawę."
 ],
 "40": [
  "Pod dachem wisi pęk wiklinowych obręczy. Za miesiąc zabraknie ich do podwiązywania pędów.",
  "Ktoś narysował rybę na zaparowanej szybie. Kiedy ścieka po niej kropla, ryba mruga.",
  "Szklarnia nagrzewa się od słońca. Nocą ciepło oddają cegły pod posadzką."
 ],
 "41": [
  "Na spodzie łuku kamieniarz wyrył swoje imię. Niżej, drobniejszym pismem, wymienił ośmiu pomocników.",
  "Od strony rzeki zostały w kamieniu głębokie bruzdy. Podczas powodzi wiązano tu łodzie.",
  "Na framudze wyryto dopuszczalną wysokość wozu. Mierzy się go razem z woźnicą i kapeluszem."
 ],
 "42": [
  "Na desce mostu osiadła mąka. Piekarz zapomniał, że worek ma dwa końce.",
  "Z mostu widać dwa pomosty i rzeźbiony dziób łodzi. Z tej odległości trudno zajrzeć pod ławkę.",
  "Ktoś owijał poręcz sznurem w rękawicach. W splocie zostały kłaczki wełny."
 ],
 "43": [
  "Między beczkami woźnica schował drugie śniadanie. W skórce sera odcisnęły się dwa mysie zęby.",
  "Na wiekach obu beczek wypalono gruszkę. Przez szparę w desce pachnie cydrem.",
  "Woźnica rozdzielił beczki słomą. Przejazd pod oknami Lecznicy wymaga od niego niezwykłej ciszy."
 ],
 "45": [
  "Na kłódce wiszą jeszcze skrawki portowych nalepek.",
  "Kufer ma w dnie cztery drewniane nóżki. Akurat tyle, żeby nie zamoczyć bielizny na mokrym pomoście.",
  "Pod wiekiem cicho dzwoni porcelana. Każdą filiżankę owinięto osobną stroną starego podręcznika zaklęć."
 ],
 "47": [
  "Mieszkańcy rynku wedle cienia obelisku ustalają porę obiadu. W pochmurne dni jedzą wcześniej.",
  "U dołu kamienia widać kreskę po wielkiej wodzie. Ktoś dopisał, że na rynku dało się wtedy łowić z okna.",
  "Na stopniach ktoś rozrysował kredą układ gwiazd. Jedną z nich przesunięto, żeby zrobić miejsce na podpis."
 ],
 "48": [
  "Szalki wiszą równo, choć na jednej zostało jeszcze kilka ziarenek pieprzu.",
  "Podstawę zdobi znak kupców korzennych. Na tej wadze odmierza się goździki, gałkę muszkatołową i pieprz.",
  "Na lewej szalce została kropelka pszczelego wosku. Świecarz kupuje tu cynamon do zimowych świec."
 ],
 "53": [
  "Obręcz Księżyca skrzypi. Najbardziej słychać ją przy pełni.",
  "Na obręczy wyryto daty dawnych powodzi. Astronom próbował przewidzieć następną. Rzeka miała własne plany.",
  "Mosiężne Słońce lśni. Za polerowanie go co rano Kolegium płaci stróżowi dodatek za pracę przed świtem."
 ],
 "58": [
  "Aktorzy sprawdzają w nim kostiumy. W odbiciu wciąż kłania się czyjś kapelusz.",
  "Za kotarą widać odbicie papierowej fali. Sala prób wystawia dziś sztukę o wielkiej wodzie.",
  "Na ramie lustra wisi sztuczna broda. Aktor grający Erazma domagał się dłuższej."
 ],
 "60": [
  "Ktoś przyłożył do kamienia brzuchaty dzban. Na dnie wciąż krąży maleńka tęcza.",
  "Z każdego promienia powstaje tu siedem barw. O ósmej profesorowie wciąż dyskutują.",
  "Oba srebrne skrzydła są wytarte. Absolwenci dotykają ich na pożegnanie z uczelnią."
 ],
 "64": [
  "To spis ksiąg, które wypożyczono na jeden dzień. Najstarsza jest w drodze od sześciu lat.",
  "Księga otworzyła się na dziale o połowie ryb. Tę stronę najczęściej odwiedzają kucharze.",
  "Przy podręczniku magii ognia bibliotekarz dopisał „Czytać pod nadzorem”. Resztę linijki wypaliła iskra."
 ],
 "67": [
  "Między zębami największego koła utknęła lniana nitka.",
  "Na osi koła widać świeżą oliwę. Od ostatniego przeglądu w południe słychać na placu własne myśli.",
  "Co pełny obrót mniejsze koło zaczepia o obudowę. Dozorca potrafi przy tym stukaniu zasnąć w pół zdania."
 ],
 "69": [
  "Sokolniczka trzyma na cembrowinie miseczkę z wodą dla ptaka.",
  "W łańcuchu utkwił rdzawy okruch. Woda pachnie żelazem.",
  "Woda niesie głosy studentów. Dwie ulice dalej ktoś właśnie zdaje egzamin."
 ],
 "76": [
  "Na wypolerowanej ściance ktoś zostawił odcisk nosa.",
  "Z jednej strony brzeg szkła jest zupełnie gładki. Tędy wpuszcza się światło.",
  "Kamień grzeje się powoli. Przyłożona do niego kropla rosy wciąż trzyma kształt."
 ],
 "78": [
  "Wszystkie trzy grzbiety mają ten sam tytuł. „Wstęp do zwięzłości”, tomy siódmy, ósmy i dziewiąty.",
  "Dolny tom ma pofalowane kartki. Ocalał z powodzi dzięki temu, że bibliotekarz wyniósł go pod czapką.",
  "Trzy tomy żywotów sławnych magów. W ostatnim autor przez pół rozdziału uzasadnia, dlaczego zaliczył do nich siebie."
 ],
 "80": [
  "W okularze wciąż widać zbliżenie guzika na płaszczu sąsiada.",
  "W soczewce odbija się dach portowego magazynu. Na kalenicy siedzi mewa z kawałkiem bułki.",
  "W okularze widać skrawek nieba i brzeg kapelusza. Profesor astronomii znów stanął przed obiektywem."
 ],
 "83": [
  "Palce uczniów wygładziły rowki kamienia. Po trzecim zakręcie spirali robi się ciepło.",
  "W rowkach spirali osiadł drobny piasek. To tutaj studenci odkładają buty po kąpieli w rzece.",
  "Gdy ktoś ogrzeje dłonią środek spirali, ciepło wędruje aż do jej brzegu. Zimą ustawiają się tu kolejki."
 ],
 "85": [
  "Zioła zebrano tuż przed świtem. Na końcach listków lśnią drobiny szronu.",
  "Pęczki kopru wiszą osobno. Kucharze z portu biorą je po kilka naraz.",
  "Między gałązkami lawendy wisi mięta. Zielarka poleca ją po długich mowach pożegnalnych."
 ],
 "87": [
  "Przegródki wyłożono aksamitem. W jednej z nich ktoś ukrył ostatnie ciastko.",
  "Aksamit w środku pachnie smołą. Dno futerału uszczelniono tak starannie jak kadłub łodzi.",
  "W każdej przegródce leży szkiełko innej barwy. Jedno z nich przyciemnia nawet południowe słońce."
 ],
 "89": [
  "Na górnej misie odcisnęły się łapki wróbli.",
  "Na kamiennym dnie studenci zostawili miedziaki na szczęście.",
  "Z pierwszego rzędu dobrze słychać rektorkę. W drugim jej głos ginie w szumie wody."
 ],
 "91": [
  "Zegar spieszy się o pięć minut. Studenci pierwszego roku dowiadują się o tym dopiero po zimie.",
  "Na sznurze ciężarka widać żeglarski węzeł. Zegarmistrz przez pół życia pływał na barce.",
  "Uczniowie nauczyli się odczytywać porę obiadu z położenia ciężarka. Wskazówki rzadko budzą takie zainteresowanie."
 ],
 "92": [
  "Każda roślina ma dwie nazwy. Jedną nadał jej profesor, drugą kucharka.",
  "Wzdłuż desek rośnie koper. Na dzisiejszy obiad w Kolegium starczyłoby go aż nadto.",
  "Na spodzie jednego z liści botaniczka wypisała nazwę gatunku. Na egzaminie ta roślina zawsze podpowiada."
 ],
 "94": [
  "Na tarczy nad bramą wypisano godziny otwarcia. Odczytać je potrafi jedynie astronom.",
  "W szczelinach filarów tkwią miedziane monety. Tu kiedyś kończył się most i zaczynało myto.",
  "Co noc jedna z gwiazd gaśnie na godzinę. Kamieniarz twierdzi, że tak było w zamówieniu."
 ],
 "95": [
  "W wiadrze moczy się zerwana wczoraj gałązka. Dziś ma już korzonki.",
  "Nad wiadrem wisi kropla rosy. Cały ogród odbija się w niej do góry nogami.",
  "Przy korbie uwiązano wstążki. Po jednej za każdy zdany egzamin."
 ],
 "96": [
  "Zebrano pieniądze na posąg w skali naturalnej. Rodzina nalegała, żeby dodać mu choć pół łokcia.",
  "Pod stopą astronoma wyryto nazwę promu. Właśnie na nim przeprawiono przez rzekę ten ogromny posąg.",
  "Kamienny astronom wskazuje gwiazdę. Podczas egzaminów studenci ustawiają się tak, żeby wskazywał właśnie ich."
 ],
 "99": [
  "W porcie ważą wszystko razem z opakowaniem. Sprzedawcy puchu używają wyjątkowo ciężkich skrzyń.",
  "Na wadze przed Domem Miar wolno ważyć wyłącznie towary. Do prób z plombami służy druga waga, ta w środku.",
  "Na mosiężnych szalkach leży cienka warstwa sadzy. Pod nią widać datę ostatniej kontroli."
 ],
 "103": [
  "Szkło tak dobrze umyto, że latarnik co rano sprawdza palcem, czy jeszcze tam jest.",
  "W oprawie tkwi pozwolenie na nocny rozładunek. Już w zeszłym miesiącu straciło ważność.",
  "Oliwa sięga po sam brzeg. Knot latarni przy rzece jest zupełnie zimny."
 ],
 "106": [
  "Wzdłuż burty biegnie rząd rzeźbionych liści. Żaden nie ma złotej żyłki.",
  "Jedno wiosło, jedna ławka. Pod nią kawałek mosiądzu, który już dawno należało wypolerować.",
  "Kiedy dzwon umilkł, o dno łodzi jeszcze przez chwilę uderzało wiosło."
 ],
 "108": [
  "Na wierzchu leżą największe sztuki. Rybak nazywa to porządkiem według starszeństwa.",
  "Świeża solanka. Do obręczy bednarz przybił miedzianą blaszkę z datą dzisiejszego połowu.",
  "W solance odbija się dzwonnica. Gdy tafla drgnęła, po odbiciu wieży przebiegła rysa."
 ],
 "110": [
  "Rybaczka powiesiła pod płótnem trzy najlepsze sztuki. Największą zatrzymała w ręku.",
  "Ryby ze stoisk przy śluzie sprzedaje się na sztuki. Cenę za funt znają tylko hurtownicy.",
  "Pod daszkiem kołyszą się na sznurkach trzy ryby. Na chwilę ucichło brzęczenie much."
 ],
 "112": [
  "Obok rączki zachowały się ślady po poprzednim zamku. Jeszcze wcześniej kufer zamykano zwykłym haczykiem.",
  "Do wnętrza kufra tragarz przykleił cennik. Ostatnią pozycję dopisał własnoręcznie. „Za wniesienie po schodach liczę podwójnie”.",
  "Na wieku zastygła kropla wosku. W kufrze po świecach został już tylko zapach miodu."
 ],
 "115": [
  "Między deskami oprawy tkwi kwit za przesyłkę. Trafiła na barkę trzy lata temu.",
  "Na papierze pod tłustą plamą da się wyczuć rowki po stalówce.",
  "Z portu do huty codziennie wyjeżdża pięć wozów drewna. Dzisiejszy kurs odwołano."
 ],
 "119": [
  "Na wozie zostało miejsce na jeszcze jedną beczkę. Dwóch dokerów toczy ją od strony Magazynu.",
  "Pod przednią beczką wystaje klin. Dokerzy podkładają go od tej strony, po której bruk opada ku rzece.",
  "Zatyczki w beczkach owinięto pakułami. Przy toczeniu poprzedniej beczki dokerzy skąpali się w occie."
 ],
 "122": [
  "Na sznurze jeden węzeł zaciśnięto lewą ręką. Od tego miejsca oczka są znacznie równiejsze.",
  "Między oczkami tkwi drewniana miarka. Mniejsze ryby mają przepływać swobodnie. Rybacy składają na to przysięgę.",
  "Od strony rzeki w sieć wplątało się kilka piór. O siódmej całe stado mew zerwało się z pomostu."
 ],
 "126": [
  "Zielarka suszy listki w cieniu namiotu. Te od strony młyna są przyprószone mąką.",
  "Wiązka majeranku kosztuje tyle co dwa śledzie. Zielarka chętnie przyjmie zapłatę w śledziach.",
  "Na sznurku pod daszkiem suszy się szałwia. Dzwonnik kupuje ją na gardło, chociaż pracuje przecież rękami."
 ],
 "128": [
  "W każdej ściance klejnotu odbija się inny fragment spichlerza.",
  "Łańcuszek jest pozłacany. Na wewnętrznej stronie ogniw prześwituje już miedź.",
  "Na suknie pod klejnotem drży jasna plamka. Szlifierz dobrze pamięta, ile kosztował go ostatni słoneczny dzień."
 ],
 "131": [
  "Zęby przekładni pachną łojem. Śluzowy przysięga, że odrobina tłuszczu uciszy każdą maszynę.",
  "Na osi koła, w miejscu po korbie, został jasny ślad. Żelazo wokół zdążyło już pociemnieć.",
  "Na wodzie pod zasuwą widać kręgi. Rozchodzą się w rytm uderzeń dzwonu."
 ],
 "133": [
  "Spomiędzy oczek sieci wystaje ość. Mewa na sąsiednim pomoście najwyraźniej już o tym wie.",
  "Na obu wiosłach wypalono nazwę cechu rybaków. Przewoźnicy z zachodniej przystani znakują burty.",
  "Spławiki podskoczyły w sieci, kiedy z portu dobiegł pierwszy dźwięk."
 ],
 "135": [
  "Z pęknięcia w kamieniu wyrósł bluszcz. Korzenie sięgają głębiej niż napis.",
  "W głębi nacięcia lśni srebrny pył. Taki sam osiada na fartuchach lustrzarzy.",
  "Ptaki omijają kamień, odkąd inskrypcja zaczęła powtarzać pierwszą sylabę każdego usłyszanego słowa."
 ],
 "137": [
  "Po ostatniej powodzi na daszku studni znaleziono łódź. Nikt się po nią nie zgłosił.",
  "Mosiężne wiadro mieści dokładnie dwa garnce. Raz do roku zanosi się je na drugą stronę placu do sprawdzenia.",
  "Studnia oddaje echo z lekkim opóźnieniem. Od rana dzieci bezskutecznie próbują nauczyć ją śpiewać na dwa głosy."
 ],
 "139": [
  "Jeden z kamyków zostawia na suknie biały ślad. Ktoś przemycił kawałek kredy.",
  "Na stole leżą otoczaki z rzeki. Szlifierz zostawia te, w których widać zatopione muszelki.",
  "Wśród kamyków leży krzemień. Jego brzeg jest wyszczerbiony od krzesania ognia."
 ],
 "143": [
  "Na linie zostały ślady zębów. Tutejsze bobry nie uznają granic portu.",
  "Na trzonie kotwicy wybito jej ciężar. Ktoś starł ostatnią cyfrę, ale dwóch tragarzy i tak odmówiło.",
  "Świeża lina pachnie smołą. W porcie smaruje się nią powrozy z dala od lamp, najlepiej w deszczu."
 ],
 "144": [
  "Sternicy dotykają koła nad łukiem na szczęście. Odkąd podniesiono bramę, używają do tego bosaka.",
  "Między filarami pozostały dwie głębokie koleiny. Woźnice nazywają je miejską miarą rozstawu kół.",
  "Złocenie na kole sterowym wytarło się od strony rzeki. O świcie błyszczy jeszcze jedna szprycha."
 ],
 "147": [
  "Spomiędzy liści wygląda żaba. Na widok sroki chowa się pod wodę.",
  "Cztery kwiaty, cztery kłącza. Żadna lilia nie straciła nawet płatka.",
  "Cztery białe lilie drgnęły jednocześnie, chociaż nad wodą nie ma wiatru."
 ],
 "149": [
  "W lustrze mignęło coś czarnego. Z bliska widać, że to poruszona wiatrem poła płaszcza lustrzarki.",
  "Przy zamku został ślad palca. Ktoś zdjął rękawiczkę, żeby przekręcić kluczyk.",
  "Tafla drży, gdy po drugiej stronie rzeki odzywa się dzwon."
 ],
 "151": [
  "Woda pachnie różami. Wczoraj do studni wpadł wianek, dziś połowa ogrodu pożycza wiadra.",
  "Woda odbija rozpięte nad nią róże. Dopiero gdy wiadro dotyka powierzchni, kwiaty rozpadają się na płatki.",
  "Z wiadra unosi się słodki zapach płatków. W tej wodzie chłód ustępuje, zanim wiadro dojedzie na górę."
 ],
 "154": [
  "Na końcach liści zostały krople z konewki. Zielarka szybko zakrywa dłonią najdelikatniejsze pędy.",
  "Do tej donicy ktoś nalał wody ze studni. Tuż pod krawędzią osiadła wąska smużka wapnia.",
  "W kropli na brzegu liścia uwięzła muszka. Kropelka jest twarda jak lód."
 ],
 "156": [
  "W krysztale widać trzech ogrodników. Wszyscy równocześnie sięgają po ten sam kwiat.",
  "Na mosiądzu zachował się ślad zacisku, którym lustrzarka mocuje szkło do stołu.",
  "Przez środek kryształu biegną dwie smugi. Jaśniejsza dogania ciemniejszą i obie znikają na krawędzi."
 ],
 "161": [
  "Dwie daty. Pomiędzy nimi ktoś zmieścił całą melodię na lutnię.",
  "Wdowiec oczyścił już połowę napisu. Zostawił bluszcz tam, gdzie zasłania wiek żony.",
  "Na kamieniu wyryto „Marii, która śpiewała przy śniadaniu”. Na ostatniej literze leży świeży płatek róży."
 ],
 "163": [
  "Po deszczu w zagłębieniach zbiera się woda. Widać, że ogar już o tym wie.",
  "W rowkach utkwiła sierść zająca. Ogar znalazł już właściwy trop, łowczy jeszcze szuka.",
  "W najniższym zwoju śpi ślimak. Muszelka pasuje tak dobrze, że kamieniarz mógłby być z siebie dumny."
 ],
 "165": [
  "Pierwszy nos rycerza odpadł podczas odsłonięcia pomnika. Kamieniarz nadal trzyma go w pracowni.",
  "Wypolerowany czubek buta lśni jak srebro. Podobno dotknięcie go przed targiem pomaga sprzedać ostatnią rybę.",
  "Na czubku miecza usiadł wróbel. Rycerz od lat pilnuje, by nikt nie zbliżył się do jego gniazda."
 ],
 "167": [
  "Księga otworzyła się na rozdziale o darach przekazywanych po śmierci. Ktoś podkreślił słowo „dobrowolnie”.",
  "Spomiędzy kartek wystaje płatek lilii. Ktoś włożył go do księgi tak niedawno, że nie zdążył uschnąć.",
  "W rubryce na uwagi ktoś postawił znak zapytania. Dalej pióro przebiło papier."
 ],
 "172": [
  "Ktoś lekko stuknął w ściankę. W odpowiedzi parę tysięcy pszczół podniosło głos.",
  "Na słomę opadł płatek róży. Pszczoły pracowicie ciągną go w dwie przeciwne strony.",
  "Między źdźbłami utkwiła kropla wosku. Tutejsi bartnicy oddają część zbioru na świece dla chorych."
 ],
 "176": [
  "Na tarczy wyryto godziny otwarcia ogrodu. W pochmurne dni furtka zostaje otwarta do zmroku.",
  "Przy tarczy wisi odpowiedź na skargę. „W sprawie godzin rozpoczęcia targu proszę się zwracać do Ratusza. Zegar nie ma na nie wpływu”.",
  "Na kamieniu pod tarczą ktoś rozpisał pory podawania lekarstw. Na nocną zmianę pożyczają klepsydrę."
 ],
 "179": [
  "Na odwrocie tarczy wyryto imię złotnika. Niżej, dużo mniejszymi literami, nazwisko ucznia, który zrobił promienie.",
  "Wypolerowane słońce razi w oczy aż po drugiej stronie rzeki. Przewoźnicy nazywają je drugim świtem.",
  "Na brzegu zastygła smuga wosku. Pod nią widać początek modlitwy o ciepłą zimę."
 ],
 "181": [
  "Wnękę osłonięto szkiełkiem, żeby płomień nie gasł, gdy nad wodą zerwie się wiatr.",
  "Na skraju wnęki przysiadła ćma. Wosk pod nią zastygł w kształcie łódki.",
  "U podstawy świecy tkwi zwęglona drzazga. Takim łuczywem mnisi rozpalają rano wszystkie świece w ogrodzie."
 ],
 "183": [
  "Wypukły kawałek szkła powiększa litery na gazecie. Wystarczyłby za lupę.",
  "Pęknięcie biegnie od brzegu obręczy. Z bliska widać, jak cienkie było szkło.",
  "Pod obręczą zachowała się odrobina sadzy. Szkło pękło, kiedy było jeszcze gorące."
 ],
 "187": [
  "Na wieku ktoś wyrył wąską strzałkę i literę N. Strzałka wskazuje południe.",
  "Na okuciu podróżnik zapisuje przebyte mile. Między dwiema ostatnimi kreskami mieści się cały jego pobyt w mieście.",
  "Spod wieka wystaje pusty rękaw. Podróżnik od rana szuka tej koszuli."
 ],
 "188": [
  "W kamieniu nad łukiem odbija się czubek dzwonnicy. Przez chwilę wygląda jak długi ptasi dziób.",
  "Ktoś odcisnął na filarze pieczęć. Deszcz zmył cały napis z wyjątkiem słów „do odwołania”.",
  "Na obu skrzydłach kamienia drżą maleńkie krople rosy. Jedna drży znacznie szybciej od drugiej."
 ],
 "190": [
  "W kamieniu wyryto nazwiska budowniczych bramy. Ostatnie dopisano na samym szczycie.",
  "Kamienną muszlę wygładzono od dotykania. Przewoźnicy przykładają tu rękę przed pierwszym rejsem w roku.",
  "Na obelisku wyryto opis snu fundatora. Po dwóch wierszach kamieniarz przeszedł do streszczenia."
 ],
 "191": [
  "Woda trąci żelazem. Zapach pochodzi od monet, które wrzucają tu pielgrzymi.",
  "Na mokrej skale widać kilka długich zadrapań. Monety wrzuca się tu za dnia, wyławia po zmierzchu.",
  "Tuż nad wodą kwiaty pokrył szron. W głębi Ogrodów kwitną te same kwiaty, całkiem suche."
 ],
 "192": [
  "Korzonki między płytami bruku należą do zwykłego mlecza.",
  "W szczelinie tkwi kawałek czerwonej cegły. Rozsypuje się pod palcami.",
  "Z głębi szczeliny sączy się ciepło. Gdy płomień przygasa, kamienie stygną."
 ],
 "193": [
  "Między patykami połyskuje szkło.",
  "Sroki wyściełają gniazdo kwitami. Najstarszy ma trzy dni i dotyczy wysyłki pierza.",
  "Ptaki przestały śpiewać w chwili pierwszego uderzenia."
 ],
 "301": [
  "Listek nad wrzutnią jest gładki od palców klientów. Dotknięcie go ponoć skraca drogę listu.",
  "Ktoś wrzucił do skrzynki monetę z prośbą o przesłanie jej do portu bez koperty.",
  "Listy z Kolegium pachną kredą i grzanym winem. Dziś przyszła cała garść."
 ],
 "302": [
  "Kolejne pokolenia ogrodników przerysowują na nim tę samą ścieżkę. Dawno już zarosła.",
  "Przy jednej z grządek widnieje dopisek. „Po wielkiej wodzie marchew rośnie tu doskonale”.",
  "Przy pergoli widnieje drobna uwaga ogrodnika. „Najlepsze miejsce do czytania, dopóki profesorowie są na obradach”."
 ],
 "303": [
  "W kubełku coś skrobie. Rybacy najwyraźniej znowu złowili tego samego raka.",
  "Na dnie kubła zostało pół tuzina robaków. W rachunkach rybaka figurują jako żywy inwentarz.",
  "Na powierzchni wody w kuble drży odbicie dzwonnicy. Wystarczy, że szkutnik stuknie wiosłem o bruk."
 ],
 "304": [
  "Na gałązce wisi obrączka. Za wysoko, żeby dosięgnąć jej w tańcu.",
  "Na donicy zachował się cennik z portu. W zeszłym roku za cenę cytryny można było kupić całego dorsza.",
  "Wśród liści dojrzała pierwsza cytryna. Klasztorny kucharz już obwiązał ją nitką, żeby nikt go nie ubiegł."
 ],
 "305": [
  "Na górnej półce leżą wyłącznie przesyłki do zwrotu. Listonosze ustawili je według długości drogi powrotnej.",
  "Największa paczka zawiera dwie pary butów do brodzenia. Na opakowaniu napisano „Chronić przed wodą”.",
  "W paczce dla Lecznicy są wełniane skarpety w pięciu rozmiarach. Najmniejsza para mieści się na dłoni."
 ],
 "306": [
  "Gołąb nie wraca do klatki, dopóki na podłodze nie pojawi się świeży groch.",
  "Gołąb przysiadł na poprzeczce. Z klatki widać fontannę, ale dopiero stąd widać też worki ze zbożem.",
  "Pocztmistrz wyłożył dno klatki starym rozkładem zajęć Kolegium. Gołąb zdążył już wydziobać łacinę."
 ],
 "307": [
  "Jednym okiem zerka na ziarno, drugim na sokoła.",
  "W dziobie gołębia tkwi ziarenko jęczmienia. Na nabrzeżu właśnie rozładowano zboże.",
  "Gołąb nastroszył pióra i udaje dwa razy większego. Sokół ma dobrą okazję, by ocenić ten występ."
 ],
 "308": [
  "Sól wypełniła wszystkie szczeliny między deskami. Wieko trzyma się już bez gwoździ.",
  "Pod wiekiem tkwi drewniana szufelka. Na beczkę śledzi idzie dziesięć takich miarek soli.",
  "Na kryształkach soli osiadła rosa. Rybacy zakładają się, czy mgła dotrze do miasta przed południem."
 ],
 "309": [
  "Na oparciu ktoś wyciął dwa serca. W jednym z nich wciąż jest miejsce na imię.",
  "Przy samej desce wędkarze nacięli miarkę. Wieczorem każda złowiona tu ryba przyrasta o dwie dłonie.",
  "Na ławce zostało kilka płatków z wianka. Połowa tancerzy z nabrzeża odpoczywała już w tym miejscu."
 ],
 "310": [
  "W środku czeka haftowany napis „Witamy nowych studentów”. Jeszcze dwa ściegi i będzie gotowy.",
  "Grube płótno pachnie olejem lnianym. W deszczowe dni przewoźnicy osłaniają nim worki z mąką.",
  "Z brzegu płótna wystaje fastryga. Ktoś właśnie skracał togę na uroczyste posiedzenie Kolegium."
 ],
 "311": [
  "Tuż przy obręczy bębna na skórze widnieje listek. Muzycy ze Starego Rynku znaczą tak każdy instrument, który komuś pożyczają.",
  "Gdyby nie wypchano bębna sianem, usłyszeliby go w porcie.",
  "Wystarczy dotknąć napiętej skóry, żeby odezwała się najgrubsza struna lutni."
 ],
 "312": [
  "Na końcach kling zostały ślady kredy. Dzięki niej można policzyć trafienia na kaftanie przeciwnika.",
  "Rękojeści owinięto sznurem od sieci. Dobrze leżą nawet w mokrej dłoni.",
  "Na obu głowniach wyryto pierwszą zasadę pojedynku. „Zanim zrobisz wypad, sprawdź, czy masz gdzie się cofnąć”."
 ],
 "313": [
  "Nad tarczą sterczy garść słomy. Dziś ochroniarz ćwiczy z kimś, kto potrafi oddać.",
  "Na brzuchu kukły widać ślady po cięciach. Miecz ochroniarza od miesięcy trafia w to samo miejsce, tuż nad celem.",
  "Kukła ma uszy z pakuł. Ochroniarz doprawił je wczoraj, żeby ktoś jeszcze słuchał ćwiczeń bębniarza."
 ],
 "314": [
  "Na balustradzie widać ślady kopytek. Koza widocznie zna drogę do kwiatów.",
  "Kwiaty od strony ścieżki są starannie przystrzyżone. Na wysokości koziego pyska kończy się staranność.",
  "W bukiecie na balustradzie brakuje połowy goździka. Koza wciąż przeżuwa brakującą połowę."
 ],
 "315": [
  "Na końcach desek widać ślady po zaciskach. Wczoraj służyły za kładkę przy naprawie śluzy.",
  "Z tylu desek szkutnik zrobi dwie ławki do łodzi. Sąsiadowi obiecał już trzy.",
  "Na desce został kawałek kredy. Szkutnik naszkicował nią rusztowanie do naprawy dzwonnicy."
 ],
 "316": [
  "Środkową strzałkę przytwierdzono jednym gwoździem. Drogę do gospody wyznacza wiatr.",
  "Na desce skierowanej ku rzece zostały otworki po pinezkach. Wieszano tu godziny odpływania promu.",
  "Ktoś poprawił kierunek do Lecznicy, a pod spodem dopisał krótszą drogę dla pieszych."
 ],
 "317": [
  "Na wylocie rurki zawisła kropla olejku. Cały plac pachnie goździkami.",
  "Do chłodnicy płynie woda ze studni. Na ściankach rurki osiadł biały kamień.",
  "Pod kolbą leży osmalony knot. Studenci rozpalają palnik sami, odkąd Erazm przestał ich wyręczać."
 ],
 "318": [
  "Szczelnie związane worki leżą przy młynie. Tylko ten, który zabrał młynarz, miał pęknięty szew.",
  "Przy szwie wystaje kilka ziaren żyta. Worek pachnie kurzem i świeżą słomą.",
  "W węźle przy samym szwie ukryła się ćma. Całą noc krążyła wokół latarni."
 ],
 "319": [
  "Na odwrocie każdej strzałki widnieje ta sama rada. „W razie wątpliwości wrócić nad rzekę”.",
  "Strzałka do portu ma na końcu wyrzeźbioną rybę. Podróżnik na próżno szuka takiego znaku na swojej mapie.",
  "Na strzałce do Krypty ktoś dopisał „Wejście od ogrodu”. Pod spodem inna ręka dodała „Oby jak najpóźniej”."
 ],
 "320": [
  "Między listwami siedzenia tkwi zapasowa rękawica ogrodnika. Na każdym palcu ma przynajmniej jedną łatę.",
  "Na oparciu wydrapano wczorajsze ceny róż. Ogrodnik twardo negocjuje nawet podczas odpoczynku.",
  "Na siedzeniu została smuga pyłku. Ktoś wiązał tu bukiet dla dziecka i wybrał same najdrobniejsze kwiaty."
 ],
 "321": [
  "Od czasu, gdy wnuczka zaczęła wygrywać, staruszek trzyma tu kilka zapasowych kompletów kostek.",
  "Pod wiekiem zapisano wyniki ostatnich partii. Przewaga marynarzy maleje z każdym dniem na lądzie.",
  "W środku leży woreczek z drewnianymi kostkami. Staruszek nosi je dzieciom, które muszą jeszcze leżeć w łóżkach."
 ],
 "322": [
  "Zamek trzyma mocno. Dno odchodzi przy pierwszym dotknięciu.",
  "W kuferku pod ławką leżą składane wędki. Na haczyku została ostatnia kulka chleba.",
  "Kuferek mieści komplet szat na uroczystości Kolegium. Po każdej uroczystości przybywa w nim cudzy guzik."
 ],
 "323": [
  "Krople deszczu stoczyły się po materiale, nie zostawiając śladu. Płótno pachnie woskiem.",
  "Na zgięciu płótna tkwi długa sosnowa drzazga. Ostatnio przykrywano nim deski.",
  "W rogu płótna wypalono mały otwór. Ktoś starannie obszył go nicią i przeciągnął przez niego sznurek."
 ],
 "324": [
  "Z fałdy wystaje róg karty. To plan miasta, który podróżnikowi przydałby się bardziej niż mapa całego świata.",
  "W kieszeni płaszcza podróżnik trzyma garść drobnych z siedmiu księstw. Przewoźnik przyjmuje wyłącznie miejscowe.",
  "Rąbek nasiąkł wodą ze źródła. Właściciel zdjął płaszcz do suszenia i położył go dokładnie tam, gdzie się zamoczył."
 ],
 "325": [
  "Ziarno jest jeszcze ciepłe od słońca. Po jednym z worków wspina się mrówka.",
  "Na szwie worka zostało kilka ziaren żyta. Piekarz wybrał najdorodniejsze i schował je na zasiew.",
  "Mąka w pierwszym worku jest drobna jak puder. Piekarz używa jej do bułek dla chorych."
 ],
 "326": [
  "Każde jabłko ma skórkę wypolerowaną z jednej strony. Właśnie tę stronę widzą klienci.",
  "Jabłka z dolnego rzędu lekko pachną trzciną. Skrzynkę wyścielono matą od portowego koszykarza.",
  "Wśród jabłek leży jedno z wyciętą skórką w kształcie korony. Czeka na najmłodszą pacjentkę Lecznicy."
 ],
 "327": [
  "Napierśnik jest gładki jak nowy. Hełm ma wgniecenia po obu stronach.",
  "Pod hełmem pachnie tranem. Zbrojmistrz przysięga, że nic równie dobrze nie chroni stali przed rdzą.",
  "Na wewnętrznej stronie hełmu ktoś napisał „Zdjąć przed ukłonem”. Ślad na nosie instruktora tłumaczy resztę."
 ],
 "328": [
  "Nową szprychę wystrugano z jesionu. Reszta pamięta jeszcze czasy, kiedy na rynku rósł wielki dąb.",
  "Na obręczy jest biała kreska. Woźnica liczy obroty koła i tak mierzy drogę do składu.",
  "Piasta piszczy na każdym zakręcie. Muzykant od Szopy odruchowo dobiera do niej rytm."
 ],
 "329": [
  "Na uchu wisi karteczka z godzinami podlewania. Atrament spłynął przy pierwszej próbie.",
  "Na wewnętrznej ściance dzbanka są trzy kreski. Zielarka odmierza wodę dla siewek z dokładnością aptekarza.",
  "Dzióbek owinięto miękkim sznurkiem. Gdy dziewczyna uderza nim o donicę, w sali chorych nikt się nie budzi."
 ],
 "330": [
  "Na jednym ze zwojów spisano skargi na długość wykładów. Starczyło na trzy arkusze.",
  "Ćwiczenia z rachunków. Student poprawnie obliczył cenę beczki solonych ryb. Za beczkę policzył dwa razy.",
  "Pod planem zajęć z magii ognia widnieje dopisek Erazma. „Długie brody proszę wiązać z tyłu”."
 ],
 "331": [
  "Krawiec wybrał tkaninę z liliami takimi samymi jak na chorągwiach u bramy.",
  "Spód beli owinięto żaglowym płótnem, żeby tkanina nie zamokła w drodze na rynek.",
  "Wzór na materiale zamówili absolwenci Kolegium. Na razie na całą szatę stać ich tylko wspólnie."
 ],
 "332": [
  "Z herbu na cokole starto nazwisko. Został dopisek „oraz małżonka”.",
  "W zagłębieniach herbu wciąż tkwią drobne muszelki. Kamień sprowadzono z wybrzeża.",
  "Herb na cokole lśni jak nowy. Fundator z góry zapłacił za sto lat szorowania."
 ],
 "333": [
  "Pod ławką stoi skrzynka ze skarbami dzieci z ulicy Młyńskiej. Najcenniejsza jest mosiężna śrubka ze śluzy.",
  "Na oparciu ktoś wyciął datę wielkiej powodzi. Resztę napisu zestrugano przy wymianie desek.",
  "W fałdach płaszcza utkwiło kilka źdźbeł siana. Ktoś urządził tu sobie drzemkę i zerwał się, gdy miasto obudził dzwon."
 ],
 "334": [
  "Na każdym kwiatku siedzi pszczoła. Wszystkie razem nucą kołysankę.",
  "Na najniższej gałązce wisi pusta poczwarka. Na wyższej motyl właśnie rozprostowuje skrzydła.",
  "Pęd wplótł się między szczeble altany. Ogrodnik zostawił go, żeby matki mogły tu usiąść z dziećmi w cieniu."
 ],
 "335": [
  "Na dno skrzynki rybak nasypał kruszonego lodu. Woda kapie przechodniom na buty.",
  "Na targowej skrzynce widnieje cena za sztukę. Lód rybaczka dorzuca za darmo.",
  "Na pokruszonym lodzie odcisnęły się łapki mewy. Rybaczka odwróciła się, gdy usłyszała dzwon."
 ],
 "336": [
  "Rymarz zamówił pas z jednym rzędem rombów. Tkaczka uznała, że trzy będą ładniejsze.",
  "Między nićmi osnowy tkwi źdźbło sitowia. Tkaczka przywiozła krosno promem.",
  "Przy stołku leży miękka wełna. Z pierwszej partii utkano koce dla Lecznicy."
 ],
 "337": [
  "Najwięcej strzał trafiło w obręcz. Instruktor chwali uczniów za zgodność.",
  "Tarcze zbito z den po beczkach. Nawet spod farby czuć solankę.",
  "Środek jednej z tarcz nosi ślad idealnego trafienia. W drewnie tkwi grot, a wokół niego wciąż schnie farba."
 ],
 "338": [
  "Na sznurku zawiązano tyle węzłów, że szybciej będzie rozpruć szew.",
  "Na worku wypisano osobno ciężar ziarna i ciężar płótna. Iwo dopisał ołówkiem „A sznurek?”.",
  "Worek pełen jest piasku. Wieczorem latarnik rozsypie go wokół beczek z oliwą."
 ],
 "339": [
  "Deski starannie wygładzono. Ktoś wyciągnął nawet gwóźdź, o który zaczepiały się dziecięce kocyki.",
  "Na desce zostały litery odciśnięte przez wilgotną gazetę. Z całego wydania da się odczytać tylko cenę.",
  "Pod ławką leży mały bucik. Dziecko w ramionach matki ma na nodze drugi do pary."
 ],
 "340": [
  "W skrzyni pachnie piwniczną wilgocią. Na spodzie zostało kilka kawałków cegły.",
  "Pod kołem osypał się piasek. Zostawił za sobą równą kreskę od dołu aż do miejsca, gdzie stoi dozorczyni.",
  "Na burcie ktoś wypisał kredą „Ziemia na rabaty”. Na razie więcej ziemi ma na sobie człowiek wystający z dołu."
 ],
 "341": [
  "Jedną nogę podparto miedziakiem. To jedyna moneta na stoisku, której kupcy nigdy nie oglądają.",
  "Na siedzisku zostały mokre kółka po kubkach. Obaj klienci pobiegli na licytację, gdy tylko zaczęto sprzedawać łodzie.",
  "Nogi stołka skrócono o szerokość dłoni. Uczennica złotniczki wreszcie sięga stopami ziemi."
 ],
 "342": [
  "Ktoś zaklął pokrywkę, żeby ostrzegała przed wykipieniem wywaru. Odtąd nie przestaje krzyczeć.",
  "Pod pokrywką dochodzi zupa rybna. Na brzegu ktoś położył koperek i drewnianą łyżkę.",
  "Na nóżkach kociołka wyryto trzy imiona. Przy wspólnym gotowaniu każdy z uczniów pilnuje swojej strony."
 ],
 "343": [
  "Na stole stoją trzy kubki. Za każdym uderzeniem w bęben trzeci podskakuje.",
  "Dzban mieści o pół kubka więcej, niż twierdzi karczmarz. Muzykant policzył to już przy pierwszej piosence.",
  "Na stole widać trzy mokre kółka. Dwa przy brzegu, trzecie tam, gdzie bębniarz odstawił kubek, żeby zdjąć czapkę na znak żałoby."
 ],
 "344": [
  "Jeden ze stołków podwyższono, żeby najmłodszy z braci też mógł dosięgnąć półmiska.",
  "W desce wycięto uchwyt. Brat furtian przenosi stołek wszędzie tam, gdzie akurat częstują.",
  "Na siedzisku rozsypała się mąka. Widać na niej ślad łapki, potem drugiej i długą smugę ogona."
 ],
 "345": [
  "Ostatnia strona książki jest pusta. Każdy nabywca może sam zdecydować, jak skończy się opowieść.",
  "Na ladzie leży zbiór pieśni flisackich. Przy każdej zwrotce drukarz zaznaczył, kiedy pociągnąć za wiosło.",
  "W księdze zaklęć przybyła kartka ze sprostowaniami. Wkleić ją należy przed pierwszą próbą lotu."
 ],
 "346": [
  "Za korzystanie z tablicy pobiera się opłatę. Informację o opłacie przypięto do tablicy bezpłatnie.",
  "Ogłoszenie o licytacji przypięto na samym środku. Właściciel zaginionej kozy musiał przenieść swój rysunek wyżej.",
  "Kolegium zaprasza na odczyt o nieśmiertelności. Pod datą ktoś dopisał „Termin ostateczny”."
 ],
 "347": [
  "W środku bulgocze fioletowy płyn. Rzuca na blat zielone światło.",
  "W kolbie ogrzewa się próbka rzecznej wody. Na dnie widać piasek i jedną bardzo małą muszlę.",
  "Płomień ma szerokość paznokcia. Ktoś umie oszczędzać oliwę nawet podczas pokazu dla całej ulicy."
 ],
 "348": [
  "„Zaginęła beczka soli”. Dalej tym samym pismem, już drobniej, dopisano „Odnaleziona w zupie”.",
  "Na pochyłym pulpicie składa się skargi dotyczące wypłat. Ostatni arkusz wciąż trzyma się pod klamrą.",
  "Na niedokończonej skardze o hałas rozlał się atrament. Ostatnie słowo brzmi „znów”."
 ],
 "349": [
  "W przegródce na pióra tkwią okulary na łańcuszku. Połowa łańcuszka służy za zakładkę.",
  "W rowku na pióro zmieściła się cała garść łupin słonecznika. Ktoś długo czekał na swoją kolej.",
  "Na bocznej ściance wyryto stawkę za odpis testamentu. Za pismo czytelne dopłaca się grosz."
 ],
 "350": [
  "W buteleczkach na ladzie osiadła warstwa pyłku. Zielarka sprzedaje go osobno.",
  "Na ladzie stoją flaszki lekarstwa na chorobę morską. Pierwszą kupił wioślarz z promu.",
  "W słoiku przy brzegu lady jest maść na przypalone brwi. Uczniowie magii ognia mają stałą zniżkę."
 ],
 "351": [
  "Ogień przygasł, ale dym wciąż pachnie miodem.",
  "Przy świecy leży maleńka łódka z kory. Tak żeglarze dziękują za bezpieczny powrót.",
  "W kapliczce zostało dość wosku na kilka godzin. Knot pali się równo, osłonięty od wiatru z trzech stron."
 ],
 "352": [
  "Na każdej desce zostały otwory po czterech kompletach gwoździ. Drogowskaz często zmienia zdanie.",
  "Pod strzałką do portu ktoś dopisał „Przy wysokiej wodzie prosto, resztę łodzią”.",
  "Najniższa strzałka prowadzi do Kolegium. Tędy najłatwiej trafić na wykład, jeśli kapelusz zasłania pół świata."
 ],
 "353": [
  "Na środku arkusza pięknie wyrysowano góry. Krawędź papieru wypada dokładnie tam, gdzie zaczyna się port.",
  "Na brzegu mapy kapitan obliczył cło od stu beczek. Przewoźnik dopisał, ile z nich zmieści się na jego łodzi. Jedna.",
  "Na marginesie kapitan rozrysował drogę do portu we mgle. Przy ostatnim zakręcie dorysował dzwon."
 ],
 "354": [
  "Nad kloszem zostało trochę białego puchu. Wróble bardzo sobie chwalą ciepło tej lampy.",
  "Na szkle widać ślady całej dłoni i czubka jednego palca. Ktoś sprawdzał, czy lampion grzeje.",
  "Na szkle po wewnętrznej stronie klosza ciągną się dwie cienkie smugi sadzy."
 ],
 "355": [
  "Oś skrzypi przy każdym obrocie. Bosman rozpoznaje po dźwięku, czy warto podchodzić do ładunku.",
  "Na słupie żurawia ktoś zaznaczył, jak wysoko sięgnęła wielka woda. Kreska wypada nad głową bosmana.",
  "Na osi lśni świeży smar. Dokerzy wyprosili go u cieśli, którzy naprawiają dzwonnicę."
 ],
 "356": [
  "Złotniczka ustawiła lupę tak, że każdy kamień na wystawie wygląda na dwa razy droższy.",
  "W bocznej przegródce leżą rzeczne perły, ułożone od najmniejszej do tej, którą złotniczka zachowa dla siebie.",
  "Pod lupą widać rząd drobnych gwiazd wyrytych na obrączce. Jedna wciąż czeka na kamień."
 ],
 "357": [
  "Jedno ziarenko piasku tkwi w przewężeniu. Reszta ustawiła się za nim w kolejce.",
  "Na obronę rozprawy przysługują dwie garście piasku. Doktoranci wolą, gdy odmierza je kowal.",
  "W zakrzywionym szkle nawet czubek dachu Gabinetu wygląda jak kapelusz maga."
 ],
 "358": [
  "Kiedy staje koło młyńskie, te żarna wystarczają na mąkę do jednego bochenka.",
  "W zagłębieniu kamienia zmieści się garść ziarna. Młynarz mieli tu próbkę, zanim wyznaczy cenę.",
  "Przy uchwycie został odcisk małej dłoni w mące. Dzieci młynarza kręcą żarnami na wyścigi, póki ojciec nie patrzy."
 ],
 "359": [
  "U wylotu ula widać kroplę miodu. Na tę jedną kroplę czeka cały sznur mrówek.",
  "Bartniczka liczy roje kamykami. Przy tym ulu położyła pierwszy dopiero wczoraj.",
  "Przy wejściu dwie strażniczki przyglądają się trzmielowi. Wybrał niewłaściwe drzwi."
 ],
 "360": [
  "„Niezłomnemu”. Dalej w kamieniu biegnie długa rysa, starannie zalepiona zaprawą.",
  "Na boku cokołu pozostała cena kamienia. Ktoś starł ją w pośpiechu, omijając ostatnie zero.",
  "Z tyłu kamieniarz ćwiczył krój liter. Po trzeciej próbie słowo „wieczność” wreszcie zmieściło się w jednym wierszu."
 ],
 "361": [
  "Piekarz miele tu po garści ziarna z każdego worka. Dobra mąka skrzypi mu w palcach.",
  "W rowkach kamienia zostało trochę grubej śruty. Piekarz dosypuje jej do placków na drogę dla flisaków.",
  "Uchwyt kamienia przysypała mąka. Widać na nim odciski wszystkich pięciu palców małego pomocnika."
 ],
 "362": [
  "Pod uchwytem ktoś wyrył skalę. Ostatnia kreska nosi nazwę „powódź”.",
  "Drobne otworki w sitku zatkał rzeczny piasek. Został jeden. Za to jaki strumień!",
  "Na rączce ktoś napisał „Pożyczyłem na zajęcia z magii ognia”. Niżej inną ręką dopisano „Oddał pustą”."
 ],
 "363": [
  "Na trzonku siekiery widać dwie kreski. Tak szkutnik odmierza szerokość wiosła.",
  "Na spodzie skrzynki wyryto podziałkę. Ostatnie pół cala szkutnik stracił, kiedy przycinał wieko.",
  "W skrzynce leży młotek owinięty szmatą. Tak szkutnik wbija kołki przed świtem, odkąd ożenił się z sąsiadką."
 ],
 "364": [
  "Pod liśćmi leży para grubych rękawic. Na mankiecie jednej sterczy jeszcze kolec róży.",
  "Wśród gałązek leży drewniana tabliczka z ceną róż. Za kolce ogrodnik uprzejmie nie dolicza niczego.",
  "Koło owinięto paskiem skóry. Ogrodnik może teraz przewozić ziemię pod oknami Lecznicy nawet podczas ciszy poobiedniej."
 ],
 "365": [
  "Nowa szprycha jest jeszcze jasna. Pozostałe ściemniały od błota.",
  "Z obręczy odpada płatek zaschniętego mułu. Pod nim tkwi nitka wodorostu.",
  "Na osi lśni świeży smar. Woźnica uznał, że skoro już go obudzili o świcie, może się na coś przydać."
 ],
 "366": [
  "Każda droga prowadzi do gospody. U dołu widnieje podpis karczmarki.",
  "Wzdłuż rzeki zapisano głębokość brodów. Najniższą liczbę ktoś uzupełnił słowami „po kolana”.",
  "Na planie Wzgórza Kolegium wszystkie schody policzono co do stopnia. Przy najdłuższych zaznaczono dwie ławki."
 ],
 "367": [
  "Na kamieniu widać dwie kreski. Jedna oznacza poziom wielkiej wody, druga wzrost syna odźwiernego.",
  "Nisko przy ziemi widać otarcia od piast. Woźnice z portu biorą ten zakręt odrobinę za ciasno.",
  "Przy filarze wciąż pachnie woskiem. Pierwszoroczni uczą się tu osłaniać płomień świecy przed wiatrem znad rzeki."
 ],
 "368": [
  "Na linie co sążeń ktoś zawiązał węzeł. Ostatni sążeń jest o dwie dłonie krótszy od pozostałych.",
  "Do liny przywiązano ołowiany ciężarek. Przed rozładunkiem bosman sprawdza tu głębokość wody.",
  "To zapasowa cuma. Lina od Dzwonu Mgły jest grubsza i cała mieści się w dzwonnicy."
 ],
 "369": [
  "Sadzonki powiązano wstążką. Ogrodnik oszczędza sznurek, odkąd po wiosennych tańcach zostaje tyle wstążek.",
  "W koszu zostały młode róże. Ogrodnik zawija korzenie w mokre płótno, żeby przetrwały podróż na targ.",
  "Każdą sadzonkę oznaczono nazwą sali w Lecznicy. Najwięcej kwiatów trafi do dzieci."
 ],
 "370": [
  "Czarodziejka od kwadransa kreśli znak przywołania. Kot przewrócił się na drugi bok.",
  "W misce zostały ości. Teraz nawet najlepsze zaklęcie przywołania musiałoby pachnieć rybą.",
  "Z każdą sylabą zaklęcia czarodziejki drga jedno kocie ucho. Reszta kota śpi."
 ],
 "371": [
  "Kwiaciarka odwróciła wszystkie kolce w stronę ławki. Odtąd nikt się nie opiera o jej róże.",
  "Na ławce został płatek róży z kropelką wody. W kropli mieści się cała fontanna.",
  "Płatki róż z tego krzewu trafiają do szpitalnej konfitury. Kwiaciarka od lat ma na nią własny przepis."
 ],
 "372": [
  "Pod płóciennym daszkiem najwięcej miejsca zajmują senniki. Jutro egzaminy.",
  "Najlepiej sprzedaje się poradnik o suszeniu przemoczonych ksiąg. Ostatni egzemplarz mocno się pofalował.",
  "Księgarz wystawił wspomnienia Erazma. Miejsce na końcową datę zostawił puste na wyraźne życzenie autora."
 ],
 "373": [
  "Najmniejszy klucz otwiera największe wrota w porcie.",
  "Na odwrocie drzwiczek wyryto nazwiska osób uprawnionych do odbioru kluczy. Godzinę zwrotu zapisuje się kredą.",
  "Kiedy odezwał się dzwon, klucze uderzyły o drzwiczki. Zostały po nich wgniecenia."
 ],
 "374": [
  "Dozorczyni ma zapasową miotłę. Sądząc po stanie pierwszej, zaraz jej się przyda.",
  "Na trzonku ktoś wyciął dwanaście kresek. Dozorczyni prowadzi tu rachubę połamanych mioteł.",
  "Na zapasowej miotle widać inicjały dozorczyni. Pożyczyła ją raz i musiała odkupić na targu."
 ],
 "375": [
  "Na dnie skrzyni wisi pęk wodorostów. Najwyraźniej pierwszy rozładunek się nie udał.",
  "Przez szparę widać główki kapusty. Dokerzy rozpoznali ładunek z drugiego brzegu, po zapachu.",
  "Na boku skrzyni ktoś wymalował kielich. Bosman już wie, dlaczego przy każdym podmuchu wiatru słyszy brzęk szkła."
 ],
 "376": [
  "Przez szparę w najwyższej beczce sączy się piwo. Jedna z pszczół od rana próbuje trafić z powrotem do ula.",
  "Karczmarka kazała przetoczyć beczki przed gospodę. Zna pragnienie ludzi, którzy przez godzinę podbijali cenę łodzi.",
  "Na beczkach napisano kredą „Po egzaminach”. Od rana ktoś trzy razy sprawdzał, czy kreda łatwo schodzi."
 ],
 "377": [
  "Igła posłusznie wskazuje północ. Dopiero bliżej lunety wyraźnie zmienia zdanie.",
  "Pod szkłem kołysze się igła z małą rybką na końcu. Kompas pochodzi z warsztatu dla żeglarzy.",
  "Na odwrocie obudowy widnieje dedykacja dla absolwenta. „Żebyś wreszcie trafił na wykład”."
 ],
 "378": [
  "Na każdej beczułce gorzelnik zapisał rok. Przy najstarszej dopisał także imię narzeczonej.",
  "Na dębowych denkach gorzelnik kreśli wagę każdej pustej beczki. Cyfry z roku na rok są większe, odkąd zgubił okulary.",
  "Pod kurkiem zwisa kropla. Nad beczką wycięto w drewnie ostrzeżenie dla palaczy fajek."
 ],
 "379": [
  "Trzy kubki i dzbanek mleka. Na obrusie rozrzucono okruszki wczorajszego placka.",
  "Na każdym kubku wyryto imię. Na dnie największego widnieje skromny podpis brata przeora.",
  "Na mleku zdążył się już zebrać kożuch. Bracia wciąż czekają, aż siostra postawi na stole gorący placek."
 ],
 "380": [
  "Na korbie został strzęp rękawa. Ogrodnik ma na łokciu łatę w tym samym kolorze.",
  "Przy osi tkwi sznurek ze starymi węzłami. Studniarz co wiosnę sprawdza nim, czy lustro wody znów opadło.",
  "Rączkę nasmarowano łojem. Nareszcie można nabrać wody o świcie, zanim obudzą się chorzy."
 ],
 "381": [
  "Pod złożonym płótnem leżą trzy śliwki. Każda w osobnej chusteczce.",
  "Z koszyka wystaje róg serwety w niebieskie pasy. W środku czeka śniadanie na długi rejs.",
  "Spod płótna pachnie lawendą. W drodze z ogrodów kwiaty zdążyły już przeschnąć."
 ],
 "382": [
  "Na piersi wymalowano cel. W drewnie wokół niego nie ma już miejsca na kolejne nacięcie.",
  "W pęknięciu drewna tkwi sól. Zanim manekin trafił na plac ćwiczeń, służył za pal przy nabrzeżu.",
  "Na karku manekina ktoś wyciął słowo „Profesor”. Od tej strony pada najwięcej ciosów."
 ],
 "383": [
  "Na koszuli urwał się ostatni guzik. Praczka przyszyła nowy, dwa razy większy od dziurki.",
  "Tkanina pachnie mydłem Róży. Z mankietów jeszcze kapie woda.",
  "Pierwszy podmuch od rzeki odwrócił rękawy koszuli na lewą stronę."
 ],
 "384": [
  "Na wierzchu leżą czyste prześcieradła. Pod nimi ktoś ukrył świeżo wyprasowany fartuch.",
  "Prześcieradła pachną lawendą. W rogu każdego wyszyto numer łóżka i o wiele drobniej nazwisko praczki.",
  "Z kosza wysunął się koniec świeżo wypranej opaski. Na całej długości płótna biegnie jeden wąski pasek."
 ],
 "385": [
  "W jednym kuflu piana sięga brzegu. Z drugiego ktoś zdążył upić łyk.",
  "Na wewnętrznych ściankach kufli zostały równe kręgi piany. Po każdym podbiciu ceny kupcy brali po łyku.",
  "Na jednym uchu wisi wstążka Kolegium. Studenci oznaczają w ten sposób kufel tego, kto dziś płaci."
 ],
 "386": [
  "Najmniejszy ciężarek ma uszko na sznurek. Sprzedawca nosi go po pracy na szyi.",
  "Na spodzie każdego ciężarka wybito jego wagę. Kupiec obraca je cyframi do klientów.",
  "Mosiądz jest tak gładki, że w każdym ciężarku odbija się maleńka wieża Kolegium."
 ],
 "387": [
  "W większym dzbanie pływają listki mięty. Ktoś szykuje herbatę dla całego rocznika.",
  "Dzbanki mają podziałki. Kucharze odmierzają tu wodę na zupę, po dziesięć porcji na kreskę.",
  "Ucho mniejszego dzbanka opleciono wikliną. Nawet z wrzątkiem w środku można go podnieść gołą ręką."
 ],
 "388": [
  "Na dnie koryta błyszczy miedziak. Ktoś pomylił je ze studnią życzeń.",
  "Na brzegu koryta ciągnie się jasna smuga. Konie młynarza zawsze zostawiają tu trochę mąki.",
  "Koń woziwody spłoszył się na dźwięk dzwonu. Na bruku widać jeszcze mokre ślady kopyt."
 ],
 "389": [
  "Pszczoły przysiadają tu po wodę. Przynajmniej jedna przysnęła na płatku.",
  "Na płatkach osiadły kropelki wody ze źródła. Każda mieści w sobie malutkie, odwrócone sklepienie bramy.",
  "Najbliżej strugi stokrotki zesztywniały od chłodu. O szerokość dłoni dalej pszczoła już zbiera pyłek."
 ],
 "390": [
  "Na kamieniu widać ślady szponów. Sokół ma stąd dobry widok na plac.",
  "Po wielkiej wodzie pod łukiem uwiły gniazdo jaskółki. Pod zwornikiem zostało trochę zaschniętego błota.",
  "Kamieniarz wykuł na zworniku kwiat. Z dołu widać trzy płatki. Czwarty od lat zasłaniają pióra sokoła."
 ],
 "391": [
  "O zmroku przy tym świetle czytelnicy dość skutecznie udają klientów.",
  "Szkiełka lampki są zielone jak szkło w oknach portowej karczmy. W obu widać drobne pęcherzyki powietrza.",
  "W lampce tkwi ogarek zwykłej łojówki. Na zapleczu drukarz trzyma całe pudełko takich samych."
 ],
 "392": [
  "Ktoś ćwiczył na kamieniu podpis rektorki. Był już całkiem blisko.",
  "W dniu rocznicy powodzi studenci zostawiają tu kwiaty. W zagłębieniu cokołu zebrała się garść płatków.",
  "Kamień pod misą jest gładki od butów. Stąd niżsi wykładowcy widzą całą salę pod gołym niebem."
 ],
 "393": [
  "Ostatnia sztuka płótna jest krótsza o trzy łokcie. Dokładnie tyle potrzeba na daszek nad kramem.",
  "Kupiec wbija w sukno szpilkę co łokieć. Jedna wciąż tkwi w rękawie jego kaftana.",
  "Na skraju daszku zostały czarne smugi. Po zmroku kupiec zawiesza tu lampkę, żeby klienci mogli ocenić biel płótna."
 ],
 "394": [
  "W zagłębieniach krzyża od lat zbiera się wosk. Pachnie miodem, tak samo jak świece z pasieki.",
  "Wysiłek kamieniarza widać dopiero z bliska. Każde ramię krzyża kończy się trzema listkami koniczyny.",
  "Przy dolnym ramieniu krzyża widnieją dwie litery. Wdowiec na sąsiedniej alejce ma je wyhaftowane na chustce."
 ],
 "395": [
  "Jeden kufel ma grubsze dno. Gorzelnika zdradza to, że nigdy z niego nie pije.",
  "Oba kufle mają stempel Domu Miar. Jeden dostał go jeszcze za poprzedniego burmistrza.",
  "Na dnie kufla zastygła resztka łoju. Po zmroku gorzelnik stawia w nim świeczkę."
 ],
 "396": [
  "Między kwiatami wetknięto bilet do teatru. Komuś nie starczyło odwagi.",
  "Ziemię pod kwiatami przykrywają drobne muszle. Dzieci z portu przynoszą je ogrodnikowi garściami.",
  "W obu wazonach rosną te same kwiaty. Od strony słońca rozchyliły się już wszystkie pąki."
 ],
 "397": [
  "W drewnie ktoś wyciął dwa imiona i serce. Chwilę później pnącze dopisało trzecie.",
  "Do spodu ławki przywarł zasuszony listek. Między jego żyłkami połyskuje piasek znad rzeki.",
  "Wśród liści pnącza utknął frędzel z profesorskiej czapki. Gałąź nad ławką jest wyjątkowo nisko."
 ],
 "398": [
  "W wełnę ktoś powtykał gałązki lawendy. Mole przeniosły się na drugą stronę ulicy.",
  "Najlżejszy towar na nabrzeżu ma najcięższy kosz. Na dnie handlarz ukrył kamień, żeby wiatr nie porwał wełny.",
  "Dwa skręcone pasma sterczą z kosza. Po całym dniu targu handlarz robi sobie z nich zatyczki do uszu."
 ],
 "399": [
  "Wdowiec wcisnął świecę w miękki wosk poprzedniej. Knot jest jeszcze biały.",
  "Na świecy odciśnięto koronkę. Taki sam wzór biegnie wzdłuż wstęgi na wieńcu.",
  "Wdowiec osłonił świecę połą płaszcza. Jeszcze chwilę temu słyszał stąd każdy dźwięk lutni."
 ],
 "400": [
  "W ziemię wetknięto łodyżkę z jednym pąkiem. Ktoś wraca tu codziennie z wodą.",
  "Między korzeniami rośnie maleńka paproć. Nikt jej tu nie sadził, a radzi sobie najlepiej.",
  "Z dolnego liścia spływa kropla. Przed chwilą ogrodnik podlewał donicę wodą z sąsiedniego źródła."
 ],
 "401": [
  "Na dnie zostało jeszcze trochę kompotu. Zawędrował tam również pionek z szachownicy Hilarego.",
  "Na dzbanie namalowano lilię taką jak na chorągwiach u bramy. Karczmarka liczy, że dzięki temu naczynia wrócą z przystani.",
  "W dzbanie stygnie napar z lipy. Muzycy płuczą nim gardła po każdym występie."
 ],
 "402": [
  "Każdej wiosny studenci liczą pąki. Podobno tyle osób zda ostatni egzamin.",
  "Krople z fontanny osiadają na płatkach. W każdej widać maleńki obraz odwróconej wieży.",
  "Na oparciu leży płatek róży. Ktoś wypróbował na nim zaklęcie złocenia i skończył w połowie."
 ],
 "403": [
  "Liście z dna koszyka pachną miętą. Tych na wierzchu lepiej nie wąchać przed podróżą.",
  "Z dna kosza wystają korzonki lubczyku. Zielarka dodaje je do rosołu i przypisuje im powodzenie całego małżeństwa.",
  "Między liśćmi tkwi gałązka jałowca. Na nabrzeżu okadza się nim pokoje po chorobie."
 ],
 "404": [
  "Woda jeszcze pachnie mydłem. Do dna przykleił się perłowy guzik.",
  "Na dnie widać dwie miedziane monety. Praczka skrupulatnie zapisuje, z której kieszeni co wypadło.",
  "Na powierzchni unosi się pasmo mydlin. Tuż przy brzegu pływają dwie nitki wyprute z bandaża."
 ],
 "405": [
  "Szachista żąda, żeby przy kolejnej partii wolno mu było siedzieć wyżej.",
  "Klepkę z dawną nazwą wina obrócono do środka. Dzieci i tak wiedzą, z czego zrobiono stołek.",
  "Pod obręcz wetknięto kilka zwiniętych kartek. Jeden ze studentów uczył się tu do późna."
 ],
 "406": [
  "Dolne listki pachną atramentem ściekającym z ogłoszeń po każdym deszczu.",
  "Ziemia w donicy jest wilgotna. Dozorca podlewa szałwię resztką wody po myciu tablicy.",
  "Na donicy ktoś starannie wypisał nazwę rośliny w czterech językach. Miejsca na piąty szuka już na spodzie."
 ],
 "407": [
  "Pod dzwonkiem wylegują się zwykle koty. Od pierwszego uderzenia plac należy do gołębi.",
  "W spiżu zastygło ostatnie słowo wykładu. Sądząc po oklaskach, było długo wyczekiwane.",
  "Młodsi uczniowie stają na palcach, żeby dosięgnąć sznura. Na samym końcu widać ślady atramentu."
 ],
 "408": [
  "Zimą do pierścienia przywiązuje się koniec liny. W śnieżycę można po niej dotrzeć aż do spichlerza.",
  "Na wysokości pierścienia w kamieniu tkwią źdźbła trzciny. W czasie powodzi cumowano tu łodzie ratunkowe.",
  "Pierścień owinięto skórą. Przy silnym wietrze potrafił stukać o filar przez całą noc."
 ],
 "409": [
  "Środkowa świeca pali się o wiele wolniej od pozostałych. Na lichtarzu ma wybitą gwarancję ważną do końca świata.",
  "Krople wosku z trzech świec spływają do wspólnej miseczki. Zimą zakrystian ulepi z nich czwartą.",
  "Knoty pachną oliwą z rozmarynem. Tak samo pachną rękawy mniszki, która dogląda ołtarza."
 ],
 "410": [
  "Ktoś szuka wspólnika do wywoływania duchów. Doświadczenie w uciekaniu mile widziane.",
  "„W rocznicę wielkiej wody zajęcia z pływania odbędą się na lądzie. Prowadzący zgubił okulary”.",
  "„Wykład mistrza Erazma o samozapłonie odwołany. Zainteresowanych prosimy o zachowanie spokoju”."
 ],
 "08": [
  "Na kamieniu pod korbą woda wyżłobiła płytki rowek. Ktoś starannie wyłożył go szkłem.",
  "W szczelinach cembrowiny tkwią miedziaki. Za najstarszy można było kupić obiad dla całej rodziny.",
  "Pnącze oplotło jeden ze słupków, lecz przy korbie troskliwie przycięto mu wszystkie wąsy."
 ]
};
function observation(s,v,a,spot){
 const person=root.ARData.places[v][1],m=+s.mission-1,card=interiors[v],who=spot!=null?spot>=3&&spot<card.spots.length-2:person;
 if(spot!=null){
  if(spot===card.spots.length-2)return card.detail[m];
  if(spot===card.spots.length-1)return card.near[m];
  if(spot<3)return card.traces[spot];
  return card.people[spot-3];
 }
 const actor=locals37[v];
 if(actor&&['spirit','pulse','memory'].includes(a)&&!story(s).steps.some(x=>x.t===v&&x.a==='spirit'))return '„'+actor[1]+'”';
 const pose=actor&&a==='eye'?actor[0]+' ':'';
 const special={
 '22':['Kredowy pył z piłek wystarczy do pobielenia całej trupy.','Kuglarz przechowuje rekwizyty w skrzyni z napisem „Śledzie”. Tylko napis przetrwał poprzedniego właściciela.','Przy trzecim uderzeniu dzwonu wszystkie piłki podskoczyły na bruku.'],
 '84':['W torbie pobrzękują fiolki. Każda ma nienaruszoną plombę.','Na pierwszej stronie karty oględzin lekarz dwukrotnie sprawdził rok urodzenia Iwa.','W fiolce drży pojedyncza kropla. Za każdym razem unosi się w tę samą stronę.'],
 '98':['Na okładce księgi nie ma pocztowego znaku.','W księdze dwie strony skleił drobny odprysk gliny.','W dziale opału pojawił się niezaplanowany zwrot.'],
 '116':['Na liczydle przesuwa się samotny paciorek.','Marta powtarza rachunek. Za każdym razem zatrzymuje palec w tym samym miejscu.','Marta liczy lampy, w których od świtu ubyło oliwy.'],
 '180':['Na szczycie drabiny nie ma nawet śladu piór.','Na szczeblach nie widać gliny.','W ręce latarnika kołysze się lampka. Knot wygląda jak nowy.']
 };
 if(a==='spirit'&&!who)return 'Czytanie myśli wymaga żywego świadka.';
 if(objects39[v])return objects39[v][m];
 if(spot==null&&special[v])return pose+special[v][m];
 if(card&&spot==null&&a==='eye'&&!story(s).steps.some(x=>x.t===v&&x.card==null&&ready(s,x)))return access(s,v)?'Przepustka jest ważna. Wnętrze można zbadać na karcie „'+card.name+'”.':'Drzwi są zamknięte. Gildia czeka na przepustkę.';
 if(spot==null&&story(s).steps.some(x=>x.t===v&&x.card==null)){
  const clue=story(s).steps.find(x=>x.t===v&&x.card==null&&ready(s,x));
  if(clue)return pose+'Ten ślad wymaga innego podejścia. '+clue.q;
  return pose+['Wciąż nie wiadomo, kto pokwitował odbiór nasiona.','Sam ten ślad nie wyjaśnia śmierci inspektora.','Dar Erazma nie zostawił tu wyraźnego śladu.'][m];
 }
 const i=(Number(v)+(spot??0))%3;

 if(pose)return pose.trim();
 const lines=who?[
 ['Ten człowiek nie dotykał szklanej łuski.','W ubraniu nie utkwił złoty pył.','Słaby ślad urywa się w tłumie.'],
 ['Czas biegnie tu zwyczajnie.','Na tkaninie nie ma drobin gliny z plomb.','Nie widać śladu srebrnych nici.'],
 ['W pobliżu nie drga żadna pieczęć.','Ciepło dłoni jest zupełnie zwyczajne.','Słychać tylko przyspieszony oddech.']
 ]:[
 ['Na powierzchni nie ma śladu mosiężnego narożnika.','Został tylko zwyczajny kurz.','Nie widać złotego pyłu.'],
 ['Nie ma tu śladów działania zaklęcia konserwującego.','Tego miejsca nie łączy z wagą żadna srebrna nić.','Nie widać okruszków glinianej plomby.'],
 ['To miejsce nie przyjęło niczyjego ognia.','Nie widać tu śladów nadtopionego szkła.','Do tej części miasta dociera ledwie słyszalny pogłos.']
 ];
 return lines[m][i]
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
  if(s.evidence.length!==st.steps.length||arr.some(v=>!root.ARData.places[v]))return fail('Do raportu potrzeba kompletu dowodów i czterech odpowiedzi.');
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
 if((powers[a]||a==='use')&&!root.ARData.places[v])return fail('W kręgu nie widać celu.','Brak takiego celu');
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
  const key=[inside?'W37':'M37',s.mission,v,a,e.spot,card&&access(s,v)].join('/');
  const title=inside?card.name+' · '+card.spots[e.spot][2]:place[0];
  const text=candidates.length&&!objects39[v]?'Ślad jest niepełny. W Notatniku zostały jeszcze otwarte pytania.':observation(s,v,a,e.spot);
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
root.Case={observation,interiors,access,unlocked,chapter,deck,powers,summary,title,sealReady,initial,skills,roles,can,owner,tracks,apply,story,power,available,fields,hint};
if(typeof module!=='undefined')module.exports=root.Case;
})(globalThis);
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
const locals37={
 "12": [
  "Wróżka przysłania kulę dłońmi. W ostrym słońcu zamiast wróżby widzi własne odbicie.",
  "Przeniosę stolik w cień, zanim przyjdzie następny klient."
 ],
 "14": [
  "Celniczka przeszukuje worek, który tragarz trzyma przed sobą. Na plecach mężczyzny wciąż spoczywa ciężka skrzynia.",
  "Została mi jeszcze skrzynia. Niech ją najpierw postawi, bo ledwo stoi."
 ],
 "15": [
  "Tragarz rozchyla brzegi worka, żeby celniczka mogła zajrzeć do środka. Skrzynia na plecach zsuwa mu się na kark.",
  "Oby strażniczka zdążyła mnie złapać!"
 ],
 "21": [
  "Pisarka poprawia datę na ślubnym zaproszeniu. Pergamin jest w tym miejscu tak cienki, że prześwituje.",
  "Jeśli jeszcze raz przełożą ślub, będę musiała przepisać cały zwój."
 ],
 "22": [
  "Kuglarz próbuje utrzymać równowagę na jednej nodze. Z trzech podrzuconych piłek dwie spadają daleko od jego dłoni.",
  "Coś mnie pchnęło! Zaraz się przewrócę."
 ],
 "27": [
  "Hilary wstał od szachownicy. Jedną dłoń opiera na biodrze, drugą wyciąga w stronę siedzącego mężczyzny.",
  "Nie odchodziłem stąd ani na chwilę. Jak mogłem przegapić kuriera?"
 ],
 "29": [
  "Radna wskazuje na wagę wekslarza. Twierdzi, że przyjął od niej pełnowartościową monetę, a teraz chce dopłaty.",
  "Sama wczoraj odebrałam tę monetę z miejskiej kasy."
 ],
 "33": [
  "Archiwistka zsuwa okulary na czubek nosa. Oprawę nowej księgi chwyta ostrożnie za rogi.",
  "Na ostatnim egzemplarzu do dziś widać mój kciuk. Ciekawe, czy ten już wysechł."
 ],
 "35": [
  "Drukarz w poplamionym fartuchu podaje archiwistce księgę. Świeża farba na okładce wciąż połyskuje.",
  "Jeszcze mokra. Oby tytuł się nie rozmazał."
 ],
 "37": [
  "Zegarmistrz obraca w palcach kółko zębate. Podsuwa złotniczce pod lupę jeden z ząbków.",
  "Słyszę ten zgrzyt przy każdym obrocie. Gdzieś musi być pęknięcie."
 ],
 "39": [
  "Złotniczka pochyla się nad dłonią zegarmistrza. Przesuwa lupę od ząbka do ząbka.",
  "Tuż przy nasadzie ząbka pękł lut. Teraz już wiem, dlaczego mechanizm zacina się przy każdym obrocie."
 ],
 "44": [
  "Mężczyzna z łatą na plecach pochyla się nad koszem przy fontannie. Przekłada bułki po kolei i zagląda pod każdą z nich.",
  "Przeszukałem cały kosz. Gdzie się podziało to, co błysnęło między bułkami?"
 ],
 "46": [
  "Strażniczka złapała tragarza za ramię. Mężczyzna chwieje się pod ciężarem skrzyni.",
  "Jak mu zaraz nie pomogę, przewróci się prosto na celniczkę."
 ],
 "50": [
  "Erazm unosi obie ręce. Pomiędzy jego palcami nie pojawia się nawet iskra. Dziewczyna z miotłą cofa się o krok.",
  "Nie czuję ciepła nawet w koniuszkach palców."
 ],
 "52": [
  "Rektorka podnosi palec. Skryba zna ten gest i szuka miejsca na kolejny punkt zarządzenia.",
  "Trzeba jeszcze dopisać godziny wykładów. Wczoraj do jednej sali przyszły dwie grupy."
 ],
 "57": [
  "Postać w kapturze przystanęła obok szermierzy. Głowę ma zwróconą ku Erazmowi, obie dłonie zaciska na lasce.",
  "Jak mu o tym powiedzieć? Powinnam była pójść do niego od razu."
 ],
 "59": [
  "Profesor w spiczastym kapeluszu rozmawia z mężczyzną palącym fajkę. Przy każdym podmuchu dym zasłania mu twarz.",
  "Przejdę na drugą stronę, bo za chwilę rozkaszlę się w połowie zdania."
 ],
 "66": [
  "Strażnik w hełmie ugina kolana i paruje cięcie szermierza.",
  "Widzę po jego ramieniu, z której strony chce uderzyć."
 ],
 "68": [
  "Ogrodnik niesie donicę na wysokości piersi. Woda przelewa się przez brzeg wprost na przechodzącą obok laborantkę.",
  "Już jej zmoczyłem fartuch. Byle tylko nie upuścić tej donicy."
 ],
 "70": [
  "Dzwonniczka unosi mały dzwonek przy uchu flecisty. Muzyk raz po raz powtarza tę samą nutę.",
  "Jeszcze słyszę dwa różne dźwięki. Flet brzmi odrobinę wyżej."
 ],
 "72": [
  "Badacz przyłożył oko do lunety. Przesuwa ją powoli po niebie, co chwilę wracając do tego samego punktu.",
  "Na rysunku było widać cztery księżyce. Przez lunetę widzę dopiero trzy."
 ],
 "73": [
  "Mentorka przytrzymuje brzeg zwoju. Wskazuje uczniowi dwie pominięte litery w tytule pracy.",
  "Znowu się spieszył. Nawet tytułu nie przeczytał przed oddaniem."
 ],
 "75": [
  "Alchemiczka podnosi kolbę do światła. Pokazuje szklarce kilka ostatnich kropli na dnie.",
  "Przydałaby mi się fiolka z wąskim dzióbkiem. Wtedy odmierzyłabym dokładnie jedną kroplę."
 ],
 "84": [
  "Medyk w masce z długim dziobem trzyma fiolkę tuż przy oku. Powoli przechyla ją raz w jedną, raz w drugą stronę.",
  "Kropla drży nawet wtedy, kiedy trzymam fiolkę nieruchomo."
 ],
 "88": [
  "Kobieta odwraca twarz i osłania policzek. Końce skrzydeł sokoła muskają jej włosy.",
  "Czy on już wylądował? Boję się otworzyć oczy."
 ],
 "90": [
  "Kupiec wypatruje kogoś po drugiej stronie mostu. Za jego plecami chłopak w czapce sięga po sakiewkę przy pasie.",
  "Obiecał, że zaczeka na mnie na moście. Może stoi na drugim brzegu?"
 ],
 "93": [
  "Bibliotekarz przyciska do piersi stos ksiąg. Żeby dostrzec krawężnik, musi wychylić głowę zza okładek.",
  "Wiem, że gdzieś tu jest stopień. Ostatnim razem też go nie widziałem."
 ],
 "98": [
  "Mężczyzna w berecie przytrzymuje kciukiem kartkę w księdze. Czyta siostrze na głos spis dostaw do portu.",
  "Wczoraj miały przypłynąć cztery skrzynie. Dlaczego Marta tak długo sprawdza ten jeden wpis?"
 ],
 "100": [
  "Ślusarka klęczy przy kłódce. Wsuwa do zamka drucik, żeby wyciągnąć ułamany koniec klucza.",
  "Już prawie go mam. Byle tylko klucznik nie poruszył kłódką."
 ],
 "102": [
  "Mężczyzna w pelerynie stoi tyłem do Magazynu i patrzy w stronę rzeki. Za plecami trzyma złożoną kartkę.",
  "Rachunek za postój mam przy sobie. Gdzie się podział kwit za przewóz?"
 ],
 "104": [
  "Rybaczka podpiera się pod bok i zachwala poranny połów. Ryba, którą trzyma za ogon, sięga jej aż do kolan.",
  "Za taką sztukę mogę śmiało wołać dwa srebrniki."
 ],
 "105": [
  "Przewoźnik wspiera się na wiośle i pokazuje kapitanowi, którędy dojść do przystani.",
  "Chyba mu zaznaczę drogę na mapie. Już drugi raz o nią pyta."
 ],
 "111": [
  "Kobieta w welonie przystaje przy młynie. Spogląda w stronę ławki nad kanałem.",
  "Z tego miejsca widać pomost. Ile to razy czekałam tu na męża…"
 ],
 "114": [
  "Celnik podnosi wagę do oczu. Dno dzbana, który przyniósł garncarz, jest szersze od obu szalek razem wziętych.",
  "Ten dzban trzeba będzie zważyć na placu przed Domem Miar."
 ],
 "116": [
  "Kobieta z liczydłem wpatruje się w otwartą księgę brata. Jej palec spoczywa na ostatnim paciorku.",
  "Cztery skrzynie w wykazie i cztery w magazynie. Liczba się zgadza, a jednak coś tu jest nie w porządku."
 ],
 "120": [
  "Klucznik ujmuje ciężką kłódkę w obie dłonie, żeby ślusarce łatwiej było wsunąć drut do zamka.",
  "Muszę wytrzymać jeszcze chwilę. Od tego ciężaru aż mi drżą ręce."
 ],
 "123": [
  "Bednarz klęczy przy beczce i dobija obręcz. Po każdym uderzeniu sprawdza, czy spomiędzy klepek nadal sączy się woda.",
  "Jeszcze raz uderzę z tej strony. Już prawie nie cieknie."
 ],
 "125": [
  "Zielarka odrywa od gałązki jeden listek i podaje go wędrowcowi. On już podnosi dłoń do ust.",
  "Muszę mu powiedzieć, że to na odciski, zanim go zje."
 ],
 "127": [
  "Szlifierz odrywa rękę od tarczy. Unosi lupę i zerka w stronę kłódki, przy której pracuje ślusarka.",
  "Pożyczę jej lupę. Łatwiej będzie wyciągnąć ten kawałek klucza."
 ],
 "130": [
  "Młynarz próbuje zasłonić rozdarcie w worku. Między jego palcami sypią się białe kryształki.",
  "To sól! Gdzie w takim razie zanieśli moje zboże?"
 ],
 "132": [
  "Szkutnik stawia wiosło sztorcem. Za jego plecami ludzie ciągnący sieć cofają się wprost na łódź.",
  "Muszę ich ostrzec, zanim któryś wpadnie do wody."
 ],
 "138": [
  "Ochroniarz robi wypad z mieczem. Ostrze grzęźnie między zębami trójzębu.",
  "Jeśli przekręci drzewce, wytrąci mi miecz z ręki."
 ],
 "146": [
  "Elza wyciąga różdżkę ponad ramieniem wieszczki i kieruje ją ku kryształowej kuli.",
  "Rozjaśnię wnętrze kuli. Może wtedy obie zobaczymy wróżbę."
 ],
 "148": [
  "Lustrzarka obraca w dłoni małe zwierciadło. W tafli odbija się brzeg sadzawki.",
  "Jeszcze trochę w lewo i zobaczę wszystkie cztery lilie."
 ],
 "150": [
  "Strażnik kuca za kamiennym słupkiem i ostrożnie wychyla głowę. Po drugiej stronie słupka wystaje czubek miecza.",
  "Muszę cofnąć ostrze, bo zaraz mnie zauważą."
 ],
 "153": [
  "Zielarka klęczy przy kępce ziół. Do koszyka odkłada tylko najmłodsze listki z samych czubków.",
  "Jeszcze dwie gałązki. Mam nadzieję, że zdążę, zanim zacznie podlewać."
 ],
 "157": [
  "Mniszka idzie tuż za lutnistą. Dłonią osłania od wiatru płomyk świecy.",
  "Do bramy już blisko. Dalej pójdę pod murem, tam mniej wieje."
 ],
 "162": [
  "Kamieniarz przykłada dłuto do kamiennego bloku. Przed każdym uderzeniem zerka na grabarza, który pozuje obok posągu.",
  "Jeśli jeszcze wyżej zadrze brodę, nie zobaczę jego twarzy."
 ],
 "164": [
  "Rzeźbiarka przymyka jedno oko i porównuje profil grabarza z zarysem twarzy w kamieniu. Wyciągniętą ręką pokazuje kamieniarzowi, co poprawić.",
  "Jeszcze odrobinę trzeba skrócić nos. Reszta już się zgadza."
 ],
 "168": [
  "Kondukt ruszył w stronę klasztoru, a wdowiec wciąż stoi obok grobu. Wtula twarz w futrzany kołnierz płaszcza.",
  "Jeszcze wczoraj śpiewała przy śniadaniu. Dlaczego nie mogę sobie przypomnieć melodii?"
 ],
 "171": [
  "Pszczelarz unosi jeden koniec ramki. Przez siatkę kapelusza wypatruje na plastrze pszczelej matki.",
  "Przed chwilą ją widziałem. Gdzie się podziała?"
 ],
 "173": [
  "Pielęgniarka przyklęka przed uzdrowicielką. Podtrzymuje jej dłoń i owija nadgarstek płótnem.",
  "Palce jej bledną. Muszę poluzować bandaż."
 ],
 "175": [
  "Teo siedzi na stołku przed Lecznicą. Pochyla się nad kwiatami, które podsuwa mu kobieta.",
  "Chciałbym wziąć bukiet, ale tak mnie piecze ręka."
 ],
 "178": [
  "Kapłanka z laską zwieńczoną słońcem prowadzi kondukt. Zwalnia kroku, gdy dostrzega, że wdowiec został przy grobie.",
  "Zaczekamy na niego przy zakręcie. Niech jeszcze pobędzie z nią sam."
 ],
 "180": [
  "Latarnik stoi na drabinie przy bocznej ścianie Świątyni. W prawej ręce trzyma lampę, lewą szuka oparcia.",
  "Jeszcze jeden szczebel. Byle nie patrzeć w dół."
 ],
 "184": [
  "Szaman cofa się przed różdżką Elzy. Osłania dłonią poroże i omal nie wpada na stolik wieszczki.",
  "Tu jest za ciasno. Jeszcze przewrócę stolik."
 ],
 "189": [
  "Wieszczka pochyla się nad stolikiem. Osłania kulę, gdy Elza wyciąga różdżkę.",
  "Jeśli za mocno rozgrzeje kryształ, pęknie mi w dłoniach."
 ],
 "201": [
  "Piekarz podaje zakonnicy ciepły bochenek. Przekłada go z dłoni na dłoń, żeby nie poparzyć palców.",
  "Następnym razem poczekam, aż chleb ostygnie."
 ],
 "202": [
  "Uczeń zamiata bruk na skraju rynku. Z każdym ruchem miotły spod witek wyskakują drobne białe okruchy.",
  "Na każdym kamieniu zostaje biała smuga. Tego chyba nie da się zamieść."
 ],
 "203": [
  "Skrzypek gra coraz szybciej. Zerka na tancerkę, żeby sprawdzić, czy nadąża za melodią.",
  "Już mnie boli ręka, a ona się jeszcze śmieje."
 ],
 "204": [
  "Pieśniarz odchyla głowę i rozkłada ramiona. Za jego plecami marionetka naśladuje każdy jego ruch.",
  "Przecież to najsmutniejsza zwrotka. Z czego oni się śmieją?"
 ],
 "205": [
  "Krawiec owija miarkę wokół pasa rymarza. Czeka, aż klient wypuści powietrze.",
  "Dodam dwa palce w pasie. Inaczej po obiedzie nie dopnie kaftana."
 ],
 "206": [
  "Kwiaciarka przypina kwiat do sukni karczmarki. Ostrze szpilki przechodzi tuż obok palców trzymających kufel.",
  "Gdyby na chwilę odstawiła kufel, mogłabym spokojnie zapiąć szpilkę."
 ],
 "207": [
  "Herold nadyma policzki. Koniec trąbki z małą chorągiewką znajduje się tuż obok głowy kuglarza.",
  "Już się kłaniają? Pora dać sygnał!"
 ],
 "208": [
  "Tancerka unosi spódnicę i obraca się na palcach. Z każdym obrotem jest o krok bliżej skrzypka.",
  "Znowu przyspiesza. Ciekawe, które z nas pierwsze opadnie z sił."
 ],
 "209": [
  "Karczmarka nachyla się ku kwiaciarce. W przechylonym kuflu piana sięga już samego brzegu.",
  "Jeszcze chwila i wyleję sobie piwo na buty."
 ],
 "210": [
  "Hodowca z rozłożonymi ramionami próbuje osaczyć kurę. Ptak wymyka mu się spod ręki i biegnie pod parasol.",
  "Co rano łapię tę samą kurę. W końcu znajdę tę dziurę w płocie."
 ],
 "211": [
  "Szachista pochyla się nad kwitem, który przed chwilą odwiązał od nóżki gołębia pocztowego.",
  "Siedzę tu z Hilarym od rana. Gdyby kurier podszedł do stolika, widziałbym go."
 ],
 "212": [
  "Parasolarz opuszcza otwarty parasol aż do ziemi. Spod płótna wystaje łebek kury.",
  "Ostrożnie, jeszcze przytnę jej ogon."
 ],
 "213": [
  "Chłopiec trzyma obręcz przy nodze. Stoi obok lalkarza, twarzą do miejsca, w którym występuje kuglarz.",
  "Z tego miejsca widzę i lalki, i wszystkie sztuczki kuglarza."
 ],
 "214": [
  "Dziewczyna przytrzymuje zwój oburącz. Śledzi wzrokiem każdą cyfrę, którą pisarka dopisuje do zaproszenia.",
  "Tym razem ślub musi się odbyć w terminie. Goście już wyruszyli w drogę."
 ],
 "215": [
  "Lalkarz porusza palcami, a pajac rozkłada ramiona tak samo jak pieśniarz.",
  "Przy ostatnim słowie chwyci się za serce. Muszę nadążyć."
 ],
 "216": [
  "Zakonnica odchyla serwetę w koszu. Układa pierwszy bochenek tak, by obok niego zmieścił się drugi.",
  "Wystarczy dla wszystkich. Siostra kucharka dostanie obie piętki."
 ],
 "217": [
  "Na jednej szalce wagi leży moneta radnej, na drugiej odważnik. Wekslarz pokazuje, że szalka z monetą jest wyżej.",
  "Brakuje odrobiny srebra. Może ktoś spiłował brzeg monety?"
 ],
 "218": [
  "Rymarz wciąga brzuch i podpiera się pod boki. Miarka krawca zwisa luźno przy jego pasie.",
  "Długo tak nie wytrzymam. Co on jeszcze mierzy?"
 ],
 "219": [
  "Sędzia stuka młotkiem przy otwartym kodeksie. Radna i wekslarz mówią jednocześnie, każde coraz głośniej.",
  "Który to już raz proszę, żeby mówili po kolei?"
 ],
 "220": [
  "Skryba oparł kartkę na kolanie. Pod koniec strony stawia już tak drobne litery, że ledwie można je odczytać.",
  "Zmieści się jeszcze jeden wiersz. Oby to było ostatnie zarządzenie rektorki."
 ],
 "221": [
  "Iluzjonista unosi królika nad kapeluszem. Ostrożnie odsuwa palce od długich siekaczy.",
  "Znam to spojrzenie. Lepiej dam mu marchewkę od razu."
 ],
 "222": [
  "Dziewczyna przystanęła z miotłą w dłoniach. Drobiny spod jej miotły połyskują tak samo jak opuszki palców Erazma.",
  "Skąd to wszystko? Przed chwilą zamieciony bruk był zupełnie czysty."
 ],
 "223": [
  "Laborantka odskakuje przed strumieniem wody z donicy. Na szkłach okularów ma już kilkanaście kropel.",
  "Teraz już nic nie widzę. Gdzie ja mam chusteczkę?"
 ],
 "224": [
  "Astronom wspiera się na lasce. Na drugiej dłoni trzyma model nieba i kciukiem przesuwa jedną z planet.",
  "Jeśli obliczenia są poprawne, za miesiąc zobaczymy zaćmienie."
 ],
 "225": [
  "Rycerz robi wypad z mieczem. Klinga zsuwa się wzdłuż broni przeciwnika, coraz bliżej jego palców.",
  "Gdy odsłoni lewe ramię, będę miał szansę."
 ],
 "226": [
  "Flecista przymyka oczy i powoli odsłania jeden z otworów fletu. Próbuje zestroić się z dzwonkiem.",
  "Już prawie brzmią tak samo. Muszę tylko trochę lżej dmuchać."
 ],
 "227": [
  "Łucznik klęczy przy pękniętym łuku. Wodzi palcem wzdłuż szczeliny, aż trafia na maleńki sęk.",
  "Drzazga weszła mi pod paznokieć. Drewno pękło aż do uchwytu."
 ],
 "228": [
  "Krasnolud zadziera głowę, żeby zajrzeć pod łapy królika. Rozpoznaje wstążkę wokół ronda kapelusza.",
  "Pożyczyłem mu kapelusz na jedną sztuczkę. Oby królik nie dobrał się do podszewki."
 ],
 "229": [
  "Szklarka unosi wazon obiema rękami i przygląda się szyjce kolby, którą pokazuje jej alchemiczka.",
  "Jeśli rozgrzeję szkło przy samej krawędzi, bez trudu wyciągnę wąski dzióbek."
 ],
 "230": [
  "Uczeń rozwija przed mentorką zwój. Na razie widać tylko tytuł pracy i nazwisko autora.",
  "Dwie litery w pierwszym słowie! A przecież trzy razy sprawdzałem obliczenia."
 ],
 "231": [
  "Łuczniczka przykuca przy drugim końcu złamanego łuku. Na szczęk mieczy odruchowo chowa głowę między ramionami.",
  "Jeszcze jeden taki wypad i nas potrącą. Lepiej przenieść się pod mur."
 ],
 "232": [
  "Sokolniczka podsuwa rękawicę pod wyciągnięte szpony ptaka. Tuż przed lądowaniem lekko ugina łokieć.",
  "Już cię mam, mała. Teraz spokojnie złóż skrzydła."
 ],
 "233": [
  "Filozof liczy planety na modelu astronoma. Zatrzymuje się i wskazuje na puste miejsce między dwiema kulkami.",
  "Zabrakło jednej planety. Tej, na której stoimy."
 ],
 "234": [
  "Goniec przysiadł za plecami kupca na moście. Paznokciem rozluźnia węzeł przy jego sakiewce.",
  "Jeszcze jeden supeł. Oby się teraz nie odwrócił."
 ],
 "235": [
  "Palacz wypuszcza kółko dymu. Widząc minę profesora, pośpiesznie cofa fajkę.",
  "Ależ wieje! Lepiej stanę po drugiej stronie."
 ],
 "236": [
  "Rybak zapiera się piętami o bruk. Nawija na przedramię tyle sieci, ile zdoła wyciągnąć za jednym razem.",
  "Za ciężka jak na samą rybę. Chyba zahaczyliśmy o coś na dnie."
 ],
 "237": [
  "Kobieta wylewa wodę z wiadra. Cienka strużka płynie między kamieniami wprost pod buty kapitana.",
  "Trzeci raz go proszę, żeby się odsunął. Tak się zaczytał w tej mapie, że nic nie słyszy."
 ],
 "238": [
  "Marynarz opiera się na kuli. Wskazuje wrota śluzy, a potem unosi jeden palec, żeby praczka go dobrze zrozumiała.",
  "Przy tym huku wody Róża chyba mnie nie słyszy."
 ],
 "239": [
  "Kapitan trzyma rozpostartą mapę tuż przed nosem. U jego stóp zbiera się woda z wiadra.",
  "No tak, trzymam mapę do góry nogami. Przystań jest po drugiej stronie."
 ],
 "240": [
  "Karczmarka przytrzymuje beczkę za brzeg. Młotek bednarza uderza tuż obok jej palców.",
  "Może lepiej, jeśli przytrzymam z drugiej strony."
 ],
 "241": [
  "Powroźniczka pomaga rybakowi wyciągnąć sieć. Oboje przechylają się mocno do tyłu.",
  "Jeszcze trochę i będziemy mieli całą sieć na brzegu."
 ],
 "242": [
  "Garncarz ostrożnie podsuwa celnikowi zdobiony dzban. Na widok maleńkiej wagi zatrzymuje się w pół kroku.",
  "Malowałem te kwiaty przez dwa tygodnie. Nie postawię dzbana na takiej szalce."
 ],
 "243": [
  "Róża pochyla się nad balią. Przez mokre płótno koszuli wyczuwa w kieszeni złożoną kartkę.",
  "Dobrze, że zajrzałam do kieszeni, zanim zabrałam się do szorowania."
 ],
 "244": [
  "Żaglomistrzyni pochyla się nad rozdarciem w sieci. Ledwie przewlekła nić przez pierwsze oczko, a rybak już ciągnie za drugi koniec.",
  "Gdyby chociaż na chwilę przestali ciągnąć, zdążyłabym zawiązać supeł."
 ],
 "245": [
  "Żniwiarz w słomkowym kapeluszu unosi swój koniec worka. Szew pęka coraz dalej.",
  "Im wyżej podnoszę worek, tym więcej się z niego sypie."
 ],
 "246": [
  "Kuszniczka rozgląda się na boki. Trzyma broń w poprzek piersi, żeby o nikogo nie zawadzić.",
  "Od bramy miałam iść prosto do Spichlerza. Którędy tam najbliżej?"
 ],
 "247": [
  "Handlarz solą nabiera szczyptę białych kryształków spod nóg młynarza. Rozciera je w palcach.",
  "To mój towar! Młynarz dostał worek, który miał trafić do gospody."
 ],
 "248": [
  "Wędrowiec wspiera się na kiju. Wolną rękę wyciąga po listek, który podaje mu zielarka.",
  "Mam go żuć czy przyłożyć do pięty? Trzeba było zapytać."
 ],
 "249": [
  "Harpunnik chwyta ostrze miecza w rozwidlenie trójzębu. Obraca drzewce w obu dłoniach.",
  "Jeszcze ćwierć obrotu i wypuści rękojeść."
 ],
 "250": [
  "Muzykant chowa się za bębnem. Wychyla głowę tylko na tyle, żeby widzieć walczących.",
  "Jak któryś przebije skórę, nie zagram dziś wieczorem."
 ],
 "251": [
  "Bosman wyciągniętą ręką wskazuje rybakom wolny kawałek nabrzeża.",
  "Muszę ich odprowadzić dalej od łodzi, zanim któryś się potknie."
 ],
 "252": [
  "Dziewczyna z konewką podlewa zioła tuż przy koszyku. Strumień wody o włos mija rękaw zielarki.",
  "Zaczekam, aż skończy zbierać. Wczoraj oblałam jej oba rękawy."
 ],
 "253": [
  "Uzdrowicielka podaje pielęgniarce bolący nadgarstek. Drugą ręką kurczowo ściska krawędź krzesła.",
  "Teraz już wiem, jak bardzo uciska taki opatrunek."
 ],
 "254": [
  "Koźlarz przyciąga kozę bliżej siebie. Zwierzę wyciąga szyję i obwąchuje psią obrożę.",
  "Lepiej ją odciągnę. Wczoraj przegryzła mi pasek od sandała."
 ],
 "255": [
  "Bartniczka trzyma drugi koniec ramki. Wśród pszczół na plastrze dostrzega tę z długim odwłokiem.",
  "Znalazłam matkę! Siedzi tuż przy jego kciuku."
 ],
 "256": [
  "Lutnista pochyla głowę nad strunami. Idzie za kapłanką i cicho gra tę samą melodię od początku.",
  "Zawsze śpiewała ze mną ostatnią zwrotkę. Dziś zagram ją dla niej sam."
 ],
 "257": [
  "Pomocnik biegnie z naręczem złożonego płótna. Z wierzchu zsuwa mu się jeden kawałek.",
  "Ledwo widzę drogę. Mogłem to zanieść na dwa razy."
 ],
 "258": [
  "Mnich kołysze kadzielnicą w rytm kroków. Wiatr niesie dym prosto w stronę mniszki ze świecą.",
  "Przejdę na drugą stronę, bo zaraz jej nadymię w oczy."
 ],
 "259": [
  "Grabarz pozuje z łopatą u boku. Stoi z wypiętą piersią i wysoko zadartą brodą.",
  "Kopanie grobu mniej mnie męczy niż taki kwadrans bez ruchu."
 ],
 "260": [
  "Kobieta pochyla się nad chłopcem na stołku. Podsuwa mu kwiaty, żeby mógł je powąchać bez podnoszenia ręki.",
  "Zostawię mu jeden kwiatek. Resztę zaniosę jego siostrze."
 ],
 "261": [
  "Mężczyzna nawija smycz na dłoń. Pies ostrożnie przysuwa nos do pyska kozy.",
  "Pierwszy raz widzę, żeby tak długo wytrzymał bez szczekania."
 ],
 "501": [
  "Dziewczyna biegnie przez rynek ze zwojem w uniesionej ręce. Na końcu wstążki podskakuje pieczęć cechu tkaczy.",
  "Zdałam! Chcę sama powiedzieć mamie, zanim ktoś mnie ubiegnie."
 ],
 "502": [
  "Klient ściska w dłoni miedziaka. Choć już wybrał jabłko, wciąż stoi przy straganie i zerka na sadowniczkę.",
  "Znam już jej imię. Jak tu zapytać, czy ma ochotę na spacer?"
 ],
 "503": [
  "Sadowniczka podaje klientowi jabłko ponad pełnym koszem. Zanim je puści, obraca owoc rumieńcem do góry.",
  "Codziennie odkładam mu najładniejsze. Ciekawe, czy zauważa."
 ],
 "504": [
  "Staruszek siedzi na bruku ze skrzyżowanymi nogami. Potrząsa kośćmi nad rozłożoną chustą.",
  "Wnuczka od tygodnia wygrywa ze mną w kości. Przećwiczę jeszcze jeden rzut, zanim wróci ze szkoły."
 ],
 "505": [
  "Bosonogi chłopiec zapiera się piętami o bruk. Na drugim końcu napiętego postronka koza dobiera się do kosza z bułkami.",
  "Trzymam ją z całej siły, a ona mi zjada śniadanie!"
 ],
 "506": [
  "Dziewczyna jedną ręką przytrzymuje dzban na głowie. Drugą wyciąga w bok, żeby utrzymać równowagę.",
  "Założyłam się z siostrą, że doniosę pełen dzban bez rozlania ani kropli."
 ],
 "507": [
  "Krawcowa dopadła złodziejaszka i złapała go za kaptur. Chłopak stracił równowagę, a z dłoni wypadła mu sakiewka.",
  "To moja sakiewka. Zaraz sprawdzę, czy niczego nie brakuje."
 ],
 "508": [
  "Kieszonkowiec upada na bruk. Przed nim rozsypują się monety ze skradzionej sakiewki.",
  "Już byłem przy bramie! Jak ona mnie dogoniła?"
 ],
 "509": [
  "Czarodziejka klęczy przy kredowym kręgu. Między sierpem księżyca a najbliższą gwiazdą dorysowuje ostatnią kreskę.",
  "Najpierw muszę domknąć krąg. Dopiero wtedy gwiazdy zabłysną."
 ],
 "510": [
  "Uczony umyka przed smokiem wielkości kociaka. Spod pachy wypada mu otwarta książka.",
  "Przeczytałem ledwie pół zaklęcia. Dobrze, że smok też jest taki mały."
 ],
 "511": [
  "Młody astronom wskazuje drobny druk pod ryciną słońca. Jego koleżanka już unosi ręce nad księgą.",
  "Opuściła cały wiersz! Jeśli nie przerwie zaklęcia, zaraz zamarznie nam kałamarz."
 ],
 "512": [
  "Adeptka rozpościera dłonie nad księgą. Na brzegach kart pojawiają się pierwsze igiełki szronu.",
  "Miałam ogrzać atrament. Dlaczego marzną mi palce?"
 ],
 "513": [
  "Botaniczka przykuca przy roślinie na stołku. Do świeżego liścia przykłada zasuszony okaz z zielnika.",
  "Taki sam kształt i te same żyłki. A ja po tę roślinę wędrowałam przez dwie przełęcze!"
 ],
 "514": [
  "Zakonnik niesie na ramieniu ogromną mapę księstwa. Rulon wystaje po obu stronach na długość ramienia.",
  "Muszę obrócić mapę pionowo, inaczej nie przejdę przez drzwi."
 ],
 "515": [
  "Kusznik klęczy za stojakiem i opiera policzek o łoże kuszy. Czeka, aż tarcza przestanie się chwiać.",
  "Nie strzelę, dopóki chłopak nie odejdzie od tarczy."
 ],
 "516": [
  "Pomocnik wyciąga przed siebie kij z małą tarczą. Usiłuje utrzymać ją nieruchomo.",
  "Kij jest za krótki. Lepiej go wbić w ziemię i zejść z drogi."
 ],
 "517": [
  "Tragarz podbija ramieniem ciężki worek. Za nim na bruku ciągnie się wąski ślad mąki.",
  "Czuję, jak mąka sypie mi się za kołnierz. Znowu puścił szew."
 ],
 "518": [
  "Doker w chuście napiera na beczkę obiema rękami. Z przodu drugi doker ciągnie za linę.",
  "Jeszcze ta beczka i siadamy do gry. Kto przegra w kości, stawia kolację."
 ],
 "519": [
  "Doker pochyla się do przodu, napinając linę opasaną wokół beczki. Zerka na kolegę, który pcha ją z drugiej strony.",
  "Już słyszę, jak mu w kieszeni grzechoczą kości do gry."
 ],
 "520": [
  "Rybak ceruje sieć. Tuż obok mewa przymierza się do porwania ostatniej ryby.",
  "Ledwie się odwrócę, a ona znowu podchodzi."
 ],
 "521": [
  "Handlarka poprawia nosidło na ramionach. Cięższy z koszy uderza ją w kolano.",
  "Przełożę jednego okonia do drugiego kosza, bo tak do targu nie dojdę."
 ],
 "522": [
  "Doker w chuście sięga po trzy kości, które właśnie zatrzymały się na wieku skrzyni.",
  "Przegrałem. Na dwie miski zupy powinno mi wystarczyć."
 ],
 "523": [
  "Gracz w czapce podpiera brodę i jeszcze raz przelicza oczka. Na twarzy rozlewa mu się uśmiech.",
  "Pierwszy raz wygrałem z nim kolację. Chyba zamówię też piwo."
 ],
 "524": [
  "Cieśla ciągnie wózek z pękiem desek przewiązanych grubą liną. Jedno koło chwieje się na osi.",
  "Najpierw muszę dokręcić koło, inaczej nie dojadę z tym drewnem do warsztatu."
 ],
 "525": [
  "Ogrodnik klęczy przy krzaku róży. Wsuwa otwarte nożyce między dwa splątane pędy.",
  "Usunę tylko uschniętą gałązkę. Na drugiej jest już pąk."
 ],
 "526": [
  "Zakonnica śpieszy przez ogrody, trzymając oburącz tacę z gorącym plackiem.",
  "Jeśli pokroję go na dwanaście części, wystarczy dla wszystkich braci."
 ],
 "527": [
  "Dozorczyni zamierza się miotłą na człowieka, który właśnie wystawił głowę z dołu.",
  "Prosiłam, żeby kopał przy murze, a on mi zaraz zniszczy całą grządkę!"
 ],
 "528": [
  "Mężczyzna w kapturze wychyla się z wykopu. Na widok miotły przyciska do piersi skrzynkę z narzędziami.",
  "Jak mam naprawić rurę, skoro posadzili nad nią kwiaty?"
 ],
 "529": [
  "Podróżnik siedzi na ziemi z rozłożoną mapą. Spod dolnej krawędzi papieru wystają mu tylko kolana.",
  "Na mapie droga biegnie prosto do studni. Ten mur musieli postawić później."
 ],
 "530": [
  "Kobieta kołysze śpiącą córeczkę. Drepcze w miejscu, ostrożnie przenosząc ciężar z nogi na nogę.",
  "Nareszcie śpi. Teraz muszę takim krokiem dojść do domu."
 ],
 "531": [
  "Chłopak z ziołami prowadzi partnerkę w tańcu wokół młodego drzewka. Pochyla się ku niej, jakby chciał o coś zapytać.",
  "Jeszcze raz okrążymy drzewko i zapytam, czy mogę ją odprowadzić."
 ],
 "532": [
  "Dziewczyna odchyla się w tańcu. Wianek zsuwa jej się na ucho, ale ona patrzy tylko na partnera.",
  "Oby poprosił mnie do następnego tańca."
 ],
 "533": [
  "Na środku mostu tkaczka ciągnie za postronek. Obładowany osioł szeroko rozstawia przednie nogi i ani drgnie.",
  "Został mi tylko ogryzek. Może na to da się skusić?"
 ],
 "534": [
  "Poławiacz przytrzymuje wiosło pod pachą. Z małży leżących na dnie łódki wybiera jednego o prążkowanej muszli.",
  "Takiej muszli córka jeszcze nie ma. Pewnie postawi ją na oknie."
 ],
 "535": [
  "Urzędnik odczytuje na głos miejski edykt. Dolny brzeg zwoju kołysze mu się przy kolanach.",
  "Muszę nabrać tchu. Gdzie się kończy to zdanie?"
 ],
 "536": [
  "Jeźdźczyni kołysze się w siodle. Palcami wystukuje na łęku rytm, w jakim kopyta uderzają o deski mostu.",
  "Mam już melodię na całą zwrotkę. Byle jej nie zapomnieć, zanim wezmę do ręki lutnię."
 ],
 "537": [
  "Wioślarka zerka na kota, który przysiadł na drugim końcu łodzi. Sama siedzi tuż przy koszu z rybami.",
  "Kiedy odbijałam od brzegu, miałam sześć ryb. Lepiej policzę je jeszcze raz."
 ],
 "538": [
  "Łowczy z łukiem na ramieniu zmierza ku ogrodom. Jego pies nie odrywa nosa od bruku.",
  "Na piasku jeszcze widziałem trop zająca. Na kamieniach muszę już zaufać psu."
 ],
 "02": [
  "Odo przystanął przy studni. Nad muzyką z rynku słychać kogoś, kto woła za biegnącym mężczyzną.",
  "Kto tam woła? Przez tę trąbkę ani słowa nie rozumiem."
 ],
 "03": [
  "Mężczyzna z łatą na kaftanie wymachuje ręką w stronę biegnącego kuriera. W drugiej dłoni trzyma kosz z pieczywem.",
  "Nie słyszy mnie. Z takim koszem nigdy go nie dogonię."
 ],
 "06": [
  "Kurier przyciska do piersi pakunek owinięty w papier. W biegu mija wóz z beczkami.",
  "Muszę przytrzymać papier od spodu, bo znowu się rozerwie."
 ],
 "07": [
  "Biegacz w czapce z piórem omija nierówne kamienie przy bramie. Przy każdym kroku torba podskakuje mu na plecach.",
  "Przetnę rynek na ukos. Tylko jak się przecisnąć między tymi ludźmi?"
 ]
};
const objects39={
 "10": [
  "Na nadłamanej łodydze księżycowego ziela błyszczy kropla soku. Roślina pachnie miętą.",
  "Na etykiecie jednej z butelek aptekarka zanotowała, ile dni sok zachowuje świeżość po odkorkowaniu.",
  "Spod rozchylonych płatków bije chłód. Na szyjce najbliższej butelki osiadła mgiełka."
 ],
 "11": [
  "U stóp pryzmatu migoczą trzy plamki światła. Wszystkie pochodzą z jednego promienia.",
  "W mosiężnej oprawie szlifierz wyrył znak swojego warsztatu. Tak samo oznacza soczewki i szkła powiększające.",
  "Światło odbite od kryształu wpada przez okno Archiwum i oświetla grzbiety ksiąg."
 ],
 "13": [
  "Na szerokim brzegu misy widać ślad po mokrym rękawie. Obok, na bruku, stoi wiklinowy kosz.",
  "Woda w fontannie zachowała głosy licytujących. Każdy oferuje za łódź nieco więcej od poprzednika.",
  "Spod kamiennej misy dochodzi niski dźwięk. Słychać go wyraźniej przy wylocie rury niż na samym placu."
 ],
 "16": [
  "Obok lutni leży otwarty zeszyt z nutami. Podmuch wiatru zagiął róg kartki.",
  "Na odwrocie instrumentu grajek zapisał kredą, ile zarobił podczas poprzedniej licytacji.",
  "Gdy na rynku rozległ się dźwięk dzwonu, najgrubsza struna lutni zadrżała. Grajek nie dotknął jej palcem."
 ],
 "18": [
  "Z ziemi w doniczce wystaje tabliczka z napisem „Mięta”. Pierwsze listki sięgają już jej dolnej krawędzi.",
  "Przez otwór w dnie doniczki wysunął się korzonek. Sięga prosto do wody w podstawce.",
  "Od strony ulicy liście pobladły od słońca. Te bliżej wnętrza szklarni są jeszcze soczyście zielone."
 ],
 "19": [
  "Sroka siedzi na daszku latarni. W dziobie trzyma coś błyszczącego.",
  "Sroka przekrzywiła głowę. Z góry obserwuje ludzi zebranych przy fontannie.",
  "Sroka nastroszyła pióra na karku. W szkle pod jej łapkami odbija się dzwonnica."
 ],
 "20": [
  "Koniec chorągwi zawinął się wokół drzewca. Od bramy wiatr wieje w stronę straganów.",
  "Na chorągwi straży widnieje lilia z miejskiego herbu. Ten sam znak zdobi bramę.",
  "Przez dziurkę w płótnie prześwituje dach bramy. Brzegi są postrzępione od wiatru."
 ],
 "23": [
  "Ptak poderwał skrzydła, żeby ominąć komin gospody. W dziobie wciąż coś niesie.",
  "Na podwórzu gospody kucharz otwiera beczkę ryb. Sroka zniża lot nad dachem.",
  "Sroka przemknęła tak blisko komina, że na końcach lotek zostały drobiny sadzy."
 ],
 "25": [
  "Sroka skręca nad dachem Archiwum. Za kominem widać ją jeszcze przez moment, zanim zniknie za kalenicą.",
  "Pod skrzydłem ptaka wiruje skrawek papieru. Wiatr porwał go z parapetu Archiwum.",
  "Wiatr znosi dym znad kominów na południe. Sroka leci nad przeciwległą połacią dachu."
 ],
 "26": [
  "Sadowniczka odłożyła najdrobniejsze jabłka do osobnej skrzynki. Codziennie przychodzą po nie dzieci ze szkoły.",
  "Pod daszkiem wisi waga. Belka pociemniała w miejscu, gdzie od lat ociera się o nią żelazny hak.",
  "Od spodu markizy widać drobne, cerowane dziurki. Przy każdej płótno jest lekko nadpalone."
 ],
 "30": [
  "Z worka wystają pliki listów przewiązane sznurkiem. Na przywieszce widnieje napis „Korespondencja”.",
  "Na płótnie wyszyto nazwę przystani. Wszystkie listy z tego worka mają trafić do portu.",
  "W fałdzie płótna pokruszył się wosk z pieczęci. Przy jednym z okruchów został kawałek czerwonej nitki."
 ],
 "31": [
  "Na wyściółce widać ślady wody. Mosiężne okucie przy zamku jest wgniecione.",
  "Złotnik wybił swój znak po wewnętrznej stronie wieczka. Pod nim podał wagę mosiężnych okuć.",
  "Słońce pada na wieko szkatułki. Metal już się nagrzał, lecz aksamit w środku wciąż jest chłodny."
 ],
 "34": [
  "W rejestrze zachował się pełny podpis Hilarego. Kupiec starannie wykaligrafował każdą literę nazwiska.",
  "Pisarz zaczął nową stronę od spisu towarów wystawionych na licytację. Atrament jeszcze nie wysechł.",
  "Kropla atramentu zawisła nad kartą. Ktoś trącił stół w połowie wpisu o sprzedaży świec."
 ],
 "38": [
  "Na metalowym daszku latarni widać drobne ptasie ślady. W zagłębieniach połyskuje złoty pył.",
  "Na szkle widać zaschnięte krople wody. Najwięcej jest ich po stronie rzeki.",
  "Oliwa w zbiorniku sięga kreski wyrytej na szkle. Wypalony knot pachnie dymem."
 ],
 "40": [
  "Na szybach szklarni skropliła się para. Tylko przy drzwiach, gdzie przez szparę wpada chłodne powietrze, szkło jest przejrzyste.",
  "Ogrodnik zapisał na szybie daty siewu i pierwszych zbiorów. Liczy dni od ostatnich przymrozków.",
  "Wzdłuż fundamentu biegną gliniane rury. Zimą doprowadzają do szklarni gorącą wodę."
 ],
 "41": [
  "Pod łukiem bramy widać wyraźne ślady butów. Ciągną się przez plac w stronę grajków.",
  "Na bruku pod bramą widać dwa głębokie rowki. Zostawiły je szeroko rozstawione koła wozów z portu.",
  "Nad miejscami na pochodnie ciągną się czarne smugi. Sadza sięga aż po sklepienie bramy."
 ],
 "42": [
  "Z kosza na grzbiecie osła wystaje wiecheć siana. Na deskach za zwierzęciem leżą suche źdźbła.",
  "Rzeka sięga dolnego rzędu sworzni. Przewoźnicy przy tym stanie wody składają maszty przed mostem.",
  "Na słupku pod hakiem latarni zastygła kropla smoły. Tuż przy haku drewno jest jeszcze ciepłe."
 ],
 "43": [
  "Obie beczki są tak mocno przywiązane, że na deskach odcisnął się splot powroza.",
  "Na klepce bednarz wypalił liczbę garnców, które mieści beczka. Na drugiej beczce część napisu zasłania obręcz.",
  "Między klepkami pachnie olejem lnianym. Drukarze z sąsiedztwa kupują go do wyrobu farby."
 ],
 "45": [
  "Spod wieka wystają przycięte frędzle koca. Resztę materiału przytrzymuje zamknięta klamra.",
  "Na uchwycie został kawałek sznurka po kwicie z odprawy. Resztę odcięto równo przy węźle.",
  "Zamki są ciepłe od słońca. W cieniu, pod uchwytem, metal jest zimny."
 ],
 "47": [
  "Na najniższym stopniu kredą nakreślono pola do gry. Deszcz zmył połowę cyfr.",
  "W kamieniu wyryto poziom wody z roku wielkiej powodzi. Kreska sięga dorosłemu człowiekowi do pasa.",
  "Na szczycie obelisku lśni pozłacany grot. Po stronie zwróconej ku wieży złoto już się wytarło."
 ],
 "48": [
  "Na szalce zostały kawałki suszonego jabłka i cynamonu. Obok pachnie świeżo odważoną mieszanką na napar.",
  "Na podstawie wagi widnieje znak cechu kupców. Na tej wadze odmierza się przyprawy i suszone owoce.",
  "Na łańcuszku zaschła kropla wosku. Świece na jarmarku kupuje się na wagę."
 ],
 "53": [
  "Na każdej obręczy wyryto nazwy gwiazd. Jedną z nich ogrodnicy nazywają Siewcą, bo wschodzi na przednówku.",
  "Na jednej z obręczy wyryto datę ostatniego zaćmienia. Tuż obok astronom zaznaczył położenie Księżyca w chwili obserwacji.",
  "Między obręczami tkwi krążek okopconego szkła ze śladem kciuka przy krawędzi."
 ],
 "58": [
  "W szkle widać skraj sceny i ramię aktora. Za kotarą szykuje się właśnie zmiana dekoracji.",
  "Wilgoć podeszła pod srebrną warstwę lustra. Przy dolnej krawędzi obraz rwie się na ciemne plamy.",
  "Kiedy na placu odezwał się dzwonek, zadrżało szkło w drewnianej ramie. Na podłogę osypał się pył z górnej listwy."
 ],
 "60": [
  "W trzech sąsiednich ściankach kryształu odbija się ta sama tarcza zegara ze Starego Rynku.",
  "Pod skrzydłami oprawy złotnik wybił próbę srebra. Ktoś starł z niej nalot miękką szmatką.",
  "Na srebrze u nasady skrzydeł widać świeżą rysę. W zagłębieniach wokół niej został drobny pył."
 ],
 "64": [
  "Między kartami zasuszono liść. Dawny czytelnik odrysował na marginesie nawet najcieńsze żyłki.",
  "Księgę otwarto na tablicy pór roku. Obok każdej pory skryba dopisał, ile zapasów potrzebuje miasto.",
  "Księga jest otwarta na rozdziale o oświetlaniu ulic. Obok rysunków różnych knotów wypisano, jak długo każdy z nich się pali."
 ],
 "67": [
  "Między zębami dwóch kółek znieruchomiała mucha. Zostało jej ledwie tyle miejsca, żeby rozłożyć skrzydła.",
  "W południe kreski na obu kołach powinny się spotkać. Tak zegarmistrz sprawdza, czy zegar się nie spóźnia.",
  "Młoteczek uniósł się tuż nad blaszką. Z tej odległości widać, jak cienki jest metal w miejscu uderzenia."
 ],
 "69": [
  "Uchwyt wiadra oplata mocny sznur. Po drewnianym słupie studni wspina się bluszcz.",
  "Co dziesiąte ogniwo łańcucha jest grubsze od pozostałych. Po liczbie zanurzonych ogniw studenci poznają poziom wody.",
  "Ostatnie ogniwo łańcucha brzęczy o uchwyt wiadra. Z głębi studni odpowiada mu znacznie niższy ton."
 ],
 "76": [
  "Promień światła przechodzi przez pryzmat. Na szyjce butelki stojącej pod stołem widać wąski pas tęczy.",
  "Przez oszlifowaną ściankę można dostrzec na papierze nawet płytkie bruzdy po stalówce.",
  "W dwóch ściankach pryzmatu odbija się płomień palnika. Oba odbicia drgają w tym samym rytmie."
 ],
 "78": [
  "Spomiędzy tomów wystaje zeszyt z rysunkami tej samej siewki. Pod każdym rysunkiem widnieje inna data.",
  "Najstarszy tom ma nowy grzbiet. Spod skóry wyziera kawałek dawnej oprawy z datą pierwszego wydania.",
  "Na wewnętrznej stronie okładki bibliotekarz prosi czytelników, by po zmroku korzystali wyłącznie z osłoniętych lamp."
 ],
 "80": [
  "W lunecie widać jaskółkę z rozpostartymi skrzydłami. Ptak właśnie przelatywał nad dachami.",
  "Na mosiężnym tubusie wyryto nazwę portu i numer stanowiska. Luneta służyła kiedyś do obserwacji przystani.",
  "Brzeg soczewki jest okopcony. Szklarz ogrzewał oprawę, żeby osadzić w niej nowe szkło."
 ],
 "83": [
  "Zarys runy przypomina zwinięty liść młodej paproci.",
  "Kwiaty u stóp głazu zapuściły korzenie aż w rowki wykutego znaku.",
  "Runę widać najlepiej po zmroku. Kamień oddaje wtedy światło, które wchłonął za dnia."
 ],
 "85": [
  "Z najniższej wiązki osypały się drobne nasiona kopru. Zielarka zbiera je na rozłożone płótno.",
  "W jednym z pęczków są liście laurowe i koper. W porcie dodaje się je do zalewy do śledzi.",
  "Pomiędzy ziołami suszą się łodygi dziewanny. Po zanurzeniu w łoju będą z nich pochodnie."
 ],
 "87": [
  "Każda soczewka ma w futerale osobne wgłębienie. Tylko najmniejsza leży jeszcze na swoim miejscu.",
  "Wśród szkieł jest lupa do badania monet. Na jej rączce ktoś wyrył wagę złotego dukata.",
  "Pod skórzaną klapką spoczywa szkło powiększające. Klapka osłania je przed słońcem, żeby skupione światło nie przypaliło wyściółki."
 ],
 "89": [
  "Z czubka gwiazdy spada kropla wody. Poniżej, na kamiennej misie, wróble zdążyły już urządzić sobie kąpiel.",
  "Woda w górnej misie jest czysta. Na dnie dolnej pobłyskują monety, które studenci wrzucają tu przed egzaminem.",
  "Nad górną misą słychać cichy gwizd. To wiatr przeciska się przez szczelinę w metalowej gwieździe."
 ],
 "91": [
  "Na tarczy znieruchomiały wskazówki. Tuż obok wisi na sznurze metalowy ciężarek.",
  "Z tyłu zegara wisi zeszyt zegarmistrza. Codziennie w południe zapisuje w nim, o ile minut trzeba przestawić wskazówki.",
  "O każdej pełnej godzinie młoteczek uderza raz w metalową płytkę. To sygnał końca wykładu."
 ],
 "92": [
  "Przy samych deskach kiełkuje rzeżucha. Na brzegu grządki dotąd widać drobne dołki od palców botaniczki.",
  "Każdy rządek ma tabliczkę z datą siewu. Najwcześniej posiane rośliny sięgają już krawędzi grządki.",
  "Sadzonki od strony muru są wyższe od reszty. Pod deską doprowadzono do nich rurkę z ciepłą wodą."
 ],
 "94": [
  "Wokół słońca wykutego nad przejściem rozmieszczono symbole kolejnych miesięcy. Trzy kłosy oznaczają miesiąc żniw.",
  "Nad łukiem widać dwanaście znaków. Ostatniego dnia każdego miesiąca dozorca przesuwa wskaźnik o jedno pole.",
  "Po zachodzie słońca kamienne gwiazdy nad przejściem dają dość światła, by trafić na most."
 ],
 "95": [
  "Z okapu studni zwisają długie pędy bluszczu. Jeden owinął się wokół korby.",
  "Na spodzie daszku zebrały się krople rosy. Zwisają z krawędzi gontu, tuż nad wiadrem.",
  "Na gontach osiadła cienka warstwa sadzy. Deszcz spłukuje ją po bokach dachu, z dala od studni."
 ],
 "96": [
  "Na najwyższym promieniu gwiazdy trzymanej przez astronoma ptaki zostawiły strzępki trawy i puch.",
  "Na kuli pod ramieniem uczonego wyryto daty przesileń według starego kalendarza.",
  "O świcie światło odbite od pozłacanej gwiazdy pada na okna Gabinetu."
 ],
 "99": [
  "Na tej wadze kupcy ważą całe worki towaru. Nawet najmniejszy odważnik waży funt.",
  "Na belce wagi widnieje znak Domu Miar i data ostatniej kontroli. Tą wagą sprawdza się ciężar towarów przed rozładunkiem.",
  "Na mosiężnej szalce widać okrągłe ślady po ciężkich beczkach. Przy krawędzi zaschła kropla żywicy."
 ],
 "103": [
  "Szybki latarni zaparowały od strony wody. Przez szybkę od strony miasta widać jeszcze knot.",
  "Na słupie ktoś ponacinał kreski. Przy najwyższej, tuż pod lampą, wyrył rok wielkiej powodzi.",
  "Na pomoście leżą zwęglone końcówki knotów. W lampie tkwi już równo przycięty knot."
 ],
 "106": [
  "W liściach wyrzeźbionych na burcie zebrały się kropelki rosy. Wilgotne drewno pociemniało wzdłuż żyłek.",
  "Na burcie widać pas zaschniętego mułu. Jego górna krawędź wyznacza poziom, do którego wczoraj sięgała woda.",
  "Pióro wiosła ledwie dotyka powierzchni rzeki. W wodzie tuż obok widać odbicie dzwonnicy."
 ],
 "108": [
  "Spomiędzy śledzi wystaje listek laurowy. Gdy tylko uchylono wieko, zapach przypraw rozszedł się wokół beczki.",
  "Na obręczy beczki wypalono nazwę handlarza z targu rybnego. Śledzie leżą w soli, każdy rząd osobno.",
  "Solanka spłynęła po obręczy i wyschła na słońcu. Na blasze został biały pas soli."
 ],
 "110": [
  "Sprzedawca opuścił brzeg płóciennego dachu. Mewom trudniej teraz wypatrzyć ryby z góry.",
  "Rybacy układają połów w oddzielnych skrzynkach. Na każdej widnieje nazwa łodzi, z której ją wyładowano.",
  "W chwili, gdy rozległo się bicie dzwonu, sprzedawczyni przerwała targowanie. Kupiec wciąż czeka na odpowiedź."
 ],
 "112": [
  "Na wieku widać ślady po kilkunastu nalepkach. Pod najstarszą zachował się adres farbiarni na południu.",
  "Na żelaznym uchu wisi kwit za składowanie. Pierwsza noc w magazynie jest bezpłatna.",
  "Okucia parzą w palce. Po stronie zwróconej ku rzece żelazo jest jeszcze chłodne."
 ],
 "115": [
  "Na tej stronie kupcy kwitują odbiór towaru z barek. Przy kilku nazwiskach widnieją odciski kciuków.",
  "Plama oleju zasłania podpisy przy wypłatach. Pod światło widać jeszcze rowki, które stalówka zostawiła w papierze.",
  "Pod wczorajszą datą wpisano trzy barki węgla dla huty szkła. Tyle opału zużywają jej piece w ciągu tygodnia."
 ],
 "119": [
  "Dyszle oparto o bruk. Na drewnie widać przetarcia w miejscach, gdzie woźnica mocuje uprząż.",
  "Świeże rysy na deskach kończą się tuż przy burcie. Beczki wtaczano z boku, po dwóch pochyłych belkach.",
  "Słoma wciśnięta między beczki chroni je przed obijaniem się o siebie na wybojach."
 ],
 "122": [
  "W jednym z oczek utkwiło białe pióro mewy. Przy samej linie połyskują rybie łuski.",
  "Na górnej lince wiszą drewniane pływaki. Każdy nosi ten sam wycięty nożem znak rybaka.",
  "Od strony wody sieć jest jeszcze mokra. Sznurki od strony miasta zdążyły już zesztywnieć na słońcu."
 ],
 "126": [
  "Pod suszącymi się pęczkami zielarka rozłożyła płótno. Zbiera na nie nasiona kopru.",
  "Najbliżej rybnego targu wisi koper. Po zapachu łatwo poznać, skąd kupcy biorą przyprawy do zalewy.",
  "Na kartce przy suszącej się szałwii widnieje zamówienie z klasztoru na trzy pęczki."
 ],
 "128": [
  "Na stojaku wisi oszlifowana kropla bursztynu. W środku zachowało się maleńkie skrzydło muchy.",
  "Wisiorek ma wypukłą powierzchnię, która działa jak lupa. Przez kamień widać drobne rysy na łańcuszku.",
  "Dość obrócić wisior ku słońcu, żeby po blacie przemknęła plamka miodowego światła."
 ],
 "131": [
  "Między deskami zasuwy utknęła łupinka orzecha. Nurt zdążył obrócić ją dnem do góry.",
  "Na osi korby leżą świeże opiłki żelaza. W miejscu po wyjętym sworzniu został pusty otwór.",
  "Spod zasuwy tryska woda. W szumie ledwo da się rozróżnić głosy ludzi nad kanałem."
 ],
 "133": [
  "Pod skrzyżowanymi wiosłami leży zwinięta sieć. Ze sznurka zwisa kilka zielonych nitek wodorostów.",
  "Przy burcie widać przetarcia po wyciąganej z wody sieci. Pod ławką leżą drewniane pływaki.",
  "Łódź opiera się burtą o pomost. Każdy krok na deskach wyraźnie słychać w jej wnętrzu."
 ],
 "135": [
  "W szczelinie kamienia wyrosła młoda paproć. Pod zwiniętym jeszcze listkiem pełznie żuk.",
  "Na głazie pod runą widać rząd drobnych liter. Z zagłębień ktoś starannie usunął mech.",
  "W zagłębieniach runy ostał się wosk. Ktoś przyłożył tu miękką tabliczkę, żeby zabrać ze sobą odbitkę znaku."
 ],
 "137": [
  "Kropla wody zawisła pod dnem kubła. Na kamieniach poniżej wygrzewa się jaszczurka.",
  "Od wewnątrz na ściance wiadra wycięto podziałkę. Przy każdej kresce widnieje liczba kwart.",
  "Kiedy korba studni skrzypi, dźwięk odbija się od kamiennych ścian i wraca z głębi studni."
 ],
 "139": [
  "Okruchy na stole przypominają ziarnka maku. Pod szkłem widać ostre krawędzie każdego z nich.",
  "Szlifierz rozdzielił kamienie według ciężaru. Mały kawałek rudy waży tyle co dwa duże kryształy.",
  "Na powierzchni surowego kryształu widać drobne pęknięcia. Każde z nich odbija światło pod innym kątem."
 ],
 "143": [
  "Do ramienia kotwicy przywarła rzeczna glina. Tuż przy linie tkwią w niej fragmenty muszli.",
  "Na linie co sążeń zawiązano supeł. Tak sternik mierzy głębokość przy nabrzeżu.",
  "Lina wyżłobiła w żelaznym uchu głęboki rowek. Tylko w tym miejscu metal jest wypolerowany do połysku."
 ],
 "144": [
  "Na obu proporcach wyhaftowano ten sam żaglowiec. Wiatr rozwinął jeden z nich, odsłaniając cały wzór.",
  "W kamieniu przy wjeździe ocalały dwa głębokie wyżłobienia. Tędy od lat przejeżdżają wozy z portu.",
  "Nocą straż rozpala przy bramie ognisko. Nad paleniskiem kamień pociemniał od dymu."
 ],
 "147": [
  "Na szerokim liściu lilii przysiadła ważka. Końce skrzydeł ledwie dotykają wody.",
  "Cztery lilie są w pełnym rozkwicie. Pod każdym kwiatem z głębi sadzawki prześwieca cienka srebrna nitka.",
  "Na powierzchni wody zastygły drobne fale. Rozchodzą się od brzegu po stronie dzwonnicy."
 ],
 "149": [
  "Lustro jest nachylone ku wodzie. Widać w nim sadzawkę i lilie rosnące tuż przy brzegu.",
  "Na cokole wyryto kotwicę. Tuż pod ramą, od strony sadzawki, kryje się niewielki otwór na klucz.",
  "Srebrna powłoka lustra odchodzi w jednym rogu. W tym miejscu zamiast odbicia widać przez szkło mur ogrodu."
 ],
 "151": [
  "Różany pęd przecisnął się między kamieniami. Najniższy kwiat rozwinął się już wewnątrz studni.",
  "Na dnie połyskują monety. Na najstarszych można jeszcze odczytać imię dawnego króla.",
  "Do mokrych kamieni przylgnęły płatki róż. Kilka wpadło do wiadra i woda nabrała kwiatowego zapachu."
 ],
 "154": [
  "Na brzegu liścia błyszczy lepka kropla soku. Pachnie świeżo roztartą miętą.",
  "Na jednej tabliczce ogrodnik zanotował datę siewu, na drugiej dzień, w którym przeniósł roślinę do donicy.",
  "Spomiędzy liści ciągnie chłodem. Na kamiennym brzegu donicy, z dala od słońca, trzyma się szron."
 ],
 "156": [
  "Światło przechodzi przez kamień i kładzie na bruku barwny pas. Przez jego środek maszeruje sznur mrówek.",
  "Na mosiężnej stopce wybito rok wykonania oprawy. Data wyryta na szkle jest o dziesięć lat późniejsza.",
  "W lewej ściance pryzmatu widać rozkwitłą różę. W prawej ten sam kwiat dopiero rozchyla płatki."
 ],
 "161": [
  "Między pędami bluszczu utkwiła cienka gałązka z wieńca. Przy jej końcu widać jeszcze węzełek ze wstążki.",
  "Bluszcz zakrył litery nazwiska. Rodzina odsłania je co roku na wiosnę i poprawia złocenia.",
  "Na grobie leży świeży wieniec. Na wstędze wciąż widać zagięcia w miejscach, w których ją złożono."
 ],
 "163": [
  "Trzy spirale wyrastają z łodyżki. Kamieniarz wyciął je tak, jak zwijają się młode pędy paproci.",
  "W najgłębszym rowku rośnie mech. Pod nim ślad dłuta zachował się lepiej niż na całej reszcie kamienia.",
  "W środku spirali, w najgłębszym zagłębieniu po dłucie, ocalały drobiny złocenia."
 ],
 "165": [
  "Rycerz opiera dłonie na mieczu. We wgłębieniu między jego kciukami zebrała się deszczówka.",
  "Na ramieniu posągu widać jaśniejszy szew. Kamieniarz wstawił nowy kawałek płaszcza w miejsce utrąconego.",
  "Krawędź miecza wypolerowały dłonie przechodniów. Mówią, że kto jej dotknie, temu nie zabraknie odwagi."
 ],
 "167": [
  "Ktoś podarował miastu sześć jabłoni. Dochód ze sprzedaży owoców ma pokrywać koszt szkolnych śniadań.",
  "Pod rysunkiem wagi skryba zapisał, ile zboża ofiarował każdy z młynarzy. Łączną liczbę worków dopisał na marginesie.",
  "Księgę otwarto przy znaku wagi. Zakładka oddziela darowizny za życia od tych, które nabierają mocy po śmierci."
 ],
 "172": [
  "Pod wylotem ula zawisła pszczoła. Na każdej tylnej nóżce niesie sporą kulkę pyłku.",
  "W słomianym splocie połyskują resztki wosku. W tym miejscu pszczoły przymocowały plastry do ściany ula.",
  "Wokół wylotu pachnie dymem z próchna. Tak pszczelarze uspokajają rój przed otwarciem ula."
 ],
 "176": [
  "Od krawędzi tarczy aż po samą wskazówkę ciągnie się lśniący ślad ślimaka.",
  "Między godzinami wyryto drobniejsze kreski. W pogodny dzień zegar pozwala odmierzać kwadranse.",
  "Na tarczy wyryto dwa dzwonki. Oznaczają godziny porannej i wieczornej modlitwy."
 ],
 "179": [
  "Pod znakiem słońca ktoś zostawił złożoną chustkę. Przez cienki len widać zarys kilku kłosów.",
  "Na brzegu obrusa wyhaftowano imiona ofiarodawców. Dwa ostatnie wyszyto inną nicią.",
  "Od środka słonecznej tarczy biegną złote promienie. O świcie pierwszy blask pada prosto na środkową świecę."
 ],
 "181": [
  "W miękkim wosku ugrzęzło nasionko mniszka. Nad powierzchnię wystaje tylko kępka białego puchu.",
  "Na świecy wyryto kreski w równych odstępach. Wypalenie się wosku między dwiema kreskami trwa jedną wartę.",
  "Płomyk pochylił się ku wyjściu z wnęki. Powietrze dostaje się do środka przez szczelinę z tyłu kapliczki."
 ],
 "183": [
  "Szkło jest wygięte, a przy podstawie wyraźnie grubsze. To fragment małej lampki oliwnej.",
  "Pod obręczą zachował się znak huty. Wytłoczono go, gdy szkło było jeszcze miękkie.",
  "W najgrubszym odłamku szkła coś migocze. Nawet pod osłoną dłoni światełko nie gaśnie."
 ],
 "187": [
  "W podróżnym kufrze pachnie suszonymi jabłkami. Kilka plasterków wpadło pod podszewkę.",
  "Na spodzie pękła deska. Właściciel naprawił ją kawałkiem wieka po skrzyni z winem.",
  "Pod wiekiem widać szyjki szklanych flaszek. Podróżnik owinął je wełną, żeby się nie potłukły."
 ],
 "188": [
  "W zagłębieniach między kamiennymi piórami wróble upchnęły źdźbła trawy i odrobinę puchu.",
  "Przez lata kamień pod łukiem wytarł się pośrodku przejścia. Po bokach zachował się jeszcze ślad dłuta.",
  "Pomiędzy skrzydłami nad przejściem lśni kryształ. Przy każdym rozbłysku kamień pod nim na chwilę się ogrzewa."
 ],
 "190": [
  "W kamieniu odcisnęła się muszla. W jej rowkach wiatr osadził drobiny piasku z ogrodowych alejek.",
  "Kamienne stopnie obelisku osiadły z jednej strony. W najniższym miejscu po deszczu stoi woda.",
  "Przy podstawie kamień jest wyraźnie cieplejszy od strony bramy. Im wyżej, tym trudniej poczuć różnicę."
 ],
 "191": [
  "Woda wybiła w piasku niewielki dołek. Kręci się w nim łupinka bukowego orzeszka.",
  "Pod kamiennym progiem źródła narosły cienkie warstwy wapienia. W każdej tkwią odciski drobnych liści.",
  "Pod skalnym występem połyskują krople rosy. Zebrały się na mchu powyżej lustra wody."
 ],
 "192": [
  "Korzenie traw trzymają się w spoinach między płytami. Tylko w świeżym pęknięciu nic jeszcze nie zdążyło wyrosnąć.",
  "W szczelinie widać dwie warstwy bruku. Kamienie starej drogi są drobniejsze i ułożone w jodełkę.",
  "Od Bramy Snów do szczeliny biegnie smuga światła. Na chwilę znika pod kamieniem i pojawia się po drugiej stronie."
 ],
 "193": [
  "W głębi gniazda leżą trzy nakrapiane jajka. Pomiędzy nimi a gałązkami migocze odrobina złotego pyłu.",
  "Pod gałązkami prześwituje strzęp gazety. W rubryce portowej widać ceny zboża sprzed tygodnia.",
  "Przy uderzeniu zegara zadrżały zewnętrzne gałązki gniazda. W środku jajka spoczywają na grubej warstwie puchu."
 ],
 "301": [
  "Skrzynkę zdobi mosiężny liść. Takiego samego znaku Poczta używa na potwierdzeniach odbioru.",
  "Na samym dnie leży list do rodziny rybaka. Z koperty wysypało się kilka ziaren grubego piasku.",
  "Na klapce skrzynki zastygła kropla wosku. Tuż obok podano godziny odbioru listów."
 ],
 "302": [
  "Ogrodnik zaznaczył na planie, gdzie posadził młode drzewa. Przy każdej sadzonce wpisał jej nazwę.",
  "Drobne strzałki pokazują, którędy woda z rzeki zasila sadzawkę. Przy ostatnim rozwidleniu narysowano zastawkę.",
  "Na planie ogrodów przy głównej alei rozmieszczono małe płomyki. Każdy oznacza jedną z ulicznych latarni."
 ],
 "303": [
  "W kuble połyskują drobne rybki. Rybak trzyma je w wodzie, żeby pozostały żywe do czasu połowu.",
  "Małe rybki leżą pod mokrą szmatką. Bez niej w takim słońcu przynęta zepsułaby się przed południem.",
  "Tuż nad krawędzią przechylonego kubła zawisły w powietrzu krople wody."
 ],
 "304": [
  "W donicy są dwa młode pędy. Ogrodnik związał je miękką wstążką, żeby rosły prosto.",
  "Na pniu pod koroną widać ślad szczepienia. Gałęzie pełne owoców są o wiele młodsze niż samo drzewko.",
  "Skórka jednej z cytryn pękła przy ogonku. Z tak bliska zapach olejku aż szczypie w nos."
 ],
 "305": [
  "Na tych paczkach widać daty nadania i nazwy ulic. Wszystkie czekają na popołudniowy kurs.",
  "Przy każdej paczce wisi kartka z wagą i należną opłatą. Pieczęć pisarza zachodzi na obie rubryki.",
  "W jednej z paczek leżą krzesiwo i krzemień. Nadawca owinął je osobno, żeby nie uderzały o siebie po drodze."
 ],
 "306": [
  "Między prętami został gołębi puch. Pod klatką widać zapas pustych tulejek na wiadomości.",
  "Do klatki przybito rozkład lotów. Pierwsze gołębie o świcie przynoszą z portu wiadomości o stanie rzeki.",
  "Gołąb na daszku napuszył pióra. Klatka wciąż kołysze się na haku."
 ],
 "307": [
  "Na nóżce gołębia widać pustą tulejkę. W środku został skrawek papieru z pocztową pieczęcią.",
  "Na obrączce widnieje znak portu. Tutejsi kupcy przesyłają gołębiami wiadomości o cenach zboża.",
  "Gołąb przywarł do daszku klatki. Kilka kroków dalej na rękawicy sokolniczki ląduje sokół."
 ],
 "308": [
  "Sól na dnie skrzynki zbiła się w grudki. Przy ściankach drewno jest wilgotne.",
  "W skrzynce leży drewniana miarka. Nacięcie na jej brzegu wyznacza porcję soli na jedną warstwę śledzi.",
  "Przy samej pokrywie sól jest sucha i sypka. Kryształki błyszczą w świetle wpadającym przez szparę."
 ],
 "309": [
  "W szczelinie między kamieniami pod ławką wyrosła młoda trawa. Przy brzegu ławki źdźbła są przygniecione.",
  "Na oparciu wyryto datę otwarcia mostu. Poniżej ktoś dopisał, ile wtedy kosztował przejazd wozem.",
  "Z ławki widać oba brzegi. Cichy plusk wiosła niesie się tutaj znacznie dalej niż turkot wozów z mostu."
 ],
 "310": [
  "Pod zwojem płótna leży kilka okruszków chleba. Na tkaninie odcisnęły się deski ławki.",
  "Wierzchnia warstwa płótna już wyschła. Głębiej, między zwojami, tkanina jest jeszcze mokra.",
  "Z jednego końca płótna ktoś odpruł krajkę. Z takich pasków gospodynie skręcają knoty do lampek."
 ],
 "311": [
  "Na skórze bębna tuż przy listku widać świeże wgniecenie. Obok leżą obie pałeczki.",
  "Po każdym występie bębniarz nacina obręcz bębna. Na koniec targu dostaje po srebrniku za każde nowe nacięcie.",
  "Na skórze bębna kurz ułożył się w kręgi. Skóra wciąż drży, choć obie pałeczki leżą obok."
 ],
 "312": [
  "Oba miecze mają tępe krawędzie. Na drewnianych rękojeściach widać ślady wielogodzinnych ćwiczeń.",
  "Do głowicy lżejszego miecza dodano ołowiany krążek. Teraz oba ważą tyle samo.",
  "Tuż nad rękojeścią widać ślady młota. Płatnerz wyprostował klingę, póki metal był gorący."
 ],
 "313": [
  "W hełmie kukły tkwią dwie połówki orzecha. Jedna zaklinowała się w szczelinie przyłbicy.",
  "Na tarczy kukły widać kilka trafień. Wszystkie są na tej samej wysokości, ledwie pół łokcia nad ziemią.",
  "Blaszany hełm pękł przy krawędzi. Przy każdym uderzeniu słychać krótki, chrapliwy brzęk."
 ],
 "314": [
  "Przewieszona przez brzeg gałązka zachowała wszystkie pąki. Kwiaty rozwinęły się tylko po słonecznej stronie wazonu.",
  "Pod spodem kamiennej czaszy widać pęknięcie spięte dwiema klamrami. Trzymają już od kilku zim.",
  "Od strony ulicy na kwiatach osiadły drobiny sadzy. Od strony rzeki płatki są czyste."
 ],
 "315": [
  "Na końcach desek cieśla narysował kredą, jak ułożą się w dziób łodzi.",
  "Między deskami leżą cienkie listewki. Dzięki nim drewno schnie równomiernie i nie paczy się w stosie.",
  "Długie wióry cieśla odkłada osobno. Kiedy wyschną, posłużą za rozpałkę w piecu."
 ],
 "316": [
  "Na strzałce prowadzącej na rynek ktoś dopisał, że w dni targowe wozy muszą jechać objazdem.",
  "Pod nazwą nabrzeża ktoś dopisał, którym mostem można przejechać z ładunkiem.",
  "Złocone litery na desce wytarły się od deszczu. Po zmroku drogę do kaplicy łatwiej znaleźć po świetle świec."
 ],
 "317": [
  "W kolbie pływają płatki róż. Na końcu zwiniętej rurki pachnie już wodą różaną.",
  "Na menzurce zaznaczono, ile płynu powinno się w niej zebrać po godzinie pracy aparatu.",
  "W miedzianej wężownicy ciepła para zamienia się w wodę. Przy samym wylocie metal jest już zimny."
 ],
 "318": [
  "Przez dziurkę w szwie wysypało się ziarno. Pierwszy wróbel już je wypatrzył.",
  "Każdy worek przewiązano sznurkiem innego koloru. Taki sam kawałek sznurka młynarz przyczepia do kwitu właściciela zboża.",
  "W świetle poranka nad workami widać obłok mąki. Na belce młyna wypalono przestrogę przed otwartym ogniem."
 ],
 "319": [
  "Jedna ze strzałek wskazuje drogę z Ogrodów do miasta. Obok napisu wyryto liczbę mil do rynku.",
  "Pod słupem stoi stary kamień milowy. Droga, której długość podaje, kończy się dziś przy murze Krypty.",
  "Każda deska wskazuje inną drogę. Pod napisami są też wypukłe znaki, które można odczytać palcami po zmroku."
 ],
 "320": [
  "Tuż za oparciem róże zawiązały już owoce. Drozdy wydziobały miąższ i rozsypały nasiona na ławce.",
  "Spod ławki wystaje tabliczka ogrodnika. Obok nazwy odmiany róż zapisał na niej rok posadzenia krzewów.",
  "Na kamieniu został ciepły ślad dłoni. Ktoś przed chwilą podparł się tu przy wstawaniu."
 ],
 "321": [
  "W szczelinie między wiekiem a zamkiem utkwiła kość do gry. Na chuście obok ławy leżą jeszcze dwie.",
  "Przy zamku widać półkoliste rysy. Układają się dokładnie tak, jak obraca się klucz.",
  "Na okuciu skrzynki zostało kilka wełnianych nitek. Ktoś zahaczył tu połą płaszcza, wstając z ławki."
 ],
 "322": [
  "Na wieku zostały dwa mokre ślady po niewielkich bucikach. Czubki są zwrócone w stronę rzeki.",
  "Kufer jest za ciężki, żeby unieść go za jeden uchwyt. W środku stukają o siebie gliniane dzbanki.",
  "Na zawiasie widać ciemną smugę smaru. Zaschnięte krople ciągną się wzdłuż krawędzi wieka."
 ],
 "323": [
  "W fałdzie płótna utknęły suche łuski owsa. Niedawno okrywało ładunek zboża.",
  "Rogi płótna wzmocniono skórą. Na metalowych oczkach zachowały się strzępy liny.",
  "Po nawoskowanej powierzchni spływają krople wody. Płótno pod spodem pozostało suche."
 ],
 "324": [
  "W kieszeni płaszcza zaszeleścił papier. To rozkład kursów promu, starannie złożony na osiem części.",
  "Na dole płaszcza zaschła jasna smuga rzecznego mułu. Zaczyna się tuż nad dolnym szwem.",
  "Wełna pachnie dymem. Tuż przy dolnym szwie materiał jest nadpalony."
 ],
 "325": [
  "Ze szwu worka wysypało się ziarno. Między kamieniami bruku leżą ziarenka żyta i plewy.",
  "Młynarz znaczy worki według daty mielenia. Najstarsze stoją z przodu, gotowe do wydania.",
  "W szwach worków bieleje mąka. Płótno po stronie zwróconej do pieca jest jeszcze ciepłe."
 ],
 "326": [
  "Na rumianym jabłku widać jasny ślad w kształcie listka. W tym miejscu owoc przez całe lato był osłonięty od słońca.",
  "Na spodzie skrzynki leży warstwa słomy. Dzięki niej jabłka przetrwały podróż bez wgnieceń.",
  "Między świeżymi jabłkami widać kilka z pomarszczoną skórką. Leżały na wierzchu, w pełnym słońcu."
 ],
 "327": [
  "Pod przyłbicą widać grubą warstwę płótna. Wyścieła wnętrze hełmu i łagodzi siłę uderzeń.",
  "Na wewnętrznej stronie napierśnika płatnerz zaznaczył ciężar całego rynsztunku. Sam hełm waży prawie trzy funty.",
  "Od ostatniego ciosu na blasze została mała gwiazdka. Metal w tym miejscu dzwoni wyżej niż na brzegach."
 ],
 "328": [
  "Przy samej piaście zebrał się puch z topoli. Większość przylgnęła do smaru.",
  "Na dolnej części żelaznej obręczy wysechł rzeczny muł. Wóz podjeżdżał pod sam brzeg.",
  "Do piszczącej osi woźnica właśnie dolał oliwy. Strużka spływa po szprysze."
 ],
 "329": [
  "Do wilgotnego dziobka przykleił się listek mięty. Nawet woda w dzbanku pachnie teraz miętą.",
  "Pod uchem dzbanka zostało wgłębienie po kciuku garncarza. Glinę wygładzono tylko od zewnątrz.",
  "Z porowatej gliny powoli paruje woda. Dzbanek pozostaje chłodny nawet w pełnym słońcu."
 ],
 "330": [
  "Na odwrocie notatek z wykładu ktoś naszkicował jaskółkę. Pod rysunkiem zapisał datę jej przylotu.",
  "Arkusze zawierają pomiary głębokości rzeki. Profesor zaznaczył, którędy najbezpieczniej wprowadzać statki do portu.",
  "Tylko wierzchni zwój pociemniał przy brzegu. Z lampki na biurku profesora osypała się sadza."
 ],
 "331": [
  "Podwinięty brzeg odsłania drugą stronę haftu. Pod każdym kwiatem widać maleńki supełek.",
  "Przez całą długość płótna biegnie barwna nić. Tkaczka rozpoznaje po niej partię przędzy.",
  "Przy krajce wiszą próbki farbowanej wełny. Tylko jedna wyblakła w słońcu."
 ],
 "332": [
  "Pod herbem fundatora wykuto też mały kwiat. Resztki złoceń ocalały w zagłębieniach między płatkami.",
  "Na cokole pod herbem widnieją dwie daty. Kolegium otwarto dwadzieścia lat przed odsłonięciem pomnika.",
  "Świeżą warstwę wosku na tarczy położono jeszcze przed świtem. Teraz w zagłębieniach zbiera się kurz z placu."
 ],
 "333": [
  "Na siedzisku zostało kilka okruszków. Gołębie wyzbierały już wszystkie większe kawałki.",
  "W fałdach płaszcza na ławce przyschło trochę mąki. Tuż za kanałem obraca się koło młyna.",
  "Na ławce widać wilgotny krąg po kubku. Między deskami utkwił listek zaparzonej mięty."
 ],
 "334": [
  "Młody pęd przecisnął się przez szczelinę w drewnie i owinął wokół gwoździa.",
  "Przy ziemi pnącze ma pień gruby jak nadgarstek. Pod starą korą widać pozostałości sznurka, którym przywiązano je do podpory.",
  "Nad kwiatami zawisła ćma. Przez jej cienkie skrzydła prześwituje słońce."
 ],
 "335": [
  "Na brzegu skrzynki lśnią rybie łuski. Kilka przykleiło się do mokrej deski.",
  "Ryby w skrzynce mają jasne oczy i czerwone skrzela. Rybaczka wyłożyła je na świeżą warstwę lodu.",
  "Lód w skrzynce topnieje od spodu. Z rogu skrzynki kapie woda."
 ],
 "336": [
  "Na płótnie powtarzają się rzędy drobnych kwiatów. W ostatnim rzędzie jeden kwiat ma o płatek mniej.",
  "Na ramie krosna zaznaczono miarę łokcia. Drewno między kreskami wygładziło się od ciągłego odmierzania tkaniny.",
  "W drewnianej prowadnicy czółenka zostało trochę łoju. Drewno ślizga się teraz bez skrzypienia."
 ],
 "337": [
  "Spod tarczy wystaje pęk słomy. Wróble wyciągają z niego źdźbła i znoszą je na pobliskie drzewo.",
  "Na obręczy zapisano wyniki turnieju. Zwyciężczyni poprawiła własny wynik sprzed roku o dwa punkty.",
  "Środkowe pole okopciła płonąca strzała. Po drugiej stronie drewno jest całe."
 ],
 "338": [
  "W szwie worka zostało kilka ziaren gorczycy. Od jednego, rozgniecionego, aż kręci w nosie.",
  "Kupiec wyszył na boku ciężar pustego worka. Przy ważeniu zboża odejmuje go od wskazania wagi.",
  "Na sznurku zawiązano podwójny węzeł. Końce starannie opalono, żeby się nie strzępiły."
 ],
 "339": [
  "Za oparciem ławki utknęła papierowa łódeczka. Złożono ją ze starej gazety.",
  "Na środkowej desce ktoś wydrapał dwie litery. Przez lata wygładziły je plecy odpoczywających tu ludzi.",
  "Słońce ogrzało sam skraj ławki. Resztę siedziska osłania od góry gęste pnącze."
 ],
 "340": [
  "Do ścianek taczki przylgnęła ziemia. Wśród korzonków tkwi połówka łupiny orzecha.",
  "Brunatna ziemia pochodzi z głębokiego wykopu. Tuż pod trawą gleba w Ogrodach jest niemal czarna.",
  "Na blasze pod ziemią zachowały się grudki popiołu. Tą samą taczką wywożą resztki z klasztornego pieca."
 ],
 "341": [
  "Przy nogach stołka rozsypały się drobne koraliki. Jeden wpadł w szczelinę między kamieniami bruku.",
  "Pod krótszą nogę stołka wsunięto miedzianą monetę. Dzięki niej stołek stoi równo.",
  "Na siedzisku został ślad po gorącym tyglu. Złotniczka położyła na nim kawałek skóry."
 ],
 "342": [
  "Pokrywka podniosła się od pary. Ze szczeliny wydobywa się zapach jabłek z goździkami.",
  "Na ściance kociołka zaschła piana. Sięga dwa palce ponad powierzchnię wywaru.",
  "Pod kociołkiem dogasa węgielek. Trzy żelazne nóżki trzymają naczynie tuż nad żarem."
 ],
 "343": [
  "Muzykant przycisnął dzbankiem kartkę z nutami. Wiatr zdążył przewrócić tylko jeden róg.",
  "W jednym kubku leżą miedziaki, w drugim srebrniki. Na desce przy kubkach grajek wypisał ceny pieśni na życzenie.",
  "Po ostatnim uderzeniu bębna zadrżał blat stolika. W dzbanku wciąż widać kręgi na powierzchni piwa."
 ],
 "344": [
  "Pod stołek wpadł drewniany bączek. Na deskach obok widać okręgi wyżłobione jego metalową końcówką.",
  "Stołek zrobiono z pustej beczułki. Między klepkami leży zapomniany miedziak.",
  "Ktoś odsunął stołek tak szybko, że żelazna obręcz zgrzytnęła o bruk."
 ],
 "345": [
  "Na afiszu drukarz podał godzinę występu kuglarza. Obok widać program pozostałych występów na rynku.",
  "Drukarz wystawił cennik z ostatniego targu rybnego. Osobno podano ceny świeżych i solonych śledzi.",
  "Wśród porannych druków są też ogłoszenia żałobne. Farba na czarnych obwódkach jest wciąż wilgotna."
 ],
 "346": [
  "W dolnym rogu tablicy szkoła dziękuje mieszkańcom za datki na drzewo. Pod ogłoszeniem podpisała się cała klasa.",
  "Na tablicy wisi spis przedmiotów z porannej licytacji na rynku. Obok każdej pozycji pisarz zostawił miejsce na cenę sprzedaży.",
  "Nad wejściem do Archiwum wisi zakaz używania otwartego ognia. Zamiast pochodni wolno tu nosić osłonięte latarnie."
 ],
 "347": [
  "W szyjce kolby utkwiło kilka nasion anyżu. Pęcherzyk pary właśnie unosi je ku górze.",
  "Uczennica zapisała na szkle godzinę rozpoczęcia próby. Co kwadrans zaznacza kreską poziom cieczy.",
  "Pod kolbą pali się równy, błękitny płomień. Płynu w zbiorniku wystarczy jeszcze na długą chwilę."
 ],
 "348": [
  "Do pulpitu przywiązano rysik na sznurku. W desce widać wyżłobienie, w które odkłada go piszący.",
  "W lewym rogu arkusza ktoś tak mocno przycisnął stalówkę, że aż przedziurawił papier.",
  "Na pulpicie leży skarga mieszkańców portu. Proszą o wymianę pękniętych szyb w ulicznych latarniach."
 ],
 "349": [
  "W szczelinę pod księgą wsunęła się cienka koperta. W środku są zasuszone niezapominajki.",
  "Na spodzie pulpitu widać kilka wyżłobień. Stolarz przesuwa podpórkę zależnie od grubości księgi.",
  "Od strony świecy drewno nabrało ciemnej barwy. Przez lata wosk wsiąkał w ten sam narożnik pulpitu."
 ],
 "350": [
  "Na półce stoją buteleczki z olejkami. Na każdej zielarka namalowała inny kwiat.",
  "Pod ladą suszą się korzonki tataraku. Wciąż czuć od nich muł z brzegu rzeki.",
  "W koszu przy ladzie pachnie lawendą. Zielarka sprzedaje ją w małych woreczkach do szaf z bielizną."
 ],
 "351": [
  "Kamienna wnęka osłania świecę od wiatru. Na czubku knota połyskuje kropla roztopionego wosku.",
  "Ktoś owinął świecę paskiem papieru. Można na nim jeszcze odczytać imiona zaginionych na rzece.",
  "Obok starego ogarka stoi nowa świeca. Oba knoty stykają się w jednym płomieniu."
 ],
 "352": [
  "Spod tabliczki wygląda koniec źdźbła. Wróble wcisnęły między deski pół garści słomy.",
  "Pod strzałką wskazującą przystań widnieje rozkład kursów promu. Ostatni odpływa przed zmierzchem.",
  "Na słupie zawieszono mały hak. Po zmroku stróż wiesza tu lampę dla wracających z zajęć."
 ],
 "353": [
  "Na mapie przy kilku przystaniach widać znak koperty. W tych portach kapitan przekazuje pocztę na ląd.",
  "Przy zakolu rzeki kapitan poprawił głębokość toru wodnego. Najpłycej jest tuż przed śluzą.",
  "Latarnie na mapie oznaczono złotą farbą. W blasku świecy sternik widzi je wszystkie naraz."
 ],
 "354": [
  "Przy kloszu wisi sierp księżyca. Najwyższy punkt łuku nad lampą wygładziły pazurki wróbli.",
  "Na szybkach lampionu widać ślady po szmatce. Ktoś bardzo starannie starł z nich kurz, nawet przy samej oprawie.",
  "Na dnie lampionu wciąż jest oliwa. Gruby knot pozostał biały aż po sam czubek."
 ],
 "355": [
  "Z pokładu statku widać cyfry wycięte na ramieniu żurawia. Oznaczają największy ciężar, jaki wolno nim podnosić.",
  "Na linie dźwigu ktoś narysował kredą jasną kreskę. Gdy dojdzie do krążka, skrzynia znajdzie się na wysokości pomostu.",
  "Krążek piszczy przy każdym obrocie. Tuż obok leży otwarta puszka ze smarem."
 ],
 "356": [
  "Złotniczka wyłożyła szlifowane kamienie na ciemnej tkaninie. Najmniejszy mieści się w oczku pierścionka.",
  "Na stole leżą odważniki tak małe, że złotniczka zdejmuje je z szalki pęsetą.",
  "Pod lupą widać drobne pęcherzyki powietrza. Złotniczka oprawiła w srebro kawałek barwionego szkła."
 ],
 "357": [
  "Od wewnątrz do szkła przylgnęło ziarenko piasku. Reszta piasku przesypała się już do dolnej bańki.",
  "Podstawa klepsydry nosi znak Domu Miar. Przesypanie całego piasku trwa dokładnie kwadrans.",
  "W wypukłym szkle odbija się plac przed Gabinetem. Widać w nim nawet podstawę skrzydlatego kryształu."
 ],
 "358": [
  "Na kamieniu zostały resztki mąki i kilka ciemnych łusek. Ostatnio mielono tu grykę.",
  "Obok żaren leży garść zboża. Zanim młynarz przyjmie cały ładunek, rozciera próbkę w palcach.",
  "Górny kamień jest ciepły od tarcia. Wokół otworu unosi się zapach świeżo zmielonego ziarna."
 ],
 "359": [
  "Pszczoły przynoszą do ula jasny pyłek. Takim samym pyłkiem obsypane są kwiaty w pobliskim sadzie.",
  "Na słomianym daszku widać dwa odcienie słomy. Jaśniejszą część pszczelarz dołożył tej wiosny.",
  "U wylotu ula pszczoły poruszają skrzydłami. W ten sposób chłodzą wnętrze w upalne dni."
 ],
 "360": [
  "W zagłębieniach kamiennego kwiatu zebrała się deszczówka. Na mokrej krawędzi widać ślady wróblich łapek.",
  "Ktoś poprawił datę pod imieniem rycerza. Pod ostatnią cyfrą da się jeszcze wyczuć starą kreskę.",
  "Spod podstawy cokołu wystaje żelazny klin. To on dzwoni, gdy po bruku przejeżdża ciężki wóz."
 ],
 "361": [
  "Na dolnym kamieniu żaren widać rozgniecione żyto. W rowkach zostały jeszcze łuski ziaren.",
  "Przy osi obręcz starła się niemal na wylot. Młynarz dopiero co wymienił klin.",
  "Kamień jest ciepły tam, gdzie ocierał się o drugi. W rowkach na brzegu mąka zdążyła już ostygnąć."
 ],
 "362": [
  "Na sitku konewki utkwiły źdźbła trawy. Spod każdego zwisa kropla wody.",
  "Botaniczka wydrapała na blasze trzy kreski. Każda oznacza porcję wody na jeden rząd sadzonek.",
  "Słońce rozgrzało metalowy uchwyt konewki. Pasek skóry owinięty wokół blachy chroni dłoń ogrodniczki."
 ],
 "363": [
  "Pod rękojeścią młotka szkutnik trzyma kawałek papieru z wymiarami desek na dno łodzi.",
  "Przy dnie skrzynki tkwi zardzewiały gwóźdź. Po drewnie wokół niego widać, jak wysoko sięgnęła kiedyś woda.",
  "Między dłutami leży osełka. Na mokrej powierzchni lśnią drobinki stali."
 ],
 "364": [
  "Spomiędzy gałązek wystają dojrzałe strąki. Na ścieżce za taczką widać rozsypane nasiona.",
  "Pod świeżo ściętymi gałązkami kryje się gruba warstwa zwiędłych liści. Ogrodnik zbierał je od rana.",
  "Trzonek łopaty wytarł się w miejscu, w którym przy każdym podskoku uderza o burtę taczki."
 ],
 "365": [
  "Między szprychami wiruje skrawek papieru. Strzęp oderwał się od afisza na stoisku drukarza.",
  "Do obręczy przywarło błoto z brzegu rzeki. Koła zostawiają na bruku dwa ciemne pasy.",
  "Woźnica przed wyjazdem nasmarował oś. Nadmiar smaru wypłynął przy piaście."
 ],
 "366": [
  "Na planie rynku zaznaczono miejsca dla kupców. W pobliżu bramy zostawiono wolny plac na występy artystów.",
  "Dawny brzeg rzeki zaznaczono przerywaną linią. Przecina środek dzisiejszego składu towarów.",
  "Na marginesie kartograf obliczył wysokość wież. Najwięcej miejsca poświęcił dzwonnicom."
 ],
 "367": [
  "Na występie kolumny widać świeże ślady pazurków. Gołębie siadają tu osłonięte od wiatru.",
  "Na podstawie filaru ktoś ołówkiem podliczył koszt przewozu kamienia. Najdroższa była przeprawa.",
  "Na filarze zachował się uchwyt po starej lampie. Od spodu kamień pociemniał od sadzy."
 ],
 "368": [
  "Jeden koniec liny ciasno owinięto sznurkiem. Na drugim włókna zaczynają się rozplatać.",
  "Lina jest jeszcze mokra od spodu. Tam, gdzie dotykała desek pomostu, przylgnęły do niej drzazgi.",
  "Lina pachnie sosnową smołą. Marynarze nacierają nią konopne włókna, żeby wolniej chłonęły wodę."
 ],
 "369": [
  "Wokół korzeni sadzonek ogrodnik ułożył wilgotny mech, żeby ziemia nie wyschła w drodze.",
  "Z uchwytu zwisa tabliczka z datą siewu. Sadzonki z jednego dnia różnią się wysokością o pół dłoni.",
  "Wiklinę od środka wyłożono mokrym płótnem. Ziemia przy korzeniach wciąż jest chłodna."
 ],
 "370": [
  "W wiklinowej budce śpi kot. Pod łapką trzyma sznurek, którym jeszcze przed chwilą się bawił.",
  "Na miseczce zostały same ości. Kot zwinął się w kłębek i zasłonił nos ogonem.",
  "Gdy odezwał się dzwon, kot poruszył uchem. Nawet nie otworzył oczu."
 ],
 "371": [
  "Między deskami ławki utkwił zwiędły płatek. Nad oparciem kwitnie krzew róży.",
  "Zeschłe kwiaty obcięto tuż nad pierwszym liściem. Spod każdego cięcia wyrasta nowy pęd.",
  "Pierwsze promienie słońca ogrzewają płatki róż. W cieniu pod ławką na kolcu wciąż wisi kropla rosy."
 ],
 "372": [
  "Na kramie leży otwarty zielnik. Przy ilustracji dębu ktoś zostawił prawdziwy żołądź.",
  "Na kramie leży podręcznik rachunków dla kupców. Książkę otwarto na tabeli miar i wag portowych.",
  "Przy brzegu otwartej książki widać ślad po świecy. Płomień przepalił trzy kartki na wylot."
 ],
 "373": [
  "W dolnym rzędzie wisi kluczyk do skrytki na listy z barek. Mosiądz jest gładki od palców.",
  "Pod każdym haczykiem zapisano, który zamek otwiera dany klucz. Na drzwiczkach dyżurny notuje godziny wydania i zwrotu.",
  "Końce najdłuższych kluczy ocierają się o drewno. W deskach pod nimi widać wąskie łuki."
 ],
 "374": [
  "Między witkami miotły rozpięta jest pajęczyna. Zaplątały się w nią maleńkie nasiona brzozy.",
  "Jeden z zębów wideł skrzywił się przy samej końcówce. W załamaniu tkwi drobny kamień.",
  "Na trzonku miotły ktoś wypalił znak klasztoru. Tak samo oznaczono stojące obok widły."
 ],
 "375": [
  "Między deskami wystaje słoma, którą kupcy obkładają kruche towary na czas podróży.",
  "Znak na wieku wskazuje, którą stroną do góry ma stać skrzynia. Dwie liny podtrzymują ją w tej pozycji.",
  "Wewnątrz dźwięczą gliniane dzbanki. Zza jednej z desek wystaje słoma, którą wyłożono skrzynię."
 ],
 "376": [
  "Z kurka beczki zwisa kropla piwa. Na stołku obok stoi świeżo napełniony kufel.",
  "Na pokrywach wypisano daty warzenia. Gospodarz najpierw otwiera najstarszą beczkę.",
  "Nad szynkiem pachnie dębowym dymem. W gospodzie wciąż suszą słód nad ogniem."
 ],
 "377": [
  "Igła kompasu pokazuje północ. Na obrzeżu astronom dopisał nazwy wiatrów z każdej strony świata.",
  "Mosiężna pokrywa nosi ślad słonej wody. Przy zawiasie widać imię statku, na którym służył dawny właściciel.",
  "Kiedy odezwał się dzwon, zadrżało szkiełko kompasu. Igła nadal wskazuje północ."
 ],
 "378": [
  "Wokół szpuntu pachnie wiśniami. Na wieku gorzelnik zapisał rok zbioru owoców.",
  "Na klepce wyryto pojemność beczułki. Obok widnieje znak kontroli Domu Miar.",
  "Spod nieszczelnego kurka skapuje spirytus. Wypalony na drewnie napis ostrzega przed ogniem."
 ],
 "379": [
  "Ktoś dosłodził wodę w dzbanku miodem. Zapach zdążył już zwabić dwie pszczoły.",
  "Na dnie każdego kubka osiadły listki mięty. Taki sam napar został w dzbanku.",
  "Na polewie dzbanka widać sieć drobnych pęknięć. Ktoś nalał do zimnego naczynia wrzątku."
 ],
 "380": [
  "Tuż przy uchwycie pająk utkał sieć. Wśród nitek zaplątał się biały puch z topoli.",
  "Łożysko korby wymieniono na wiosnę. Na świeżym drewnie kołodziej zostawił swój znak.",
  "Ktoś puścił korbę w połowie obrotu. Nad studnią wciąż słychać cichy zgrzyt zapadki."
 ],
 "381": [
  "Spod serwety wystaje kawałek ciemnego chleba. Z koszyka pachnie kminkiem.",
  "Pod uchwytem wisi znaczek przewoźnika. Za tak mały bagaż pasażer nie płaci na promie.",
  "Do wikliny przyczepiła się garść wełny. W środku ktoś starannie zabezpieczył na drogę szklane naczynie."
 ],
 "382": [
  "Ze szwu na ramieniu manekina wystaje słoma. Płótno rozdarło się przy ostatnim ciosie.",
  "Na piersi manekina starsi uczniowie narysowali tarczę. Po śladach ciosów można odtworzyć przebieg ostatniej lekcji.",
  "Hełm na drewnianej głowie głośno brzęczy od każdego trafienia. Na skroni blacha już się wgięła."
 ],
 "383": [
  "Na sznurze schną chustki i koszule. Z jednej kieszeni wystaje źdźbło słomy.",
  "Róża oznacza pranie każdego klienta innym kolorem nici. Znaki wszywa od wewnątrz, tuż przy mankietach.",
  "W zagłębieniu mokrego płótna zebrała się woda. Słońce prześwieca przez nią jak przez cienkie szkło."
 ],
 "384": [
  "Na samym wierzchu leży mała koszula. Ktoś starannie wyhaftował na kołnierzyku dwa zające.",
  "Każdy stos prześcieradeł przewiązano tasiemką z numerem sali. Płótno jeszcze pachnie ługiem.",
  "Na dnie kosza leży rozgrzana cegła owinięta lnianym ręcznikiem. Siostry ogrzewają w ten sposób stopy chorych."
 ],
 "385": [
  "Na stołku czekają dwa kufle. Na uchu jednego z nich został odcisk palca pobrudzonego mąką.",
  "Wewnątrz obu kufli wyryto kreskę. Karczmarz odmierza gościom piwo, zanim dopełni naczynia pianą.",
  "Przy uderzeniu dzwonu w obu kuflach zadrżała piana. Na stołek spłynęło kilka kropel piwa."
 ],
 "386": [
  "Najmniejszy odważnik waży jeden łut. Na jego podstawie widać jeszcze nitki szafranu z ostatniego ważenia.",
  "Odważniki mają tegoroczny znak kontroli Domu Miar. Najcięższy trzeba podnosić za mosiężny uchwyt.",
  "Zagłębienie w podstawie ciężarka wypełnia ołów. Wciąż widać ślad po kropli, która zastygła na brzegu formy."
 ],
 "387": [
  "Z węższego dzbanka wystaje gałązka mięty. Liście ledwie dotykają wody.",
  "Większy dzban służy do noszenia wody. Mniejszy ma w środku podziałkę do odmierzania porcji.",
  "Po lekkim stuknięciu jeden z dzbanów dźwięczy, drugi wydaje głuchy odgłos. Ten drugi ma pęknięcie u podstawy."
 ],
 "388": [
  "Na wodzie pływają plewy. Przy samym brzegu koryta widać kilka niepogryzionych ziaren owsa.",
  "Na wewnętrznej stronie desek osiadł jasny nalot. Widać po nim, do jakiej wysokości zwykle nalewają wody.",
  "Zanurzony w wodzie koniec deski zamienił się w próchno. Na wierzchu drewno wciąż wygląda zdrowo."
 ],
 "389": [
  "Na dolnych płatkach osiadła rosa. W każdej kropli widać żółte ziarenka pyłku.",
  "Na łodyżkach osiadł jasny osad. Wysokość białej smugi zdradza, dokąd wiosną sięga woda.",
  "Na kwiatach tuż przy źródle krople rosy zamieniły się w lód. Kilka kroków dalej płatki są już suche."
 ],
 "390": [
  "Wyrzeźbiony nad studnią kwiat ma cztery płatki. Pod jednym jaskółki zaczęły lepić gniazdo.",
  "Na kamieniu wyryto rok budowy studni i dwie daty napraw. Ostatnia przypada na rok wielkiej powodzi.",
  "W zworniku osadzono żelazne ucho. Gdy wiadro uderza o cembrowinę, cały łańcuch drży aż po sam łuk."
 ],
 "391": [
  "Pod daszkiem kramu wisi lampka. Jej uchwyt nosi ślady sadzy, a w zbiorniku zostało jeszcze trochę oliwy.",
  "Na szkle lampki odcisnęły się litery. Drukarz przetarł klosz świeżą odbitką.",
  "Knot przycięto krótko. Na płótnie nad lampką widać łatę ze śladami nadpalenia wokół szwów."
 ],
 "392": [
  "Między płytami cokołu wyrosła kępka trawy. Spływa na nią woda z dolnej misy.",
  "Na kamieniu osiadł jasny nalot. Im bliżej dolnej misy, tym grubszą tworzy warstwę.",
  "W kamiennej wnęce pod misą echo kroków na placu miesza się z szumem wody."
 ],
 "393": [
  "Na skraju lady leżą skrawki lnu. Przekupka sprzedaje je ogrodnikom, którzy szyją z nich woreczki na nasiona.",
  "Łokieć kupiecki przywiązano do lady. Na obu końcach widnieje wypalony znak Domu Miar.",
  "W najcieńszym płótnie prześwituje każdy węzełek. Z takiego lnu krawcy szyją koszule dla chorych."
 ],
 "394": [
  "Na kamieniu wykuto lilię. W głębi środkowego płatka zachowała się odrobina błękitnej farby.",
  "Pod znakiem kwiatu kamieniarz zostawił swoje inicjały. W zagłębieniach liter zachowała się resztka farby.",
  "W zagłębienia po dłucie spłynął wosk z kapliczki. Kwiat ma przez to płatki gładkie jak porcelana."
 ],
 "395": [
  "Na brzegu kufla usiadła osa. Zwabił ją słodki zapach miodu na dnie naczynia.",
  "Oba kufle są równie wysokie. Jeden ma jednak dno grube na dwa palce.",
  "Ktoś stuknął kuflem o kufel. Z rysy na brzegu jednego z nich właśnie odpada okruszek gliny."
 ],
 "396": [
  "W obu donicach kwitną te same kwiaty. Na jednym kielichu wisi pszczoła oblepiona pyłkiem.",
  "Ziemia w donicach jest jeszcze ciemna od wody. Ogrodnik zdążył podlać obie przed rozpoczęciem targu.",
  "Wśród kwiatów na skraju cokołu widać małą wnękę. Na jej dnie zastygł wosk z wypalonej świecy."
 ],
 "397": [
  "Spod liści zwisa cienki wąs pnącza. Okręcił się już dwa razy wokół szczebla oparcia.",
  "Na ławce ktoś wyciął trzy daty. Przy pierwszej widnieją dwa imiona, przy drugiej trzy, przy ostatniej cztery.",
  "Z ławki widać dach Domu Echa. Łuk nad siedziskiem odbija nawet ciche tony dochodzące zza muru."
 ],
 "398": [
  "W wełnie zostało kilka rzepów. Jeden zaczepił się o krawędź kosza i wyciągnął na zewnątrz długie pasmo runa.",
  "Z wierzchu wełna jest sucha, a na dnie kosza wciąż mokra. Po wysuszeniu będzie ważyć znacznie mniej.",
  "Kosz stoi tuż pod okapem kramu. Na białym runie osiadła garść sadzy z kominów."
 ],
 "399": [
  "U podstawy świecy ktoś zatopił w wosku zasuszony bratek. Przez cienką warstwę wosku prześwitują płatki.",
  "Długi knot zdążył zwinąć się w pętelkę. Świeca paliła się tu przez większą część nocy.",
  "Płomyk chyli się ku nagrobkowi. W zagłębieniu kamiennego krzyża widać nikły odblask."
 ],
 "400": [
  "Na ziemi wokół łodyżek widać łupiny nasion. Wśród kwiatów wyrosło kilka źdźbeł żyta.",
  "Otwór w dnie donicy zatkał się ziemią. Między łodygami wciąż stoi woda po porannym podlewaniu.",
  "Od strony obelisku liście zachowały jędrność. Te wystawione na słońce zaczęły się zwijać."
 ],
 "401": [
  "W dzbanie pachnie jabłkami i miętą. Na powierzchni napoju unosi się cienki plasterek owocu.",
  "Na glinianym uchu widnieje znak garncarza. Tak samo oznacza on dzbany dla gospód na nabrzeżu.",
  "Nad szyjką unosi się para. Ktoś przed chwilą dolał do wina gorącej wody z imbirem."
 ],
 "402": [
  "Trzmiel wsunął się między płatki róży. Z kwiatu wystaje tylko prążkowany odwłok.",
  "Na różach osiada mgiełka z fontanny. Po jednej stronie ławki deski są już całkiem mokre.",
  "Na młodym pędzie zaczepił się skrawek nut. Na zachowanym fragmencie widać ostatnie dwa takty."
 ],
 "403": [
  "Z samego dna kosza pachnie miętą. Na wierzchu leżą pęczki związane po trzy.",
  "Zielarka przekłada świeże liście wilgotnym płótnem. Dzięki temu do wieczora zachowują jędrność.",
  "Na dnie kosza została garść rumianku. Przy uchwycie wisi kwit za zioła odebrane rano przez siostry z Lecznicy."
 ],
 "404": [
  "W mydlanej bańce na powierzchni wody odbijają się dachy domów po drugiej stronie placu.",
  "Najniższa obręcz wżarła się w drewno. Po każdej wymianie bednarz zakładał ją odrobinę wyżej.",
  "Nad balią unosi się para. W ciepłej wodzie praczka namoczyła kawałki szarego mydła."
 ],
 "405": [
  "O wystającą obręcz beczułki zaczepił się skrawek fartucha. Na płótnie bieleje mąka.",
  "Na spodzie beczułki zachował się napis „Sól”. W szczelinach między klepkami widać białe kryształki.",
  "Na klepkach widać wypalony znak gospody. Kiedyś beczułka służyła do przewozu piwa."
 ],
 "406": [
  "Gałązka szałwii zaczepiła o róg ogłoszenia. Przy każdym podmuchu liście ocierają się o papier.",
  "Z kilku łodyżek oberwano dolne liście. W porcie naciera się nimi ryby przed wędzeniem.",
  "Kamienie przy murze nagrzewają się od rana. Liście szałwii po tej stronie donicy pachną najmocniej."
 ],
 "407": [
  "Na sznurze przy dzwonku widać drugi, niższy węzeł. Teraz nawet najmłodsi uczniowie mogą go dosięgnąć.",
  "Na drewnie pod gwiazdą ktoś zapisał porządek wykładów. Dziś pierwsze zajęcia dotyczą prawa rzecznego.",
  "Serce dzwonka niemal dotyka krawędzi kielicha. W metalu zachowało się echo jednego uderzenia."
 ],
 "408": [
  "Za pierścieniem w kamieniu tkwi kosmyk końskiej grzywy. Tu czekają wierzchowce posłańców.",
  "Rdzawy zaciek pod pierścieniem sięga aż do bruku. Przy samej ziemi zachowała się druga, dawno zamurowana obręcz.",
  "Gdy przez most przejeżdża ciężki wóz, luźny pierścień uderza o kamień. Na filarze zostało po nim płytkie wgłębienie."
 ],
 "409": [
  "W najwyższej świecy zastygł drobny pyłek. Wosk pachnie lipowym miodem.",
  "Wszystkie trzy świece były początkowo równej długości. Najniższa pali się od świtu.",
  "Płomień środkowej świecy jest wyższy od pozostałych. Na białym obrusie osiadły dwie drobinki sadzy."
 ],
 "410": [
  "Na tablicy wisi zaproszenie na lekcję botaniki dla dzieci ze szkoły na Starym Rynku. Zajęcia mają się odbyć w szklarni.",
  "Na zaproszeniu na wykład o konserwowaniu żywności ktoś dopisał, że zostały już tylko miejsca stojące.",
  "Na tablicy wisi zawiadomienie o odwołaniu porannego wykładu mistrza Erazma. Kartkę przypięto na ogłoszeniu o egzaminach."
 ],
 "08": [
  "Z najniższego liścia bluszczu zwisa kropla rosy. Pod liściem błyszczy cienka szklana rurka.",
  "Na cembrowinie zostały mokre kręgi po trzech cebrach. Przed targiem handlarze myją tu deski straganów.",
  "W głębi studni rozbrzmiewa słabe echo. Słychać jeszcze ostatnie uderzenie dzwonu."
 ]
};
const threshold40={
 "17": "Na stopniach Archiwum widać ślad po wielkiej powodzi. Od tamtej pory najstarsze księgi przechowuje się na piętrze.",
 "24": "W szczelinach kamiennego progu zastygł wosk ze świec, które wierni przynoszą do kaplicy.",
 "28": "Obok wejścia na Pocztę stoją klatki z gołębiami. Ptaki roznoszą po całym mieście pokwitowania z sortowni.",
 "32": "Przy gospodzie Pod Trzema Groszami okna kuchni wychodzą na rzekę. Z progu widać drogę od mostu.",
 "36": "Farba na stopniu jest jeszcze lepka. Drukarze właśnie wynieśli z warsztatu świeży nakład gazety.",
 "49": "Na tablicy przy wejściu do Kolegium widnieją nazwiska mistrzów i godziny ich wykładów.",
 "51": "Na drzwiach Gabinetu mistrza Erazma widnieje znak płomienia. Zwykle rozgrzewa metalową klamkę.",
 "55": "Na drzwiach Biblioteki wywieszono zasady wypożyczania ksiąg. Odbiór każdego tomu trzeba potwierdzić własnoręcznym podpisem.",
 "62": "Na murze przy wejściu do Wieży Snu zaznaczono strony świata. Z tego miejsca obserwatorzy śledzą ruch gwiazd.",
 "65": "Z Domu Echa biegną pod ulicami rury głosowe. Rozprowadzają po mieście sygnały dzwonów.",
 "71": "Wejście do dzwonnicy wyłożono filcem. Chroni szklany dzwon przed drganiami, kiedy zamykają się ciężkie drzwi.",
 "74": "Na futrynie Sali prób widać kilka przypalonych miejsc. Najświeższe ślady są na wysokości dłoni uczniów.",
 "81": "Przy drzwiach Laboratorium wisi wykaz przyrządów. Badacze mogą wypożyczać je do swoich pracowni.",
 "97": "Na kamieniu przy wejściu do Domu Miar wyryto wzorzec łokcia. Kupcy sprawdzają tu długość swoich miarek.",
 "101": "Między deskami przy wejściu do magazynu tkwią rybie łuski i kryształki soli.",
 "113": "Na dziedzińcu przed Komorą celną przewoźnicy kwitują odbiór zapłaty za dostarczony towar.",
 "117": "Na progu szopy zastygły krople smoły. Rybacy uszczelniają tu kadłuby łodzi.",
 "124": "Od drzwi destylarni aż do rynsztoka ciągnie się strużka wody o zapachu jałowca. Z zakładu wypływają popłuczyny po myciu kadzi.",
 "129": "W rowkach kamiennego progu młyna zalega mąka. Od strony kanału widać, gdzie zamokła od rozprysków wody.",
 "140": "Pod drzwiami spichlerza widać rozsypane ziarno i drobne ślady mysich łapek.",
 "142": "Od strony portu do dzwonnicy prowadzi wąskie wejście. Tędy dzwonnik dostaje się do liny Dzwonu Mgły.",
 "145": "Na szybach oranżerii skrapla się para. Przez prześwity widać posadzone w rzędach drzewka.",
 "158": "Przy furcie klasztornej stoją kosze na chleb. Bracia wypiekają go dla mieszkańców dzielnicy.",
 "160": "Dzwon Ogrodów wzywa ogrodników na zmianę. Dźwięk niesie się nad stawem aż do szklarni.",
 "170": "W szczelinach progu warsztatu połyskują mosiężne opiłki. Czeladnik wymiótł je spod stołu na ulicę.",
 "174": "Na wysokości bioder obie strony futryny są wytarte. To tędy sanitariusze wnoszą chorych na noszach.",
 "177": "Z boku Świątyni stoi drabina. Z najwyższego szczebla można dosięgnąć lampy na murze.",
 "185": "Przy wejściu do Krypty wywieszono przepisy spadkowe. W tym miejscu Gildia rozpatruje sprzeciwy wobec wykonania testamentu.",
 "01": "Nad tarczą zegara gromadzą się ptaki. Na gzymsie widać gałązki, które przyniosły na gniazdo.",
 "04": "To dzwon targowy. Jedno uderzenie otwiera handel na rynku, a dwa oznaczają koniec targu.",
 "05": "Na drzwiach Ratusza wywieszono porządek obrad. Pod każdym punktem widnieje nazwisko urzędnika odpowiedzialnego za sprawę.",
 "09": "Przy wejściu do Apteki suszą się zioła. Do każdego pęczka przywiązano karteczkę z nazwą rośliny i datą zbioru."
};
const special={
 "22": [
  "Na mankiecie kuglarza został okrągły ślad kredy. Tak samo wyglądają ślady na jego dłoniach.",
  "Plac, na którym występuje kuglarz, leży przy drodze z portu na rynek.",
  "Kiedy od strony portu rozlega się dzwon, kuglarz na chwilę przerywa występ."
 ],
 "84": [
  "Na etykiecie fiolki widnieje nazwa leku z Apteki i dawka dla chorego.",
  "Na karcie oględzin lekarz zapisał wiek Iwa z dokumentów. Obok zanotował, na ile lat wyglądał zmarły.",
  "W fiolce drży pojedyncza kropla. Porusza się w równych odstępach, jakby miała własne tętno."
 ],
 "98": [
  "Na otwartej stronie są tylko dostawy rzeczne. Przesyłki pocztowe wpisuje się do osobnego rejestru na rynku.",
  "Obok daty ostatniej dostawy Iwo postawił ołówkiem znak zapytania.",
  "To spis ładunków, które przywieziono do portu. W księdze nie odnotowuje się sygnałów dzwonów."
 ],
 "116": [
  "Na liczydle kobieta sumuje opłaty portowe. Każdy rząd paciorków odpowiada innej jednostce wagi.",
  "Marta porównuje liczbę skrzyń w magazynie z ostatnim wpisem w księdze.",
  "Kiedy od strony dzwonnicy rozlegają się trzy uderzenia, kobieta na chwilę przestaje liczyć."
 ],
 "180": [
  "Na szczeblach nie widać złotego pyłu ani śladów ptasich łapek.",
  "Ze szczytu drabiny widać drogę przez Ogrody. Samą sadzawkę zasłania mur.",
  "Przy pasie latarnika widać zapasowy knot i szczypce do zdejmowania gorących kloszy."
 ]
};
function observation(s,v,a,spot){
 const m=+s.mission-1,card=interiors[v];
 if(spot!=null){
  if(spot===card.spots.length-2)return card.detail[m];
  if(spot===card.spots.length-1)return card.near[m];
  if(spot<3)return card.traces[spot];
  return card.people[spot-3];
 }
 const actor=locals37[v];
 if(a==='spirit'&&!actor)return 'Tym czarem można odczytać tylko myśli żywej osoby.';
 if(objects39[v])return objects39[v][m];
 if(actor&&['spirit','pulse','memory'].includes(a)&&!story(s).steps.some(x=>x.t===v&&x.a==='spirit'))return '„'+actor[1]+'”';
 if(special[v])return (a==='eye'?actor[0]+'\n\n':'')+special[v][m];
 if(actor)return actor[0];
 if(card)return threshold40[v]+'\n\n'+(access(s,v)?'Karta wnętrza · '+card.name:'Drzwi są zamknięte. Gildia nie ma jeszcze prawa wstępu.');
 return 'W tym miejscu strumień czasu nie zachował żadnego śladu.';
}
function evidenceText(state,s,x){
 const st=story(s),c=chapter(s),next=st.chapters?.[c];
 const granted=st.steps.find(t=>t.card!=null&&!access(state,t.t)&&access(s,t.t)&&t.need.includes(x.id));
 const extra=granted?'\n\nKarta wnętrza · '+interiors[granted.t].name:
 (x.id==={'01':'pair','02':'scale','03':'relay'}[s.mission]?'\n\nStraż przyznała Gildii prawo wstępu do miejskich budynków. W niektórych miejscach nadal będzie potrzebna osobna przepustka.':'');
 const message=next&&c!==x.chapter&&next[4]?'\n\n'+next[4]:'';
 return x.text+extra+message;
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
  if(s.evidence.length!==st.steps.length||arr.some(v=>!root.ARData.places[v]))return fail('Rada przyjmie raport, gdy zbierzecie wszystkie dowody i odpowiecie na cztery pytania.');
  s.votes[p]=arr.join(' · ');
  if(Object.keys(s.votes).length<s.count)return finish('Raport przyjęty','Rada czeka jeszcze na ustalenia pozostałych magów.');
  if(new Set(Object.values(s.votes)).size>1)return finish('Rozbieżne zeznania','W raportach pojawiły się różne odpowiedzi. Porównajcie je z wpisami w Kronice.');
  if(arr.join()!=st.answers.join()){s.votes={};return finish('Rada prosi o wyjaśnienia','W raporcie coś się nie zgadza. Po porównaniu odpowiedzi z Kroniką możesz złożyć go ponownie.');}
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
  if(!card||a!=='eye'||!Number.isInteger(e.spot)||!card.spots[e.spot])return fail('W kręgu nie widać żadnego szczegółu z tej karty.');
  if(!access(s,v))return fail('Drzwi są zamknięte.','Brak dostępu');
 }
 const candidates=st.steps.filter(x=>x.t===v&&power(s,x.a)===a&&(inside?(x.card===e.spot||x.also?.includes(e.spot)):x.card==null));
 const x=candidates.find(x=>ready(s,x));
 if(!x){
  const old=candidates.findLast(x=>s.evidence.includes(x.id));
  if(old)return {state,result:{ok:true,cached:true,title:old.q,text:old.text,clues:[],step:old.id,action:a,target:v,animation:old.a,mission:s.mission,fx:old.a,spot:e.spot}};
  const place=root.ARData.places[v];
  if(!place)return fail('Zebrane ślady nie układają się w taką całość. W Kronice znajdziesz opis każdego odkrycia.','Trop się urywa');
  if(a==='use')return fail('Kropla spływa po ściance z powrotem do fiolki. Mikstura na to nie zadziała.');
  const key=[inside?'W37':'M37',s.mission,v,a,e.spot,card&&access(s,v)].join('/');
  const title=inside?card.name+' · '+card.spots[e.spot][2]:place[0];
  const text=observation(s,v,a,e.spot);
  if(s.seen[key]||candidates.length)return {state,result:{ok:true,cached:!!s.seen[key],title,text,target:v,spot:e.spot,action:a,animation:a,mission:s.mission}};
  s.seen[key]=true;const out=finish(title,text,v);out.result.spot=e.spot;out.result.mission=s.mission;return out;
 }
 if(a==='deduce'&&(!Number.isInteger(e.choice)||e.choice!==x.correct))return fail(x.options[e.choice]?.[1]||'Które wyjaśnienie pasuje do wszystkich śladów?','Dowody temu przeczą');
  if(a==='draw'&&!G.validDrawing(v,e.edges))return fail('Linie znaku gasną jedna po drugiej. Ich układ różni się od wzoru w księdze.');
 if(a==='learnRune'&&e.sequence?.join()!==G.runeSpells.seal.sequence.join())return fail('Ostatnia runa gaśnie. W tej kolejności znaki nie utworzą pieczęci.');
 if(a==='workshop'&&!e.items.every(i=>s.items.includes(i)))return fail('Brakuje składnika.');
 if(a==='brew'){
  const r=G.recipes[v];
  if(e.items?.join()!==r.physical.join()||(e.virtual||[]).join()!==r.virtual.join()||r.temp!==e.temp||r.stir!==e.stir||r.power!==e.power||![...r.physical,...r.virtual].every(i=>s.items.includes(i)))return fail('Na dnie butli osiada szary proszek. Coś poszło nie tak. Składniki ocalały, można powtórzyć próbę.');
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
root.Case={evidenceText,observation,interiors,access,unlocked,chapter,deck,powers,summary,title,sealReady,initial,skills,roles,can,owner,tracks,apply,story,power,available,fields,hint};
if(typeof module!=='undefined')module.exports=root.Case;
})(globalThis);
globalThis.Stories={
 "01": {
  "title": "Przesyłka za pokwitowaniem",
  "desc": "O jedenastej czterdzieści siedem ktoś odebrał przesyłkę Hilarego. Poczta ma pokwitowanie, pieczątkę i całkowitą pewność, że nie popełniła błędu. Hilary ma alibi. Od rana przegrywa w szachy.",
  "questions": [
   "Kto wniósł złotolist na rynek?",
   "Z kim zderzył się posłaniec?",
   "Kto zaniósł zgubę do fontanny?",
   "Gdzie znaleziono złotolist po wykiełkowaniu?"
  ],
  "answers": [
   "06",
   "22",
   "44",
   "193"
  ],
  "order": [
   "07",
   "22",
   "03",
   "31"
  ],
  "events": {
   "22": "Kredowy krąg na kaftanie",
   "31": "Woda pod wieczkiem",
   "07": "Cały sznur na torbie",
   "03": "Wosk na dłoni Jana"
  },
  "ending": "Hilary ułożył trzy nasiona na szachownicy. Jedno dla szkoły, jedno dla szpitala, jedno na podwórze za Pocztą. Tam latem dzieci czekały na listy w pełnym słońcu. Na koniec kupiec przesunął wieżę i spojrzał na przeciwnika. Ten już trzymał w ręku króla.\n\nPo tygodniu na Poczcie pojawił się nowy druk. Pod rubryką „Podpis odbiorcy” przewidziano miejsce na gatunek.",
  "steps": [
   {
    "id": "merchant",
    "a": "eye",
    "t": "27",
    "need": [],
    "group": "Partia o drzewo",
    "q": "Po czym Hilary rozpozna zgubę?",
    "note": "Na zachodnim skraju rynku, między szklarnią a kramem z owocami, kupiec w berecie wskazuje coś ponad głową szachisty.",
    "text": "„Szkatułka z mosiężnym narożnikiem. Na nim pół słońca. Drugie pół mam tutaj”. Hilary pokazuje plombę na dowodzie nadania. „Za drzewo zapłaciłem zimą. Za ławkę w cieniu też”. Jego przeciwnik przycisnął wieżą kawałek papieru.",
    "chapter": 0
   },
   {
    "id": "rook",
    "t": "211",
    "a": "eye",
    "q": "Co przeciwnik Hilarego ocalił przed wiatrem?",
    "note": "Siedzący gracz pilnuje jednocześnie figur i skrawka, który wystaje spod jednej z nich.",
    "text": "Pokwitowanie z godziny 11.47. Tam, gdzie zwykle widnieje podpis, rozchodzą się wachlarzem trzy cienkie kreski. „Posłaniec wrzucił to na planszę. Ruszył mi przy okazji gońca. Proszę uwzględnić to w protokole”. Pod spodem stempel listowy w kształcie liścia.",
    "need": [
     "merchant"
    ],
    "group": "Partia o drzewo",
    "chapter": 0
   },
   {
    "id": "mail",
    "a": "eye",
    "t": "301",
    "need": [
     "merchant",
     "rook"
    ],
    "group": "Partia o drzewo",
    "q": "Który urząd wystawił pokwitowanie?",
    "note": "Przed Pocztą, tuż przy klatce dla gołębi, widać znajomy listek. Na bruku ktoś zostawił dwa listy i torbę.",
    "text": "W skrzynce tkwi wtórnik. Ta sama godzina, ten sam ślad trzech kresek. Na dole ktoś starannie napisał „Reklamacje z tytułu doręczenia przyjmuje się w sortowni”. Do wtórnika przypięto przepustkę.",
    "chapter": 0
   },
   {
    "id": "dispatch",
    "a": "eye",
    "t": "28",
    "need": [
     "mail"
    ],
    "group": "Partia o drzewo",
    "q": "Kto na Poczcie odpowiada za księgę doręczeń?",
    "note": "Za długą ladą, z dala od kolejki, ktoś pochyla się nad papierem z piórem w dłoni.",
    "text": "Pisarz nie zbiera podpisów. Puste rubryki zapełniają się same, bez względu na odległość dzielącą księgę od paczki. Zasady tej usługi zmieściły się na odwrocie koperty. Na razie przytrzymuje ją pieczęć.",
    "card": 6,
    "chapter": 0
   },
   {
    "id": "sack",
    "t": "28",
    "a": "eye",
    "q": "W jakim stanie przesyłka opuściła sortownię?",
    "note": "Przy worku pocztowym tragarz pcha wózek. Sortownia waży na nim każdą przesyłkę, nawet listy miłosne. Podobno dawniej było w nich więcej treści.",
    "text": "Pod kołem wózka wije się papierowa taśma. Pusta szkatułka waży osiem łutów. Przy załadunku do torby Lwa ważyła dziewięć. Ogrodnik na marginesie dopisał „Nasiono bez łuski, jeden łut”.",
    "need": [
     "mail"
    ],
    "group": "Partia o drzewo",
    "card": 2,
    "chapter": 0
   },
   {
    "id": "post",
    "a": "eye",
    "t": "28",
    "need": [
     "dispatch"
    ],
    "group": "Partia o drzewo",
    "q": "Kiedy właściwie pojawia się podpis?",
    "note": "Na ladzie, obok dzwonka, leży płaska koperta z okrągłą pieczęcią. Pisarz zostawił przy niej drobny druk.",
    "text": "„W chwili wyjęcia towaru kwit przejmuje odcisk tego, co dotyka górnej krawędzi szkatułki”. Niżej innym charakterem pisma dopisano „Ostatnim razem był to łokieć”.",
    "card": 9,
    "chapter": 0
   },
   {
    "id": "paper",
    "a": "deduce",
    "t": "paper",
    "need": [
     "post",
     "sack"
    ],
    "group": "Partia o drzewo",
    "q": "Co poczta może udowodnić Hilaremu?",
    "note": "Taśma mierzy ciężar przy załadunku. Tekst na kopercie określa chwilę powstania śladu.",
    "text": "Szkatułka wyruszyła z pełną zawartością. O 11.47 ktoś wyjął nasiono. Żadna z tych informacji nie mówi, że był to Hilary.",
    "correct": 1,
    "options": [
     [
      "Hilary własnoręcznie odebrał paczkę",
      "Regulamin dopuszcza nawet odcisk łokcia. Urząd nie sprawdza tożsamości."
     ],
     [
      "Nasiono opuściło szkatułkę o 11.47",
      "To chwila, w której pojawiły się trzy kreski."
     ],
     [
      "Z sortowni wyszła pusta szkatułka",
      "Taśma wózka wykazuje dodatkowy łut."
     ]
    ],
    "chapter": 0
   },
   {
    "id": "heel",
    "a": "eye",
    "t": "07",
    "need": [
     "paper"
    ],
    "group": "Nim rozsypały się piłki",
    "q": "Co wyróżnia gońca, który wbiegł na rynek od bramy?",
    "note": "Od bramy na południu rynku ciągną się ślady butów. Widać też rozwiane pióro i torbę na pasku.",
    "text": "11:42 · Klamra jest pęknięta. Lew obwiązał klapę sznurem na dwa węzły. Przez szczelinę widać pół słońca na mosiądzu. O prawy obcas zaczepia się koniec sznura. Na kolejnym śladzie brakuje połowy podkówki.",
    "chapter": 1
   },
   {
    "id": "late",
    "a": "eye",
    "t": "06",
    "need": [
     "heel"
    ],
    "group": "Nim rozsypały się piłki",
    "q": "Gdzie urywa się ślad podkutego buta?",
    "note": "Za plecami herolda trop podkutego buta skręca na wschód. Tuż za krosnem znów miga znajome pióro. Do wozu z beczkami zostało już tylko kilka kroków.",
    "text": "Ten sam obcas. Teraz sznur wisi luzem, a klapa odstaje. Lew obiema rękami ściska zawiniątko. Z tyłu kaftana ktoś odcisnął idealnie białe koło, wielkości piłki kuglarza.",
    "chapter": 1
   },
   {
    "id": "herald",
    "a": "past",
    "t": "207",
    "need": [
     "late"
    ],
    "group": "Pauza na oklaski",
    "q": "Dlaczego Lew obejrzał się w biegu?",
    "note": "Na rynku, tuż przy śladach butów, trębacz nabrał tyle powietrza, że kuglarz przezornie cofnął głowę.",
    "text": "Herold dmie w trąbkę. Lew odwraca głowę, następuje na koniec sznura i wpada między artystów. Trębacz widzi, jak oprócz piłek kuglarza w powietrze wylatują dwa mniejsze pakunki.",
    "chapter": 2
   },
   {
    "id": "collision",
    "a": "past",
    "t": "22",
    "need": [
     "herald"
    ],
    "group": "Pauza na oklaski",
    "q": "Co wypadło z torby Lwa?",
    "note": "Przed samym wylotem trąbki zastygły piłki. Kuglarz ma najlepszy widok na plecy posłańca.",
    "text": "11:44 · Kuglarz zderza się z Lwem. Jedna piłka odbija się od kaftana i zostawia na nim kredowy krąg. Z torby wylatuje obwiązany papierem walec, a za nim małe pudełko. Lew chwyta tylko jedną rzecz.",
    "chapter": 2
   },
   {
    "id": "hoop",
    "t": "213",
    "a": "past",
    "q": "Co przeleciało obok małego widza?",
    "note": "Chłopiec z obręczą stał tuż przy lalkarzu. Z tej wysokości dobrze widać, co dzieje się pod nogami publiczności.",
    "text": "Papierowy walec rozrywa się przy upadku. Lew zbiera coś z bruku. Dalej błyska mosiądz i rozlega się głuche „bum”. Pieśniarz wygląda na dotkniętego. To miała być pauza.",
    "need": [
     "collision"
    ],
    "group": "Pauza na oklaski",
    "chapter": 2
   },
   {
    "id": "drum",
    "a": "eye",
    "t": "311",
    "need": [
     "collision",
     "hoop"
    ],
    "group": "Pauza na oklaski",
    "q": "Co odezwało się podczas pauzy?",
    "note": "Za plecami kuglarza, obok lutni i otwartego zeszytu z nutami, widać znajomy listek. Ktoś położył pałeczki na napiętej skórze.",
    "text": "Na skórze, tuż obok listka, widać odcisk mosiężnego narożnika. Półkole, trzy krótkie promienie, a za nimi długa rysa biegnąca w lewo.",
    "chapter": 2
   },
   {
    "id": "broom",
    "a": "eye",
    "t": "202",
    "need": [
     "collision"
    ],
    "group": "Pauza na oklaski",
    "q": "Co zostało na bruku po pośpiesznym pakowaniu?",
    "note": "Przy południowej krawędzi placu, między studnią a obeliskiem, chłopak z miotłą usiłuje zapanować nad skutkami występu.",
    "text": "Między witkami tkwi kawałek papieru z napisem „Kreda dla krawca, dwanaście sztuk”. Na bruku zostało jedenaście białych wgłębień i jedna cała kreda. Chłopak już narysował nią wąsy na własnym bucie.",
    "chapter": 2
   },
   {
    "id": "choice",
    "a": "deduce",
    "t": "choice",
    "need": [
     "broom",
     "drum"
    ],
    "group": "Pauza na oklaski",
    "q": "Który pakunek Lew zabrał w stronę wozu?",
    "note": "Wspomnienie chłopca ustala, co posłaniec zbierał z ziemi. Ślad na skórze pozwala ustalić drogę drugiego przedmiotu.",
    "text": "Lew pozbierał kredę. Gdy klęczał, szkatułka odbiła się od bębna i pomknęła za plecy skrzypka.",
    "correct": 2,
    "options": [
     [
      "Szkatułkę owiniętą papierem",
      "Mosiężny narożnik uderzył w bęben, kiedy Lew jeszcze klęczał."
     ],
     [
      "Obie przesyłki",
      "Tylko jedna została w jego rękach. Drugi pakunek poleciał dalej."
     ],
     [
      "Niepełny pakunek kredy",
      "Jedną kostkę zgarnął uczeń z miotłą."
     ]
    ],
    "chapter": 2
   },
   {
    "id": "pair",
    "a": "connect",
    "t": "07+311",
    "need": [
     "choice"
    ],
    "group": "Pauza na oklaski",
    "q": "Które dwa ślady pozwalają rozpoznać ten sam narożnik?",
    "note": "Pierwszy błysk widać pod klapą torby biegnącego Lwa. Drugi ślad zachowała skóra instrumentu.",
    "text": "Promienie pasują co do milimetra. Odkształcenie skóry zdradza też kierunek lotu. Za skrzypkiem ktoś wyciąga rękę, jakby chciał zatrzymać posłańca.",
    "chapter": 2
   },
   {
    "id": "coat",
    "a": "past",
    "t": "03",
    "need": [
     "pair"
    ],
    "group": "Dłoń wyciągnięta z tłumu",
    "q": "Kto próbował zatrzymać posłańca?",
    "note": "Za plecami skrzypka mężczyzna z koszem próbuje zatrzymać posłańca. Na kaftanie ma jasną łatę, przyszytą na krzyż.",
    "text": "11:45 · Jan, pomocnik introligatora, podnosi szkatułkę i woła za Lwem. W tej samej chwili herold daje znak do oklasków. Jan przekłada pudełko do lewej ręki. Do prawej przylgnął gorący wosk. Szuka czegoś, w czym mógłby schłodzić palce.",
    "chapter": 3
   },
   {
    "id": "walk",
    "a": "eye",
    "t": "44",
    "need": [
     "coat"
    ],
    "group": "Dłoń wyciągnięta z tłumu",
    "q": "Po czym poznać Jana, gdy odwrócił się plecami?",
    "note": "Na lewo od fontanny ktoś pochyla się nad koszem. Na plecach ma taką samą łatę jak ta, którą Jan przyszył z przodu kaftana.",
    "text": "Druga łata, takie same krzywe ściegi. Na prawym mankiecie wciąż lśni kropla wosku. Jan mokrą ręką rozgarnia bułki. Na wiklinowym uchu kosza osiadł złoty pył.",
    "chapter": 3
   },
   {
    "id": "splash",
    "a": "eye",
    "t": "13",
    "need": [
     "walk"
    ],
    "group": "Dłoń wyciągnięta z tłumu",
    "q": "Co zdradza woda w dolnej misie fontanny?",
    "note": "Między Janem a otwartym pudełkiem woda spływa z jednej misy do drugiej. Na samym dole dwa kręgi rozchodzą się z przeciwnych stron.",
    "text": "Od prawego brzegu rozchodzą się kręgi. Tu Jan schłodził palce. Później coś uderzyło w wodę po lewej, tuż przy koszu z pieczywem. W odpływie tkwi odprysk szkła, na powierzchni unosi się maleńkie czarne piórko.",
    "chapter": 3
   },
   {
    "id": "box",
    "a": "eye",
    "t": "31",
    "need": [
     "splash"
    ],
    "group": "Dłoń wyciągnięta z tłumu",
    "q": "Czy szkatułkę otwarto siłą?",
    "note": "Tuż przy stopniach fontanny, po prawej stronie, leży otwarte pudełko. Na bruku przed nim coś się mieni.",
    "text": "11:47 · Zawiasy są całe. Wosk spłynął na bruk, pod wieczko dostała się woda. To, co w środku wyglądało na klejnot, jest połową pustej szklanej łuski. Na brzegu szkatułki trzy rysy układają się w znajomy wachlarz.",
    "chapter": 3
   },
   {
    "id": "empty",
    "a": "matter",
    "t": "31",
    "need": [
     "box"
    ],
    "group": "Co pamięta aksamit",
    "q": "Co było w szkatułce, gdy woda dosięgła aksamitu?",
    "note": "Woda z fontanny wypłukuje złoty pył. Tkanina może przechować kształt tego, co ją osłoniło.",
    "text": "Pod światłem grymuaru aksamit bieleje. Na samym dnie została złota plamka wielkości grochu. Coś okrągłego osłoniło ją przed wodą. Wokół plamki widać cień pękniętej łuski. Jeden z odłamków wędruje do Torby.",
    "chapter": 4
   },
   {
    "id": "velvet",
    "a": "deduce",
    "need": [
     "empty"
    ],
    "t": "velvet",
    "chapter": 4,
    "q": "Co da się już ustalić o znalazcy?",
    "note": "Paczka trafiła do Jana przed otwarciem. Poczta zna chwilę wyjęcia nasiona, a wyściółka zachowała ślad pierwszych kropel.",
    "text": "Nasiono wciąż leżało na aksamicie, kiedy Jan zbliżył szkatułkę do wody. Później zniknęło. To jeszcze nie wystarcza ani do oskarżenia, ani do uniewinnienia znalazcy.",
    "correct": 0,
    "options": [
     [
      "Doniósł nasiono do fontanny",
      "Suche kółko odpowiada kształtowi nasiona."
     ],
     [
      "Zabrał nasiono zaraz po zderzeniu",
      "Woda zmyłaby wtedy cały pył."
     ],
     [
      "Sam wyjął nasiono przy fontannie",
      "Widać, co osłoniło tkaninę. Nie wiadomo jeszcze, kto to zabrał."
     ]
    ],
    "group": "Co pamięta aksamit"
   },
   {
    "id": "clock",
    "a": "timeline",
    "t": "07,22,03,31",
    "need": [
     "empty",
     "velvet"
    ],
    "group": "Co pamięta aksamit",
    "q": "Co nastąpiło między wyjściem Lwa z bramy a pojawieniem się podpisu?",
    "note": "Każda z czterech chwil zostawiła skutek widoczny w następnej. Kolejność rozstrzygają sznur, piłka, wosk i woda.",
    "text": "Od chwili, gdy Lew minął bramę, do otwarcia szkatułki upłynęło pięć minut. Poczta dostała podpis dokładnie w chwili, gdy Jan moczył poparzone palce. Kto jeszcze był wtedy przy pudełku?",
    "chapter": 4
   },
   {
    "id": "thought",
    "a": "spirit",
    "t": "44",
    "need": [
     "clock"
    ],
    "group": "Oko w oko",
    "q": "Czego Jan szukał w koszu?",
    "note": "Najświeższe wspomnienie Jana zostało przy nim po lewej stronie fontanny. Myśl urywa się, gdy podnosi wzrok.",
    "text": "„Przechyliła mi pudełko, a potem jeszcze…”. Łopot skrzydeł. Złota kulka toczy się po wieku i wpada między bułki. Jan sięga do kosza, ale sroka jest szybsza. Odbija się od brzegu szkatułki, nurkuje między bochenki i wzbija się nad fontannę. Siada na latarni.",
    "chapter": 5
   },
   {
    "id": "diary",
    "a": "eye",
    "t": "38",
    "need": [
     "thought"
    ],
    "group": "Oko w oko",
    "q": "Co pozostało na latarni po wizycie ptaka?",
    "note": "Na nabrzeżu, tuż obok ławki otoczonej różami, stoi wysoka latarnia. Pod łapkami sroki połyskuje szklany klosz.",
    "text": "W złotym pyle widać odcisk ptasiej łapki. Trzy palce z przodu, czwarty z tyłu. Na wąskim okuciu klosza zostały już tylko ślady przednich palców. Tylny nie dosięgnął metalu.",
    "chapter": 5
   },
   {
    "id": "footprint",
    "a": "deduce",
    "need": [
     "diary"
    ],
    "t": "footprint",
    "chapter": 5,
    "q": "Dlaczego na pokwitowaniu widać tylko trzy kreski, skoro sroka ma cztery palce?",
    "note": "Szkatułka ma wąski brzeg. Na kloszu widać, jak ptak chwyta się takiej krawędzi. O tym, co trafia na kwit, pisano na odwrocie koperty.",
    "text": "Trzy przednie palce obejmowały brzeg szkatułki, kiedy nasiono stoczyło się do kosza. Tylny zwisał poza krawędzią. Poczta otrzymała najzupełniej prawdziwy podpis i przypisała go niewłaściwemu stworzeniu.",
    "correct": 1,
    "options": [
     [
      "Kwit utrwalił dziób przy wyjmowaniu nasiona",
      "Kiedy sroka chwyciła nasiono dziobem, leżało już w koszu."
     ],
     [
      "Na brzegu oparły się tylko przednie palce",
      "Trzy przednie palce zostawiły na kloszu ten sam wachlarz."
     ],
     [
      "Czwartą kreskę zmyła woda z fontanny",
      "Kwit powstał w sortowni. Wtórnik i egzemplarz Hilarego są identyczne."
     ]
    ],
    "group": "Oko w oko"
   },
   {
    "id": "sunSketch",
    "a": "draw",
    "t": "sun",
    "need": [
     "diary",
     "footprint"
    ],
    "group": "Oko w oko",
    "q": "Który znak przywoła blask złotolista?",
    "note": "Na marginesie grymuaru romb wypuszcza krótki korzeń. Botanicy Gildii nazywają go Odwróconym Słońcem.",
    "text": "Kreski napełniają się światłem. Wyczuwanie magii rozróżni teraz ślad złotolista od zwyczajnego połysku monet i szkiełek.",
    "chapter": 5
   },
   {
    "id": "lamp",
    "a": "spark",
    "t": "19",
    "need": [
     "sunSketch"
    ],
    "group": "Nad dachami",
    "q": "Co świeci przy dziobie sroki nad nabrzeżem?",
    "note": "Sroka przysiadła nad kloszem latarni. To, co trzyma w dziobie, ma ostre krawędzie jak szlifowany kamień.",
    "text": "Złotolist! Na nasionku wciąż tkwi druga połowa szklanej łuski. Sroka obraca zdobycz w dziobie. Przez chwilę w szkle odbija się dach gospody.",
    "chapter": 6
   },
   {
    "id": "inn",
    "a": "spark",
    "t": "23",
    "need": [
     "lamp"
    ],
    "group": "Nad dachami",
    "q": "Czy ptak przelatujący nad gospodą ma wciąż ten sam łup?",
    "note": "Po zachodniej stronie rynku, między szklarnią a dachem gospody, drogę przecina czarno-biały ptak.",
    "text": "Światło pulsuje w tym samym rytmie. Złotolist wypuścił pierwszy korzonek. Otarł się o skrzydło i zostawił na nim smugę, cienką jak włos.",
    "chapter": 6
   },
   {
    "id": "roof",
    "a": "spark",
    "t": "25",
    "need": [
     "inn"
    ],
    "group": "Nad dachami",
    "q": "W którą stronę prowadzi ostatnia smuga?",
    "note": "Nad Archiwum po lewej stronie wieży zegarowej widać srokę w locie. Pod dziobem wciąż błyszczy kropelka złota.",
    "text": "Korzeń jest dwa razy dłuższy. W jego włóknach lśni tarcza zegara. Na wieży, tuż nad tarczą, porusza się gałązka. W zatrzymanym czasie to dość rzadkie zjawisko.",
    "chapter": 6
   },
   {
    "id": "nest",
    "a": "eye",
    "t": "193",
    "need": [
     "roof"
    ],
    "group": "Ciepło pod piórami",
    "q": "Co porusza gałązką nad tarczą?",
    "note": "Z gniazda na wieży zegarowej wystają dwa młode listki. Pomiędzy jajami zostało już niewiele miejsca.",
    "text": "Pęd owija się wokół słomy. Między korzeniami leżą trzy całe jaja. Pod każdym widać osobne złote zgrubienie. Pęknięta łuska otacza wszystkie trzy.",
    "chapter": 7
   },
   {
    "id": "warm",
    "a": "thread",
    "t": "193",
    "need": [
     "nest"
    ],
    "group": "Ciepło pod piórami",
    "q": "Dlaczego kiełek rośnie właśnie tutaj?",
    "note": "W grymuarze żywe zaklęcia widać jak splot nici. Każda nić prowadzi do tego, co ją zasila.",
    "text": "Trzy nitki ciepła biegną od jaj do korzeni. Każda z nich przyspiesza wzrost. Na szczęście przy zielniku w grymuarze nadal tkwi zakładka z przepustką do Apteki.",
    "chapter": 7
   },
   {
    "id": "herbalist",
    "a": "eye",
    "t": "09",
    "need": [
     "warm"
    ],
    "group": "Ciepło pod piórami",
    "q": "Kto potrafi cofnąć wzrost, nie szkodząc pisklętom?",
    "note": "Przy stole z moździerzem aptekarka rozmawia z klientem w kapturze. Za jej plecami zielarz trzyma wagę.",
    "text": "„Nalewka świtu. Tylko proszę ją najpierw nauczyć, co ma cofnąć. Inaczej za tydzień znów będziemy uczyć srokę latać”. Aptekarka zostawiła zapiski na blacie tuż obok moździerza.",
    "card": 3,
    "chapter": 7
   },
   {
    "id": "recipe",
    "a": "eye",
    "t": "09",
    "need": [
     "herbalist"
    ],
    "group": "Ciepło pod piórami",
    "q": "Jak sprawić, żeby nalewka rozpoznała złotolist?",
    "note": "Przy bliższym brzegu stołu w Aptece leży luźna kartka. Po jej lewej stronie rozsypano świeże zioła.",
    "text": "Recepta A01. Potrzebne są czysta rosa ze studni, księżycowe ziele spod Apteki i echo tego, co ma odzyskać dawny kształt. Obraz nasiona sprzed kiełkowania mógł przetrwać w szkle ze szkatułki.",
    "card": 7,
    "chapter": 7
   },
   {
    "id": "crystal",
    "a": "eye",
    "t": "11",
    "need": [
     "recipe"
    ],
    "group": "Tylko do świtu",
    "q": "Co pozwoli wydobyć wspomnienie uwięzione w szkle?",
    "note": "Między Apteką a Archiwum po kamiennych stopniach można podejść do wielkiego kryształu w mosiężnej oprawie. Światło wpada do niego z jednej strony, a wychodzi z trzech.",
    "text": "Pryzmat Gildii, wypożyczony ogrodnikom w zeszłym stuleciu. Do dziś stoi na nim tabliczka „Oddamy w piątek”. Będzie można przejrzeć w nim każdą próbkę.",
    "chapter": 8
   },
   {
    "id": "water",
    "a": "eye",
    "t": "08",
    "need": [
     "recipe"
    ],
    "group": "Tylko do świtu",
    "q": "Gdzie o świcie zbiera się czysta rosa?",
    "note": "Aptekarka zbiera rosę przy studni na Starym Rynku. Jeden ze słupków obrasta bluszcz. O świcie z liści pod daszkiem spływają pierwsze krople.",
    "text": "Między liście wsunięto szklaną rurkę, w której zebrało się kilka kropel rosy. Na dnie nie ma ani śladu studziennego mułu.",
    "chapter": 8
   },
   {
    "id": "herbs",
    "a": "eye",
    "t": "10",
    "need": [
     "recipe"
    ],
    "group": "Tylko do świtu",
    "q": "Które ziele aptekarka zbiera przed świtem?",
    "note": "Na bruku pod Apteką stoją trzy buteleczki. Tuż obok, w glinianej donicy między szklarnią a pryzmatem, rozkwitły kwiaty w kształcie gwiazd.",
    "text": "To księżycowe ziele. Liście zwijają się o świcie wokół kropel soku. Wystarczy ostrożnie rozchylić jeden z nich.",
    "chapter": 8
   },
   {
    "id": "essence",
    "a": "workshop",
    "t": "empty,crystal",
    "need": [
     "crystal"
    ],
    "group": "Tylko do świtu",
    "q": "Którą chwilę zapamiętała szklana łuska?",
    "note": "Odłamek ze szkatułki przechował blask nasiona. Pryzmat w uchwycie stołu oddzieli go od odbicia wody.",
    "text": "W pryzmacie widać całe nasiono tuż przed pęknięciem łuski. Kropla tego światła spływa do fiolki. Esencja echa jest gotowa.",
    "chapter": 8
   },
   {
    "id": "pureWater",
    "a": "workshop",
    "t": "water,crystal",
    "need": [
     "crystal",
     "water"
    ],
    "group": "Tylko do świtu",
    "q": "Czy rosa jest dość czysta, żeby przyjąć echo nasiona?",
    "note": "Szkło pryzmatu zabarwi się nawet od śladu innej rośliny. Do nalewki nadaje się wyłącznie bezbarwna kropla.",
    "text": "Kropla pozostaje przejrzysta. Nie ma w niej ani śladu korzeni. Rosa może przyjąć echo złotolista.",
    "chapter": 8
   },
   {
    "id": "herbTest",
    "a": "workshop",
    "t": "herbs,crystal",
    "need": [
     "crystal",
     "herbs"
    ],
    "group": "Tylko do świtu",
    "q": "Czy liście zebrano dostatecznie wcześnie?",
    "note": "Sok z nocnego zbioru daje w pryzmacie srebrną smugę. Po wschodzie słońca przechodzi ona w szarość.",
    "text": "Na szkle pojawia się cienka srebrna kreska. Liście jeszcze śpią. Lepiej ich nie budzić gorącą wodą.",
    "chapter": 8
   },
   {
    "id": "potion",
    "a": "brew",
    "t": "antidote",
    "need": [
     "essence",
     "pureWater",
     "herbTest"
    ],
    "group": "Tylko do świtu",
    "q": "Jak połączyć składniki bez utraty echa?",
    "note": "Na karcie A01 aptekarka zapisała kolejność próbek, temperaturę, kierunek mieszania i moc płomienia. Esencja czeka w Torbie.",
    "text": "Rosa cofa się po ściankach naczynia. Srebrna smuga zwija się w ziarenko. Z małej butelki pachnie chłodną ziemią, taką, po której jeszcze nikt dziś nie przeszedł.",
    "chapter": 8
   },
   {
    "id": "seed",
    "a": "use",
    "t": "193",
    "need": [
     "potion"
    ],
    "group": "Tylko do świtu",
    "q": "Czy nalewka zatrzyma wzrost, zanim pęknie pierwsza skorupka?",
    "note": "Na wieży zegarowej trzy korzenie zbiegają się między jajami. Szklana łuska nadal obejmuje je wszystkie.",
    "text": "Liście składają się, łodyżka zwija, korzenie puszczają słomę. Każde jajko jest całe i ciepłe. Pod łuską została mała złota kulka. W zamkniętej szkatułce coś grzechocze. Potem grzechocze jeszcze raz.",
    "chapter": 8
   },
   {
    "id": "delivery",
    "a": "eye",
    "t": "27",
    "need": [
     "seed"
    ],
    "group": "Jeszcze jeden podpis",
    "q": "Komu należy się ostatnie słowo w sporze o pokwitowanie?",
    "note": "Przy szachownicy na rynku wciąż czeka kupiec. Przeciwnik trzyma palec na wieży, pod którą jeszcze przed chwilą leżał kwit.",
    "text": "Hilary wysypuje na dłoń jedno nasiono. Potem drugie. Trzecie toczy się między pionki. Każde jajko ogrzało osobny zawiązek. Nalewka cofnęła kiełkowanie wszystkich trzech. „Przydałoby się jeszcze pół tuzina ławek” - mówi wreszcie kupiec.",
    "chapter": 9
   }
  ],
  "chapters": [
   [
    "Partia o drzewo",
    "",
    "Jutro dzieci miały już grać w cieniu na szkolnym podwórzu. Złotolist wyrasta w jedną noc, jeśli wierzyć ogrodnikom. Jeśli wierzyć Poczcie, kupiec Hilary odebrał dziś jedyne nasiono. Znajdziecie go przy szachownicy na rynku. Zapytał właśnie, czy Poczta zechciałaby w takim razie wskazać mu, w której ma je kieszeni.",
    "merchant rook mail dispatch sack post paper",
    ""
   ],
   [
    "Nim rozsypały się piłki",
    "",
    "Goniec Leon, dla przyjaciół Lew, biegł od bramy do szklarni. Między jednym a drugim miejscem jest kilkadziesiąt kroków. Wystarczyło ich na to, żeby najpunktualniejszy człowiek w mieście zgubił i przesyłkę, i rachubę czasu.",
    "heel late",
    ""
   ],
   [
    "Pauza na oklaski",
    "",
    "Herold utrzymuje, że wszystko widział. Zapytany, co dokładnie, przyznaje, że głównie własną trąbkę. Wśród artystów na rynku zachowały się jednak inne urywki tego samego występu.",
    "herald collision hoop drum broom choice pair",
    "Gildia otwiera drugą stronę grymuaru. Wizja przeszłości przywołuje chwilę, która najsilniej zapadła w pamięć świadka."
   ],
   [
    "Dłoń wyciągnięta z tłumu",
    "",
    "Ktoś schylił się po zgubę. Gdyby uciekł z nią w stronę bramy, miałby za sobą całe miasto. Wybrał najkrótszą drogę do wody.",
    "coat walk splash box",
    ""
   ],
   [
    "Co pamięta aksamit",
    "",
    "Otwarta szkatułka i człowiek z mokrym rękawem. Straż miejska zadowoliłaby się jednym i drugim. Gildia chciałaby jeszcze wiedzieć, czy w chwili otwarcia w środku cokolwiek było.",
    "empty velvet clock",
    "Gildia udostępnia Magiczną analizę. W jednej kropli można odróżnić ślady pozostawione w różnym czasie."
   ],
   [
    "Oko w oko",
    "",
    "Jan mógł wyjąć nasiono. Mógł też widzieć, kto to zrobił. W tej chwili jego wzrok biegnie od kosza ku nabrzeżu.",
    "thought diary footprint sunSketch",
    "Gildia pozwala wam zajrzeć do niedawnych wspomnień. Czytanie myśli wydobywa to, co świadek wolałby zatrzymać dla siebie."
   ],
   [
    "Nad dachami",
    "",
    "Piórko na szkle latarni świeci jak opiłek złota. Podobne błyski widać nad gospodą i Archiwum. Na rynku żyje kilkanaście srok. Tylko jedna skąpała dziób w pyle złotolista.",
    "lamp inn roof",
    ""
   ],
   [
    "Ciepło pod piórami",
    "",
    "Zegar stoi, a na wieży przybywa liści. Zanim gałązka zdąży rozepchnąć gniazdo, trzeba zrozumieć, co ją karmi. Zielarze z Apteki widzieli już niejedną taką sprawę.",
    "nest warm herbalist recipe",
    "Gildia otwiera rozdział o żywej magii. Badanie zaklęć ujawnia, skąd czar czerpie siłę i z czym jest związany."
   ],
   [
    "Tylko do świtu",
    "",
    "Do warzenia nalewki wystarczyłby zwykły moździerz. Trudniej sprawić, żeby zadziałała wyłącznie na roślinę. Jak się okazuje, Gildia przeznaczyła na ten problem cały stół.",
    "crystal water herbs essence pureWater herbTest potion seed",
    "W Pracowni można teraz badać próbki i warzyć mikstury."
   ],
   [
    "Jeszcze jeden podpis",
    "",
    "Do południa pozostało dość czasu na jedną końcówkę szachową. Na drugim końcu rynku ktoś wciąż czeka na przesyłkę.",
    "delivery",
    ""
   ]
  ]
 },
 "02": {
  "title": "Cena świeżości",
  "desc": "Wczoraj Iwo skończył trzydzieści lat. Dziś rano umarł ze starości. Lekarz portowy rozpoznał go po krzywo zrośniętym kciuku. Sam mu go nastawiał, gdy obaj byli jeszcze za młodzi, żeby wiedzieć, jak się to robi.\n\nW strumieniu czasu ocalał obraz sprzed śmierci. Pod Domem Miar Iwo pokazuje coś kobiecie z liczydłem. W zapisie tej chwili słychać jeszcze jego śmiech.",
  "questions": [
   "Kto zatwierdził próbę, która kosztowała go życie?",
   "Dokąd zgodnie z umową powinien trafić zatrzymany czas?",
   "Na czym przestawiono odbiorcę długu?",
   "Kto umyślnie skierował dług na inspektora?"
  ],
  "answers": [
   "98",
   "147",
   "149",
   "114"
  ],
  "order": [
   "373",
   "13",
   "149",
   "98"
  ],
  "events": {
   "13": "Początek licytacji",
   "98": "Upadek Iwa",
   "149": "Otwarcie czterech plomb",
   "373": "Wydanie klucza z depozytu"
  },
  "ending": "Jeszcze tego samego wieczoru na posiedzenie Rady przyniesiono jednego ze śledzi. Biegły z cechu rybaków obejrzał skrzela, zajrzał rybie w oczy i pod przysięgą zeznał, że złowiono ją dziś rano. Po raz pierwszy od początku procesu Wiktor się uśmiechnął.\n\nWtedy Marta odczytała z księgi imię rybaka. Jej ojciec. Od piętnastu lat leżał na cmentarzu za klasztorem.\n\nWiktora skazano za zabójstwo Iwa i kradzież miejskich pieniędzy. Wiosną, kiedy woda weszła do pierwszych domów, Marta otworzyła spichlerz. Na drzwiach wisiał nowy regulamin. Z całego dawnego tekstu zostawiła jedno zdanie, które Iwo dopisał kiedyś ołówkiem.\n\n„W razie powodzi nakarmić ludzi przed sporządzeniem wykazu”.",
  "steps": [
   {
    "id": "victim",
    "a": "eye",
    "t": "98",
    "need": [],
    "group": "Rocznica",
    "q": "Co Iwo dopisał w księdze na chwilę przed kontrolą?",
    "note": "Pod Domem Miar, między studnią a wagą towarową, mężczyzna w berecie trzyma otwartą księgę. Kobieta obok niego przesuwa paciorki liczydła.",
    "text": "08:19 · Ostatnie wspomnienie księgi. Iwo wypada z Domu Miar, potyka się i osuwa na bruk. Ma białe włosy, a obrączka zsuwa mu się z palca.\n\nWcześniej, przy pozycji „Śledzie na wypadek powodzi”, dopisał „Nareszcie to ryby czekają, aż do nich przypłyniemy”. Zza okładki wypada klucz do sali wag."
   },
   {
    "id": "accounts",
    "t": "116",
    "a": "past",
    "q": "Co Marta zauważyła podczas spisu zapasów?",
    "note": "Kobieta z liczydłem pod Domem Miar pamięta, na którym rachunku skończył się żart.",
    "text": "Marta podaje Iwu rachunek za wczorajszą wymianę zapasów. „Ojciec wiązał ryby po sześć, za ogony. Na końcu robił pętlę w kształcie ucha. Takie same pęki leżą w magazynie”. Iwo przestaje się śmiać. „Marto, przecież twojego ojca chowaliśmy piętnaście lat temu”.",
    "need": [
     "victim"
    ],
    "group": "Rocznica"
   },
   {
    "id": "lungs",
    "a": "matter",
    "t": "98",
    "need": [
     "victim"
    ],
    "group": "Rocznica",
    "q": "Ile czasu upłynęło dla Iwa między podpisem a upadkiem?",
    "note": "W księdze inspektora zachowały się dwa ślady tej samej dłoni. Jeden na podpisie, drugi na brzegu kartki.",
    "text": "Nad podpisem odcisk trzydziestolatka. Na brzegu kartki ta sama blizna i ta sama krzywa kość, starsze o siedemdziesiąt dwa lata. Atrament jeszcze się rozmazuje. Pod paznokciem tkwi okruszek gliny z odciśniętą lilią wodną."
   },
   {
    "id": "scale",
    "a": "eye",
    "t": "97",
    "need": [
     "victim"
    ],
    "group": "Rocznica",
    "q": "Co ważą w Domu Miar, kiedy obie szalki są puste?",
    "note": "Waga na placu służy do ważenia towarów. Druga stoi pośrodku sali w Domu Miar. Między jej szalkami biegnie podziałka z osobliwą jednostką miary.",
    "text": "Podziałka w latach. Na cokole cztery gniazda po glinianych plombach z lilią. „Dopóki plomba jest cała, towar się nie starzeje. Po zerwaniu plomby czas, który towar spędził w zamknięciu, przechodzi na wybranego odbiorcę”.",
    "card": 5
   },
   {
    "id": "debt",
    "a": "eye",
    "t": "97",
    "need": [
     "scale",
     "accounts"
    ],
    "group": "Rocznica",
    "q": "Kto miał przyjąć czas z miejskich zapasów?",
    "note": "Za wagą w Domu Miar stoi osobne biurko. Obok kałamarza leży otwarta księga.",
    "text": "„Cztery skrzynie ryb, po sześćdziesiąt funtów każda. Co roku, w rocznicę wielkiej wody, całość wymienić. Dług oddać liliom w Ogrodach Popiołu”.\n\nIwo przybił pieczęć inspektora pod próbą wszystkich czterech plomb. Przy ostatnim rachunku zostawił przepustkę do Komory celnej.",
    "card": 6
   },
   {
    "id": "pond",
    "a": "matter",
    "t": "147",
    "need": [
     "lungs"
    ],
    "group": "Rocznica",
    "q": "Jak szybko starzeją się lilie, gdy nadchodzi pora rozliczeń?",
    "note": "W Ogrodach Popiołu, zaraz za mostem, na sadzawce kwitną cztery lilie. Każdy kwiat wyrasta z osobnego kłącza.",
    "text": "W każdym kłączu biegnie srebrna żyłka. Jedna prowadzi do jednej plomby. Po przejęciu czasu kwiat w kilka sekund przekwita i osypuje się do wody. Wszystkie kwiaty są całe. Srebrne nitki zbiegają się pod zwierciadłem na brzegu."
   },
   {
    "id": "harvest",
    "t": "harvest",
    "a": "deduce",
    "group": "Rocznica",
    "q": "Ile lat dostałyby w sumie lilie przy zwykłej corocznej wymianie?",
    "note": "Każda skrzynia ma własną plombę i własny kwiat. Czas na każdej plombie biegnie osobno.",
    "text": "Cztery kwiaty, cztery skrzynie, po jednym roku. Iwo postarzał się o tyle, ile całej sadzawce przyszłoby przyjąć przez osiemnaście dorocznych rozliczeń.",
    "need": [
     "debt",
     "pond"
    ],
    "options": [
     [
      "Rok",
      "Rok przypada na jeden kwiat. Ile kwiatów unosi się na wodzie?"
     ],
     [
      "Cztery lata",
      "Po roku na każdą skrzynię."
     ],
     [
      "Osiemnaście lat",
      "Iwo przyjął zaległy dług. Pytanie dotyczy rozliczenia po jednym zwykłym roku."
     ]
    ],
    "correct": 1
   },
   {
    "id": "diary",
    "a": "eye",
    "t": "148",
    "need": [
     "harvest"
    ],
    "group": "Rocznica",
    "q": "Kto decydował, dokąd popłyną lata?",
    "note": "Przy zachodnim brzegu sadzawki kobieta unosi małe lusterko. Przekrzywia je, aż w szkle miga odbicie większej tafli.",
    "text": "W futerale lustrzarki leży szkic. Zwierciadło z kotwicą pozwala zawczasu ustawić odbiorcę. Klucz do nastawy przechowuje Komora celna. Sam przepływ zaczyna się, gdy inspektor przyłoży pieczęć do księgi w Domu Miar. Na marginesie widnieje znak Odwróconego Słońca."
   },
   {
    "id": "sunSketch",
    "a": "draw",
    "t": "sun",
    "need": [
     "diary"
    ],
    "group": "Rocznica",
    "q": "Jak wydobyć ze srebra ostatnią nastawę?",
    "note": "W szkicowniku lustrzarki słońce ma kształt rombu, a jego jedyny promień biegnie w dół.",
    "text": "Na szkle pojawia się cienka warstwa rosy. W małym zwierciadle widać w niej tylko fragment kotwicy. Resztę zachowała większa tafla."
   },
   {
    "id": "secret",
    "a": "spark",
    "t": "149",
    "need": [
     "sunSketch"
    ],
    "group": "Rocznica",
    "q": "Co odbiło się w dużym lustrze, kiedy pękły plomby?",
    "note": "Pomiędzy lustrzarką a zegarem słonecznym stoi owalne zwierciadło. Na cokole, tuż pod taflą, wyryto kotwicę.",
    "text": "08:18 · Na brzegu nie ma żywej duszy. W srebrze pojawia się pieczęć Iwa. Cztery plomby pękają naraz. Z każdego gniazda płynie osiemnaście lat. Zamiast czterech lilii w okienku odbiorcy widnieje słowo „Podpisujący”."
   },
   {
    "id": "method",
    "a": "deduce",
    "t": "method",
    "need": [
     "secret",
     "lungs"
    ],
    "group": "Rocznica",
    "q": "Dlaczego Iwo zestarzał się o całe siedemdziesiąt dwa lata?",
    "note": "Warto odróżnić chwilę nastawienia lustra od chwili, w której otworzyły się plomby.",
    "text": "Iwo własną ręką uruchomił przepływ. Ktoś wcześniej zmienił odbiorcę. Wiedział, że do obowiązków inspektora należy poświadczenie próby. Pozostaje ustalić, kto wiedział także o wieku ryb.",
    "correct": 2,
    "options": [
     [
      "Każda z czterech lilii oddała mu własne lata",
      "Kwiaty nie brały udziału w przepływie. Ich kłącza ominął każdy z czterech strumieni."
     ],
     [
      "Iwo otwierał kolejne skrzynie przez osiemnaście lat",
      "Gdyby zrywał plomby co roku, w chwili próby w gniazdach byłby najwyżej rok za każdą skrzynię."
     ],
     [
      "Swoją pieczęcią przyjął naraz dług z czterech skrzyń",
      "W nastawie „Podpisujący” wszystkie cztery strumienie trafiają do jednego człowieka."
     ]
    ]
   },
   {
    "id": "cash",
    "a": "eye",
    "t": "113",
    "need": [
     "debt"
    ],
    "group": "Flota jednego człowieka",
    "q": "Za co wczoraj zapłaciło miasto?",
    "note": "W Komorze celnej przy jednym ze stołów leżą sakiewki. Siedzący za nimi urzędnik odlicza monety.",
    "text": "Kasa wypłaciła pieniądze za cztery nowe skrzynie śledzi i wniesienie ich do magazynu. Po odbiór należności zgłosił się pełnomocnik dostawcy. Na odcinku kasowym przybito stempel z wagą.",
    "card": 3
   },
   {
    "id": "cord",
    "t": "113",
    "a": "eye",
    "q": "Co zostało po wczorajszym rozładunku?",
    "note": "W dolnej części Komory celnej leżą spiętrzone skrzynie. Na deskach pod wiązaniem powinien pozostać znak przewoźnika.",
    "text": "Do sznura przyczepiono komplet czterech zawieszek. Wszystkie na tym samym końcu. Nikt ich nie rozdzielił. Magazynier dopisał „Przewóz 19, łódź Bora”.",
    "need": [
     "cash"
    ],
    "group": "Flota jednego człowieka",
    "card": 10
   },
   {
    "id": "ledger",
    "a": "eye",
    "t": "113",
    "need": [
     "cash",
     "cord"
    ],
    "group": "Flota jednego człowieka",
    "q": "Jak rozłożono ładunek między kursy?",
    "note": "Przed biurkiem kasjera, po lewej stronie Komory celnej, na osobnym stole leży otwarta księga.",
    "text": "„Przewóz 19. Bor. Jeden kurs. Cztery skrzynie po sześćdziesiąt funtów”. Przy nazwisku pełnomocnika odsyłacz do dużego rejestru przed Komorą. W rubryce „Uwagi” od lat ktoś stawia tę samą, bardzo staranną kreskę.",
    "card": 0
   },
   {
    "id": "pilot",
    "a": "spirit",
    "t": "102",
    "need": [
     "ledger"
    ],
    "group": "Flota jednego człowieka",
    "q": "Co pamięta Bor z wczorajszego kursu?",
    "note": "Za Magazynem, między żurawiem a okutym kufrem, mężczyzna w pelerynie odwrócił się plecami do miasta.",
    "text": "„Wiozłem tylko pranie. Gdybym wziął jeszcze ryby, pani Róża kazałaby mi spać na pomoście”. Bor przypomina sobie koszulę służbową, którą oddał praczce przy zachodnim pomoście. Znowu zapomniał opróżnić kieszenie."
   },
   {
    "id": "wash",
    "a": "eye",
    "t": "243",
    "need": [
     "pilot"
    ],
    "group": "Flota jednego człowieka",
    "q": "Co praczka wyjęła z kieszeni Bora?",
    "note": "Na wschodnim brzegu kanału przy śluzie schnie pranie. Tuż obok marynarz o kuli próbuje coś wytłumaczyć kobiecie, która po łokcie zanurzyła ręce w balii.",
    "text": "Na mokrym świstku Bor pokwitował przewóz worka bielizny. Numer 19. Na dole odcisk maleńkiej wagi z wyszczerbioną lewą szalką. Róża przypięła kartkę szpilką do mankietu. „Niech sobie teraz spróbuje zapomnieć”."
   },
   {
    "id": "stamp",
    "t": "114",
    "a": "matter",
    "q": "Czy kwit za pranie i rachunek za ryby wyszły z tego samego biura?",
    "note": "Przed Komorą celną garncarz prezentuje okazały dzban. Mężczyzna z małą wagą nosi przy sobie służbową pieczęć.",
    "text": "W szczelinie stempla tkwią dwa rodzaje papieru. Gładki z kwitu Bora i szorstki z rachunku za ryby. W obu odbitkach ten sam ubytek na brzegu szalki. Stempel należy do Wiktora, starszego celnika. Ma prawo poświadczać wszystkie ładunki.",
    "need": [
     "wash"
    ],
    "group": "Flota jednego człowieka"
   },
   {
    "id": "mooring",
    "a": "past",
    "t": "238",
    "need": [
     "ledger"
    ],
    "group": "Flota jednego człowieka",
    "q": "Ile razy Bor mógł wczoraj wpłynąć do portu?",
    "note": "Marynarz o kuli przy balii uniósł jeden palec. Przez cały dzień miał z pomostu dobry widok na rzekę.",
    "text": "Marynarz otwiera zaporę dla łodzi Bora. Widzi pod ławką worek, ale nie zagląda pod płótno na dziobie. Zaraz potem cieśle zdejmują korbę. Aż do zmroku żadna łódź nie może wejść do portu."
   },
   {
    "id": "draught",
    "t": "106",
    "a": "matter",
    "group": "Flota jednego człowieka",
    "q": "Ile funtów udźwignie łódź Bora?",
    "note": "Między pomostami na zachód od szerokiego mostu kołysze się łódź o rzeźbionych burtach. W poprzek ławki leży jedno wiosło. Każdy przewoźnik ma obowiązek podać ładowność.",
    "text": "Pod ławką tkwi tabliczka z imieniem Bora. „Ładowność po odliczeniu wioślarza, dwieście funtów. Powyżej tej wagi woda sięga otworów odpływowych”. W drewnie nie ma śladu zalania.",
    "need": [
     "mooring"
    ]
   },
   {
    "id": "fraud",
    "a": "deduce",
    "t": "fraud",
    "need": [
     "draught",
     "stamp"
    ],
    "group": "Flota jednego człowieka",
    "q": "Który wniosek o przewozie numer 19 obroni się, nawet gdyby Bor skłamał?",
    "note": "Zostały dwa kwity, pomiar łodzi i relacja z zamknięcia portu.",
    "text": "Cztery razy sześćdziesiąt daje dwieście czterdzieści funtów. Ktoś wykorzystał prawdziwy numer przewozu bielizny, żeby pobrać pieniądze za dostawę ryb. Bor nie musiał o tym wiedzieć.",
    "correct": 1,
    "options": [
     [
      "Bor bez trudu przewiózł śledzie pod płótnem",
      "Cztery skrzynie ważyłyby o czterdzieści funtów więcej, niż łódź mogła udźwignąć."
     ],
     [
      "W jednym kursie nie mógł dostarczyć wszystkich ryb",
      "Dwieście czterdzieści funtów to za dużo na tę łódź."
     ],
     [
      "Każda para skrzyń przypłynęła osobno",
      "Po pierwszym kursie zdjęto korbę zapory. Drugi był niemożliwy."
     ]
    ]
   },
   {
    "id": "stand",
    "a": "eye",
    "t": "348",
    "need": [
     "ledger"
    ],
    "group": "Ślady po literach",
    "q": "Co się stało z nazwiskiem pełnomocnika?",
    "note": "Przy Komorze celnej, tuż za plecami garncarza, na pochyłym pulpicie z kotwicą został jeden arkusz z pieczęcią. To tutaj przyjmuje się skargi na wypłaty.",
    "text": "Marta już tu była. „Nazwisko widziałam wczoraj. Dziś w tym samym miejscu była tłusta plama”. Odpowiedź urzędu przyszła zaskakująco szybko. Przepustka do Archiwum i rachunek za czyszczenie rejestru."
   },
   {
    "id": "archive",
    "a": "eye",
    "t": "17",
    "need": [
     "stand"
    ],
    "group": "Ślady po literach",
    "q": "Gdzie przechowuje się receptę na odczytanie zatartych nazwisk?",
    "note": "Między wysokimi półkami Archiwum a biurkiem kartografa idzie kobieta z naręczem zwojów.",
    "text": "Wśród zwojów jest skarga na atrament, który przywraca do życia skreślone ustępy testamentów. Na marginesie archiwistka dopisała „Recepturę poleciłam ukryć pod planem rzeki. W tym dziale nikt nie szuka krewnych”.",
    "card": 3
   },
   {
    "id": "bonusRecipe",
    "a": "eye",
    "t": "17",
    "need": [
     "archive"
    ],
    "group": "Ślady po literach",
    "q": "Co kryje się pod biegiem rzeki?",
    "note": "W Archiwum skryba pochyla się nad mapą. Prawy brzeg arkusza zawinął się w szeroki rulon.",
    "text": "A02, Atrament prawdy. Przywraca pierwsze słowa wciśnięte stalówką w papier. W recepturze są dwa składniki. Rosa ze studni poniżej Biblioteki i szklany pryzmat spod Laboratorium. Jedno i drugie na Wzgórzu Kolegium.",
    "card": 6
   },
   {
    "id": "water",
    "a": "eye",
    "t": "95",
    "need": [
     "bonusRecipe"
    ],
    "group": "Ślady po literach",
    "q": "Skąd archiwiści biorą rosę wolną od żelaza?",
    "note": "Na zachodnim krańcu Wzgórza Kolegium, tuż przy moście, stoi studnia pod gontowym daszkiem. Ktoś zostawił przy niej dwa gliniane dzbanki.",
    "text": "Na spodzie daszku drżą krople. Jedna spadła już na krawędź wiadra. Teraz wisi tam, tak okrągła, że można by ją nawlec na nitkę. Wystarczy do jednej porcji atramentu."
   },
   {
    "id": "crystal",
    "a": "eye",
    "t": "76",
    "need": [
     "bonusRecipe"
    ],
    "group": "Ślady po literach",
    "q": "Jak oddzielić dawny zapis od świeżej plamy?",
    "note": "Na prawo od Łuku Gwiazd, poniżej Laboratorium, stoi niski postument z pryzmatem. Obok, na stoliku, widać aparat do destylacji.",
    "text": "Kiedy światło przechodzi przez pryzmat, plama na próbce papieru staje się przezroczysta. Dopiero atrament wydobędzie ślad, jaki zostawiło pióro."
   },
   {
    "id": "ink",
    "a": "brew",
    "t": "elixir",
    "need": [
     "water",
     "crystal"
    ],
    "group": "Ślady po literach",
    "q": "Jak odtworzyć recepturę zakazaną w sprawach spadkowych?",
    "note": "Karta A02 opisuje pracę z rosą i pryzmatem. Ktoś starannie podkreślił, że po warzeniu szkło nadaje się do ponownego użytku.",
    "text": "Z dna naczynia wyłaniają się litery. „Własność cechu balwierzy”. Najwyraźniej przed Gildią ktoś jeszcze korzystał z tego kociołka. Atrament prawdy jest gotowy."
   },
   {
    "id": "signature",
    "a": "use",
    "t": "115",
    "need": [
     "ink",
     "fraud"
    ],
    "group": "Ślady po literach",
    "q": "Kto odebrał zapłatę za ostatnią dostawę?",
    "note": "Na prawo od pulpitu skarg stoi szerokie biurko z kotwicą. Obok gęsiego pióra leży otwarty rejestr. Pod tłustą plamą powinien być podpis.",
    "text": "Pierwsze litery wracają wolno. „Ja, Wiktor, starszy celnik, kwituję odbiór do rąk własnych”. Atrament spływa w dół kolumny. Odsłania jeszcze siedemnaście wcześniejszych podpisów. Co roku Wiktor potwierdzał dostawę. Co roku sam odbierał pieniądze."
   },
   {
    "id": "clerk",
    "a": "spirit",
    "t": "116",
    "need": [
     "signature"
    ],
    "group": "Alibi bez skazy",
    "q": "Kto może potwierdzić alibi Wiktora?",
    "note": "Rachmistrzyni z liczydłem wciąż stoi obok Iwa, przed Domem Miar. Słowa o ojcu nie dają jej spokoju.",
    "text": "„Wiktor okradał nas przez tyle lat. Ale zabić Iwa? O tej porze prowadził licytację na rynku. Lea podbijała cenę, aż nikt nie chciał jej przebić”. Marta widzi przed sobą kobietę w welonie i łódź z jednym wiosłem."
   },
   {
    "id": "widow",
    "a": "spirit",
    "t": "111",
    "need": [
     "clerk"
    ],
    "group": "Alibi bez skazy",
    "q": "Co Lea kupiła na licytacji?",
    "note": "Przy mostku nad kanałem, tuż obok młyna, stoi kobieta w długim welonie. Na pobliskiej ławce ktoś zostawił zwinięty płaszcz.",
    "text": "„Trzydzieści srebrników za starą łódź mojego męża. Za tyle pieniędzy powinien był w niej siedzieć”. Lea pamięta twarz Wiktora nad pulpitem przy fontannie. To on wręczył jej kwit, który wsunęła pod ławkę w łodzi."
   },
   {
    "id": "screen",
    "a": "eye",
    "t": "106",
    "need": [
     "widow"
    ],
    "group": "Alibi bez skazy",
    "q": "Jak powiązać wspomnienie Lei z godziną próby?",
    "note": "Łódź, za którą zapłaciła Lea, Bor wynajmował do wczoraj. Między zachodnimi pomostami łatwo poznać rzeźbienia na jej burcie.",
    "text": "Numer licytacji na kwicie zgadza się z numerem na burcie. „Przetarg przy fontannie na Starym Rynku. Na czas aukcji woda zachowuje obraz i głosy obecnych”. Tak zarządziła Rada po sprzedaży mostu dwóm różnym parafiom."
   },
   {
    "id": "fountain",
    "a": "past",
    "t": "13",
    "need": [
     "screen"
    ],
    "group": "Alibi bez skazy",
    "q": "Czy w głosie prowadzącego słychać przerwę?",
    "note": "Kamienna fontanna na Starym Rynku stoi obok otwartej szkatułki. Cała licytacja zmieściła się w dolnej misie.",
    "text": "08:14 · Wiktor przyjmuje pierwszą ofertę. Do ósmej dwadzieścia trzy odpowiada na każde podbicie ceny. Widać, jak opiera się o brzeg misy i łapie Leę za rękaw, kiedy ta chce odejść. Z rynku do lustra jest co najmniej dziesięć minut drogi."
   },
   {
    "id": "key",
    "a": "past",
    "t": "373",
    "need": [
     "clerk",
     "diary"
    ],
    "group": "Alibi bez skazy",
    "q": "Kiedy można było zmienić odbiorcę długu?",
    "note": "Na nabrzeżu za Komorą celną bosman wskazuje otwartą szafkę. Pod rzeźbioną kotwicą wiszą dwa rzędy kluczy. Jeden z nich otwiera zamek w oprawie zwierciadła.",
    "text": "07:25 · Wiktor kwituje pobranie jedynego klucza do zwierciadła. Oddaje go pół godziny później. O ósmej do pracy przychodzi lustrzarka. Drzwiczki pozostają zamknięte aż do próby."
   },
   {
    "id": "clock",
    "a": "timeline",
    "t": "373,13,149,98",
    "need": [
     "key",
     "fountain",
     "method"
    ],
    "group": "Alibi bez skazy",
    "q": "Jak przebiegał ostatni poranek Iwa?",
    "note": "Szafka w porcie, fontanna na rynku, zwierciadło w Ogrodach i księga Iwa przechowały cztery chwile tego samego poranka.",
    "text": "Wiktor zdążył oddać klucz dziewiętnaście minut przed otwarciem licytacji. Kiedy przyjął pierwszą ofertę, do zerwania plomb zostały jeszcze cztery minuty."
   },
   {
    "id": "alibi",
    "a": "deduce",
    "t": "alibi",
    "need": [
     "clock"
    ],
    "group": "Alibi bez skazy",
    "q": "Co właściwie potwierdza zeznanie Lei?",
    "note": "W lustrze mogą się zapisać osobno dwie chwile. O której z nich świadczy głos w fontannie?",
    "text": "Lea mówi prawdę. Wiktor prowadził licytację, gdy Iwo się starzał. Miał czas na zmianę nastawy, lecz sam dostęp do klucza jeszcze nie dowodzi, że go użył. Przydałby się zapis tego, co działo się przed próbą.",
    "correct": 0,
    "options": [
     [
      "Wiktor był daleko przy otwarciu plomb, ale wcześniej miał klucz",
      "W chwili uruchomienia próby sprawca mógł już być na rynku."
     ],
     [
      "Wiktor nie mógł wcześniej dotrzeć do lustra",
      "Klucz miał przez pół godziny. Od zwrotu klucza do licytacji minęło jeszcze dziewiętnaście minut."
     ],
     [
      "Wiktor otworzył plomby z rynku własnym głosem",
      "Głos służył do potwierdzania ofert. Plomby otworzyła pieczęć inspektora."
     ]
    ]
   },
   {
    "id": "runes",
    "a": "eye",
    "t": "135",
    "need": [
     "alibi"
    ],
    "group": "Alibi bez skazy",
    "q": "Gdzie zapisano zasady użycia klucza?",
    "note": "Na wschód od Iwa, tuż za placem, bluszcz oplata głaz z pojedynczą runą. Kilka kroków dalej dwoje rzemieślników mocuje się z wielką kłódką.",
    "text": "„Przed każdą zmianą odbiorcy lustro pokazuje posiadaczowi klucza, ile lat przekaże przy najbliższej próbie. Wymaga osobnego potwierdzenia”. Wewnątrz ramy zachował się obraz osoby, która zatwierdziła ostatnią zmianę. Chroni go Pieczęć zmierzchu z karty R01."
   },
   {
    "id": "sealSketch",
    "a": "draw",
    "t": "seal",
    "need": [
     "runes"
    ],
    "group": "Alibi bez skazy",
    "q": "Jaki znak otworzy zapis w ramie?",
    "note": "Przy runie wyryto Znak zamknięcia. Dwie ukośne kreski krzyżują się między pionowymi liniami.",
    "text": "Znak przyjmuje kształt zamka. Trzy miejsca w nim pozostają puste. Każde ma rozmiar jednej runy z karty R01."
   },
   {
    "id": "learned",
    "a": "learnRune",
    "t": "R01",
    "need": [
     "sealSketch"
    ],
    "group": "Alibi bez skazy",
    "q": "W jakiej kolejności runy domkną wzór?",
    "note": "Kartę R01 przepisano z kamienia nad rzeką. Zawiera trzy runy Pieczęci.",
    "text": "Ostatnia runa osiada na swoim miejscu. Pieczęć pozwoli odczytać chwilę, w której właściciel klucza zatwierdził liczbę lat."
   },
   {
    "id": "sealed",
    "a": "thread",
    "t": "149",
    "need": [
     "learned"
    ],
    "group": "Alibi bez skazy",
    "q": "Czy osoba przy lustrze wiedziała, ile lat przyjmie Iwo?",
    "note": "W Ogrodach, tuż nad kotwicą w podstawie dużego zwierciadła, pozostał ślad klucza. Odczyt pieczęci wymaga dwóch punktów many.",
    "text": "W odbiciu widać Wiktora. Najpierw przestawia odbiorcę z lilii na podpisującego. Pojawia się liczba 72. Celnik zdejmuje okulary, przeciera je i czyta jeszcze raz. Potem obraca klucz.\n\nNa odwrocie kwitu jego pismem dopisano „Kontrolę przeprowadzi osobiście inspektor Iwo”."
   }
  ]
 },
 "03": {
  "title": "Pogrzeb pana Erazma",
  "desc": "„O siódmej zadzwonili na mój pogrzeb. O siódmej pięć nie mogłem już zapalić świecy. O wpół do ósmej przyszli po krzesła”. Tak zaczyna się skarga Erazma, mistrza ognia. Pod Gabinetem w dzielnicy Kolegium trwa właśnie ostatnia próba wykrzesania iskry. Z bezpiecznej odległości przygląda się jej cała ulica. Z wyjątkiem jednej osoby.",
  "questions": [
   "Przy którym małym dzwonku zgłoszono śmierć Erazma?",
   "Dźwięk którego wielkiego dzwonu podrobiono?",
   "Kto przygotował kradzież ognia?",
   "W czyje ręce rzeczywiście trafiła moc?"
  ],
  "answers": [
   "407",
   "142",
   "180",
   "175"
  ],
  "order": [
   "407",
   "142",
   "354",
   "357"
  ],
  "events": {
   "142": "Trzy uderzenia w porcie",
   "354": "Błysk przy Lecznicy",
   "357": "Ina dotyka kryształu",
   "407": "Ogłoszenie śmierci Erazma"
  },
  "ending": "Klemensa zdjęto z drabiny. Znaleziono przy nim zaliczkę z huty i listę jedenastu innych magów, którzy mieli ostatnią wolę i cieszyli się doskonałym zdrowiem.\n\nIna dostała fotel. Erazm uznał, że przynajmniej w tej sprawie można oszczędzić wszystkim pogrzebu.\n\nJeszcze tej zimy we wszystkich salach Lecznicy zapłonęły lampy. Erazm przychodził je zapalać osobiście. Kiedyś Teo zapytał, czy to nie kłopot, tak co wieczór chodzić przez pół miasta.\n\n„W moim wieku, chłopcze, dobrze jest raz dziennie pokazać się ludziom”.",
  "steps": [
   {
    "id": "master",
    "t": "50",
    "a": "eye",
    "need": [],
    "group": "Nieboszczyk składa skargę",
    "q": "Co zostało Erazmowi po ostatnim udanym zaklęciu?",
    "note": "Pod Gabinetem mężczyzna w szacie usianej gwiazdami wyciąga ręce. Tuż przed nim stoi dziewczyna z miotłą.",
    "text": "Z rękawa maga wysuwa się zawiadomienie o jego śmierci. Ktoś starannie wyliczył zasługi zmarłego i dodał mu sześć lat. Na palcach Erazma została odrobina srebrnego pyłu. Ten sam pył osiada na bruku u stóp dziewczyny."
   },
   {
    "id": "dust",
    "t": "222",
    "a": "matter",
    "need": [
     "master"
    ],
    "group": "Nieboszczyk składa skargę",
    "q": "Czy coś spłonęło, zanim dziewczyna zdążyła pozamiatać?",
    "note": "Słoma miotły zatrzymała to, co wiatr zaraz porwie z placu.",
    "text": "Pod warstwą kurzu lśnią drobne łuski srebra. Ani odrobiny popiołu. Łuski układają się w połowę odcisku pieczęci. Brakuje części, na której powinno być nazwisko. Najbliższa oprawa ze srebra przytrzymuje kryształ."
   },
   {
    "id": "glass",
    "t": "60",
    "a": "matter",
    "need": [
     "master",
     "dust"
    ],
    "group": "Nieboszczyk składa skargę",
    "q": "Czyją pieczęć złamano?",
    "note": "Po prawej stronie pomocnicy para srebrnych skrzydeł obejmuje wysoki kryształ. Tuż pod kamieniem jest miejsce na pieczęć.",
    "text": "Obie połówki pasują. „Erazm z Wroniego Brodu. Ostatnia wola”. Pieczęć pęka, kiedy moc opuszcza właściciela. Na srebrze widać świeżą rysę po okutym końcu laski."
   },
   {
    "id": "staff",
    "t": "57",
    "a": "spirit",
    "need": [
     "glass"
    ],
    "group": "Nieboszczyk składa skargę",
    "q": "Kto zostawił rysę na srebrze?",
    "note": "Na południowy zachód od Erazma, między szermierzami a małą balistą, ktoś w kapturze wspiera się na lasce. Spod kaptura widać tylko czubek nosa.",
    "text": "To Ina, uczennica Erazma. „Jak ja mu powiem, że czytałam testament?”. Pamięta opór srebra pod laską. Potem widzi własną twarz w szkle klepsydry i ledwie garść piasku w górnej bańce."
   },
   {
    "id": "sand",
    "t": "357",
    "a": "past",
    "need": [
     "staff"
    ],
    "group": "Nieboszczyk składa skargę",
    "q": "Kiedy Ina dotknęła pieczęci?",
    "note": "Między posągiem astronoma a Gabinetem stoi stół ze zwojami. W szkle klepsydry z gwiazdą odbija się plac.",
    "text": "07:03 · Ina podważa laską dolny brzeg oprawy. Zanim go dotknie, obie połówki pieczęci leżą już osobno. Na odwrocie jednej z nich widać mały dzwonek z gwiazdą."
   },
   {
    "id": "tune",
    "t": "407",
    "a": "past",
    "need": [
     "sand"
    ],
    "group": "Nieboszczyk składa skargę",
    "q": "Co wydarzyło się przy dzwonku ze znaku na pieczęci?",
    "note": "Na lewo od wieży Dzwonu Szkła, przy skraju placu, wisi dzwonek z gwiazdą. Zza drewnianego słupa dobiegają ostatnie takty duetu.",
    "text": "06:40 · Dłoń w skórzanej rękawicy podsuwa pod dzwonek zawiadomienie o śmierci Erazma. Rozlega się jeden ton. Na skórze, pod kciukiem, połyskują trzy mosiężne nity. Ktoś z tyłu woła „Profesorze Neri, przecież pan go wczoraj widział!”."
   },
   {
    "id": "scholar",
    "t": "59",
    "a": "spirit",
    "need": [
     "tune"
    ],
    "group": "Nieboszczyk składa skargę",
    "q": "Co przemilczał profesor Neri?",
    "note": "Pod Biblioteką starzec w spiczastym kapeluszu nachyla się do mężczyzny z fajką. Do tej pory żaden z nich nie zauważył, że fajka wygasła.",
    "text": "„Widziałem go. Nawet pożyczyłem mu pieniądze”. Profesor żałuje, że pozwolił komuś zajrzeć do spisu testamentów. Nazwisko czytelnika zapisał na wyklejce. Księgę zabrał bibliotekarz na wykład przy fontannie."
   },
   {
    "id": "volumes",
    "t": "93",
    "a": "eye",
    "need": [
     "scholar"
    ],
    "group": "Nieboszczyk składa skargę",
    "q": "Kto interesował się testamentem za życia Erazma?",
    "note": "Po prawej stronie fontanny Kolegium mężczyzna dźwiga stos ksiąg. Najgrubsza leży na samym spodzie.",
    "text": "Na wyklejce widnieje nazwisko Iny. Przy nim dopisek „Odpis wydać za pokwitowaniem”. Pokwitowanie i przepustkę dla Gildii zostawiono w książce, którą teraz czyta samotna czytelniczka w Bibliotece."
   },
   {
    "id": "reader",
    "t": "55",
    "a": "eye",
    "need": [
     "scholar",
     "volumes"
    ],
    "group": "Nieboszczyk składa skargę",
    "q": "Co Ina chciała dostać po mistrzu?",
    "note": "W Bibliotece, z dala od rozmowy nad atlasem, kobieta siedzi z książką na kolanach.",
    "text": "Wśród kart leży list Iny. „Mistrzu, jeśli mogę prosić o jedną rzecz, niech to będzie Pański fotel. Pod lewą poręczą znalazłam jeszcze trzy prace, których mi pan nie zaliczył”. Do listu dołączono odpis. Ogień ma po śmierci Erazma ogrzewać sale Lecznicy.",
    "card": 3
   },
   {
    "id": "rules",
    "t": "55",
    "a": "eye",
    "need": [
     "reader"
    ],
    "group": "Nieboszczyk składa skargę",
    "q": "Skąd pieczęć wie, że człowiek umarł?",
    "note": "Pod wysokim oknem Biblioteki leży na pulpicie otwarta księga. To najstarszy zbiór praw miejskich.",
    "text": "Najpierw dzwonek dzielnicy przyjmuje nazwisko. Potem port potwierdza zgon trzema uderzeniami Dzwonu Mgły. Gdy pieczęć usłyszy trzeci ton, oddaje dar. Na marginesie dawny prawnik dopisał „Ustalenie, czy nieboszczyk żyje, pozostawia się sumieniu dzwonnika”. Przy oprawie wisi klucz do Domu Echa.",
    "card": 6
   },
   {
    "id": "bequest",
    "t": "bequest",
    "a": "deduce",
    "need": [
     "rules"
    ],
    "group": "Nieboszczyk składa skargę",
    "q": "Co wiadomo już o udziale Iny?",
    "note": "Odczyt testamentu, chwila otwarcia spadku i rysa na srebrze to trzy różne zdarzenia.",
    "text": "Ina miała dostęp do testamentu, ale laską poruszyła już złamaną pieczęć. Ktoś musiał wcześniej dostarczyć drugi sygnał. Dom Echa przechowuje dźwięki z obu brzegów.",
    "options": [
     [
      "Rysa po lasce dowodzi, że Ina otworzyła spadek",
      "W szkle klepsydry już przed dotknięciem laski widać dwie osobne połówki."
     ],
     [
      "Ina miała odziedziczyć ogień",
      "Według odpisu ogień zapisano Lecznicy. W liście Ina prosi o fotel."
     ],
     [
      "Ina znała treść zapisu. Rysę zrobiła po otwarciu spadku",
      "Potwierdzają to wpis na wyklejce i odbicie w klepsydrze."
     ]
    ],
    "correct": 2
   },
   {
    "id": "relay",
    "t": "65",
    "a": "eye",
    "need": [
     "bequest"
    ],
    "group": "Rachunek dzwonnika",
    "q": "Co zostało w rowkach płyty z Domu Echa?",
    "note": "Na szerokim stole w Domu Echa stoi aparat z tubą. Pod igłą została płyta.",
    "text": "Jeden niski ton. W oddali pies szczeka dwa razy i zaczyna po raz trzeci. Igła wraca na początek. Mechanizm zegarowy nastawiono na siódmą rano, licznik na trzy powtórzenia. Sprężyna jest już rozwinięta.",
    "card": 3
   },
   {
    "id": "chair",
    "t": "65",
    "a": "eye",
    "need": [
     "relay"
    ],
    "group": "Rachunek dzwonnika",
    "q": "Co zostało po osobie, która słuchała płyty?",
    "note": "Przed stołem z aparatem stoi pusty fotel. Na rzeźbionym oparciu nie ma ani pyłku. Za to między siedziskiem a ramą coś błyszczy.",
    "text": "W szparze tkwi mosiężny nit ze strzępkiem skóry. Pod poduszką ktoś zostawił przepustkę do wieży Dzwonu Mgły. Wczoraj wypożyczył stamtąd płytę z próbnym biciem dzwonu. Termin zwrotu upłynął godzinę temu.",
    "card": 1
   },
   {
    "id": "bell",
    "t": "142",
    "a": "eye",
    "need": [
     "chair"
    ],
    "group": "Rachunek dzwonnika",
    "q": "Ile uderzeń usłyszano w porcie?",
    "note": "Na płaszczu Dzwonu Mgły między konikami morskimi płynie żaglowiec. Pod jego kilem zapisują się wszystkie sygnały, które docierają do portu.",
    "text": "07:00 · Trzy uderzenia w równych odstępach. Za każdym razem słychać jeszcze coś, co portowy skryba wziął za kaszel. Na spiżu, dokładnie tam, gdzie powinno go dotknąć serce dzwonu, wisi nienaruszona pajęczyna.",
    "card": 4
   },
   {
    "id": "rope",
    "t": "142",
    "a": "eye",
    "need": [
     "bell"
    ],
    "group": "Rachunek dzwonnika",
    "q": "Czy dzwonnik mógł wprawić dzwon w ruch?",
    "note": "Wprost pod sercem Dzwonu Mgły leży zwój grubej liny. Na czas remontu dzwonnicy związują ją u dołu.",
    "text": "Na węźle wciąż jest wczorajsza plomba. Przywiązano do niej zawiadomienie o remoncie. Do odwołania sygnały dla portu można nadawać z Domu Echa. Jedna z rur głosowych biegnie pod fontanną Starego Rynku.",
    "card": 5
   },
   {
    "id": "fountain",
    "t": "13",
    "a": "past",
    "need": [
     "rope"
    ],
    "group": "Rachunek dzwonnika",
    "q": "Co naprawdę słyszał portowy skryba?",
    "note": "Na Starym Rynku, obok otwartej szkatułki, woda z fontanny przenosi głosy z rury pod brukiem.",
    "text": "Strużki wody drżą przy każdym uderzeniu. Potem słychać „hau, hau, ha…”. Za drugim razem to samo. Za trzecim pies znów urywa w pół szczeknięcia. Za każdym razem w tej samej chwili igła trzeszczy na szkle."
   },
   {
    "id": "voice",
    "t": "voice",
    "a": "deduce",
    "need": [
     "fountain"
    ],
    "group": "Rachunek dzwonnika",
    "q": "Jak mogły się odezwać trzy uderzenia, skoro pajęczyna ocalała?",
    "note": "Płyta, ustawienie licznika i niezwykle sumienny pies mogą wyjaśnić zeznanie skryby.",
    "text": "Ktoś trzy razy odtworzył pojedyncze uderzenie z próby. Pieczęć usłyszała wymagane trzy tony. Psa do rachunku nie wliczyła.",
    "options": [
     [
      "Przez rurę nadano trzy razy to samo nagranie",
      "Licznik, trzask igły i urwane szczeknięcie zgadzają się co do joty."
     ],
     [
      "Dzwonnik pociągnął linę, a potem zawiązał ją z powrotem",
      "Plomba jest cała. Gdyby serce dzwonu uderzyło choć raz, zerwałoby pajęczynę."
     ],
     [
      "To echo pojedynczego uderzenia z wieży",
      "Na płycie pies urywa w tym samym miejscu, a licznik zarejestrował trzy odtworzenia."
     ]
    ],
    "correct": 0
   },
   {
    "id": "diary",
    "t": "65",
    "a": "eye",
    "need": [
     "voice"
    ],
    "group": "Rachunek dzwonnika",
    "q": "Którędy zniknął dar Erazma?",
    "note": "Nad aparatem w Domu Echa widnieje lira. Pod jej strunami miejscy magowie przechowują wykaz darów przekazanych dźwiękiem.",
    "text": "W rubryce Erazma pojawia się świeży wpis. „Na wieczne ogrzanie sal. Pierwszy knot pod kloszem lampionu z księżycem przy Lecznicy”. Pod wpisem nakreślono Odwrócone Słońce. Tym znakiem sprawdza się, dokąd naprawdę trafił ogień.",
    "card": 0
   },
   {
    "id": "sunSketch",
    "t": "sun",
    "a": "draw",
    "need": [
     "diary"
    ],
    "group": "Rachunek dzwonnika",
    "q": "Jak odróżnić dar od płomienia zwykłej świecy?",
    "note": "Odwrócone Słońce z wykazu darów ma cztery boki i jeden krótki promień.",
    "text": "Gasną światła odbite w szybach. Na drugim brzegu rzeki został jeden gorący punkt."
   },
   {
    "id": "secret",
    "t": "354",
    "a": "spark",
    "need": [
     "sunSketch"
    ],
    "group": "Rachunek dzwonnika",
    "q": "Który knot zapalił się pod księżycem?",
    "note": "Przed Lecznicą między chłopcem na stołku a pomocnikiem z naręczem płótna stoi latarnia. Obok klosza zwisa sierp księżyca.",
    "text": "07:01 · Pod kloszem błyska ogień. Gruby knot lampionu pozostaje biały. Tuż nad nim pali się drugi, cienki jak sznurowadło. Ktoś wyciąga go w małej szklanej lampce. Szkło pęka. Spod obręczy wypada klucz do sali chorych."
   },
   {
    "id": "clock",
    "t": "407,142,354,357",
    "a": "timeline",
    "need": [
     "secret"
    ],
    "group": "Rachunek dzwonnika",
    "q": "Kiedy można już było wynieść ogień z Lecznicy?",
    "note": "Dwa sygnały otworzyły spadek. Jedna z pozostałych chwil tłumaczy rysę na srebrze, druga daje złodziejowi szansę na ucieczkę.",
    "text": "Od pierwszego zgłoszenia do rozbłysku minęło dwadzieścia jeden minut. Ktoś miał czas przejść z Kolegium do Lecznicy. Kiedy Ina zajrzała pod oprawę, mała lampka była już rozbita."
   },
   {
    "id": "wick",
    "t": "wick",
    "a": "deduce",
    "need": [
     "clock"
    ],
    "group": "Rachunek dzwonnika",
    "q": "Co dało złodziejowi umieszczenie drugiego knota pod kloszem?",
    "note": "Wykaz w Domu Echa przytacza ostatnią wolę Erazma słowo w słowo. Znaczenie ma w nim jedno słowo.",
    "text": "„Pierwszy”. Erazm mógł zapisać swój ogień całej Lecznicy. Prawnik doradził mu jednak, by wyraził się możliwie ściśle.",
    "options": [
     [
      "Dar podzielił się po równo między oba knoty",
      "Gruby knot pozostał biały. Na płomieniu nie widać śladu podziału."
     ],
     [
      "Ogień mógł w całości trafić do przenośnej lampki",
      "Zapis wskazuje pierwszy knot pod kloszem, niezależnie od tego, do kogo należy."
     ],
     [
      "Drugi knot unieważnił testament",
      "Pieczęć pękła, a kryształ oddał ogień. Spadek został przekazany."
     ]
    ],
    "correct": 1
   },
   {
    "id": "nurse",
    "t": "174",
    "a": "eye",
    "need": [
     "secret"
    ],
    "group": "Rękawica bez pary",
    "q": "Kto w Lecznicy pamięta poranek, zanim pękła lampka?",
    "note": "Między łóżkami a wózkiem z lekarstwami dyżurna niesie miskę. Z korytarza widziała wejście do sali.",
    "text": "Z kieszeni fartucha wystaje notatka z dyżuru. „Tuż przed siódmą przyszedł fachowiec z drabiną. Zdjął rękawicę, bo mu się nit o klosz zaczepiał. Zostawił ją na łóżku przy wazonie. Potem usłyszałam brzęk tłuczonego szkła”.",
    "card": 3
   },
   {
    "id": "bed",
    "t": "174",
    "a": "eye",
    "need": [
     "nurse"
    ],
    "group": "Rękawica bez pary",
    "q": "Czy właściciel rękawicy mógł być w Domu Echa?",
    "note": "Na najdalszym z trzech łóżek, przy szafce z kwiatami, coś wpadło w szczelinę między materacem a ramą.",
    "text": "Pod kciukiem rękawicy tkwią dwa mosiężne nity. Trzeci wyrwano razem ze skórą. Skrawek z fotela pasuje do rozdarcia, nawet końce pękniętej nici się zgadzają. W mankiecie wszyto inicjał K.",
    "card": 8
   },
   {
    "id": "sister",
    "t": "174",
    "a": "eye",
    "need": [
     "nurse"
    ],
    "group": "Rękawica bez pary",
    "q": "Kogo rozpoznała dziewczynka z sali chorych?",
    "note": "Przy łóżkach siedzi dziewczynka. Z jej miejsca widać wejście, ale parawan zasłania część sali.",
    "text": "Na odwrocie dziecięcego rysunku są dwa zdania. „Pan z dziobem wziął brata za rękę. Teo krzyknął, że go pali”. Przy człowieku z ptasią głową, dwa razy większym od drzwi, dopisek „Doktor Kos”.",
    "card": 4
   },
   {
    "id": "candle",
    "t": "174",
    "a": "eye",
    "need": [
     "bed"
    ],
    "group": "Rękawica bez pary",
    "q": "Co zasłaniał parawan?",
    "note": "Na zgięciach parawanu w Lecznicy tkanina zachowała odciski tego, co o nią oparto.",
    "text": "Na płótnie odcisnęły się końce dwóch podłużnic drabiny. Jeden ma mosiężną stopkę, drugi owinięto bandażem w drobną kratkę. Przy dolnym zawiasie odkleił się róg opatrunku.",
    "card": 9
   },
   {
    "id": "dressing",
    "t": "174",
    "a": "eye",
    "need": [
     "candle"
    ],
    "group": "Rękawica bez pary",
    "q": "Komu wydano płótno w kratkę?",
    "note": "Na karcie Lecznicy, poniżej parawanu, jedna z dwóch siedzących kobiet owija drugiej nadgarstek. Przy pasie trzyma zapas opasek.",
    "text": "Na opaskach sanitariuszki biegnie pojedynczy pasek. Kraciasty len wycofano z użytku. Dzieci grały na nim w warcaby, co bardzo utrudniało gojenie złamań. Resztki zabrał pomocnik z pralni.",
    "card": 6
   },
   {
    "id": "linen",
    "t": "257",
    "a": "spirit",
    "need": [
     "dressing"
    ],
    "group": "Rękawica bez pary",
    "q": "Po co pomocnikowi stare bandaże?",
    "note": "Pod Lecznicą ktoś niesie stos czystego płótna. Zza niego ledwo widzi, dokąd biegnie.",
    "text": "„Zamiast zapłacić za len, obiecał mi darmowe światło do końca zimy”. Pomocnik pamięta, jak przed świtem wiązał tkaninę na krótszej nodze drabiny. Zna klienta od lat. Klemens. Miejski latarnik."
   },
   {
    "id": "witness",
    "t": "260",
    "a": "past",
    "need": [
     "nurse"
    ],
    "group": "Rękawica bez pary",
    "q": "Co widziała kobieta z kwiatami?",
    "note": "Przed Lecznicą kobieta pochyla się nad chłopcem na stołku. Stąd widać lampion i drzwi sali.",
    "text": "W chwili błysku człowiek na drabinie wyciąga spod klosza małą lampkę. Upuszcza ją. Teo próbuje złapać spadający płomyk. Dopiero na jego krzyk z sali wybiega lekarz w masce z dziobem. Mężczyzna z drabiną znika za rogiem."
   },
   {
    "id": "proof",
    "t": "proof",
    "a": "deduce",
    "need": [
     "wick",
     "witness",
     "sister",
     "linen"
    ],
    "group": "Rękawica bez pary",
    "q": "Czyja rękawica łączy Dom Echa z Lecznicą?",
    "note": "Doktor Kos i latarnik Klemens mają ten sam inicjał. Dziewczynka widziała tylko część zdarzenia. Kobieta z kwiatami widziała jego początek.",
    "text": "Kos dobiegł do chłopca po upadku lampki. Człowiek, który zostawił rękawicę, już wcześniej pracował przy kloszu. Kraciasty bandaż na drabinie prowadzi do Klemensa.",
    "options": [
     [
      "Doktora Kosa. To jego zapamiętała dziewczynka",
      "Dziewczynka opisała, kto trzymał Teo za rękę. Z zewnątrz widać, że lekarz dopiero co wybiegł z sali."
     ],
     [
      "Pomocnika z pralni. To on przyniósł bandaż",
      "Pomocnik owinął nogę drabiny dla klienta. Pamięta jego imię i zawód."
     ],
     [
      "Klemensa. To jego drabinę łatano płótnem z pralni",
      "Pomocnik pamięta, komu naprawiał drabinę. Opaska zostawiła ślad w sali, gdzie znaleziono rękawicę."
     ]
    ],
    "correct": 2
   },
   {
    "id": "ladder",
    "t": "180",
    "a": "eye",
    "need": [
     "proof"
    ],
    "group": "Rękawica bez pary",
    "q": "Komu miał służyć skradziony ogień?",
    "note": "Na bocznej ścianie Świątyni w Ogrodach latarnik wspiął się po drabinie. Trzyma jeszcze jedną lampę.",
    "text": "W torbie Klemensa jest umowa z hutą szkła. Tysiąc koron za płomień, który ogrzeje piece bez drewna. Odbiór dziś w południe, przy Świątyni. Pod umową leży próbny druk zawiadomienia o śmierci Erazma. Na tym egzemplarzu pomylono nawet imię."
   },
   {
    "id": "doctor",
    "t": "84",
    "a": "spirit",
    "need": [
     "proof"
    ],
    "group": "Rękawica bez pary",
    "q": "Dlaczego Teo krzyknął z bólu?",
    "note": "Lekarz w masce z dziobem stoi na prawo od fontanny Kolegium. Ogląda pod światło fiolkę przywiezioną z Lecznicy.",
    "text": "„Żadnego oparzenia. A w dłoni drugie tętno”. Kos pamięta, jak pobrał z ręki Teo kroplę potu. Dziewięćdziesiąt uderzeń na minutę u chłopca. Sześćdziesiąt w fiolce. Kropla za każdym razem podskakuje w stronę Bramy Snów."
   },
   {
    "id": "gate",
    "t": "188",
    "a": "thread",
    "need": [
     "doctor",
     "ladder"
    ],
    "group": "Rękawica bez pary",
    "q": "Dlaczego kropla reaguje na Bramę Snów?",
    "note": "W południowo-wschodnim rogu Ogrodów nad łukiem bramy tkwi kamień o dwóch skrzydłach.",
    "text": "To tutaj pieczętuje się wszystkie darowizny po śmierci. W kamieniu odzywają się dwa tętna. Wolniejsze należy do Erazma. Nad łukiem pojawia się napis „Darczyńca żyje. Zwrot wstrzymany. Część daru poza lampą”. Światło biegnie wzdłuż pęknięcia w bruku."
   },
   {
    "id": "tear",
    "t": "192",
    "a": "matter",
    "need": [
     "gate"
    ],
    "group": "Rękawica bez pary",
    "q": "Co stanie się z ogniem po zamknięciu szczeliny?",
    "note": "Na lewo od Bramy Snów, u stóp obelisku, pęknięcie przecina kilka kamiennych płyt. Jego najcieńsza odnoga sięga podstawy łuku.",
    "text": "W szczelinie drży odbicie małego płomienia uwięzionego pod skórą dziecięcej dłoni. Każdy skurcz serca Erazma podsyca żar. Pieczęć zwrotu odetnie go od maga. Bez tej więzi płomień zacznie żywić się ciepłem chłopca."
   },
   {
    "id": "rescue",
    "t": "rescue",
    "a": "deduce",
    "need": [
     "tear"
    ],
    "group": "Rękawica bez pary",
    "q": "Jak odzyskać dar, nie narażając Teo?",
    "note": "W dłoni chłopca bije cudze tętno. Brama potrafi zwrócić tylko tę część daru, która nie ma już innego gospodarza.",
    "text": "Trzeba oddzielić iskrę od chłopca, póki ogrzewa ją serce Erazma. Kos miał już na to receptę. W kieszeni jego płaszcza został klucz do Apteki.",
    "options": [
     [
      "Najpierw uwolnić iskrę z dłoni, potem zamknąć szczelinę",
      "Przy zwrocie w chłopcu nie zostanie nic, co potrzebowałoby jego ciepła."
     ],
     [
      "Natychmiast zamknąć szczelinę",
      "Odcięta od Erazma iskra zacznie pobierać ciepło z ciała Teo."
     ],
     [
      "Rozbić drugą lampę Klemensa",
      "Płomień trafił do ręki Teo. Zapasowa lampa jest pusta."
     ]
    ],
    "correct": 0
   },
   {
    "id": "recipe",
    "t": "09",
    "a": "eye",
    "need": [
     "rescue"
    ],
    "group": "Jedna kropla świtu",
    "q": "Jak zdjąć ogień z żywej dłoni?",
    "note": "Na stole w Aptece, obok moździerza, leży kartka. Doktor Kos zagiął jej róg.",
    "text": "Nalewka świtu przywraca ostatni stan sprzed przemiany. Trzeba zachować w niej echo chwili, do której chce się wrócić. W tym wypadku ma to być chwila, gdy iskra była jeszcze w szkle. Na dole Kos naszkicował znak księżyca z Ogrodów.",
    "card": 7
   },
   {
    "id": "empty",
    "t": "183",
    "a": "eye",
    "need": [
     "recipe"
    ],
    "group": "Jedna kropla świtu",
    "q": "Co pamięta szkło z rozbitej lampki?",
    "note": "Na bruku u stóp Teo, między stołkiem a słupem latarni, leży mała lampka. Z jej oprawy wypadły ostre kawałki szkła.",
    "text": "W najgrubszej części szkła drży płomyk. Na ułamek sekundy przed upadkiem odbił się w nim zdumiony chłopiec. Dłoń dopiero się otwiera."
   },
   {
    "id": "water",
    "t": "191",
    "a": "eye",
    "need": [
     "recipe"
    ],
    "group": "Jedna kropla świtu",
    "q": "Gdzie zebrała się kropla, której ogień jeszcze nie ogrzał?",
    "note": "Na północ od Bramy Snów, przy wschodnim skraju Ogrodów, ze skały bije źródło.",
    "text": "Rosa osiadła na spodzie kamiennej krawędzi. Kropla jest tak zimna, że na szkle fiolki zakwita szron."
   },
   {
    "id": "herbs",
    "t": "154",
    "a": "eye",
    "need": [
     "recipe"
    ],
    "group": "Jedna kropla świtu",
    "q": "Co może odebrać ciepło iskrze?",
    "note": "Pod Oranżerią, obok dziewczyny z konewką, stoi kamienna donica. Między ostrymi liśćmi księżycowego ziela wystają dwie tabliczki.",
    "text": "W zwiniętym liściu zachowała się odrobina nocy. Ostatnie słowo w recepcie Kosa brzmi „rękawiczki”. Szkoda, że tak drobnym pismem."
   },
   {
    "id": "crystal",
    "t": "156",
    "a": "eye",
    "need": [
     "recipe"
    ],
    "group": "Jedna kropla świtu",
    "q": "Jak oddzielić echo płomienia od obrazu Teo?",
    "note": "Na zachód od lustrzarki, między Oranżerią a ogrodnikiem przy różach, stoi wysoki pryzmat. Jego mosiężna stopka pasuje do uchwytu w Pracowni.",
    "text": "Pryzmat rozszczepia światło na dwie smugi. W jednej widać rzeczy, w drugiej ich wspomnienia. Nad pustym polem na próbki ktoś wyrył „Co było pierwsze?”."
   },
   {
    "id": "essence",
    "t": "empty,crystal",
    "a": "workshop",
    "need": [
     "empty",
     "crystal"
    ],
    "group": "Jedna kropla świtu",
    "q": "Jaka chwila wraca w świetle pryzmatu?",
    "note": "W szkle lampki odbiły się i płomień, i chłopiec. Przy dolnej krawędzi odłamka światło jest najczystsze.",
    "text": "Odbicie chłopca znika. Zostaje iskra, jeszcze swobodna, zamknięta pod szkłem. Na dnie fiolki zbiera się esencja echa."
   },
   {
    "id": "pureWater",
    "t": "water,crystal",
    "a": "workshop",
    "need": [
     "water",
     "crystal"
    ],
    "group": "Jedna kropla świtu",
    "q": "Czy rosa przyniosła ze sobą obce wspomnienie?",
    "note": "Na stole w Pracowni każda rzecz przejrzana przez pryzmat ujawnia, co zachowała z poranka.",
    "text": "Światło przechodzi przez kroplę bez śladu. Do nalewki trafi tylko to wspomnienie, które udało się odzyskać ze szkła."
   },
   {
    "id": "herbTest",
    "t": "herbs,crystal",
    "a": "workshop",
    "need": [
     "herbs",
     "crystal"
    ],
    "group": "Jedna kropla świtu",
    "q": "Czy liść przyjmie żar, zanim dotknie on skóry?",
    "note": "W dolnym uchwycie stołu pryzmat potrafi skupić światło na jednym liściu.",
    "text": "Liść zwija się wokół gorącego punktu. Na stole pod nim wciąż lśni szron. Ziele ochroni dłoń Teo."
   },
   {
    "id": "potion",
    "t": "antidote",
    "a": "brew",
    "need": [
     "essence",
     "pureWater",
     "herbTest"
    ],
    "group": "Jedna kropla świtu",
    "q": "Jak przechować chwilę w szklanej fiolce?",
    "note": "Na karcie A01 Kos podkreślił temperaturę i kierunek mieszania. Esencja echa czeka w Torbie.",
    "text": "Na powierzchni gotowej nalewki przez chwilę widać maleńki świt. Wystarczy jedna kropla. Resztę, zdaniem Kosa, należy trzymać z dala od dzieci i poetów."
   },
   {
    "id": "saved",
    "t": "175",
    "a": "use",
    "need": [
     "potion"
    ],
    "group": "Jedna kropla świtu",
    "q": "Kto ma teraz dwa tętna?",
    "note": "Przed Lecznicą, przy torbie z uskrzydlonym kryształem, Teo siedzi na stołku. Na wyciągniętej dłoni chłopca drży blask, który widać także w fiolce doktora.",
    "text": "Kropla toczy się po linii życia i staje na końcu małego palca. Iskra wysuwa się z dłoni. W szkle znów płonie wolny ogień. Teo ma jedno tętno i bardzo ważne pytanie. „Czy pan Erazm już wie, że żyje?”."
   },
   {
    "id": "runes",
    "t": "167",
    "a": "eye",
    "need": [
     "saved"
    ],
    "group": "Jedna kropla świtu",
    "q": "Gdzie zapisano, jak cofnąć spadek?",
    "note": "Na lewo od Krypty, tuż za konduktem, stoi pulpit ze świecą. W otwartej księdze pod rysunkiem wagi zostało miejsce na sprzeciw.",
    "text": "„W razie stwierdzenia, że darczyńca oddycha, należy przyjąć jego sprzeciw. Oddech uważa się za sprzeciw”. Poniżej widnieje wzór Znaku zamknięcia i odsyłacz do karty R01."
   },
   {
    "id": "sealSketch",
    "t": "seal",
    "a": "draw",
    "need": [
     "runes"
    ],
    "group": "Jedna kropla świtu",
    "q": "Jak połączyć brzegi szczeliny?",
    "note": "Na marginesie księgi dwie pionowe kreski oznaczają brzegi pęknięcia. Między nimi krzyżują się nici zaklęcia.",
    "text": "Obie krawędzie znaku trzymają się mocno. W miejscu przecięcia nici pojawiają się trzy wgłębienia na runy."
   },
   {
    "id": "learned",
    "t": "R01",
    "a": "learnRune",
    "need": [
     "sealSketch"
    ],
    "group": "Jedna kropla świtu",
    "q": "W jakiej kolejności budzą się runy?",
    "note": "Na karcie R01 zachował się porządek trzech znaków Pieczęci zmierzchu.",
    "text": "Runy odpowiadają miarowym pulsem. Do zamknięcia szczeliny potrzeba dwóch punktów many."
   },
   {
    "id": "sealed",
    "t": "192",
    "a": "thread",
    "need": [
     "learned"
    ],
    "group": "Jedna kropla świtu",
    "q": "Czy Brama przyjmie sprzeciw Erazma?",
    "note": "Na lewo od Bramy Snów świeci jeszcze pęknięcie w bruku. Tym razem rytm jest tylko jeden.",
    "text": "Szczelina się zasklepia. Odłamek gaśnie. Na drugim brzegu rzeki z palców Erazma wystrzela pierwsza iskra. W całym mieście jest tylko jedna osoba, która przewidziała, co się zaraz stanie. Dziewczyna z miotłą już zdążyła się uchylić."
   }
  ]
 }
}
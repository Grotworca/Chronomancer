globalThis.Stories={
 "01": {
  "title": "Przesyłka za pokwitowaniem",
  "desc": "Na szkolnym podwórzu przy Starym Rynku nie rośnie ani jedno drzewo. W upalne dni dzieci spędzają przerwy w klasach.\n\nKupiec Hilary zamówił więc dla szkoły nasiono złotolista. W liście do dzieci ogrodnik obiecał, że jeśli posadzą nasiono przed zmrokiem, już następnego ranka cała klasa zmieści się w cieniu drzewa.",
  "questions": [
   "Który kurier wiózł przesyłkę Hilarego?",
   "Z kim zderzył się kurier na rynku?",
   "Kto zaniósł szkatułkę do fontanny?",
   "Gdzie wykiełkowało nasiono?"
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
   "22": "Zderzenie z kuglarzem",
   "31": "Szkatułka otwiera się przy fontannie",
   "07": "Kurier mija bramę",
   "03": "Jan podnosi szkatułkę"
  },
  "ending": "Hilary własnoręcznie podpisał pokwitowanie i zaniósł nasiona do szkoły. Dzieci posadziły jedno na podwórzu. Drugie podarowały Lecznicy, żeby latem w sali chorych było chłodniej.\n\nZ trzecim przyszły na Pocztę. Chciały, żeby gołębie też miały trochę cienia.\n\nNastępnego ranka cała klasa jadła śniadanie pod drzewem.",
  "steps": [
   {
    "id": "merchant",
    "a": "eye",
    "t": "27",
    "need": [],
    "group": "Kwit bez przesyłki",
    "q": "Po czym Hilary rozpoznałby swoją przesyłkę?",
    "note": "Hilary to kupiec w berecie, z ciężkim łańcuchem na szyi. Stoi przy szachownicy z ręką wyciągniętą w stronę przeciwnika.",
    "text": "Do zgłoszenia Hilary dołączył list od ogrodnika. Na marginesie widać rysunek drewnianej szkatułki wielkości dłoni. W środku, na aksamicie, miało spoczywać jedno nasiono w szklanej łusce.\n\nNa mosiężnym narożniku szkatułki ogrodnik wygrawerował połowę słońca z trzema promieniami.",
    "chapter": 0
   },
   {
    "id": "rook",
    "t": "211",
    "a": "eye",
    "q": "Czy ktoś podszedł do Hilarego o 11.47?",
    "note": "Mężczyzna, który wciąż siedzi przy szachownicy, grał z Hilarym przez całe przedpołudnie. Ma przed sobą kwit z Poczty.",
    "text": "Szachista, który siedział naprzeciwko Hilarego, potwierdza jego słowa.\n\n„O wpół do dwunastej zaczęliśmy drugą partię. Od tamtej pory nikt do nas nie podszedł. Przyleciał tylko ten gołąb. Sam odwiązałem mu kwit od nóżki”.\n\nW miejscu na podpis widnieją trzy cienkie kreski ułożone w wachlarz. W lewym rogu kwitu ktoś przybił pieczęć w kształcie liścia.",
    "need": [
     "merchant"
    ],
    "group": "Kwit bez przesyłki",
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
    "group": "Kwit bez przesyłki",
    "q": "Gdzie wystawiono ten kwit?",
    "note": "Na placu przed Pocztą, obok klatki dla gołębi, stoi skrzynka na listy. Na jej klapie widać znak urzędu.",
    "text": "Na klapie skrzynki widać mosiężny liść z wyszczerbionym brzegiem. Tego samego ząbka brakuje na pieczęci z kwitu. Potwierdzenie wysłano z tutejszej sortowni.\n\nNumer przesyłki z odwrotu kwitu wystarczy, żeby Gildia mogła zajrzeć do pocztowych ksiąg.",
    "chapter": 0
   },
   {
    "id": "dispatch",
    "a": "eye",
    "t": "28",
    "need": [
     "mail"
    ],
    "group": "Kwit bez przesyłki",
    "q": "Kto wpisał do księgi, że Hilary odebrał paczkę?",
    "note": "Po prawej stronie lady w sortowni pracuje pisarz. Przed nim leży otwarta księga doręczeń.",
    "text": "Pisarz trzyma pióro nad kartką. W rubryce obok nazwiska kupca atrament sam układa się w trzy kreski. Takie same jak na kwicie.\n\nUrzędnik odłożył pióro i sięgnął po kopertę. Na odwrocie wydrukowano zasady, według których działa pocztowe zaklęcie.",
    "card": 6,
    "chapter": 0
   },
   {
    "id": "sack",
    "t": "28",
    "a": "eye",
    "q": "Czy kurier odebrał z sortowni szkatułkę z nasionem?",
    "note": "W sortowni paczki waży się na wózku. Tragarz prowadzi go obok otwartego worka z pocztą. Pod uchwytem wózka mieści się rejestr przesyłek.",
    "text": "Ogrodnik poprosił o dwa ważenia. Pusta szkatułka ważyła osiem łutów. Po włożeniu nasiona w szklanej łusce ważyła dziewięć.\n\nKurier Leon pokwitował odbiór przesyłki o wadze dziewięciu łutów.",
    "need": [
     "mail"
    ],
    "group": "Kwit bez przesyłki",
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
    "group": "Kwit bez przesyłki",
    "q": "Kiedy zaklęcie zapisuje podpis odbiorcy?",
    "note": "Na ladzie, obok dzwonka, leży koperta z okrągłą pieczęcią. Pisarz podkreślił na niej fragment regulaminu.",
    "text": "Z regulaminu Poczty\n\n„Gdy zawartość opuści szkatułkę, księga zapisze godzinę i odcisk tego, kto w tej chwili dotyka brzegu pudełka. Odcisk zastępuje podpis odbiorcy”.\n\nNazwisko adresata wpisuje się do księgi wcześniej, przy nadaniu paczki.",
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
    "group": "Kwit bez przesyłki",
    "q": "Co wiemy na pewno z pokwitowania?",
    "note": "Czy zaklęcie rozpoznaje osobę, która odbiera przesyłkę? W regulaminie opisano, co dokładnie trafia do księgi.",
    "text": "O 11.47 nasiono znalazło się poza szkatułką. Poczta uznała, że wyjął je Hilary, bo to jego nazwisko widniało w księdze. Trzy kreski mógł jednak zostawić ktoś inny.\n\nOstatnią osobą, która na pewno miała przesyłkę, był Leon.",
    "correct": 1,
    "options": [
     [
      "Hilary osobiście odebrał paczkę.",
      "Nazwisko Hilarego podał ogrodnik. Czar nie sprawdza, czy odcisk należy do adresata."
     ],
     [
      "O 11.47 nasiono znalazło się poza szkatułką.",
      "Właśnie w tej chwili księga zapisuje godzinę."
     ],
     [
      "O 11.47 kurier otworzył szkatułkę.",
      "Samo uniesienie wieka nie wystarcza, żeby czar zadziałał. Nie wiemy też, kto je uniósł."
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
    "group": "Pięć minut na rynku",
    "q": "Po czym poznać ślady butów Leona?",
    "note": "Od bramy z dwiema chorągwiami biegnie w stronę muzyków kurier w czapce z piórem. Na plecach ma torbę.",
    "text": "11:42 · Na prawym obcasie Leona brakuje połowy podkówki. Co drugi odcisk buta na bruku kończy się krótkim łukiem.\n\nKlamra torby jest pęknięta. Leon związał ją sznurkiem, ale węzeł już się rozluźnia. Spod klapy wystaje mosiężny narożnik z połową słońca.",
    "chapter": 1
   },
   {
    "id": "late",
    "a": "eye",
    "t": "06",
    "need": [
     "heel"
    ],
    "group": "Pięć minut na rynku",
    "q": "Dokąd prowadzą ślady uszkodzonej podkówki?",
    "note": "Za trębaczem ślady skręcają ku Drukarni. Między krosnem a wozem z beczkami znów widać czapkę z piórem.",
    "text": "Na prawym bucie brakuje tej samej części podkówki. To Leon. Biegnie z papierowym pakunkiem przyciśniętym do piersi. Torba na plecach jest otwarta.\n\nNa jego kaftanie widać okrągły ślad białej kredy. Takie same krążki zostały na dłoniach kuglarza.",
    "chapter": 1
   },
   {
    "id": "herald",
    "a": "past",
    "t": "207",
    "need": [
     "late"
    ],
    "group": "Przerwany występ",
    "q": "Co widział trębacz, kiedy mijał go Leon?",
    "note": "Herold trzyma trąbkę z małą chorągiewką. Stoi obok kuglarza, tuż przy śladach butów Leona.",
    "text": "Herold daje sygnał do ostatniej sztuczki, akurat kiedy Leon przebiega obok. Na dźwięk trąbki kurier odwraca głowę. Nie widzi, że kuglarz cofnął się o krok, żeby złapać piłkę.\n\nObaj wpadają na siebie. Sznurek zsuwa się z klamry torby.",
    "chapter": 2
   },
   {
    "id": "collision",
    "a": "past",
    "t": "22",
    "need": [
     "herald"
    ],
    "group": "Przerwany występ",
    "q": "Co wypadło z torby podczas zderzenia?",
    "note": "Kuglarz próbuje odzyskać równowagę. Jedna z jego piłek zostawiła ślad na plecach Leona.",
    "text": "11:44 · Kuglarz widzi, jak z otwartej torby wypadają dwa pakunki. Większy, zawinięty w papier, toczy się do stóp chłopca z obręczą. Mniejszy przelatuje tuż obok niego i znika za plecami widzów.",
    "chapter": 2
   },
   {
    "id": "hoop",
    "t": "213",
    "a": "past",
    "q": "Który pakunek podniósł Leon?",
    "note": "Chłopiec z obręczą stoi obok lalkarza. Z jego miejsca widać, co spadło na bruk.",
    "text": "Papier rozdziera się o obręcz. Spod nóg chłopca pryskają kawałki białej kredy. Leon klęka, zbiera je i zawija z powrotem w papier. W tej samej chwili za chłopcem rozlega się pojedyncze uderzenie w bęben.\n\nChłopiec ogląda się za siebie. Obie pałeczki wciąż leżą na bębnie.",
    "need": [
     "collision"
    ],
    "group": "Przerwany występ",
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
    "group": "Przerwany występ",
    "q": "Co zostawiło ślad na bębnie?",
    "note": "Obok lutni i otwartych nut stoi bęben. Na napiętej skórze, tuż przy listku, widać świeże wgniecenie.",
    "text": "W skórze odcisnął się metalowy narożnik. W odcisku widać półkole i trzy krótkie kreski. W jednej z nich utkwił opiłek mosiądzu.",
    "chapter": 2
   },
   {
    "id": "broom",
    "a": "eye",
    "t": "202",
    "need": [
     "collision"
    ],
    "group": "Przerwany występ",
    "q": "Dla kogo był pakunek owinięty w papier?",
    "note": "Na skraju placu między studnią a obeliskiem uczeń zamiata bruk. W miotle utkwił strzęp papieru z rozerwanej paczki.",
    "text": "Wśród witek tkwią kawałek krawieckiej kredy i urwana etykieta. Adres da się jeszcze odczytać. Paczka miała trafić do krawca, który prowadzi warsztat za Drukarnią.",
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
    "group": "Przerwany występ",
    "q": "Co Leon niósł w rękach, kiedy mijał wóz z beczkami?",
    "note": "Chłopiec widział, co Leon zbierał z bruku. Adres z etykiety wyjaśnia, dlaczego kurier pobiegł w stronę Drukarni.",
    "text": "Leon pobiegł do krawca z paczką kredy. Nie zauważył, że przy zderzeniu zgubił również drugi pakunek.",
    "correct": 2,
    "options": [
     [
      "Szkatułkę owiniętą w papier.",
      "Chłopiec widział, jak Leon zawijał w papier rozsypaną kredę."
     ],
     [
      "Obie przesyłki.",
      "Leon podniósł tylko jeden pakunek. Drugi upadł za plecami widzów."
     ],
     [
      "Paczkę z kredą dla krawca.",
      "Kreda i adres na urwanej etykiecie wskazują na tę samą przesyłkę."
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
    "group": "Przerwany występ",
    "q": "Czy wzór na okuciu pasuje do odcisku na bębnie?",
    "note": "Gdy Leon mijał bramę, spod klapy torby wystawało okucie. Jego wzór da się porównać z odciskiem na skórze bębna.",
    "text": "Każdy z trzech promieni na mosiężnym narożniku pasuje do jednej z kresek na bębnie. To tutaj odbiła się szkatułka.\n\nWizja ukazuje jeszcze chwilę po uderzeniu. Pudełko spada na bruk za skrzypkiem. Ktoś woła za Leonem.",
    "chapter": 2
   },
   {
    "id": "coat",
    "a": "past",
    "t": "03",
    "need": [
     "pair"
    ],
    "group": "Zguba na bruku",
    "q": "Kto podniósł szkatułkę?",
    "note": "Za skrzypkiem stoi mężczyzna z koszem pieczywa. Jedną rękę wyciągnął w stronę kuriera. Na kaftanie ma jasną łatę.",
    "text": "11:45 · Jan, czeladnik introligatora, podnosi szkatułkę. Wieczko jest luźne, więc przytrzymuje je kciukiem. Woła za kurierem, ale Leon znika za rogiem.\n\nJan postanawia oddać zgubę straży przy bramie. Po drodze chce zmyć z palców czerwony wosk z uszkodzonej pieczęci.",
    "chapter": 3
   },
   {
    "id": "walk",
    "a": "eye",
    "t": "44",
    "need": [
     "coat"
    ],
    "group": "Zguba na bruku",
    "q": "Gdzie Jan zatrzymał się po drodze do bramy?",
    "note": "Między rynkiem a rzeką widać mężczyznę pochylonego nad koszem. Na kaftanie ma taką samą łatę jak człowiek za skrzypkiem.",
    "text": "Jan pochyla się nad koszem przy fontannie. Na mokrym rękawie ma smugę czerwonego wosku. Jedną po drugiej wyjmuje bułki i zagląda pod spód. Na ich skórce połyskuje złoty pył.\n\nObok kosza, na kamiennym brzegu fontanny, też widać złote drobiny.",
    "chapter": 3
   },
   {
    "id": "splash",
    "a": "eye",
    "t": "13",
    "need": [
     "walk"
    ],
    "group": "Zguba na bruku",
    "q": "Gdzie Jan odłożył szkatułkę, żeby umyć ręce?",
    "note": "Kosz Jana stoi tuż przy dolnej misie fontanny. Na jej kamiennym brzegu, od strony kosza, połyskuje złoty pył.",
    "text": "Wśród złotych drobin odcina się suchy prostokąt wielkości szkatułki. Od tego miejsca po kamieniu ciągnie się świeża rysa. Urywa się nad samą wodą.\n\nPo drugiej stronie fontanny, przy kamiennych stopniach, leży otwarte pudełko. Pod pudełkiem zebrała się kałuża.",
    "chapter": 3
   },
   {
    "id": "box",
    "a": "eye",
    "t": "31",
    "need": [
     "splash"
    ],
    "group": "Zguba na bruku",
    "q": "Dlaczego szkatułka się otworzyła?",
    "note": "Na prawo od fontanny leży pudełko z mosiężnym okuciem. Zamek znajduje się tuż przy wgniecionym narożniku.",
    "text": "11:47 · Uderzenie w bęben wygięło języczek zamka. Kiedy Jan położył szkatułkę na brzegu fontanny i cofnął kciuk, sprężyna uniosła wieko. Woda z fontanny opryskała aksamitną wyściółkę.\n\nTeraz szkatułka jest pusta. Na brzegu ma trzy świeże rysy.",
    "chapter": 3
   },
   {
    "id": "empty",
    "a": "matter",
    "t": "31",
    "need": [
     "box"
    ],
    "group": "Pusta szkatułka",
    "q": "Jaki ślad zostawiło nasiono na wyściółce?",
    "note": "Przy pierwszym rozprysku woda obmyła aksamit wokół zagłębienia na nasiono. Gołym okiem trudno odróżnić drobiny pyłu od włókien tkaniny.",
    "text": "Na aksamicie pył ściemniał wszędzie poza jednym miejscem. Pośrodku zagłębienia pozostał złoty owal. Ma ten sam kształt i rozmiar co nasiono w szklanej łusce na rysunku ogrodnika.\n\nW szwie wyściółki tkwi odłamek łuski. Trafia do Torby.",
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
    "q": "Czego dowodzi złoty owal na dnie szkatułki?",
    "note": "Pył ciemnieje tam, gdzie dotknie go woda. Co osłoniło owalny skrawek tkaniny w chwili, gdy wieczko się uniosło?",
    "text": "Nasiono leżało w szkatułce, gdy wieczko uniosło się przy fontannie. Zniknęło dopiero potem. Żeby ustalić, kto je wyjął, trzeba odtworzyć moment, w którym Poczta zarejestrowała odbiór.",
    "correct": 0,
    "options": [
     [
      "Jan przyniósł nasiono do fontanny.",
      "Nasiono osłoniło aksamit, kiedy woda opryskała otwartą szkatułkę."
     ],
     [
      "Nasiono wypadło podczas zderzenia.",
      "Gdyby wypadło na placu, przy fontannie woda opryskałaby także miejsce po nasionie."
     ],
     [
      "Jan sam wyjął nasiono.",
      "Ślad na tkaninie mówi, gdzie leżało nasiono. Nie mówi, kto je zabrał."
     ]
    ],
    "group": "Pusta szkatułka"
   },
   {
    "id": "clock",
    "a": "timeline",
    "t": "07,22,03,31",
    "need": [
     "empty",
     "velvet"
    ],
    "group": "Pusta szkatułka",
    "q": "W jakiej kolejności rozegrały się wydarzenia na rynku?",
    "note": "Godziny w Kronice pozwalają odtworzyć drogę przesyłki od bramy do fontanny. Na pokwitowaniu widnieje godzina 11.47.",
    "text": "W chwili, gdy w księdze pojawiają się trzy kreski, Jan odsuwa kosz od fontanny, żeby ocalić bułki przed zamoczeniem. Obie ręce ma na uchwycie kosza. Ktoś inny musiał wtedy dotykać szkatułki.",
    "chapter": 4
   },
   {
    "id": "thought",
    "a": "spirit",
    "t": "44",
    "need": [
     "clock"
    ],
    "group": "Trzy kreski",
    "q": "Co Jan zobaczył przy fontannie?",
    "note": "Na placu Jan martwił się, jak dogonić kuriera. Przy fontannie jego uwagę zaprząta już tylko zawartość kosza.",
    "text": "Jan widzi, jak na brzegu szkatułki siada sroka. Pudełko przechyla się pod jej ciężarem. Nasiono w szklanej łusce wypada między bułki. Sroka natychmiast po nie sięga.\n\nSzkatułka zsuwa się z kamienia i płynie po wodzie w stronę schodków. Wieko wciąż sterczy do góry. Jan biegnie ją wyłowić. Kiedy się ogląda, sroka jest już na latarni nad rzeką. Z tej odległości nie widzi, czy ptak ma coś w dziobie.",
    "chapter": 5
   },
   {
    "id": "diary",
    "a": "eye",
    "t": "38",
    "need": [
     "thought"
    ],
    "group": "Trzy kreski",
    "q": "Jaki ślad zostawiła sroka na latarni?",
    "note": "Nad rzeką, obok ławki otoczonej różami, stoi latarnia. Na jej metalowym daszku widać odciski ptasich łapek.",
    "text": "Na płaskim daszku odbiły się cztery palce. Trzy są skierowane do przodu, jeden do tyłu. Tam, gdzie sroka chwyciła za wąski brzeg, odcisnęły się tylko trzy przednie palce.\n\nKreska po lewej jest najkrótsza. Tak samo jak na kwicie z Poczty.",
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
    "q": "Czyj ślad Poczta uznała za podpis Hilarego?",
    "note": "Księga utrwaliła odcisk dokładnie w chwili, gdy nasiono opuściło szkatułkę. Brzeg pudełka jest równie wąski jak krawędź daszka latarni.",
    "text": "W chwili, gdy nasiono wypadło do kosza, trzy przednie palce sroki dotykały krawędzi szkatułki. Księga wiernie odtworzyła ich ślad.\n\nZgodnie z regulaminem Poczty przesyłkę Hilarego odebrała sroka.",
    "correct": 1,
    "options": [
     [
      "Ślad dzioba sroki.",
      "Sroka sięgnęła dziobem do kosza dopiero wtedy, gdy nasiono już wypadło ze szkatułki."
     ],
     [
      "Odcisk trzech palców sroki.",
      "Na brzegu pudełka i na latarni widać ten sam układ trzech kresek."
     ],
     [
      "Odcisk palców Jana.",
      "Kiedy zaklęcie utrwalało odcisk, Jan obiema rękami trzymał kosz."
     ]
    ],
    "group": "Trzy kreski"
   },
   {
    "id": "sunSketch",
    "a": "draw",
    "t": "sun",
    "need": [
     "diary",
     "footprint"
    ],
    "group": "Trzy kreski",
    "q": "Jak ustalić, czy sroka zabrała nasiono z kosza?",
    "note": "W grymuarze przy opisie złotolista widnieje znak Odwróconego Słońca. Ma kształt rombu z krótką kreską u dołu. Dzięki niemu można rozpoznać magię tej rośliny.",
    "text": "Na ostatniej kresce znaku zapala się złota iskra. Wyczuwanie magii rozpozna teraz blask złotolista nawet przez szkło.",
    "chapter": 5
   },
   {
    "id": "lamp",
    "a": "spark",
    "t": "19",
    "need": [
     "sunSketch"
    ],
    "group": "Lot nad rynkiem",
    "q": "Co sroka trzyma w dziobie?",
    "note": "Jan widział srokę na daszku latarni niedaleko fontanny. Coś błysnęło, gdy ptak obrócił głowę.",
    "text": "Spod wyszczerbionej łuski przenika złote światło. To nasiono Hilarego.\n\nSroka podrywa się z latarni i skręca w stronę gospody.",
    "chapter": 6
   },
   {
    "id": "inn",
    "a": "spark",
    "t": "23",
    "need": [
     "lamp"
    ],
    "group": "Lot nad rynkiem",
    "q": "Czy ptak nad gospodą niesie złotolist?",
    "note": "Przy zachodnim krańcu rynku, pomiędzy kominem gospody a szklarnią, widać srokę z rozpostartymi skrzydłami.",
    "text": "W dziobie sroki jaśnieje to samo nasiono. Ptak skręca na północ. Drobiny złotego pyłu unoszą się nad Apteką i dalej, nad dachem Archiwum.",
    "chapter": 6
   },
   {
    "id": "roof",
    "a": "spark",
    "t": "25",
    "need": [
     "inn"
    ],
    "group": "Lot nad rynkiem",
    "q": "Dokąd sroka poleciała znad Archiwum?",
    "note": "Nad lewym skrajem dachu Archiwum widać srokę z rozpostartymi skrzydłami. Jej dziób wciąż połyskuje złotem.",
    "text": "Sroka przelatuje nad rynkiem. Świetlisty ślad urywa się nad tarczą zegara, wśród gałązek, z których ptaki uwiły gniazdo.",
    "chapter": 6
   },
   {
    "id": "nest",
    "a": "eye",
    "t": "193",
    "need": [
     "roof"
    ],
    "group": "Gniazdo na wieży",
    "q": "Gdzie w gnieździe ukryło się nasiono?",
    "note": "Gniazdo leży tuż pod chorągiewką na wieży zegarowej. Jajka zasłaniają jego dno.",
    "text": "Pomiędzy jajkami leży pęknięta szklana łuska. Ze środka wyrasta maleńki pęd złotolista. Korzenie tak ciasno oplotły skorupki, że próba wyrwania rośliny mogłaby je rozkruszyć.",
    "chapter": 7
   },
   {
    "id": "warm",
    "a": "thread",
    "t": "193",
    "need": [
     "nest"
    ],
    "group": "Gniazdo na wieży",
    "q": "Co sprawiło, że złotolist wykiełkował tak szybko?",
    "note": "Ogrodnik zalecił przechowywanie nasiona w chłodzie. Dopiero po posadzeniu ziemię należało ogrzać dłońmi.",
    "text": "Od każdej z trzech skorupek płynie ku korzeniom strużka ciepła. To wystarczyło, żeby złotolist wykiełkował. W miejscu, w którym każdy z korzeni dotyka jajka, powstało małe zgrubienie.\n\nZielnik Gildii wymienia tylko jeden środek, który cofa wzrost roślin. Jego recepturę przechowuje miejska Apteka. Gildia wystawia przepustkę.",
    "chapter": 7
   },
   {
    "id": "herbalist",
    "a": "eye",
    "t": "09",
    "need": [
     "warm"
    ],
    "group": "Gniazdo na wieży",
    "q": "Jak oddzielić korzenie od skorupek bez szkody dla piskląt?",
    "note": "Na karcie Apteki przy stole z moździerzem stoi aptekarka. Rozmawia z klientem w kapturze.",
    "text": "W notatkach aptekarki zachował się opis podobnego przypadku. Korzenie bluszczu wrosły w gniazdo jaskółek. Kropla Nalewki świtu przywróciła roślinie postać nasiona, a pisklęta wykluły się zdrowe.\n\nPrzy opisie kuracji aptekarka zanotowała numer recepty A01.",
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
    "group": "Gniazdo na wieży",
    "q": "Dzięki czemu nalewka podziała tylko na złotolist?",
    "note": "Przy przedniej krawędzi stołu w Aptece leży kartka z receptą. Po jej lewej stronie rozsypały się zioła.",
    "text": "Z notatek aptekarki\n\n„Szkło pamięta kształt tego, co w nim zamknięto. Pryzmat pozwala wydobyć z odłamka obraz nasiona. Tak powstaje esencja echa. Bez niej nalewka nie rozpozna rośliny”.\n\nOprócz esencji do nalewki potrzeba czystej rosy i świeżego liścia księżycowego ziela. Na karcie A01 aptekarka opisała sposób warzenia.",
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
    "group": "Pamięć szkła",
    "q": "Gdzie jest pryzmat, o którym pisała aptekarka?",
    "note": "Pomiędzy Apteką a Archiwum kilka stopni prowadzi do kryształu w mosiężnej oprawie.",
    "text": "W oprawie tkwi wyjmowany pryzmat światła. Prowadnice w jego podstawie pasują do dolnego uchwytu na stole badawczym.",
    "chapter": 8
   },
   {
    "id": "water",
    "a": "eye",
    "t": "08",
    "need": [
     "recipe"
    ],
    "group": "Pamięć szkła",
    "q": "Skąd wziąć rosę do nalewki?",
    "note": "Na rynku stoi studnia z drewnianym daszkiem. Na liściach bluszczu przy jednym ze słupów zbierają się krople rosy.",
    "text": "Szklana rurka pod liśćmi zbiera rosę, zanim ta zdąży zmieszać się z wodą ze studni. Na dnie pozostało dość na jedną porcję nalewki.",
    "chapter": 8
   },
   {
    "id": "herbs",
    "a": "eye",
    "t": "10",
    "need": [
     "recipe"
    ],
    "group": "Pamięć szkła",
    "q": "Gdzie rośnie księżycowe ziele?",
    "note": "Przed Apteką, na prawo od szklarni, stoją trzy buteleczki. Tuż obok w donicy rosną kwiaty o płatkach w kształcie gwiazd.",
    "text": "To księżycowe ziele. Z nadłamanej łodygi wypływa kropla soku. Do nalewki wystarczy jeden świeży liść.",
    "chapter": 8
   },
   {
    "id": "essence",
    "a": "workshop",
    "t": "empty,crystal",
    "need": [
     "crystal"
    ],
    "group": "Pamięć szkła",
    "q": "Jaki obraz zachował odłamek szklanej łuski?",
    "note": "W górnym uchwycie stołu jest miejsce na próbkę szkła. Niżej, na drodze promienia, mieści się pryzmat.",
    "text": "Na stole pojawia się obraz nasiona sprzed kiełkowania. Maleje, aż mieści się w jednej kropli światła. Kropla spływa do fiolki. Esencja echa jest gotowa.",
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
    "group": "Pamięć szkła",
    "q": "Czy rosa nadaje się do rozpuszczenia esencji?",
    "note": "Pryzmat umieszczony pod próbką ujawnia domieszki. Gdyby z liści bluszczu przedostał się do rosy sok, na szkle pojawiłaby się zielona smuga.",
    "text": "Światło przechodzi przez kroplę bez zmiany barwy. Rosa jest czysta. Nie zniekształci obrazu zapisanego w esencji.",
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
    "group": "Pamięć szkła",
    "q": "Czy liść zachował właściwości lecznicze?",
    "note": "W świetle pryzmatu umieszczonego pod liściem świeży sok srebrzy się jak rtęć. Przegrzany liść daje matową smugę.",
    "text": "Na szkle lśni srebrna nitka. Sok jest świeży. Przy zbyt wysokiej temperaturze straciłby swoje właściwości.",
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
    "group": "Pamięć szkła",
    "q": "Jak uwarzyć Nalewkę świtu?",
    "note": "Na karcie A01 aptekarka podała temperaturę, moc i kierunek mieszania. Poza rosą i zielem potrzebna jest też esencja echa z fiolki w Torbie.",
    "text": "Ostatnia kropla esencji znika w naparze. Na powierzchni pojawia się obraz nasiona sprzed kiełkowania. Nalewka świtu jest gotowa.",
    "chapter": 8
   },
   {
    "id": "seed",
    "a": "use",
    "t": "193",
    "need": [
     "potion"
    ],
    "group": "Pamięć szkła",
    "q": "Czy nalewka uwolni jajka z uścisku korzeni?",
    "note": "Na dnie gniazda na wieży zegarowej wszystkie korzenie zbiegają się u nasady pędu. Tam wystarczy jedna kropla.",
    "text": "Pęd maleje, a korzenie odwijają się ze skorupek. Wszystkie trzy jajka są całe.\n\nDo podstawionej pod pęd szkatułki wpada złote nasiono. Po chwili słychać jeszcze dwa ciche stuknięcia.",
    "chapter": 8
   },
   {
    "id": "delivery",
    "a": "eye",
    "t": "27",
    "need": [
     "seed"
    ],
    "group": "Do rąk własnych",
    "q": "Co kryje się pod wieczkiem odzyskanej szkatułki?",
    "note": "Przesyłka jest przeznaczona dla kupca w berecie, który stoi przy stoliku szachowym na Starym Rynku.",
    "text": "W szkatułce leżą trzy nasiona. Każde z trzech zgrubień, które powstały przy ciepłych skorupkach, było zawiązkiem osobnej rośliny. Nalewka cofnęła wzrost wszystkich trzech.",
    "chapter": 9
   }
  ],
  "chapters": [
   [
    "Kwit bez przesyłki",
    "",
    "Hilary czekał na kuriera przy stoliku szachowym obok szklarni na Starym Rynku. Tuż przed południem na szachownicy wylądował gołąb pocztowy.\n\nPrzyniósł potwierdzenie, że o 11.47 Hilary odebrał przesyłkę. Kupiec twierdzi, że paczki nie dostał i niczego nie podpisywał.",
    "merchant rook mail dispatch sack post paper",
    ""
   ],
   [
    "Pięć minut na rynku",
    "",
    "Strażnik przy bramie zanotował, że Leon wbiegł na rynek o 11.42. Pięć minut później w księdze pojawił się odcisk.\n\nW strumieniu czasu widać tego samego człowieka w różnych chwilach. Nawet jeśli Leon zniknął w tłumie, na bruku mógł zostać ślad.",
    "heel late",
    ""
   ],
   [
    "Przerwany występ",
    "",
    "Ślady Leona przecinają plac między kuglarzem a trębaczem. Obaj występowali, gdy kurier biegł przez rynek. Z miejsca, w którym stał trębacz, dobrze widać było drogę od bramy.",
    "herald collision hoop drum broom choice pair",
    "Gildia udostępnia Wizję przeszłości. Ten czar pozwala zobaczyć zdarzenie oczami świadka."
   ],
   [
    "Zguba na bruku",
    "",
    "Muzyka zagłuszyła wołanie. Leon pobiegł dalej, a za plecami skrzypka ktoś schylił się po zgubę.",
    "coat walk splash box",
    ""
   ],
   [
    "Pusta szkatułka",
    "",
    "Czy Jan przyniósł do fontanny pustą szkatułkę? W liście od ogrodnika jest wzmianka o złotym pyle, którym posypuje się aksamit przed zapakowaniem nasiona. Wystarczy kropla wody, by pył ściemniał.",
    "empty velvet clock",
    "Gildia udostępnia Magiczną analizę. Pozwala ona wykryć na przedmiocie ślady substancji i ustalić, jak się zmieniły."
   ],
   [
    "Trzy kreski",
    "",
    "Jan miał zajęte obie ręce, ale stał tuż przy otwartej szkatułce. Chwilę później szukał czegoś wśród bułek. Co skłoniło go do zajrzenia do kosza?",
    "thought diary footprint sunSketch",
    "Gildia udostępnia Czytanie myśli. W pamięci świadka można odnaleźć to, co zwróciło jego uwagę."
   ],
   [
    "Lot nad rynkiem",
    "",
    "Jan widział srokę na latarni. Nad dachami krążą podobne ptaki. Tylko ten, który zabrał nasiono, powinien zostawiać za sobą ślad magii złotolista.",
    "lamp inn roof",
    ""
   ],
   [
    "Gniazdo na wieży",
    "",
    "Od ostatniej chwili lotu minęło zaledwie kilka minut. W gnieździe z daleka widać tylko trzy jajka. Złoty blask wciąż jednak przenika między gałązkami.",
    "nest warm herbalist recipe",
    "Gildia udostępnia Badanie zaklęć. Czar pozwala ustalić, skąd badany przedmiot lub roślina czerpie magiczną moc."
   ],
   [
    "Pamięć szkła",
    "",
    "W szwie szkatułki ocalał kawałek łuski. Jeśli szkło zachowało obraz nasiona, będzie można przywrócić złotolistowi dawną postać. Aptekarka zaleca, by przed warzeniem sprawdzić każdą próbkę w świetle pryzmatu.",
    "crystal water herbs essence pureWater herbTest potion seed",
    "Gildia otwiera Pracownię. Na stole badawczym można zbadać próbki. Butla służy do warzenia mikstur."
   ],
   [
    "Do rąk własnych",
    "",
    "Przy stoliku obok szklarni Hilary wciąż czeka na przesyłkę. Do zmroku zostało dość czasu, by posadzić złotolist na szkolnym podwórzu.",
    "delivery",
    ""
   ]
  ]
 },
 "02": {
  "title": "Cena świeżości",
  "desc": "Dziś rano przed Domem Miar zmarł starzec. Kiedy strażnicy spytali, czy ktoś go zna, portowa rachmistrzyni Marta powiedziała, że to jej brat Iwo.\n\nPoprzedniego wieczoru świętowali jego trzydzieste urodziny.",
  "questions": [
   "Czyja pieczęć na protokole uruchomiła wagę?",
   "Gdzie rosły lilie, które miały przejąć czas z plomb?",
   "Który przedmiot pozwalał zmienić odbiorcę czasu?",
   "Kto wiedział, ile lat przejmie Iwo, i mimo to zatwierdził zmianę?"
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
   "13": "Wiktor przyjmuje pierwszą ofertę za łódź.",
   "98": "Iwo upada przed Domem Miar.",
   "149": "Pękają plomby z czterech skrzyń.",
   "373": "Wiktor zabiera klucz do zwierciadła."
  },
  "ending": "Na prośbę obrońcy sąd obejrzał zapis licytacji. W chwili śmierci Iwa Wiktor stał na rynku, otoczony przez kilkunastu świadków.\n\nPotem lustrzarka pokazała sędziom, jak działa zwierciadło. W szkle ukazała się twarz Wiktora. Sędziowie usłyszeli, jak czyta nazwisko inspektora. Widzieli, jak pochyla się nad liczbą, która pojawiła się na szkle. Przewodniczący kazał zatrzymać obraz w chwili, gdy celnik po raz drugi obracał klucz.\n\nSąd uznał go za winnego zabójstwa Iwa i kradzieży pieniędzy z miejskiej kasy. Z jego majątku miasto odzyskało zapłatę za osiemnaście fikcyjnych dostaw.\n\nPo rozprawie Marta poprosiła o odłamki jednej z plomb. Układała je na stole, aż spod jej palców wyłoniła się mysz z jednym uchem. Brakowało tylko wąskiego kawałka gliny.\n\nLustrzarka odnalazła go na dnie woreczka z dowodami. Marta dopasowała odłamek i przesunęła palcem po krzywym ogonku, który osiemnaście lat temu dorysował jej brat.",
  "steps": [
   {
    "id": "victim",
    "a": "eye",
    "t": "98",
    "need": [],
    "group": "Cztery plomby",
    "q": "Co sprowadziło Iwa do Domu Miar?",
    "note": "Na nabrzeżu, między studnią a wielką wagą, mężczyzna w berecie trzyma otwartą księgę. Jego siostra ma w rękach liczydło.",
    "text": "08:19 · Z Domu Miar wychodzi starzec z księgą pod pachą. Na widok Marty przyspiesza kroku. Nagle chwieje się i wyciąga do niej rękę. Marta chwyta go za dłoń. Starzec osuwa się na bruk.\n\nKsięga otwiera się na piśmie Rady, do którego przywiązano klucz do sali wag. Iwo miał dziś sprawdzić, czy w porcie wymieniono zapasy ryb. Po raz pierwszy od osiemnastu lat kontrolę powierzono komuś spoza Komory celnej."
   },
   {
    "id": "accounts",
    "t": "116",
    "a": "past",
    "q": "Co Marta powiedziała bratu tuż przed kontrolą?",
    "note": "Kobieta z liczydłem stoi obok Iwa na placu przed Domem Miar. Oboje przyglądają się tej samej stronie księgi.",
    "text": "Marta zakrywa dłonią datę dostawy.\n\n„Pamiętasz, jak ojciec pozwalał nam rysować w mokrej glinie, kiedy plombował skrzynie z rybami? Ja robiłam myszki z jednym uchem, ty dorabiałeś im ogonki. Wczoraj widziałam nasze myszy na wszystkich czterech skrzyniach w magazynie”.\n\nIwo odsuwa jej dłoń. Według księgi ryby dostarczono wczoraj. Ich ojciec nie żyje od piętnastu lat.",
    "need": [
     "victim"
    ],
    "group": "Cztery plomby"
   },
   {
    "id": "lungs",
    "a": "matter",
    "t": "98",
    "need": [
     "victim"
    ],
    "group": "Cztery plomby",
    "q": "Czy starzec, który upadł na placu, rzeczywiście był bratem Marty?",
    "note": "Na okładce księgi Iwa zachowały się dwa odciski kciuka. Jeden powstał przed wejściem do Domu Miar, drugi tuż przed upadkiem.",
    "text": "W obu odciskach widać tę samą bliznę po haczyku. Czar pozwala odczytać wiek człowieka w chwili, gdy dotykał okładki. Za pierwszym razem Iwo miał trzydzieści lat. Za drugim już sto dwa.\n\nPrzy drugim odcisku utkwił okruch gliny ze srebrną nicią. Na glinie odciśnięto znak sadzawki z liliami w Ogrodach Popiołu."
   },
   {
    "id": "scale",
    "a": "eye",
    "t": "97",
    "need": [
     "victim"
    ],
    "group": "Cztery plomby",
    "q": "Do czego służyła waga, którą badał Iwo?",
    "note": "W Domu Miar na stole stoi waga z dwiema szalkami. Przy krawędzi blatu leżą trzy odważniki.",
    "text": "W podstawie wagi są cztery gniazda na gliniane plomby. We wszystkich tkwią odłamki gliny z odciskiem lilii. Obok szalek wyryto instrukcję dla inspektora.\n\nDopóki plomba jest cała, w zamkniętej skrzyni czas stoi w miejscu. Ryby pozostają świeże. Do kontroli trzeba przenieść plomby ze skrzyń na wagę. Gdy inspektor przybija pieczęć na protokole, plomby pękają, a waga pokazuje, ile lat przeleżała każda skrzynia. O tyle samo lat musi się postarzeć żywa istota, która przejmie czas z plomby.",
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
    "group": "Cztery plomby",
    "q": "Co powinno się stać z czasem uwięzionym w plombach?",
    "note": "Za wagą w Domu Miar stoi biurko z wysokim krzesłem. W większej z dwóch ksiąg zakładka wystaje spod strony z pieczęcią Iwa.",
    "text": "Miasto utrzymuje zapas śledzi dla załóg łodzi ratunkowych. Każdego roku dostawca ma zabrać cztery stare skrzynie i przywieźć cztery nowe, po sześćdziesiąt funtów każda. Przy otwarciu skrzyń czas z każdej plomby przejmuje osobna lilia w sadzawce.\n\nWedług księgi wczoraj wymieniono cały zapas. Dzisiejszą kontrolę zarządziła Rada na wniosek Marty. Pod protokołem widnieje pieczęć Iwa. Do księgi dołączono przepustkę do Komory celnej.",
    "card": 6
   },
   {
    "id": "pond",
    "a": "matter",
    "t": "147",
    "need": [
     "lungs"
    ],
    "group": "Cztery plomby",
    "q": "Co łączy kawałek gliny z Ogrodami Popiołu?",
    "note": "Za mostem w Ogrodach Popiołu ścieżka zatacza łuk wokół sadzawki. Na wodzie kwitną cztery lilie.",
    "text": "W łodydze każdej lilii połyskuje srebrna nić, taka sama jak w glinie. Pod wodą cztery nici splatają się w sznur, który prowadzi do owalnego zwierciadła na brzegu.\n\nWszystkie cztery kwiaty są w pełnym rozkwicie. Czar pokazuje, że żadna z lilii nie przejęła z plomb ani jednego dnia."
   },
   {
    "id": "harvest",
    "t": "harvest",
    "a": "deduce",
    "group": "Cztery plomby",
    "q": "Ile lat mogły przeleżeć ryby w magazynie, jeśli wszystkie cztery skrzynie zamknięto jednego dnia?",
    "note": "Iwo postarzał się o siedemdziesiąt dwa lata. Waga liczy czas każdej skrzyni osobno. Lilie nie przejęły ani dnia.",
    "text": "Jeśli cały czas z czterech plomb przypadł Iwowi, każda skrzynia musiała czekać na otwarcie osiemnaście lat. W dniu dostawy Iwo miałby dwanaście lat. To wtedy mógł dorysować myszom ogony w mokrej glinie.\n\nDlaczego lilie nie przejęły ani dnia? Na brzegu sadzawki, przy zwierciadle połączonym z kwiatami srebrnymi nićmi, pracuje miejska lustrzarka.",
    "need": [
     "debt",
     "pond"
    ],
    "options": [
     [
      "Ryby leżały w magazynie przez rok, zgodnie z umową.",
      "Po roku cztery plomby dodałyby Iwowi łącznie cztery lata. Skąd wzięłoby się pozostałych sześćdziesiąt osiem?"
     ],
     [
      "Od zaplombowania skrzyń minęło osiemnaście lat.",
      "Cztery plomby po osiemnaście lat dają łącznie siedemdziesiąt dwa lata."
     ],
     [
      "Każda skrzynia stała w magazynie przez siedemdziesiąt dwa lata.",
      "Tyle lat dodałaby Iwowi już pierwsza plomba. Pozostałe trzy podziałałyby tak samo."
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
    "group": "Cztery plomby",
    "q": "Co decyduje o tym, dokąd trafi czas z plomb?",
    "note": "Na południowy zachód od sadzawki, między wózkiem z kwiatami a owalnym zwierciadłem, kobieta unosi małe lusterko.",
    "text": "W futerale lustrzarki leży list do ucznia.\n\n„Klucz do zwierciadła wisi w szafce z kotwicą za Komorą celną. Przy miejskich zapasach strzałka na oprawie ma wskazywać lilie. Tylko gdy kupiec ręczy za świeżość towaru własnym życiem, obróć ją w stronę napisu »Podpisujący«. Wtedy kupiec sam kładzie pieczęć na protokole i przejmuje cały czas z plomb. Nie musisz czekać przy sadzawce. Lustro zapamięta ustawienie. Czar zadziała, gdy pieczęć dotknie papieru”.\n\nNa odwrocie listu lustrzarka naszkicowała znak, który przywołuje ostatnie odbicie."
   },
   {
    "id": "sunSketch",
    "a": "draw",
    "t": "sun",
    "need": [
     "diary"
    ],
    "group": "Cztery plomby",
    "q": "Który znak przywołuje ostatnie odbicie ze zwierciadła przy sadzawce?",
    "note": "Na szkicu lustrzarki widać Odwrócone Słońce. Od dolnego wierzchołka rombu odchodzi w dół jeden krótki promień.",
    "text": "W małym lusterku ukazuje się kamienny cokół z kotwicą. Cienka smuga światła łączy lusterko z owalną taflą przy sadzawce. W głębi dużego zwierciadła widać zarys dłoni."
   },
   {
    "id": "secret",
    "a": "spark",
    "t": "149",
    "need": [
     "sunSketch"
    ],
    "group": "Cztery plomby",
    "q": "Co odbiło się w zwierciadle w chwili kontroli?",
    "note": "Owalne zwierciadło z kotwicą stoi na południe od sadzawki. Po jego prawej stronie widać zegar słoneczny.",
    "text": "08:18 · Przy sadzawce nie ma nikogo. W zwierciadle widać dłoń Iwa. Inspektor przyciska pieczęć do protokołu.\n\nPękają cztery plomby. Przy każdej widać ten sam wynik pomiaru. Ryby przeleżały w skrzyniach po osiemnaście lat. W polu, w którym zwykle pojawiają się lilie, świeci słowo „Podpisujący”."
   },
   {
    "id": "method",
    "a": "deduce",
    "t": "method",
    "need": [
     "secret",
     "lungs"
    ],
    "group": "Cztery plomby",
    "q": "W jaki sposób Iwo postarzał się o siedemdziesiąt dwa lata?",
    "note": "Ustawienie zwierciadła i otwarcie skrzyń to dwie osobne czynności. Inspektor wykonał tylko jedną z nich.",
    "text": "Ktoś przed kontrolą przestawił zwierciadło. Gdy Iwo przybił pieczęć, czar potraktował go jak kupca, który osobiście ręczy za świeżość ryb. Każda z czterech plomb dodała mu osiemnaście lat.\n\nW chwili śmierci inspektora osoba, która zmieniła ustawienie, mogła już być w zupełnie innej części miasta.",
    "correct": 2,
    "options": [
     [
      "Plomby pękły w rękach Iwa, zanim zdążył przybić pieczęć.",
      "Lustro zachowało moment otwarcia skrzyń. Plomby pękły dopiero wtedy, gdy Iwo przyłożył pieczęć do protokołu."
     ],
     [
      "Czas z jednej plomby przejął Iwo, resztę przejęły lilie.",
      "Jedna plomba dodałaby Iwowi osiemnaście lat. Poza tym żadna z lilii nie przejęła ani dnia."
     ],
     [
      "Zwierciadło skierowało czas z czterech plomb do osoby, która przypieczętowała protokół.",
      "W protokole widnieje pieczęć Iwa. Lustro zachowało jego dłoń w chwili, w której otworzyły się skrzynie."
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
    "group": "Ładunek pod płótnem",
    "q": "Komu kasjer wypłacił pieniądze za wczorajszą dostawę?",
    "note": "W Komorze celnej za biurkiem z trzema sakiewkami siedzi kasjer. Odlicza monety, układając je w stosiki.",
    "text": "Na rachunku za śledzie widnieje stempel w kształcie wagi. Kasjer wypłacił pełną kwotę za ryby, przewóz i rozładunek. Pieniądze odebrał pełnomocnik dostawcy. Na odpisie dla kasy nie ma jego nazwiska.\n\nDo rachunku dołączono polecenie dla tragarzy. Zanim zaniosą skrzynie do magazynu, mają przybić do każdej tabliczkę z numerem przewozu. Tabliczki czekają przy wejściu do Komory.",
    "card": 3
   },
   {
    "id": "cord",
    "t": "113",
    "a": "eye",
    "q": "Kto miał przywieźć skrzynie do portu?",
    "note": "Przy wejściu do Komory celnej, tuż poniżej marynarza, który zwija linę, stoją skrzynie przewiązane sznurem.",
    "text": "Pod sznurem tkwi wiązka czterech tabliczek. Pod wczorajszą datą i nazwą towaru na każdej z nich wypalono słowa „Bor, przewóz nr 19”.\n\nDrut, którym spięto tabliczki, wciąż trzyma. Tragarze musieliby go przeciąć, żeby oznaczyć każdą skrzynię z osobna.",
    "need": [
     "cash"
    ],
    "group": "Ładunek pod płótnem",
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
    "group": "Ładunek pod płótnem",
    "q": "Jaki ładunek wpisano do księgi pod numerem dziewiętnastym?",
    "note": "W lewej części Komory celnej, naprzeciw kasjera, na biurku leży otwarta księga. Spomiędzy kart zwisają dwie wstążki.",
    "text": "Według księgi Bor przywiózł za jednym razem cztery skrzynie śledzi po sześćdziesiąt funtów każda. Płynął wynajętą łodzią z jednym wiosłem. Wczoraj przy śluzie dyżurował marynarz, który chodzi o kuli. Powinien pamiętać tę łódź.\n\nNa dole strony pisarz przypomina, że każdy kurs ma własny numer. Pod tym samym numerem trzeba pokwitować odbiór zapłaty w rejestrze na placu przed Komorą.",
    "card": 0
   },
   {
    "id": "pilot",
    "a": "spirit",
    "t": "102",
    "need": [
     "ledger"
    ],
    "group": "Ładunek pod płótnem",
    "q": "Co Bor pamięta z wczorajszego rejsu?",
    "note": "Za Magazynem, między portowym żurawiem a okutym kufrem, mężczyzna w pelerynie patrzy na rzekę. To Bor, przewoźnik z księgi.",
    "text": "Bor martwi się, że nie dostanie zapłaty za kurs. Przypomina sobie, jak oddał praczce ciężki worek i w ostatniej chwili dorzucił do niego własną koszulę.\n\n„W kieszeni został kwit za przewóz bielizny z domu pilotów! Jeśli Róża wrzuciła już koszulę do balii, co ja pokażę kasjerowi?”"
   },
   {
    "id": "wash",
    "a": "eye",
    "t": "243",
    "need": [
     "pilot"
    ],
    "group": "Ładunek pod płótnem",
    "q": "Co zostało z kwitu, który Bor zostawił w kieszeni?",
    "note": "Na prawo od śluzy, między kanałem a sznurami z bielizną, praczka Róża pochyla się nad balią. Obok niej stoi marynarz o kuli.",
    "text": "Róża wyjęła kwit z kieszeni i odłożyła na półkę, poza zasięg wody. Bor przewiózł z domu pilotów jeden worek bielizny. Data i numer kursu są takie same jak przy dostawie śledzi.\n\nW rogu kwitu ktoś odcisnął wagę. Na lewej szalce widać drobny ubytek, dokładnie w tym samym miejscu co na rachunku za ryby."
   },
   {
    "id": "stamp",
    "t": "114",
    "a": "matter",
    "q": "Do kogo należy stempel z wyszczerbioną szalką?",
    "note": "Przed Komorą celną garncarz trzyma w obu rękach dzban. Celnik z małą wagą pochyla się nad naczyniem.",
    "text": "Starszy celnik Wiktor nosi na łańcuszku stempel z wyszczerbioną szalką. W szczelinie tkwią włókna z obu dokumentów. Wiktor poświadczył i dostawę śledzi, i przewóz prania.\n\nMoże wpisał ten sam numer przez pomyłkę? Żeby to rozstrzygnąć, trzeba wiedzieć, czy Bor w ogóle mógł przywieźć tyle ryb.",
    "need": [
     "wash"
    ],
    "group": "Ładunek pod płótnem"
   },
   {
    "id": "mooring",
    "a": "past",
    "t": "238",
    "need": [
     "ledger"
    ],
    "group": "Ładunek pod płótnem",
    "q": "Ile razy Bor przepłynął wczoraj przez śluzę?",
    "note": "Przy wrotach śluzy, obok praczki z balią, stoi marynarz o kuli. Wczoraj to on obsługiwał korbę.",
    "text": "Rankiem marynarz otwiera śluzę, żeby wpuścić łódź Bora. Na rufie leży worek, a na dziobie coś przykrytego płótnem. Z brzegu trudno ocenić wielkość ładunku.\n\nZaraz potem cieśle zdejmują korbę i zabierają ją do naprawy. Tego dnia przez jedyne wejście do portu przepłynęła tylko ta jedna łódź."
   },
   {
    "id": "draught",
    "t": "106",
    "a": "matter",
    "group": "Ładunek pod płótnem",
    "q": "Jak ciężki ładunek mogła wczoraj wieźć łódź Bora?",
    "note": "Między dwoma pomostami na lewo od szerokiego mostu cumuje łódź z rzeźbionymi burtami. Na ławkach leży jedno wiosło.",
    "text": "Na zewnętrznej stronie burty cieśla zaznaczył, dokąd sięga woda, kiedy łódź wiezie wioślarza i dwieście funtów towaru. Wyżej zaczynają się otwory, przez które woda wlałaby się do środka.\n\nCzar wydobywa spod świeżej warstwy mułu ślad z wczorajszego przejścia przez śluzę. Woda nie sięgała nawet do kreski cieśli.",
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
    "group": "Ładunek pod płótnem",
    "q": "Co wiadomo na pewno o wczorajszej dostawie ryb?",
    "note": "Cztery skrzynie miały ważyć po sześćdziesiąt funtów. O ciężarze ładunku świadczy ślad na burcie, a o liczbie rejsów wspomnienie marynarza.",
    "text": "Cztery skrzynie ważyłyby razem dwieście czterdzieści funtów. Bor wpłynął do portu tylko raz, z ładunkiem lżejszym niż dwieście funtów. Potem śluza była już zamknięta do końca dnia.\n\nKtoś wykorzystał numer kursu z praniem, żeby pobrać z miejskiej kasy zapłatę za fikcyjną dostawę śledzi.",
    "correct": 1,
    "options": [
     [
      "Pod płótnem na dziobie Bor przewiózł wszystkie cztery skrzynie.",
      "Pod takim ciężarem łódź zanurzyłaby się powyżej kreski cieśli. Ślad mułu znajduje się poniżej tej kreski."
     ],
     [
      "Wpis o dostawie czterech skrzyń śledzi jest fałszywy.",
      "Wczoraj przez śluzę przepłynęła jedna łódź. Ładunek czterech pełnych skrzyń byłby dla niej za ciężki."
     ],
     [
      "Bor dwukrotnie przewiózł po dwie skrzynie ryb.",
      "Po pierwszym rejsie cieśle rozebrali mechanizm śluzy. Aż do wieczora wrota były zamknięte."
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
    "group": "Podpis pod plamą",
    "q": "Kto złożył skargę w sprawie rejestru przewozów?",
    "note": "Na placu przed Komorą celną, między garncarzem a biurkiem z gęsim piórem, stoi wąski pulpit z kotwicą. Do deski przypięto skargę.",
    "text": "Ze skargi złożonej w porcie\n\n„Chciałam sprawdzić, kto odebrał wczoraj zapłatę za śledzie. W miejscu podpisu została tłusta plama. Musiał tam być jakiś zapis, bo pod palcem wciąż czuję ślad pióra”.\n\nPod skargą Marty widnieje zgoda na wstęp do Archiwum. Po ostatniej powodzi archiwistka Anna potrafiła odczytać nawet te stronice, z których woda zmyła cały atrament."
   },
   {
    "id": "archive",
    "a": "eye",
    "t": "17",
    "need": [
     "stand"
    ],
    "group": "Podpis pod plamą",
    "q": "Jak Anna odtworzyła zapiski z zalanych ksiąg?",
    "note": "W Archiwum na Starym Rynku, między drabiną przy regale a beczułką z mapami, archiwistka niesie pod pachą kilka zwojów.",
    "text": "Na jednym ze zwojów Anna opisała, jak ocaliła portowe księgi.\n\n„Pisarz mocno przyciskał pióro do papieru. Zostały po nim rowki tak płytkie, że ledwie je wyczuwałam. Udało mi się sporządzić atrament, który wypełnia tylko te zagłębienia. Przepis pożyczył kartograf. Trzyma go pod planem rzeki”.",
    "card": 3
   },
   {
    "id": "bonusRecipe",
    "a": "eye",
    "t": "17",
    "need": [
     "archive"
    ],
    "group": "Podpis pod plamą",
    "q": "Czego Anna potrzebowała do sporządzenia atramentu?",
    "note": "Na stole kartografa w Archiwum leży mapa ze zwiniętym prawym brzegiem. Obok widać klepsydrę i kilka zwojów.",
    "text": "Pod planem rzeki leży karta A02 z przepisem na Atrament prawdy. Anna dodała odręczną uwagę.\n\n„Rosa musi być czysta. Najłatwiej zebrać ją o świcie pod daszkiem studni w ogrodzie na Wzgórzu Kolegium. Po pryzmat światła posyłam ucznia przed Laboratorium. Tylko w takim świetle atrament nabiera swoich właściwości”.",
    "card": 6
   },
   {
    "id": "water",
    "a": "eye",
    "t": "95",
    "need": [
     "bonusRecipe"
    ],
    "group": "Podpis pod plamą",
    "q": "Czy przy studni została jeszcze rosa odpowiednia do wywaru?",
    "note": "W ogrodzie przy zachodnim moście na Wzgórzu Kolegium stoi studnia z gontowym daszkiem. Przy cembrowinie widać dwa dzbany.",
    "text": "Z liści pod daszkiem krople spadają wprost do glinianego dzbana. Tu rosa nie miesza się z rdzawą wodą ze studni. Na dnie zebrało się jej dość, by sporządzić jedną porcję Atramentu prawdy."
   },
   {
    "id": "crystal",
    "a": "eye",
    "t": "76",
    "need": [
     "bonusRecipe"
    ],
    "group": "Podpis pod plamą",
    "q": "Po czym poznać pryzmat, którego używała Anna?",
    "note": "Na prawo od Łuku Gwiazd, tuż przed Laboratorium, na niskim postumencie stoi szklany słup. Obok widać aparat do destylacji.",
    "text": "U podstawy szklanego słupa tkwi niewielki, wyjmowany pryzmat. Na jego krawędzi Anna wyryła drobną strzałkę i swoje imię. Kiedy strzałka wskazuje słońce, na stole pojawia się wąski pas fioletowego światła. W tym świetle Anna warzyła atrament."
   },
   {
    "id": "ink",
    "a": "brew",
    "t": "elixir",
    "need": [
     "water",
     "crystal"
    ],
    "group": "Podpis pod plamą",
    "q": "Jak Anna sporządzała Atrament prawdy?",
    "note": "Na karcie A02 Anna opisała, kiedy podgrzać rosę i w którą stronę mieszać wywar. Pryzmat będzie można wykorzystać ponownie.",
    "text": "W fioletowym świetle gorąca rosa ciemnieje. Na próbę wystarczy kropla na kartce z zatartym podpisem. Atrament płynie wzdłuż zagłębień po piórze. Po chwili można odczytać całe nazwisko.\n\nAtrament jest gotowy. Na placu przed Komorą celną wciąż leży otwarty rejestr przewozów."
   },
   {
    "id": "signature",
    "a": "use",
    "t": "115",
    "need": [
     "ink",
     "fraud"
    ],
    "group": "Podpis pod plamą",
    "q": "Czyj podpis kryje się pod plamą oleju?",
    "note": "Z prawej strony pulpitu skarg przed Komorą celną stoi biurko z kotwicą. Tuż obok gęsiego pióra leży otwarty rejestr przewozów.",
    "text": "Spod plamy wyłania się podpis Wiktora. Starszy celnik poświadczył dostawę, a potem sam odebrał zapłatę w imieniu dostawcy.\n\nTak samo było przez siedemnaście poprzednich lat. Co roku do rachunku za śledzie Wiktor przepisywał numer innego kursu i sam odbierał pieniądze. Jako starszy celnik mógł zatwierdzić wymianę zapasów bez otwierania skrzyń."
   },
   {
    "id": "clerk",
    "a": "spirit",
    "t": "116",
    "need": [
     "signature"
    ],
    "group": "Świadkowie z rynku",
    "q": "Co powstrzymuje Martę przed oskarżeniem Wiktora o zabójstwo?",
    "note": "Marta trzyma liczydło. Na placu przed Domem Miar stoi tak blisko brata, że niemal stykają się ramionami.",
    "text": "Zeznanie Marty\n\n„Czekałam na lekarza, kiedy podbiegła do nas Lea. Zdjęła płaszcz i podłożyła go Iwowi pod głowę. Mówiła, że wraca z licytacji na rynku. Przecież tę licytację prowadził Wiktor. Czy on w ogóle był w porcie, kiedy Iwo umierał?”\n\nMarta pamięta ciemny welon Lei i jasną kartkę, którą kobieta wciąż trzymała w dłoni."
   },
   {
    "id": "widow",
    "a": "spirit",
    "t": "111",
    "need": [
     "clerk"
    ],
    "group": "Świadkowie z rynku",
    "q": "Jak Lea zapamiętała zakończenie licytacji?",
    "note": "Za mostkiem przy młynie, powyżej ławki nad kanałem, stoi kobieta w długim welonie. To Lea.",
    "text": "Zeznanie Lei\n\n„Wiktor po raz trzeci uderzył młotkiem. Zapłaciłam, wzięłam od niego kwit i pobiegłam na nabrzeże po swoją łódź. Już z daleka widziałam, że ktoś leży na bruku”.\n\nKiedy przybył lekarz, Lea zaniosła dowód zakupu na pomost. Zostawiła go dla strażnika pod ławką w łodzi z jednym wiosłem."
   },
   {
    "id": "screen",
    "a": "eye",
    "t": "106",
    "need": [
     "widow"
    ],
    "group": "Świadkowie z rynku",
    "q": "Jak można ustalić dokładną godzinę sprzedaży łodzi?",
    "note": "Łódź, którą do wczoraj wynajmował Bor, cumuje pomiędzy pomostami na zachód od szerokiego mostu. W poprzek ławek leży wiosło.",
    "text": "Na kwicie spod ławki widnieją nazwiska Lei i Wiktora, data sprzedaży oraz cena. Brakuje godziny. Na odwrocie drobnym pismem wydrukowano pouczenie dla kupujących.\n\n„W razie sporu sąd może odtworzyć przebieg licytacji. Woda w fontannie na Starym Rynku zachowuje obraz i głosy od pierwszej oferty do ostatniego uderzenia młotka”."
   },
   {
    "id": "fountain",
    "a": "past",
    "t": "13",
    "need": [
     "screen"
    ],
    "group": "Świadkowie z rynku",
    "q": "W jakich godzinach Wiktor prowadził licytację?",
    "note": "Na skraju Starego Rynku, między studnią a mostem, stoi fontanna. Po prawej stronie kamiennej misy widać otwartą szkatułkę.",
    "text": "08:14 · Wiktor przyjmuje pierwszą ofertę. Licytują dwie osoby. Za każdym razem, gdy szkutnik podnosi cenę, Lea dodaje jedną srebrną monetę.\n\nO ósmej dwadzieścia trzy Wiktor po raz trzeci uderza młotkiem, odbiera od Lei pieniądze i wręcza jej kwit. Przez całe dziewięć minut jego twarz odbija się w wodzie."
   },
   {
    "id": "key",
    "a": "past",
    "t": "373",
    "need": [
     "clerk",
     "diary"
    ],
    "group": "Świadkowie z rynku",
    "q": "Kto przed kontrolą miał dostęp do zwierciadła?",
    "note": "Na nabrzeżu za Komorą celną, między rybakami a żurawiem, mężczyzna pokazuje szafkę z kotwicą. Za drzwiczkami wiszą dwa rzędy kluczy.",
    "text": "07:25 · Wiktor zdejmuje z haczyka jedyny klucz do oprawy zwierciadła. Strażnik wpisuje nazwisko celnika do księgi i zaznacza godzinę.\n\nO siódmej pięćdziesiąt pięć Wiktor oddaje klucz. Do sadzawki i z powrotem idzie się dwadzieścia minut. Do chwili śmierci Iwa nikt więcej nie otwiera szafki."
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
    "group": "Świadkowie z rynku",
    "q": "W jakiej kolejności rozegrały się wydarzenia ostatniej godziny życia Iwa?",
    "note": "We wspomnieniach z portu, rynku i Ogrodów zachowała się dokładna godzina każdego zdarzenia.",
    "text": "Od chwili, gdy Wiktor oddał klucz, do pierwszej oferty na rynku minęło dziewiętnaście minut. Cztery minuty później Iwo przyłożył pieczęć do protokołu. Kiedy po kolejnej minucie upadł na placu, licytacja wciąż trwała."
   },
   {
    "id": "alibi",
    "a": "deduce",
    "t": "alibi",
    "need": [
     "clock"
    ],
    "group": "Świadkowie z rynku",
    "q": "Czy obecność Wiktora na rynku wyklucza jego udział w śmierci Iwa?",
    "note": "Zapis z fontanny obejmuje dziewięć minut. Lustrzarka wyjaśniła w liście do ucznia, co dzieje się po odejściu od zwierciadła.",
    "text": "Wiktor zdążyłby dojść do sadzawki, przestawić zwierciadło i wrócić z kluczem jeszcze przed aukcją. Gdy Iwo przyłożył pieczęć do protokołu, czar zadziałałby sam.\n\nPozostaje dowieść, że Wiktor rzeczywiście obrócił klucz i wiedział, co spotka inspektora. Przy Domu Miar stoi kamień, na którym wyryto zasady obsługi zwierciadła.",
    "correct": 0,
    "options": [
     [
      "Wiktor mógł zastawić pułapkę przed rozpoczęciem licytacji.",
      "Zwierciadło pamięta ustawienie. Czar uruchamia dopiero pieczęć na protokole."
     ],
     [
      "Wiktor miał za mało czasu, żeby dojść do sadzawki i wrócić.",
      "Wiktor oddał klucz po trzydziestu minutach. Nawet po odliczeniu czasu na drogę zostałoby mu dziesięć minut przy sadzawce."
     ],
     [
      "Wiktor musiał być przy zwierciadle w chwili, w której pękły plomby.",
      "Lustrzarka napisała, że po ustawieniu zwierciadła można odejść. Przy sadzawce nie trzeba czekać na otwarcie skrzyń."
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
    "group": "Świadkowie z rynku",
    "q": "W jaki sposób zwierciadło ostrzega przed skutkami zmiany ustawienia?",
    "note": "Na placu po prawej stronie wielkiej wagi, tuż za krawężnikiem, leży głaz porośnięty bluszczem. Spod liści wystaje runa.",
    "text": "Napis przy Domu Miar\n\n„Po pierwszym obrocie klucza zwierciadło pokaże, kto przejmie czas z plomb i o ile lat się postarzeje. Dopiero drugi obrót zatwierdzi zmianę”.\n\nNiżej, pod warstwą bluszczu, widać jeszcze kilka słów. Oprawa zapamiętuje twarz osoby, która po raz drugi obróciła klucz. Dostępu do tych odbić strzeże Pieczęć zmierzchu, opisana na karcie R01."
   },
   {
    "id": "sealSketch",
    "a": "draw",
    "t": "seal",
    "need": [
     "runes"
    ],
    "group": "Świadkowie z rynku",
    "q": "Jaki znak otwiera dostęp do run na głazie?",
    "note": "Pod napisem na głazie zachował się Znak zamknięcia. Dwie ukośne kreski łączą na krzyż końce dwóch pionowych linii.",
    "text": "W miejscu przecięcia kresek pojawia się iskra. Światło biegnie pod bluszczem i odsłania trzy zagłębienia w kamieniu. W pierwszym widać słaby zarys jednej z run Pieczęci zmierzchu."
   },
   {
    "id": "learned",
    "a": "learnRune",
    "t": "R01",
    "need": [
     "sealSketch"
    ],
    "group": "Świadkowie z rynku",
    "q": "W jakiej kolejności trzeba odtworzyć runy Pieczęci zmierzchu?",
    "note": "Na karcie R01 widnieją trzy runy. Kreska przecinająca pierwszą z nich pasuje do ukośnego nacięcia w kamieniu.",
    "text": "Trzy runy rozbłyskują po kolei. Pod nimi pojawia się kotwica, taka sama jak w oprawie zwierciadła w Ogrodach Popiołu. Pieczęć zmierzchu pozwoli teraz zobaczyć, kto ostatnio zatwierdził zmianę."
   },
   {
    "id": "sealed",
    "a": "thread",
    "t": "149",
    "need": [
     "learned"
    ],
    "group": "Świadkowie z rynku",
    "q": "Kto zatwierdził zmianę i co zobaczył przed drugim obrotem klucza?",
    "note": "Nad kotwicą w oprawie zwierciadła przy sadzawce widać dziurkę od klucza. Odczytanie ukrytego zapisu kosztuje dwa punkty many.",
    "text": "W zwierciadle odbija się Wiktor. W jednej ręce trzyma klucz, w drugiej pismo Rady. Półgłosem czyta, że protokół kontroli opieczętuje osobiście inspektor Iwo.\n\nCelnik przesuwa strzałkę z lilii na napis „Podpisujący”. Po pierwszym obrocie klucza na szkle pojawiają się słowa „72 lata”. Wiktor przeciera szkło rękawem, pochyla się i raz jeszcze odczytuje liczbę.\n\nPo chwili przekręca klucz po raz drugi."
   }
  ],
  "beats": {
   "victim": "Zeznanie Marty\n\n„Kiedy się zachwiał, chciałam go tylko podtrzymać. Dopiero wtedy zobaczyłam bliznę na kciuku. Sama wyciągałam mu z tego palca haczyk, kiedy byliśmy dziećmi”.\n\nW strumieniu czasu zachował się obraz sprzed śmierci Iwa. Na placu przed Domem Miar Iwo ma jeszcze ciemne włosy. Pokazuje siostrze wpis w księdze.",
   "cash": "W księdze Domu Miar zapisano, że wczoraj do portu przypłynęły cztery nowe skrzynie śledzi. Marta widziała w magazynie skrzynie, które pamięta z dzieciństwa.\n\nJeśli wczoraj rzeczywiście przywieziono świeże ryby, w kasie Komory celnej powinien zostać rachunek za przewóz.",
   "stand": "Na placu przed Komorą celną leży rejestr przewozów. Pod numerem dziewiętnastym widać dokładnie, ile wypłacono za śledzie. Plama oleju zasłania tylko podpis osoby, która odebrała pieniądze.\n\nKtoś już zgłosił to w kancelarii skarg.",
   "clerk": "Wiktor zarabiał na każdej dostawie, której nie było. Gdyby Iwo przeżył kontrolę, jeszcze dziś zawiadomiłby Radę o oszustwie.\n\nMarta jako pierwsza podała straży nazwisko celnika. Zanim skończyła składać zeznania, przypomniała sobie coś, co przemawiało na jego korzyść."
  }
 },
 "03": {
  "title": "Pogrzeb pana Erazma",
  "desc": "Dziś rano Erazm, mistrz ognia, stracił moc. W liście do Gildii Czasu prosi o ustalenie, kto mu ją odebrał.\n\nDo listu dołączył własny nekrolog. Pogrzeb ma się odbyć w południe.",
  "questions": [
   "Pod którym dzwonkiem złożono nekrolog Erazma?",
   "Dźwięk którego dzwonu posłużył do potwierdzenia śmierci mistrza?",
   "Kto ogłosił śmierć Erazma, żeby przejąć jego moc?",
   "Kto złapał płomień, kiedy rozbiła się lampka?"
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
   "142": "W porcie słychać trzy uderzenia dzwonu.",
   "354": "W lampce pod kloszem pojawia się płomień.",
   "357": "Ina dotyka laską srebrnej pieczęci.",
   "407": "Ktoś składa nekrolog pod dzwonkiem z gwiazdą."
  },
  "ending": "Kiedy zegary znów ruszyły, straż zatrzymała Klemensa. Na kupca z huty wystarczyło zaczekać pod Świątynią. Przyszedł punktualnie w południe z tysiącem koron w sakiewce.\n\nErazm odwiedził Teo w Lecznicy. Chłopiec poruszał już wszystkimi palcami. Razem z mistrzem rozpalił w piecu przy łóżku siostry.\n\nPotem Erazm zabrał Inę do Biblioteki. W obecności prawniczki podpisał nową wersję testamentu. Odtąd jego pieczęć miała sprawdzać podpis lekarza na świadectwie zgonu.\n\n„Wystarczy mi jeden pogrzeb za życia”.",
  "steps": [
   {
    "id": "master",
    "t": "50",
    "a": "eye",
    "need": [],
    "group": "Ostatnia wola mistrza",
    "q": "Co zostało na dłoniach Erazma, gdy stracił moc?",
    "note": "Przed Gabinetem stoi mag w szacie w gwiazdy. Tuż obok dziewczyna zamiata bruk.",
    "text": "Do palców Erazma przywarły drobiny srebra. Na skórze układają się w półkole.\n\nGdy mistrz rozkłada ręce, część drobin osypuje się na bruk. Dziewczyna z miotłą zgarnia je razem z kurzem."
   },
   {
    "id": "dust",
    "t": "222",
    "a": "matter",
    "need": [
     "master"
    ],
    "group": "Ostatnia wola mistrza",
    "q": "Z czego pochodzą srebrne drobiny?",
    "note": "Większe kawałki srebra utknęły między witkami miotły.",
    "text": "Pod wpływem czaru drobiny łączą się w cienki łuk. Wzdłuż krawędzi widać fragment napisu wyrytego w srebrze.\n\nTo część pieczęci. Reszta wciąż tkwi w oprawie uskrzydlonego kryształu."
   },
   {
    "id": "glass",
    "t": "60",
    "a": "matter",
    "need": [
     "master",
     "dust"
    ],
    "group": "Ostatnia wola mistrza",
    "q": "Co pieczęć na krysztale ma wspólnego z Erazmem?",
    "note": "Kryształ osadzony między skrzydłami znajduje się na prawo od dziewczyny z miotłą.",
    "text": "Drobiny srebra pasują do wyszczerbionej pieczęci. Po złożeniu fragmentów można odczytać napis „Ostatnia wola Erazma z Wroniego Brodu”.\n\nPieczęć pękła na pół. Na jednej z połówek widać świeżą rysę po okutym końcu laski. Taką laskę trzyma zakapturzona postać na placu."
   },
   {
    "id": "staff",
    "t": "57",
    "a": "spirit",
    "need": [
     "glass"
    ],
    "group": "Ostatnia wola mistrza",
    "q": "Kto stoi na placu z okutą laską?",
    "note": "Postać w kapturze przystanęła między szermierzami a małą balistą. Patrzy w stronę Gabinetu.",
    "text": "To Ina, uczennica Erazma. Wciąż wraca myślami do chwili, gdy usłyszała dzwon.\n\n„Pobiegłam prosto do kryształu. Gdyby mistrz wiedział, że wczoraj czytałam jego testament…”\n\nIna pamięta zgrzyt własnej laski o srebro. W szkle pobliskiej klepsydry z gwiazdą odbiły się wtedy i laska, i pieczęć."
   },
   {
    "id": "sand",
    "t": "357",
    "a": "past",
    "need": [
     "staff"
    ],
    "group": "Ostatnia wola mistrza",
    "q": "Czy to Ina uszkodziła pieczęć?",
    "note": "Klepsydra z gwiazdą stoi przy zwojach, między Gabinetem a posągiem astronoma. Z tego miejsca widać kryształ.",
    "text": "07:03 · W szkle klepsydry widać wyraźnie dwie osobne połówki pieczęci. Ina podważa jedną z nich. Koniec laski ześlizguje się po srebrze i zostawia rysę.\n\nNa spodzie odwróconej połówki widnieje wizerunek dzwonka z gwiazdą. Takim znakiem oznacza się miejsce, w którym zgłoszono zgon."
   },
   {
    "id": "tune",
    "t": "407",
    "a": "past",
    "need": [
     "sand"
    ],
    "group": "Ostatnia wola mistrza",
    "q": "Kto zgłosił śmierć mistrza?",
    "note": "Na placu przy muzykach, na lewo od wieży Dzwonu Szkła, wisi mały dzwonek z gwiazdą.",
    "text": "06:40 · Ktoś wsuwa pod dzwonek egzemplarz nekrologu Erazma. Widać tylko dłoń w skórzanej rękawicy. Przy kciuku lśnią trzy mosiężne nity.\n\nDzwonek odzywa się raz. Profesor Neri, który przystanął przy muzykach, czyta nazwisko zmarłego.\n\n„Erazm nie żyje? Wczoraj wieczorem rozmawialiśmy w Bibliotece o jego testamencie!”"
   },
   {
    "id": "scholar",
    "t": "59",
    "a": "spirit",
    "need": [
     "tune"
    ],
    "group": "Ostatnia wola mistrza",
    "q": "Kto jeszcze widział wczoraj testament Erazma?",
    "note": "Profesor Neri w spiczastym kapeluszu rozmawia przed Biblioteką z mężczyzną palącym fajkę.",
    "text": "Wspomnienie profesora Neriego\n\n„Najpierw Erazm, a zaraz po nim jego uczennica. Oboje pytali o ten sam zapis. Co ona tam jeszcze dopisała przy nazwisku?”\n\nProfesor przypomina sobie, jak zamyka rejestr wydanych odpisów i oddaje go bibliotekarzowi. Ten niesie teraz księgi w stronę fontanny."
   },
   {
    "id": "volumes",
    "t": "93",
    "a": "eye",
    "need": [
     "scholar"
    ],
    "group": "Ostatnia wola mistrza",
    "q": "Co Ina dopisała w rejestrze?",
    "note": "Na prawo od fontanny na Wzgórzu Kolegium bibliotekarz przyciska do piersi stos ksiąg. Rejestr leży na wierzchu.",
    "text": "Pod wczorajszą datą widnieją dwa podpisy. Tuż pod nazwiskiem Erazma podpisała się Ina. Obok dopisała, że wystąpiła o zmianę warunków testamentu.\n\nJej list przyjęła prawniczka, która dziś dyżuruje w czytelni Biblioteki. Profesor zostawił Gildii przepustkę w rejestrze."
   },
   {
    "id": "reader",
    "t": "55",
    "a": "eye",
    "need": [
     "scholar",
     "volumes"
    ],
    "group": "Ostatnia wola mistrza",
    "q": "Jaką zmianę zaproponowała Ina?",
    "note": "Prawniczka siedzi sama po lewej stronie czytelni. Z jej książki wystaje złożony na czworo list.",
    "text": "Z listu Iny do prawniczki\n\n„Mistrz zapisał swój ogień Lecznicy. Martwi mnie tylko jedno. Czy można zastrzec, że ogień opuści jego dłonie dopiero wtedy, kiedy pieczęć rozpozna podpis lekarza na świadectwie zgonu?”\n\nNa dole listu prawniczka zanotowała, że taką zmianę musi podpisać sam Erazm. Przytoczyła też numer przepisu z księgi na pulpicie.",
    "card": 3
   },
   {
    "id": "rules",
    "t": "55",
    "a": "eye",
    "need": [
     "reader"
    ],
    "group": "Ostatnia wola mistrza",
    "q": "Na jakiej podstawie uznano Erazma za zmarłego?",
    "note": "Na podwyższeniu pod wysokim oknem Biblioteki leży otwarta księga praw. Na marginesie ktoś narysował dwa dzwony.",
    "text": "Po złożeniu nekrologu pod dzwonkiem dzielnicy nazwisko zmarłego trafia do portu. Dzwonnik ma obowiązek sprawdzić świadectwo zgonu podpisane przez lekarza. Dopiero wtedy wolno mu trzy razy uderzyć w Dzwon Mgły.\n\nPieczęć reaguje na sam dźwięk. Po trzecim uderzeniu pęka, a moc maga przechodzi na spadkobiercę. Na dłoniach poprzedniego właściciela mocy osiada srebro z pękniętej pieczęci.",
    "card": 6
   },
   {
    "id": "bequest",
    "t": "bequest",
    "a": "deduce",
    "need": [
     "rules"
    ],
    "group": "Ostatnia wola mistrza",
    "q": "Co wiadomo na pewno o udziale Iny w tej sprawie?",
    "note": "List do prawniczki wyjaśnia, dlaczego Ina czytała testament. Klepsydra zachowała chwilę, w której dotknęła pieczęci.",
    "text": "Ina znała treść testamentu. Próbowała zabezpieczyć mistrza przed przedwczesną utratą mocy. Kiedy podeszła do kryształu, pieczęć była już pęknięta.\n\nPozostaje ustalić, dlaczego w porcie zabrzmiał dzwon. Gildia otrzymała zgodę na zbadanie nagrań w Domu Echa.",
    "options": [
     [
      "Ina rozbiła pieczęć laską.",
      "W szkle klepsydry już przed dotknięciem laski widać dwie osobne połówki. Ina zostawiła na srebrze tylko rysę."
     ],
     [
      "Ina chciała, żeby ogień przypadł jej.",
      "W liście do prawniczki Ina wymienia Lecznicę jako spadkobiercę. Jej prośba dotyczyła sposobu potwierdzenia zgonu."
     ],
     [
      "Ina czytała testament i dotknęła już pękniętej pieczęci.",
      "Rejestr potwierdza odbiór odpisu, a klepsydra pokazuje dwie połówki pieczęci jeszcze przed dotknięciem laski."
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
    "group": "Trzy uderzenia",
    "q": "Co odtworzono dziś rano w Domu Echa?",
    "note": "Pośrodku sali, tuż przy tubie, igła aparatu spoczywa na szklanej płycie.",
    "text": "Na płycie nagrano jedno uderzenie dzwonu. W tle szczeka pies. Po dwóch szczeknięciach słychać jeszcze początek trzeciego, po czym igła ze zgrzytem wraca na początek.\n\nKtoś nastawił mechanizm zegarowy na siódmą rano. Licznik wskazuje trzy odtworzenia. Przy fotelu pod korbą aparatu coś błyszczy.",
    "card": 3
   },
   {
    "id": "chair",
    "t": "65",
    "a": "eye",
    "need": [
     "relay"
    ],
    "group": "Trzy uderzenia",
    "q": "Co zostało w fotelu po ostatniej osobie, która obsługiwała aparat?",
    "note": "Przed stołem z płytą stoi fotel z wysokim oparciem. Przy krawędzi siedziska rozdarła się tapicerka.",
    "text": "Obok wystającego gwoździa tkwi mosiężny nit ze strzępkiem skóry. Wygląda tak samo jak nity na rękawicy osoby, która zgłosiła śmierć Erazma.\n\nPod poduszką leży pokwitowanie odbioru płyty z wczorajszej próby Dzwonu Mgły. Do kwitu przypięto przepustkę do dzwonnicy na Nabrzeżu.",
    "card": 1
   },
   {
    "id": "bell",
    "t": "142",
    "a": "eye",
    "need": [
     "chair"
    ],
    "group": "Trzy uderzenia",
    "q": "Czy rano ktoś rzeczywiście uderzył w Dzwon Mgły?",
    "note": "Pośrodku dzwonnicy na Nabrzeżu wisi Dzwon Mgły. Na jego płaszczu odlano w spiżu żaglowiec.",
    "text": "07:00 · W dzienniku portowym skryba odnotował trzy uderzenia. Po każdym usłyszał krótki odgłos, który wziął za czyjś kaszel.\n\nWewnątrz dzwonu zachowała się delikatna pajęczyna. Łączy serce dzwonu z miejscem, w które powinno uderzyć. Nitki są całe.",
    "card": 4
   },
   {
    "id": "rope",
    "t": "142",
    "a": "eye",
    "need": [
     "bell"
    ],
    "group": "Trzy uderzenia",
    "q": "Dlaczego dzwonnik nie mógł poruszyć serca dzwonu?",
    "note": "Lina zwisa ze środka Dzwonu Mgły. Jej koniec leży zwinięty na posadzce.",
    "text": "Po wczorajszej próbie linę przywiązano na czas remontu do uchwytu w posadzce. Woskowa plomba na węźle jest nienaruszona.\n\nNa czas prac sygnały dla portu nadaje Dom Echa. Dźwięk płynie rurą pod fontanną na Starym Rynku. W tym miejscu woda w misie drży przy każdym sygnale.",
    "card": 5
   },
   {
    "id": "fountain",
    "t": "13",
    "a": "past",
    "need": [
     "rope"
    ],
    "group": "Trzy uderzenia",
    "q": "Co skryba wziął za kaszel?",
    "note": "Na Starym Rynku rura z Domu Echa biegnie pod dnem fontanny. W drganiach wody zachowały się poranne dźwięki.",
    "text": "Powierzchnia wody marszczy się trzykrotnie. Każde uderzenie brzmi równie głośno. Po każdym pies szczeka dwa razy. Trzecie szczeknięcie za każdym razem urywa się w tej samej chwili. Zaraz po nim słychać zgrzyt."
   },
   {
    "id": "voice",
    "t": "voice",
    "a": "deduce",
    "need": [
     "fountain"
    ],
    "group": "Trzy uderzenia",
    "q": "Jakim sposobem potwierdzono zgon Erazma?",
    "note": "Rura doprowadza dźwięk aż do portu. W wodzie zachował się szczegół, którego skryba nie dosłyszał.",
    "text": "Ktoś nastawił aparat tak, żeby o siódmej trzy razy odtworzył nagranie z próby. To wystarczyło, żeby pękła pieczęć. Sprawca mógł być już wtedy w zupełnie innej części miasta.\n\nNa ścianie Domu Echa wisi lira. Gdy pęka pieczęć, jej struny powtarzają dokładne słowa testamentu.",
    "options": [
     [
      "Aparat w Domu Echa trzy razy odtworzył to samo nagranie.",
      "Wszystkie trzy sygnały zawierały dokładnie taki sam fragment szczekania i zgrzyt igły z płyty."
     ],
     [
      "Dzwonnik odwiązał linę i ponownie ją związał.",
      "Wczorajsza plomba na węźle jest cała. Gdyby serce dzwonu się poruszyło, zerwałoby również pajęczynę."
     ],
     [
      "Dzwon uderzył raz, a echo powtórzyło dźwięk.",
      "Echo stopniowo by cichło. Wszystkie trzy uderzenia były równie głośne, a po każdym słychać było powrót igły na początek nagrania."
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
    "group": "Trzy uderzenia",
    "q": "Gdzie dokładnie miał zapłonąć ogień przeznaczony dla Lecznicy?",
    "note": "W Domu Echa wysoko nad stołem, pomiędzy gałązkami wawrzynu, wisi lira.",
    "text": "Głos Erazma wciąż rozbrzmiewa w najniższej strunie.\n\n„Zapisuję mój ogień Lecznicy, żeby nigdy nie zabrakło tam ciepła. Niech zapłonie pod kloszem lampionu z półksiężycem przed wejściem, na pierwszym knocie od góry”.\n\nPod struną lśni znak Odwróconego Słońca. Magowie oznaczają nim źródło ognia, żeby później odnaleźć nawet najmniejszą iskrę.",
    "card": 0
   },
   {
    "id": "sunSketch",
    "t": "sun",
    "a": "draw",
    "need": [
     "diary"
    ],
    "group": "Trzy uderzenia",
    "q": "Jak odszukać płomień Erazma wśród tylu świateł?",
    "note": "Znak Odwróconego Słońca na lirze ma kształt rombu. Od dolnego wierzchołka odchodzi w dół krótka kreska.",
    "text": "Kiedy znak się domyka, odbija się przez chwilę w oknach całego miasta. Jedno odbicie pozostaje dłużej. Widać je na szkle lampionu w Ogrodach Popiołu, tuż przed Lecznicą."
   },
   {
    "id": "secret",
    "t": "354",
    "a": "spark",
    "need": [
     "sunSketch"
    ],
    "group": "Trzy uderzenia",
    "q": "Co się stało z ogniem pod kloszem lampionu?",
    "note": "Między chłopcem na stołku a pomocnikiem z płótnem stoi latarnia. Przy kloszu wisi półksiężyc.",
    "text": "07:01 · Nad grubym knotem lampionu ktoś zawiesił małą szklaną lampkę. Płomień pojawia się na cienkim knocie tej lampki. Gruby knot pozostaje biały.\n\nCzyjaś dłoń sięga pod klosz i wyjmuje lampkę. Gorące szkło parzy palce. Lampka spada na bruk i rozpryskuje się na kawałki. Ktoś otwiera od środka drzwi Lecznicy."
   },
   {
    "id": "clock",
    "t": "407,142,354,357",
    "a": "timeline",
    "need": [
     "secret"
    ],
    "group": "Trzy uderzenia",
    "q": "Ile czasu upłynęło od zgłoszenia zgonu do pojawienia się płomienia?",
    "note": "Godziny zachowały się w czterech miejscach. Dwa są na Wzgórzu Kolegium, jedno na Nabrzeżu, a ostatnie przed Lecznicą.",
    "text": "Od zgłoszenia zgonu do zapłonu minęło dwadzieścia jeden minut. Ktoś, kto nastawił zegar w Domu Echa, zdążyłby w tym czasie dojść do Lecznicy. Gdy Ina dotknęła pieczęci, lampka już od dwóch minut leżała rozbita."
   },
   {
    "id": "wick",
    "t": "wick",
    "a": "deduce",
    "need": [
     "clock"
    ],
    "group": "Trzy uderzenia",
    "q": "Po co ktoś zawiesił drugą lampkę wewnątrz lampionu?",
    "note": "W testamencie Erazm wskazał, na którym knocie ma zapłonąć ogień. Warto porównać jego słowa z położeniem obu knotów.",
    "text": "Wystarczyło umieścić własny knot powyżej tego, który oświetlał wejście. Ogień posłusznie zapłonął na najwyższym knocie. Ktoś, kto znał dokładne brzmienie testamentu, mógł w ten sposób wynieść moc Erazma w jednej dłoni.",
    "options": [
     [
      "Żeby rozdzielić ogień między oba knoty.",
      "Na grubym knocie nie ma nawet smugi sadzy. Zapalił się tylko cienki knot."
     ],
     [
      "Żeby przejąć cały ogień w lampce, którą można zabrać.",
      "Cienki knot znajdował się najwyżej. Zgodnie z ostatnią wolą Erazma to on przyjął cały płomień."
     ],
     [
      "Żeby uniemożliwić wykonanie testamentu.",
      "Zapis z lampionu pokazuje, że płomień się pojawił. Drugi knot nie powstrzymał zaklęcia."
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
    "group": "Pod oknami Lecznicy",
    "q": "Kto pierwszy usłyszał brzęk tłuczonego szkła?",
    "note": "Na sali chorych, między łóżkami a wózkiem z lekarstwami, dyżurna niesie pełną miskę.",
    "text": "W kieszeni fartucha dyżurnej zachował się raport z porannej zmiany.\n\n„Tuż przed siódmą przyszedł fachowiec z drabiną. Wymienił knot w lampie i zostawił rękawicę na łóżku przy kwiatach. Kiedy ruszyłam za nim, usłyszałam brzęk szkła i krzyk dziecka. Otworzyłam drzwi. Przed wejściem krzyczał Teo, brat naszej małej pacjentki. Pochylała się nad nim kobieta z bukietem”.",
    "card": 3
   },
   {
    "id": "bed",
    "t": "174",
    "a": "eye",
    "need": [
     "nurse"
    ],
    "group": "Pod oknami Lecznicy",
    "q": "Czy po rękawicy można poznać, gdzie wcześniej był jej właściciel?",
    "note": "U wezgłowia łóżka pod tylną ścianą stoi wazon z kwiatami. Spod poduszki wystaje skórzany mankiet.",
    "text": "Przy kciuku zostały dwa mosiężne nity. W miejscu trzeciego jest dziura. Strzępek skóry z fotela w Domu Echa pasuje do niej co do włókna.\n\nNa mankiecie wyszyto literę K. Do haftu przywarł jasny pył. Taki sam osad widać na parawanie.",
    "card": 8
   },
   {
    "id": "sister",
    "t": "174",
    "a": "eye",
    "need": [
     "nurse"
    ],
    "group": "Pod oknami Lecznicy",
    "q": "Kogo siostra Teo zobaczyła przez otwarte drzwi?",
    "note": "Dziewczynka siedzi na łóżku, a na kolanach trzyma rysunek.",
    "text": "Na rysunku widać chłopca i mężczyznę w masce z długim dziobem. Dziewczynka podpisała obrazek.\n\n„Doktor Kos trzyma Teo za rękę. Teo krzyczy, że go pali. Doktor mówi, że musi biec po pomoc do Kolegium”.",
    "card": 4
   },
   {
    "id": "candle",
    "t": "174",
    "a": "eye",
    "need": [
     "bed"
    ],
    "group": "Pod oknami Lecznicy",
    "q": "Co zostawiło na parawanie dwie równoległe smugi pyłu?",
    "note": "Na prawo od wózka z lekami stoi parawan. Na każdym skrzydle wyhaftowano inną roślinę.",
    "text": "Przy wynoszeniu drabiny jej nóżki otarły się o płótno. Jedna zostawiła ślad mosiężnego okucia. Na drugiej wyraźnie odcisnął się wzór bandaża w drobną kratkę. Strzępek tkaniny zaczepił o haft.",
    "card": 9
   },
   {
    "id": "dressing",
    "t": "174",
    "a": "eye",
    "need": [
     "candle"
    ],
    "group": "Pod oknami Lecznicy",
    "q": "Skąd pochodzi bandaż w kratkę?",
    "note": "Przy parawanie sanitariuszka sprawdza opatrunek na nadgarstku pacjentki. Pozostałe bandaże ma w torbie.",
    "text": "Na wszystkich nowych bandażach widać paski. Do paczki dołączono wiadomość z pralni.\n\n„Len w kratkę skurczył się w praniu. Zamiast na opatrunki pójdzie na szmaty”.\n\nOdbiór wadliwej partii pokwitował pomocnik, który roznosi pościel.",
    "card": 6
   },
   {
    "id": "linen",
    "t": "257",
    "a": "spirit",
    "need": [
     "dressing"
    ],
    "group": "Pod oknami Lecznicy",
    "q": "Komu pomocnik oddał płótno w kratkę?",
    "note": "Przed Lecznicą młodzieniec dźwiga naręcze poskładanej pościeli. Z wierzchu zsuwa się kawałek płótna.",
    "text": "Zeznanie pomocnika z pralni\n\n„Mówiłem Klemensowi, że jak tak dalej pójdzie, to sobie kark skręci. Jeden szczebel wyżej i drabina przewróciłaby się razem z nim.”\n\nPrzed świtem chłopak owinął krótszą nóżkę drabiny kilkoma warstwami lnu w kratkę. W zamian Klemens, miejski latarnik, obiecał wymienić klosz przy pralni, gdy skończy pracę pod Świątynią."
   },
   {
    "id": "witness",
    "t": "260",
    "a": "past",
    "need": [
     "nurse"
    ],
    "group": "Pod oknami Lecznicy",
    "q": "Co wydarzyło się na oczach kobiety z bukietem?",
    "note": "Przed Lecznicą kobieta z bukietem pochyla się nad chłopcem na stołku. Stąd dobrze widać lampion i drzwi.",
    "text": "Mężczyzna na drabinie upuszcza szklaną lampkę. Teo odruchowo wyciąga rękę. Szkło rozbija się o bruk, a chłopiec zamyka dłoń na płomyku. Krzyczy z bólu.\n\nDopiero wtedy otwierają się drzwi Lecznicy. Wybiega z nich lekarz w masce z dziobem. Mężczyzna z drabiną skręca za róg."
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
    "group": "Pod oknami Lecznicy",
    "q": "Kogo ślady łączą ze zgłoszeniem zgonu, nagraniem i lampką?",
    "note": "Litera K pasuje do dwóch nazwisk. Który z tych mężczyzn mógł zostawić rękawicę w sali chorych i chwilę później stać na drabinie?",
    "text": "Kiedy sprawca wsuwał nekrolog pod dzwonek, przy kciuku jego rękawicy widać było trzy nity. Jeden z nich tkwi w fotelu w Domu Echa. Do rękawicy zostawionej w Lecznicy pasuje nawet przyczepiony do nitu strzęp skóry.\n\nŚlad po krótszej nodze drabiny wskazuje na jej właściciela, Klemensa. Doktor Kos wybiegł z Lecznicy dopiero na krzyk Teo.\n\nKlemensa widziano później przy Świątyni. Doktor Kos pobiegł na Wzgórze Kolegium, w stronę fontanny.",
    "options": [
     [
      "Doktora Kosa. Dziewczynka widziała go tuż obok Teo.",
      "Kobieta z bukietem widziała, jak lekarz wybiegł z Lecznicy dopiero po upadku lampki. W tym samym czasie drugi mężczyzna uciekał z drabiną."
     ],
     [
      "Pomocnika z pralni. To on miał len w kratkę.",
      "Chłopak pamięta, że naprawiał drabinę dla kogoś innego. W zamian właściciel drabiny obiecał mu przysługę."
     ],
     [
      "Latarnika Klemensa. Rękawica i drabina należały do niego.",
      "Pomocnik owinął nóżkę drabiny Klemensa. Z tą samą drabiną jej właściciel wszedł do sali, gdzie zostawił rękawicę bez jednego nitu."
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
    "group": "Pod oknami Lecznicy",
    "q": "Skąd Klemens znał treść testamentu i co planował zrobić z ogniem?",
    "note": "W Ogrodach Popiołu przy bocznej ścianie Świątyni latarnik stoi na drabinie z drugą lampą w ręku.",
    "text": "W torbie latarnika obok próbnego wydruku nekrologu jest zlecenie naprawy lampionu przed Lecznicą. Kolegium dołączyło do niego wyciąg z testamentu, żeby przy wymianie klosza zachować położenie knota. Klemens podkreślił słowa „na pierwszym knocie od góry”.\n\nNa dnie torby leży podpisana umowa. Huta szkła zapłaci Klemensowi tysiąc koron za płomień, który ogrzeje piece bez opału. Kupiec ma się po niego zgłosić w południe pod Świątynią. W zapasowej lampie latarnika nie ma ani śladu magicznego ognia."
   },
   {
    "id": "doctor",
    "t": "84",
    "a": "spirit",
    "need": [
     "proof"
    ],
    "group": "Pod oknami Lecznicy",
    "q": "Dlaczego doktor Kos zostawił chłopca i pobiegł do Kolegium?",
    "note": "Na prawo od fontanny na Wzgórzu Kolegium widać mężczyznę w masce z ptasim dziobem. W dłoni trzyma fiolkę.",
    "text": "Myśli doktora Kosa\n\n„Na przegubie Teo wyczułem dwa tętna. Serce chłopca bije dziewięćdziesiąt razy na minutę. Skąd ten drugi rytm, sześćdziesiąt uderzeń na minutę?”\n\nKos pobrał z dłoni Teo kroplę potu. Pulsuje w wolniejszym rytmie. Doktor przyniósł próbkę magom, bo tylko oni mogą porównać ten rytm z zapisem w Bramie Snów."
   },
   {
    "id": "gate",
    "t": "188",
    "a": "thread",
    "need": [
     "doctor",
     "ladder"
    ],
    "group": "Pod oknami Lecznicy",
    "q": "Czyje serce bije w rytmie kropli zamkniętej w fiolce?",
    "note": "Przy składaniu testamentu mag zostawia w Bramie Snów zapis swojego tętna. Na południowo-wschodnim krańcu Ogrodów nad łukiem bramy lśni uskrzydlony klejnot.",
    "text": "Za każdym razem, gdy kropla w fiolce zadrży, w kamieniu rozświetla się imię Erazma. Brama rozpoznała tętno mistrza. Może zwrócić Erazmowi ogień, ale dopiero wtedy, gdy żadna jego cząstka nie będzie już związana z ciałem innego człowieka.\n\nOd bramy biegnie smuga światła. Znika w szczelinie między kamiennymi płytami."
   },
   {
    "id": "tear",
    "t": "192",
    "a": "matter",
    "need": [
     "gate"
    ],
    "group": "Pod oknami Lecznicy",
    "q": "Co stanie się z Teo, jeśli zgaśnie światło w szczelinie?",
    "note": "Po lewej stronie Bramy Snów, u stóp obelisku, pęknięcie przecina kilka płyt bruku.",
    "text": "W szczelinie widać obraz dłoni Teo. Pod skórą żarzy się iskra. Z każdym uderzeniem serca mistrza przez szczelinę płynie do niej odrobina ciepła.\n\nNa moment dopływ ciepła ustaje. Iskra zaczyna ogrzewać się kosztem ciała chłopca. Jego paznokcie pokrywa szron."
   },
   {
    "id": "rescue",
    "t": "rescue",
    "a": "deduce",
    "need": [
     "tear"
    ],
    "group": "Pod oknami Lecznicy",
    "q": "W jakiej kolejności można bezpiecznie uwolnić Teo i zwrócić moc mistrzowi?",
    "note": "Zamknięcie szczeliny odetnie dopływ ciepła. Dopóki jednak iskra tkwi w dłoni chłopca, nie może wrócić do Erazma.",
    "text": "Iskra musi opuścić dłoń Teo, zanim zgaśnie światło w szczelinie. Na razie chłopca chroni ciepło, które wciąż płynie od Erazma.\n\nDoktor Kos dołączył do fiolki klucz do Apteki na Starym Rynku i krótką wiadomość dla Gildii.\n\n„Receptę dla Teo zostawiłem przy moździerzu”.",
    "options": [
     [
      "Najpierw wydobyć iskrę z dłoni, potem zamknąć szczelinę.",
      "Po wydobyciu iskry nic już nie będzie odbierać chłopcu ciepła. Wtedy Brama przyjmie uwolniony ogień."
     ],
     [
      "Zamknąć szczelinę, zanim iskra urośnie.",
      "Już po krótkiej przerwie w dopływie ciepła na palcach Teo pojawił się szron. Iskra pozostałaby w jego dłoni."
     ],
     [
      "Rozbić drugą lampę Klemensa.",
      "W drugiej lampie nie ma magicznego ognia. Moc Erazma zasila teraz iskrę w dłoni Teo."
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
    "group": "Ciepło dłoni",
    "q": "W jaki sposób doktor Kos chce wydobyć iskrę z dłoni Teo?",
    "note": "W Aptece na brzegu stołu, tuż przy kamiennym moździerzu, leży kartka z imieniem chłopca.",
    "text": "Z recepty doktora Kosa\n\n„Nalewka świtu, przepis A01. Jedna kropla na dłoń Teo. Iskra ma wrócić do szkła, w którym płonęła przed upadkiem lampki”.\n\nDo nalewki potrzeba czystej rosy z okolic skalnego źródła i księżycowego ziela. Trzeci składnik, esencja echa, musi zachować obraz ognia pod szkłem. Pryzmat z Ogrodów pozwoli wydobyć ten obraz nawet z odłamka.",
    "card": 7
   },
   {
    "id": "empty",
    "t": "183",
    "a": "eye",
    "need": [
     "recipe"
    ],
    "group": "Ciepło dłoni",
    "q": "W którym odłamku zachował się obraz płomienia sprzed upadku?",
    "note": "Między stołkiem Teo a lampionem na bruku lśni kawałek szkła z grubej podstawy lampki.",
    "text": "Pod grubą warstwą szkła widać płomień. Na jego tle pojawia się odbicie twarzy Teo i wyciągniętej dłoni. Do nalewki potrzebne jest tylko wspomnienie ognia."
   },
   {
    "id": "water",
    "t": "191",
    "a": "eye",
    "need": [
     "recipe"
    ],
    "group": "Ciepło dłoni",
    "q": "Gdzie przy źródle zachowała się poranna rosa?",
    "note": "Przy wschodnim skraju Ogrodów, na północ od Bramy Snów, ze skały tryska źródło. Do nalewki nadaje się wyłącznie rosa.",
    "text": "W cieniu skalnej półki krople rosy utrzymały się na mchu. Jest ich dość na jedną porcję nalewki. Trzeba jeszcze sprawdzić, czy rosa nie zachowała wspomnień innych roślin."
   },
   {
    "id": "herbs",
    "t": "154",
    "a": "eye",
    "need": [
     "recipe"
    ],
    "group": "Ciepło dłoni",
    "q": "Po czym można poznać księżycowe ziele?",
    "note": "Przed Oranżerią obok kamiennej donicy stoi konewka. Z donicy wystają długie, wąskie liście i dwie tabliczki.",
    "text": "Wystarczy dotknąć liścia, żeby zwinął się wokół palca. Od spodu pokrywa go srebrny meszek. Ogrodnik zanotował na tabliczce, że świeże liście łagodzą oparzenia. Stare tracą tę właściwość."
   },
   {
    "id": "crystal",
    "t": "156",
    "a": "eye",
    "need": [
     "recipe"
    ],
    "group": "Ciepło dłoni",
    "q": "Gdzie w Ogrodach można zobaczyć przeszłość przez szkło?",
    "note": "Między Oranżerią a ogrodnikiem przy różach stoi wysoki pryzmat na mosiężnej stopce.",
    "text": "Z lewej strony pryzmatu widać rozkwitłą różę. Z prawej ten sam kwiat jest jeszcze pąkiem. Tą stroną można badać wspomnienia. Mosiężna stopka pasuje do dolnego uchwytu stołu w Pracowni."
   },
   {
    "id": "essence",
    "t": "empty,crystal",
    "a": "workshop",
    "need": [
     "empty",
     "crystal"
    ],
    "group": "Ciepło dłoni",
    "q": "Jak oddzielić wspomnienie ognia od odbicia Teo?",
    "note": "W górnym uchwycie stołu mieści się odłamek lampki. Przez prawą ściankę pryzmatu widać chwilę, zanim chłopiec wyciągnął rękę.",
    "text": "Odbicie dłoni cofa się poza krawędź szkła. Zostaje sam płomień w lampce. Kiedy jego obraz blednie, na dnie fiolki osiada złota kropla. To esencja echa, która pozwoli iskrze wrócić do szkła."
   },
   {
    "id": "pureWater",
    "t": "water,crystal",
    "a": "workshop",
    "need": [
     "water",
     "crystal"
    ],
    "group": "Ciepło dłoni",
    "q": "Czy w rosie zachował się obcy obraz?",
    "note": "Prawa ścianka pryzmatu ujawni każde wspomnienie ukryte w kropli umieszczonej nad nim.",
    "text": "Przez kroplę przechodzi czyste światło. Nie widać w nim ani mchu, ani skały. Rosa przyjmie wyłącznie obraz zapisany w esencji echa."
   },
   {
    "id": "herbTest",
    "t": "herbs,crystal",
    "a": "workshop",
    "need": [
     "herbs",
     "crystal"
    ],
    "group": "Ciepło dłoni",
    "q": "Czy liść nadal chroni przed żarem?",
    "note": "Skupiony przez pryzmat promień potrafi wypalić ślad w drewnie. Świeży liść powinien zatrzymać całe ciepło.",
    "text": "Srebrny meszek ciemnieje tam, gdzie pada na niego promień. Druga strona liścia pozostaje chłodna. Sok z ziela ochroni skórę Teo w chwili, gdy iskra opuści dłoń."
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
    "group": "Ciepło dłoni",
    "q": "Jak połączyć składniki, żeby nalewka zachowała wspomnienie płomienia?",
    "note": "Na karcie A01 zapisano temperaturę, kierunek mieszania i siłę zaklęcia. Oprócz rosy i ziela potrzebna jest kropla esencji echa z Torby.",
    "text": "W chłodnej rosie rozpuszcza się sok z liścia. Kiedy do butli wpada złota kropla, nad płynem pojawia się obraz płomienia pod szkłem. Nalewka świtu jest gotowa."
   },
   {
    "id": "saved",
    "t": "175",
    "a": "use",
    "need": [
     "potion"
    ],
    "group": "Ciepło dłoni",
    "q": "Czy nalewka zdoła przenieść iskrę z dłoni Teo do szkła?",
    "note": "Chłopiec siedzi na stołku przed Lecznicą. Obok niego leży torba z uskrzydlonym kryształem. Kos zalecił jedną kroplę na dłoń.",
    "text": "Kropla spływa po dłoni Teo. Iskra przesuwa się pod skórą aż do opuszki palca i przeskakuje na przyłożony do niej odłamek. W nadgarstku chłopca można wyczuć już tylko jedno tętno.\n\nOgień jest wolny. Teraz Erazm ma prawo zakwestionować wykonanie testamentu. Zasady zgłaszania sprzeciwu zapisano w Księdze darowizn przy Krypcie."
   },
   {
    "id": "runes",
    "t": "167",
    "a": "eye",
    "need": [
     "saved"
    ],
    "group": "Ciepło dłoni",
    "q": "Co pozwoli Erazmowi odzyskać ogień?",
    "note": "Księga darowizn leży na pulpicie przy świecy, za konduktem pogrzebowym po lewej stronie Krypty.",
    "text": "Z przepisów o dziedziczeniu mocy\n\n„Jeśli darczyńca żyje, Gildia może w jego imieniu cofnąć dar. Pieczęć zmierzchu rozpozna bicie jego serca i zamknie drogę, którą moc go opuściła”.\n\nObok przepisu widnieje Znak zamknięcia. Układ run potrzebnych do sporządzenia pieczęci zapisano na karcie R01."
   },
   {
    "id": "sealSketch",
    "t": "seal",
    "a": "draw",
    "need": [
     "runes"
    ],
    "group": "Ciepło dłoni",
    "q": "Jak wygląda znak, którym można zamknąć drogę ognia?",
    "note": "Na rycinie w Księdze darowizn dwie pionowe kreski biegną równolegle. Ich końce łączą się na krzyż.",
    "text": "Na skrzyżowaniu linii rozbłyskuje iskra. Wokół niej otwierają się trzy wgłębienia. Każde ma kształt jednej z run Pieczęci zmierzchu."
   },
   {
    "id": "learned",
    "t": "R01",
    "a": "learnRune",
    "need": [
     "sealSketch"
    ],
    "group": "Ciepło dłoni",
    "q": "W jakiej kolejności runy utworzą Pieczęć zmierzchu?",
    "note": "Na karcie R01 przy każdej z trzech run zaznaczono jej miejsce w zaklęciu.",
    "text": "Trzy runy pulsują sześćdziesiąt razy na minutę. Pieczęć rozpoznała tętno Erazma. Do zamknięcia szczeliny przy Bramie Snów potrzeba dwóch punktów many."
   },
   {
    "id": "sealed",
    "t": "192",
    "a": "thread",
    "need": [
     "learned"
    ],
    "group": "Ciepło dłoni",
    "q": "Czy po zamknięciu szczeliny ogień wróci do Erazma?",
    "note": "Pod obeliskiem na lewo od Bramy Snów wciąż widać światło między płytami bruku. To ostatni ślad więzi mistrza z iskrą.",
    "text": "Pieczęć ściąga ku sobie brzegi szczeliny. Blask w odłamku gaśnie. Przez chwilę w oknach domów od Bramy Snów aż po Wzgórze Kolegium odbija się wędrujące światełko.\n\nPrzed Gabinetem na wyciągniętej dłoni Erazma znów płonie ogień."
   }
  ],
  "beats": {
   "master": "Z listu mistrza Erazma\n\n„O siódmej usłyszałem bicie dzwonu od strony portu. W tej samej chwili zgasł ogień we wszystkich kominkach, które ogrzewam zaklęciem. Na drzwiach Gabinetu znalazłem kartkę z wiadomością o własnej śmierci. Chciałem ją spalić. Po raz pierwszy od sześćdziesięciu lat nie zdołałem wykrzesać nawet iskry”.\n\nW strumieniu czasu widać Erazma przed Gabinetem na Wzgórzu Kolegium. Unosi dłonie. Coś błyszczy na jego palcach.",
   "relay": "Erazm poznał po dźwięku portowy Dzwon Mgły. Dzwonnik twierdzi, że od wczoraj nawet nie dotknął liny. W Domu Echa zachowało się nagranie, które może rozstrzygnąć, co naprawdę usłyszał mistrz.",
   "nurse": "Mężczyzna, który upuścił lampkę, mógł nie zauważyć, dokąd trafił płomień. Z okien sali chorych na parterze Lecznicy widać i lampion, i bruk pod nim. Ktoś otworzył drzwi zaraz po tym, jak rozbiło się szkło.",
   "recipe": "Doktor Kos posłał do Apteki receptę dla Teo. Na odwrocie dopisał, że każda chwila zwłoki grozi chłopcu odmrożeniem dłoni. Aptekarka przygotowała już butlę, ale brakuje jej najważniejszego składnika."
  }
 }
};

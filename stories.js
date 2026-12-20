globalThis.Stories={
 "01":{
  "title":"Przesyłka za pokwitowaniem",
  "desc":"Kupiec Hilary zamówił dla szkoły nasiono złotolista. Posadzone przed zmierzchem, do rana wyrośnie na ogromne drzewo. Poczta przysłała już potwierdzenie odbioru. Szkoda tylko, że nikt nie widział kuriera.",
  "questions":[
   "Któremu kurierowi ogrodnik powierzył szkatułkę?",
   "Z kim Leon zderzył się na rynku?",
   "Kto podniósł szkatułkę i zaniósł ją do fontanny?",
   "Gdzie wykiełkowało nasiono, które porwała sroka?"
  ],
  "answers":[
   "06",
   "22",
   "44",
   "193"
  ],
  "order":[
   "07",
   "22",
   "03",
   "31"
  ],
  "events":{
   "22":"Zderzenie z kuglarzem",
   "31":"Szkatułka otwiera się przy fontannie",
   "07":"Kurier mija bramę",
   "03":"Jan podnosi szkatułkę"
  },
  "ending":"Tym razem Hilary osobiście pokwitował odbiór. Na marginesie kwitu pojawiła się adnotacja pisarza pocztowego „Podpis złożony ręką własną”. Po namyśle pisarz podkreślił słowo „ręką”.\n\nJedno nasiono dzieci posadziły na szkolnym podwórzu. Drugie ofiarowały Lecznicy, a trzecie Poczcie. Niech i gołębie mają gdzie odpocząć.\n\nNazajutrz cała klasa jadła śniadanie w cieniu ogromnego drzewa.",
  "steps":[
   {
    "id":"merchant",
    "a":"eye",
    "t":"27",
    "need":[],
    "group":"Kwit bez przesyłki",
    "q":"Po czym poznamy przesyłkę Hilarego?",
    "note":"Przy szachownicy obok szklarni stoi kupiec w berecie. Na szyi ma gruby łańcuch.",
    "text":"Hilary pokazuje list od ogrodnika. Na dole strony widać szkic szkatułki. Na mosiężnym narożniku wyryto pół słońca z trzema promieniami.\n\nObok ogrodnik narysował zawartość. Na aksamicie spoczywa jedno nasiono złotolista w szklanej łusce.",
    "chapter":0
   },
   {
    "id":"rook",
    "t":"211",
    "a":"eye",
    "q":"Czy o 11.47 przy szachownicy pojawił się kurier?",
    "note":"Przeciwnik Hilarego siedzi przy tej samej szachownicy, po prawej stronie kupca.",
    "text":"„Od wpół do dwunastej siedzę tu z Hilarym. Nikt do nas nie podchodził. Kwit? Sam go odwiązałem gołębiowi od nogi”.\n\nW miejscu podpisu trzy kreski rozchodzą się jak wachlarz. Najkrótsza jest po lewej. W rogu widnieje pieczęć z wyszczerbionym liściem. Szachista pamięta taki liść ze skrzynki przed Pocztą.",
    "need":[
     "merchant"
    ],
    "group":"Kwit bez przesyłki",
    "chapter":0
   },
   {
    "id":"mail",
    "a":"eye",
    "t":"301",
    "need":[
     "merchant",
     "rook"
    ],
    "group":"Kwit bez przesyłki",
    "q":"Czy kwit Hilarego rzeczywiście pochodzi z Poczty?",
    "note":"Pieczęć wystarczy porównać z godłem Poczty. Rozpoznanie działa zarówno na budynek z napisem POCZTA, jak i na skrzynkę między nim a wieżą.",
    "text":"Wyszczerbienie na liściu zgadza się co do ząbka. Kwit jest autentyczny.\n\nNa Poczcie księgi doręczeń dogląda pisarz z piórem. A ślad po tym, komu powierzono przesyłkę, powinien się zachować na wózku z paczkami.",
    "chapter":0,
    "mapAlternatives":[
     "28"
    ]
   },
   {
    "id":"dispatch",
    "a":"eye",
    "t":"28",
    "need":[
     "mail"
    ],
    "group":"Kwit bez przesyłki",
    "q":"Kto wpisał trzy kreski do księgi doręczeń?",
    "note":"Na karcie „Poczta” za prawym końcem lady siedzi pisarz z piórem.",
    "text":"Trzy kreski pojawiają się w księdze, choć pióro pisarza nie dotyka papieru.\n\n„Wpisy robi zaklęcie. Ja tylko tłumaczę ludziom, co znaczą. Spisałem nawet zasady na odwrocie tej koperty obok dzwonka”.",
    "card":6,
    "chapter":0,
    "subject":"Pisarz z piórem"
   },
   {
    "id":"sack",
    "t":"28",
    "a":"eye",
    "q":"Który kurier odebrał szkatułkę dla Hilarego?",
    "note":"Na karcie „Poczta”, poniżej lady, stoi wózek z paczkami. Po lewej ma otwarty worek, po prawej tragarza.",
    "text":"W pamięci wózka zachował się poranny postój przed bramą miasta. Ogrodnik podaje kurierowi szkatułkę. Numer na etykiecie zgadza się z numerem na kwicie Hilarego.\n\nKurier w czapce z piórem kwituje odbiór pełnym imieniem. Podpis jest wyraźny. To Leon.",
    "need":[
     "mail"
    ],
    "group":"Kwit bez przesyłki",
    "card":2,
    "chapter":0,
    "subject":"Wózek z paczkami"
   },
   {
    "id":"post",
    "a":"eye",
    "t":"28",
    "need":[
     "dispatch"
    ],
    "group":"Kwit bez przesyłki",
    "q":"Kiedy Poczta uznaje przesyłkę za doręczoną?",
    "note":"Na karcie „Poczta”, na środku lady, tuż na lewo od dzwonka, leży duża koperta z pieczęcią.",
    "text":"Na odwrocie koperty pisarz zanotował trzy zasady.\n\n„Gdy zawartość opuszcza szkatułkę, księga zapisuje godzinę. Nazwisko odbiorcy przepisuje z etykiety. W miejscu podpisu odbija ślad tego, co w tej samej chwili dotyka brzegu szkatułki”.",
    "card":9,
    "chapter":0,
    "subject":"Koperta na ladzie"
   },
   {
    "id":"paper",
    "a":"deduce",
    "t":"paper",
    "need":[
     "post",
     "sack"
    ],
    "group":"Kwit bez przesyłki",
    "q":"Co wiemy na pewno z kwitu wystawionego o 11.47?",
    "note":"Co uruchamia zaklęcie, a co księga po prostu przepisuje z etykiety? Zasady z koperty są w Kronice.",
    "text":"O 11.47 nasiono opuściło szkatułkę. To jedyne, czego dowodzi kwit. Na razie nie wiemy, kto zostawił trzy kreski.\n\nZnamy za to kuriera. Ostatni raz widzieliśmy Leona przed bramą z dwiema chorągwiami.",
    "correct":1,
    "options":[
     [
      "Paczka trafiła do rąk Hilarego.",
      "Nie tak szybko. Nazwisko przepisano z etykiety, a zaklęcie nie sprawdza, kto jest odbiorcą."
     ],
     [
      "Nasiono znalazło się poza szkatułką o 11.47.",
      "Księga zanotowała chwilę, w której nasiono opuściło szkatułkę."
     ],
     [
      "Leon otworzył szkatułkę o 11.47.",
      "Zaklęcie reaguje na to, że nasiono opuszcza szkatułkę. Samo podniesienie wieczka nie wystarczy."
     ]
    ],
    "chapter":0,
    "sources":[
     "merchant",
     "dispatch"
    ]
   },
   {
    "id":"heel",
    "a":"eye",
    "t":"07",
    "need":[
     "paper"
    ],
    "group":"Pięć minut na rynku",
    "q":"Po czym poznamy ślady Leona?",
    "note":"Przy bramie na prawo od fontanny wiszą dwie chorągwie. Tuż powyżej, na skraju rynku, biegnie kurier w czapce z piórem.",
    "text":"11:42. Leon mija bramę. Z podkówki prawego obcasa została połowa. Co drugi odcisk buta kończy się krótkim łukiem.\n\nZ torby wystaje mosiężny narożnik z połową słońca i trzema promieniami. Pękniętą klamrę zastępuje sznurek zawiązany na kokardkę.",
    "chapter":1
   },
   {
    "id":"late",
    "a":"eye",
    "t":"06",
    "need":[
     "heel"
    ],
    "group":"Pięć minut na rynku",
    "q":"Dokąd prowadzą ślady kuriera?",
    "note":"Za trębaczem trop skręca w prawo, ku Drukarni. Między krosnem a wozem z beczkami znów widać czapkę z piórem.",
    "text":"Ten sam ślad obcasa. To Leon. Tym razem torba wisi otwarta, a kurier tuli do piersi papierowy pakunek.\n\nNa plecach ma dwa białe ślady dłoni. Z chwili, gdy ktoś na niego wpadł, zapamiętał przede wszystkim ogłuszający dźwięk trąbki.",
    "chapter":1
   },
   {
    "id":"herald",
    "a":"past",
    "t":"207",
    "need":[
     "late"
    ],
    "group":"Przerwany występ",
    "q":"Kto wpadł na Leona i jak do tego doszło?",
    "note":"Na rynku, na prawo od kuglarza, stoi herold. Z jego trąbki zwisa chorągiewka.",
    "text":"Herold dmie w trąbkę. Leon odruchowo odwraca głowę, a kuglarz cofa się za piłką. Wpadają na siebie. Kuglarz chwyta Leona za kaftan. Sznurek na torbie zahacza o jego rękaw i rozwiązuje się.",
    "chapter":2
   },
   {
    "id":"collision",
    "a":"past",
    "t":"22",
    "need":[
     "herald"
    ],
    "group":"Przerwany występ",
    "q":"Co wypadło z torby podczas zderzenia?",
    "note":"Na lewo od herolda kuglarz podrzuca piłki. Z jego perspektywy widać otwartą torbę kuriera.",
    "text":"11:44. Z torby wylatują dwa pakunki. Większy pada pod nogi chłopca z obręczą. Papier pęka, a wiatr niesie strzęp opakowania ku studni.\n\nMniejszy pakunek znika za plecami widzów. Kuglarz traci go z oczu.",
    "chapter":2
   },
   {
    "id":"hoop",
    "t":"213",
    "a":"past",
    "q":"Co Leon podniósł z bruku?",
    "note":"Na prawo od lalkarza i tuż na lewo od bębna stoi chłopiec z obręczą.",
    "text":"Pod obręcz wpadają kawałki białej kredy. Leon zgarnia je z bruku, zawija w rozdarty papier i biegnie dalej.\n\nZa plecami chłopca rozlega się głuche „bum”. Dźwięk jest tak wyraźny, że chłopiec aż się odwraca.",
    "need":[
     "collision"
    ],
    "group":"Przerwany występ",
    "chapter":2
   },
   {
    "id":"drum",
    "a":"eye",
    "t":"311",
    "need":[
     "collision",
     "hoop"
    ],
    "group":"Przerwany występ",
    "q":"Co uderzyło w bęben?",
    "note":"Na rynku obok chłopca z obręczą leży otwarty zeszyt nutowy. Tuż nad nim widać bęben i lutnię.",
    "text":"Na krawędzi bębna tkwi opiłek mosiądzu. Tuż obok w skórze odcisnęło się półkole z trzema krótkimi kreskami.",
    "chapter":2
   },
   {
    "id":"broom",
    "a":"eye",
    "t":"202",
    "need":[
     "collision"
    ],
    "group":"Przerwany występ",
    "q":"Czy na strzępie opakowania ocalał adres?",
    "note":"Między studnią a obeliskiem, przy dolnym skraju rynku, uczeń zamiata bruk. Papier zaplątał się w jego miotłę.",
    "text":"Na strzępie papieru wciąż można odczytać adres warsztatu krawieckiego przy Drukarni. Na odwrocie zostały smugi białego pyłu.",
    "chapter":2
   },
   {
    "id":"choice",
    "a":"deduce",
    "t":"choice",
    "need":[
     "broom",
     "drum"
    ],
    "group":"Przerwany występ",
    "q":"Który pakunek Leon zabrał w stronę Drukarni?",
    "note":"Co kurier zawinął w papier przy chłopcu z obręczą? Do kogo był adresowany ten pakunek?",
    "text":"Leon zabrał kredę dla krawca. Szkatułka została na rynku.\n\nZanim kurier wpadł na kuglarza, z jego torby wystawało grawerowane okucie. Gdzie jeszcze widzieliśmy ten wzór?",
    "correct":2,
    "options":[
     [
      "Szkatułkę ukrytą w papierowym pakunku.",
      "Chłopiec widział, jak Leon zawijał w papier samą kredę. Druga przesyłka poleciała za plecy widzów."
     ],
     [
      "Obydwa pakunki.",
      "Kurier podniósł jeden pakunek. Drugi poleciał poza krąg widzów."
     ],
     [
      "Przesyłkę z kredą przeznaczoną dla krawca.",
      "Kreda i adres warsztatu krawieckiego pasują do siebie."
     ]
    ],
    "chapter":2,
    "sources":[
     "heel",
     "late",
     "collision"
    ]
   },
   {
    "id":"pair",
    "a":"connect",
    "t":"07+311",
    "need":[
     "choice"
    ],
    "group":"Przerwany występ",
    "q":"Czy wzór na okuciu pasuje do śladu na bębnie?",
    "note":"Z jednej strony mamy okucie, które wystawało z torby Leona przy bramie. Z drugiej - bęben obok lutni. Oba tropy są na mapie.",
    "text":"Wzór pasuje co do kreski. Połączone obrazy odsłaniają dalszy ciąg wypadku.\n\nSzkatułka odbija się od bębna i sunie po bruku, aż zatrzymuje się za skrzypkiem. Ktoś woła za Leonem.",
    "chapter":2
   },
   {
    "id":"coat",
    "a":"past",
    "t":"03",
    "need":[
     "pair"
    ],
    "group":"Zguba na bruku",
    "q":"Kto podniósł zgubę Leona?",
    "note":"Po lewej stronie rynku gra skrzypek. Tuż za nim mężczyzna z koszem pieczywa wyciąga rękę w stronę kuriera.",
    "text":"11:45. Jan podnosi szkatułkę. Wieczko się rusza, więc przytrzymuje je kciukiem. Na palcach zostaje mu lepki wosk z pieczęci.\n\nLeon zniknął za rogiem. Jan bierze kosz i rusza w stronę rzeki.",
    "chapter":3
   },
   {
    "id":"walk",
    "a":"eye",
    "t":"44",
    "need":[
     "coat"
    ],
    "group":"Zguba na bruku",
    "q":"Gdzie Jan zatrzymał się po drodze?",
    "note":"Między rynkiem a rzeką, na lewo od fontanny, mężczyzna w tym samym kaftanie pochyla się nad koszem.",
    "text":"Jan przekłada bułki po jednej. Na skórce kilku z nich błyszczą drobiny złotego pyłu. Ten sam pył osiadł na kamiennym brzegu fontanny.",
    "chapter":3
   },
   {
    "id":"splash",
    "a":"eye",
    "t":"13",
    "need":[
     "walk"
    ],
    "group":"Zguba na bruku",
    "q":"Czy na brzegu fontanny stała szkatułka?",
    "note":"Przy pochylonym Janie widać fontannę. Złoty pył osiadł na brzegu jej dolnej misy.",
    "text":"Na mokrym kamieniu został suchy prostokąt. Od jego rogu aż do wody ciągnie się świeża rysa.\n\nPo drugiej stronie fontanny na bruku stoi otwarta szkatułka. Spod wieczka wciąż kapie woda.",
    "chapter":3
   },
   {
    "id":"box",
    "a":"eye",
    "t":"31",
    "need":[
     "splash"
    ],
    "group":"Zguba na bruku",
    "q":"Dlaczego wieczko się otworzyło?",
    "note":"Na prawo od fontanny, tuż przy jej podstawie, leży otwarta szkatułka.",
    "text":"11:47. Na pękniętym zamku widać włókna skóry z bębna. Gdy Jan cofa kciuk, wieczko odskakuje. Woda z fontanny pryska na aksamit.\n\nTeraz szkatułka jest pusta. Na brzegu widać trzy rysy, a na wyściółce złoty pył. Czy ogrodnik wspominał o nim w liście do Hilarego?",
    "chapter":3
   },
   {
    "id":"empty",
    "a":"matter",
    "t":"31",
    "need":[
     "box"
    ],
    "group":"Pusta szkatułka",
    "q":"Co osłaniało aksamit, gdy do środka prysnęła woda?",
    "note":"Na mapie, tuż na prawo od fontanny, leży ta sama otwarta szkatułka. Tym razem interesuje nas jej wyściółka.",
    "text":"Na ciemnym tle widać jeden jasny owal. Wielkością i kształtem pasuje do nasiona w szklanej łusce z rysunku ogrodnika.\n\nW szwie ocalał drobny odprysk łuski. Do Torby trafia Odłamek szkła. Odpowiada mu żeton „Odłamek”.",
    "chapter":4
   },
   {
    "id":"velvet",
    "a":"deduce",
    "need":[
     "empty"
    ],
    "t":"velvet",
    "chapter":4,
    "q":"Czego możemy być pewni na podstawie śladu?",
    "note":"Hilary wyjaśnił, którą chwilę zapamiętuje pył. Gdzie znajdowała się wtedy szkatułka?",
    "text":"Nasiono dotarło z Janem do fontanny. Szkatułka otworzyła się o tej samej godzinie, którą Poczta wpisała na kwicie.\n\nKiedy ułożymy cztery zdarzenia w kolejności, zobaczymy całą drogę przesyłki i moment złożenia podpisu.",
    "correct":0,
    "options":[
     [
      "Nasiono dotarło z Janem do fontanny.",
      "Dokładnie. Leżąc na aksamicie, nasiono osłaniało pył przed wodą."
     ],
     [
      "Nasiono zgubiono jeszcze podczas zderzenia.",
      "Gdyby szkatułka była już pusta, nic nie osłoniłoby pyłu przed pierwszymi kroplami."
     ],
     [
      "To Jan zabrał nasiono ze szkatułki.",
      "Aksamit pamięta kształt nasiona, nie rękę tego, kto je zabrał."
     ]
    ],
    "group":"Pusta szkatułka",
    "sources":[
     "box",
     "splash"
    ]
   },
   {
    "id":"clock",
    "a":"timeline",
    "t":"07,22,03,31",
    "need":[
     "empty",
     "velvet"
    ],
    "group":"Pusta szkatułka",
    "q":"W jakiej kolejności rozegrały się cztery zdarzenia?",
    "note":"Na osi czasu najwcześniejsze zdarzenie powinno być u góry. Godziny otwierają cztery wpisy w Kronice.",
    "text":"Obrazy zbiegają się o 11.47. W chwili, gdy księga kreśli podpis, Jan odciąga kosz od wody. Na uchwycie widać obie jego dłonie.\n\nKto zatem dotknął brzegu szkatułki? Z naszej strony widok zasłania kosz.",
    "chapter":4
   },
   {
    "id":"thought",
    "a":"spirit",
    "t":"44",
    "need":[
     "clock"
    ],
    "group":"Trzy kreski",
    "q":"Co Jan widział w chwili, gdy na kwicie pojawił się podpis?",
    "note":"To wspomnienie należy do Jana pochylonego nad koszem po lewej stronie fontanny.",
    "text":"Na brzegu szkatułki ląduje sroka. Pudełko przechyla się pod jej ciężarem. Coś złotego wpada między bułki, a szkatułka zsuwa się do wody.\n\nJan wyławia ją i stawia na bruku. Kiedy się odwraca, sroka siedzi już na latarni nad rzeką. Z daleka nie da się rozpoznać, co trzyma w dziobie.",
    "chapter":5
   },
   {
    "id":"diary",
    "a":"eye",
    "t":"38",
    "need":[
     "thought"
    ],
    "group":"Trzy kreski",
    "q":"Jaki ślad zostawiła sroka na latarni?",
    "note":"Nad rzeką, między ławką wśród kwiatów a Janem, stoi latarnia ze sroką. Ślad zachował się na samej latarni.",
    "text":"Złoty pył z łapy sroki osiadł na daszku latarni. Trzy przednie palce zostawiły kreski rozchodzące się jak wachlarz. Najkrótsza jest po lewej.",
    "chapter":5
   },
   {
    "id":"footprint",
    "a":"deduce",
    "need":[
     "diary"
    ],
    "t":"footprint",
    "chapter":5,
    "q":"Co Poczta wzięła za podpis Hilarego?",
    "note":"Księga zapamiętała dotyk na brzegu szkatułki w chwili, gdy wypadło nasiono. Jak układają się kreski na kwicie i na latarni?",
    "text":"Sroka chwyciła brzeg szkatułki dokładnie w chwili, gdy nasiono wypadło do kosza. Księga wiernie odtworzyła ślad jej palców. Według pocztowego regulaminu sroka właśnie pokwitowała przesyłkę.\n\nPozostaje ustalić, co wyniosła w dziobie. Gildia zna znak, który wydobywa blask złotolista.",
    "correct":1,
    "options":[
     [
      "Odcisk ptasiego dzioba.",
      "W chwili, gdy nasiono wypadło, sroka stała na brzegu szkatułki. Dziobem go nie dotknęła."
     ],
     [
      "Ślad trzech palców sroki.",
      "Ślad na latarni i podpis na kwicie są identyczne."
     ],
     [
      "Odcisk dłoni Jana.",
      "W tej chwili Jan miał obie ręce zajęte trzymaniem kosza."
     ]
    ],
    "group":"Trzy kreski",
    "sources":[
     "dispatch",
     "post",
     "thought",
     "box"
    ]
   },
   {
    "id":"sunSketch",
    "a":"draw",
    "t":"sun",
    "need":[
     "diary",
     "footprint"
    ],
    "group":"Trzy kreski",
    "q":"Jak obudzić blask złotolista?",
    "note":"Wzór Odwróconego Słońca jest na ekranie. To romb z krótką kreską w dół od dolnego wierzchołka. Każdy odcinek można poprowadzić osobno.",
    "text":"Na końcu kreski zapala się złota iskra. Od tej pory Wyczuwanie magii pozwoli dostrzec blask nasiona nawet przez szklaną łuskę.",
    "chapter":5
   },
   {
    "id":"lamp",
    "a":"spark",
    "t":"19",
    "need":[
     "sunSketch"
    ],
    "group":"Lot nad rynkiem",
    "q":"Co sroka trzyma w dziobie?",
    "note":"Nad rzeką, na lewo od fontanny, sroka siedzi na znajomej latarni. Tym razem to ptak jest celem czaru.",
    "text":"W dziobie sroki rozbłyska wyszczerbiona łuska. To nasiono Hilarego. Ptak zrywa się do lotu w stronę Gospody.",
    "chapter":6
   },
   {
    "id":"inn",
    "a":"spark",
    "t":"23",
    "need":[
     "lamp"
    ],
    "group":"Lot nad rynkiem",
    "q":"W którą stronę skręciła sroka przy Gospodzie?",
    "note":"Po lewej stronie rynku widać srokę w locie między Gospodą a szklarnią.",
    "text":"Złota smuga zakręca na północ. Prowadzi nad Apteką aż do dachu Archiwum.",
    "chapter":6
   },
   {
    "id":"roof",
    "a":"spark",
    "t":"25",
    "need":[
     "inn"
    ],
    "group":"Lot nad rynkiem",
    "q":"Gdzie sroka zaniosła swoją zdobycz?",
    "note":"Kolejny raz ptaka widać nad lewym skrajem dachu Archiwum.",
    "text":"Sroka leci ku wieży zegarowej. Złoty blask znika wśród gałązek gniazda, wysoko nad tarczą zegara.",
    "chapter":6
   },
   {
    "id":"nest",
    "a":"eye",
    "t":"193",
    "need":[
     "roof"
    ],
    "group":"Gniazdo na wieży",
    "q":"Co kryje się między jajkami?",
    "note":"Nad tarczą zegara, tuż pod chorągiewką na szczycie wieży, widać gniazdo.",
    "text":"Nasiono wykiełkowało. Młode korzenie oplotły trzy jajka tak ciasno, że przy pierwszej próbie wyciągnięcia rośliny pękłyby skorupki.\n\nJak złotolist zdołał tak szybko wyrosnąć bez garści ziemi?",
    "chapter":7
   },
   {
    "id":"warm",
    "a":"thread",
    "t":"193",
    "need":[
     "nest"
    ],
    "group":"Gniazdo na wieży",
    "q":"Co pobudziło nasiono do wzrostu?",
    "note":"Źródło magii jest w tym samym gnieździe na wieży zegarowej, tam, gdzie korzenie dotykają skorupek.",
    "text":"Wystarczyło ciepło wysiadywanych jaj. Przy każdej skorupce widać na korzeniu zgrubienie, a w nim zawiązek nowego pędu.\n\nGildia zdobyła przepustkę do Apteki. Miejscowa aptekarka uratowała już kiedyś gniazdo, które zarosło bluszczem.",
    "chapter":7
   },
   {
    "id":"herbalist",
    "a":"eye",
    "t":"09",
    "need":[
     "warm"
    ],
    "group":"Gniazdo na wieży",
    "q":"Jak uwolnić jajka, nie uszkadzając skorupek?",
    "note":"Na karcie „Apteka” za stołem z moździerzem kobieta wiąże paczkę. Przed nią stoi klient w kapturze.",
    "text":"„Pamiętam ten bluszcz. Wystarczyła jedna kropla Nalewki świtu, a cała roślina znów była nasionkiem. Pisklęta? Zdrowe, głośne, niewdzięczne”.",
    "card":3,
    "chapter":7
   },
   {
    "id":"recipe",
    "a":"eye",
    "t":"09",
    "need":[
     "herbalist"
    ],
    "group":"Gniazdo na wieży",
    "q":"Jak sprawić, żeby nalewka zadziałała tylko na złotolist?",
    "note":"Na tej samej karcie „Apteka”, przy przednim brzegu stołu, tuż na prawo od rozsypanych liści, leży kartka z przepisem.",
    "text":"„Szklana łuska pamięta nasiono sprzed kiełkowania. Światło pryzmatu wydobędzie ten obraz nawet z odłamka. Tak powstaje Esencja echa. Dzięki niej nalewka rozpozna właściwą roślinę”.\n\nPotrzebne będą jeszcze rosa i świeży liść księżycowego ziela. Pełny przepis jest na osobnej karcie A01 „Nalewka świtu” wśród żetonów maga.",
    "card":7,
    "chapter":7
   },
   {
    "id":"crystal",
    "a":"eye",
    "t":"11",
    "need":[
     "recipe"
    ],
    "group":"Pamięć szkła",
    "q":"Gdzie znajdziemy pryzmat do badania próbek?",
    "note":"Między Apteką a Archiwum krótkie schodki prowadzą do kryształu w metalowej oprawie.",
    "text":"Z oprawy wysuwa się Pryzmat światła. Na stole badawczym żeton „Pryzmat” pasuje do pola „Narzędzie”. Może tam zostać na czas wszystkich trzech badań.",
    "chapter":8
   },
   {
    "id":"water",
    "a":"eye",
    "t":"08",
    "need":[
     "recipe"
    ],
    "group":"Pamięć szkła",
    "q":"Gdzie zebrać dość rosy na jedną porcję nalewki?",
    "note":"Na rynku, na lewo od ucznia z miotłą, stoi studnia z dwuspadowym daszkiem. Pod nim rośnie bluszcz.",
    "text":"Z liści bluszczu rosa kapie do szklanej rurki. Wystarczy na jedną porcję nalewki. Zanim żeton „Rosa” trafi do butli, pryzmat pomoże sprawdzić, czy do wody nie dostał się sok z liści.",
    "chapter":8
   },
   {
    "id":"herbs",
    "a":"eye",
    "t":"10",
    "need":[
     "recipe"
    ],
    "group":"Pamięć szkła",
    "q":"Która roślina to księżycowe ziele?",
    "note":"Pod Apteką, na prawo od szklarni, stoi duża donica z kwiatami. Tuż obok widać kilka butelek.",
    "text":"Kwiaty w kształcie gwiazd zdradzają księżycowe ziele. Do nalewki wystarczy jeden liść. Żeton „Ziele” oznacza próbkę, której świeżość trzeba jeszcze sprawdzić.",
    "chapter":8
   },
   {
    "id":"essence",
    "a":"workshop",
    "t":"empty,crystal",
    "need":[
     "crystal"
    ],
    "group":"Pamięć szkła",
    "q":"Jak wydobyć z odłamka wspomnienie nasiona?",
    "note":"Na stole badawczym żeton „Odłamek” pasuje do górnego pola „Próbka”, a „Pryzmat” do dolnego pola „Narzędzie”.",
    "text":"W świetle pryzmatu ukazuje się nasiono sprzed kiełkowania. Obraz maleje do wielkości kropli i spływa do fiolki. Esencja echa trafia do Torby. Przy warzeniu dodaje się ją w aplikacji, bez żetonu.",
    "chapter":8
   },
   {
    "id":"pureWater",
    "a":"workshop",
    "t":"water,crystal",
    "need":[
     "crystal",
     "water"
    ],
    "group":"Pamięć szkła",
    "q":"Czy w rosie nie ma domieszki soku z bluszczu?",
    "note":"Na stole badawczym żeton „Rosa” zajmuje górne pole „Próbka”, a „Pryzmat” dolne pole „Narzędzie”.",
    "text":"Promień przechodzi przez kroplę i nie zmienia barwy. Rosa jest czysta. Jej żeton przyda się jeszcze jako baza nalewki.",
    "chapter":8
   },
   {
    "id":"herbTest",
    "a":"workshop",
    "t":"herbs,crystal",
    "need":[
     "crystal",
     "herbs"
    ],
    "group":"Pamięć szkła",
    "q":"Czy liść zachował świeżość?",
    "note":"Na stole badawczym żeton „Ziele” zajmuje górne pole „Próbka”, a „Pryzmat” dolne pole „Narzędzie”.",
    "text":"W soku połyskuje srebrna smuga. Liść jest świeży. Przy warzeniu żeton „Ziele” trafi do butli jako dodatek.",
    "chapter":8
   },
   {
    "id":"potion",
    "a":"brew",
    "t":"antidote",
    "need":[
     "essence",
     "pureWater",
     "herbTest"
    ],
    "group":"Pamięć szkła",
    "q":"Jak przyrządzić Nalewkę świtu według recepty A01?",
    "note":"W butli żeton „Rosa” to baza u góry, a „Ziele” to dodatek u dołu. Esencję echa dodaje się w aplikacji. Temperaturę, kierunek mieszania i moc podaje karta A01.",
    "text":"W naparze na chwilę ukazuje się nasiono złotolista. Nalewka świtu jest gotowa. Teraz jej żeton przyda się przy gnieździe na wieży.",
    "chapter":8
   },
   {
    "id":"seed",
    "a":"use",
    "t":"193",
    "need":[
     "potion"
    ],
    "group":"Pamięć szkła",
    "q":"Czy jedna kropla wystarczy, by uwolnić jajka?",
    "note":"Żeton „Nalewka świtu” powinien leżeć obok gniazda na wieży zegarowej. W kadrze muszą się zmieścić oba, z gniazdem w środku kręgu.",
    "text":"Kropla spada u nasady pędu. Korzenie odwijają się ze skorupek. Wszystkie trzy jajka są całe.\n\nDo podstawionej szkatułki wpada złote nasiono. Po chwili słychać jeszcze dwa ciche stuknięcia.",
    "chapter":8
   },
   {
    "id":"delivery",
    "a":"eye",
    "t":"27",
    "need":[
     "seed"
    ],
    "group":"Do rąk własnych",
    "q":"Co Hilary znajdzie w odzyskanej szkatułce?",
    "note":"Na mapie to ten sam stojący kupiec w berecie przy szachownicy. Rozpoznanie wystarczy do przekazania przesyłki. Szkatułka jest już w Torbie.",
    "text":"Hilary podnosi wieczko. Przelicza zawartość raz, potem drugi.\n\n„Zamawiałem jedno”.\n\nNa aksamicie leżą trzy nasiona. Przy każdym z jajek zdążył się zawiązać osobny pęd. Nalewka cofnęła wszystkie trzy do postaci nasion.",
    "chapter":9
   }
  ],
  "chapters":[
   [
    "Kwit bez przesyłki",
    "",
    "Na szachownicy wylądował gołąb pocztowy. Przyniósł kwit, według którego Hilary odebrał przesyłkę o 11.47. Kupiec od pół godziny czeka na kuriera przy tej samej szachownicy na Starym Rynku. Przysięga, że nikt do niego nie podchodził.\n\nW zatrzymanym czasie Rozpoznanie przywoła echo Hilarego. Do rozmowy z każdym poznanym świadkiem można wrócić w Notatniku.",
    "merchant rook mail dispatch sack post paper",
    ""
   ],
   [
    "Pięć minut na rynku",
    "",
    "Między bramą a szachownicą przewija się pół miasta. Na szczęście w strumieniu czasu można zobaczyć tego samego człowieka w kilku miejscach. Jeśli zgubimy z oczu czapkę Leona, zostaną nam jeszcze ślady jego butów.",
    "heel late",
    ""
   ],
   [
    "Przerwany występ",
    "",
    "Ktoś wpadł na Leona tak mocno, że zostawił mu na plecach odciski dłoni. Kurier nawet nie zdążył się obejrzeć. Za to herold z trąbką widział całe zajście.",
    "herald collision hoop drum broom choice pair",
    "Gildia udostępnia Wizję przeszłości. Ten czar pozwala zobaczyć zdarzenie oczami świadka."
   ],
   [
    "Zguba na bruku",
    "",
    "„Hej, poczta!” Głos dochodzi zza pleców skrzypka. Leon go nie słyszy. Człowiek, który wołał, schyla się po zgubę, wciąż trzymając w drugiej ręce kosz z pieczywem.",
    "coat walk splash box",
    ""
   ],
   [
    "Pusta szkatułka",
    "",
    "Czy w chwili otwarcia szkatułki nasiono nadal leżało na aksamicie? Wszystko zależy od tego, jak działa złoty pył. Hilary ma jeszcze list od ogrodnika. Do rozmowy z kupcem można wrócić w Notatniku.",
    "empty velvet clock",
    "Gildia udostępnia Magiczną analizę. Odczytuje ona ślady niewidoczne gołym okiem."
   ],
   [
    "Trzy kreski",
    "",
    "Jan miał zajęte obie ręce. Z jego strony kosza musiało być widać, co zostawiło na szkatułce trzy rysy. Nawet jeśli nie zwrócił na to uwagi, obraz mógł przetrwać w jego pamięci.",
    "thought diary footprint sunSketch",
    "Gildia udostępnia Czytanie myśli. Pozwala ono zajrzeć do wspomnień świadka."
   ],
   [
    "Lot nad rynkiem",
    "",
    "Na daszku latarni został ślad łapy. Teraz pora przyjrzeć się samej sroce. Jeśli między bułkami znalazła złotolist, jego blask zdradzi ją nawet wysoko nad dachami.",
    "lamp inn roof",
    ""
   ],
   [
    "Gniazdo na wieży",
    "",
    "Z rynku widać trzy jajka w gnieździe na wieży zegarowej. Między nimi prześwituje złoto. Czy nasiono nadal jest całe?",
    "nest warm herbalist recipe",
    "Gildia udostępnia Badanie zaklęć. Kiedy już wiadomo, co stało się z przedmiotem, ten czar pomaga odkryć przyczynę."
   ],
   [
    "Pamięć szkła",
    "",
    "W Torbie mamy już odłamek łuski. Na rynku można znaleźć pryzmat, rosę i księżycowe ziele. Pryzmat wydobędzie ze szkła wspomnienie nasiona. W jego świetle da się też sprawdzić czystość rosy i świeżość liścia.",
    "crystal water herbs essence pureWater herbTest potion seed",
    "Gildia otwiera Pracownię. Na planszy „Pracownia maga” lewy stół służy do badań, a butla po prawej do warzenia."
   ],
   [
    "Do rąk własnych",
    "",
    "Hilary nadal czeka przy szachownicy obok szklarni. Do zmierzchu zostało dość czasu, by posadzić złotolist. Najpierw jednak dobrze byłoby zajrzeć do szkatułki razem z kupcem.",
    "delivery",
    ""
   ]
  ]
 },
 "02":{
  "title":"Cena świeżości",
  "desc":"Przed Domem Miar umarł starzec. Marta, portowa rachmistrzyni, rozpoznała w nim swojego brata Iwa. Wczoraj obchodził trzydzieste urodziny.",
  "questions":[
   "Który inspektor przypieczętował protokół, uwalniając czas z czterech plomb?",
   "Gdzie rosną cztery lilie, które miały przejąć czas z plomb?",
   "Który przedmiot pozwolił zmienić odbiorcę czasu?",
   "Kto odczytał ostrzeżenie o 72 latach i mimo to zatwierdził zmianę?"
  ],
  "answers":[
   "98",
   "147",
   "149",
   "114"
  ],
  "order":[
   "373",
   "13",
   "149",
   "98"
  ],
  "events":{
   "13":"Wiktor przyjmuje pierwszą ofertę za łódź.",
   "98":"Iwo upada przed Domem Miar.",
   "149":"Pękają plomby z czterech skrzyń.",
   "373":"Wiktor zabiera klucz do zwierciadła."
  },
  "ending":"Wiktor przyprowadził do sądu jedenastu świadków. Wszyscy widzieli go na rynku w chwili śmierci Iwa. Sędzia podziękował każdemu z osobna. Potem poprosił lustrzarkę, żeby odsłoniła wcześniejsze odbicie.\n\nW ciszy, jaka zapadła na sali, słychać było głos Wiktora. „Iwo. Siedemdziesiąt dwa lata”. A po chwili cichy szczęk klucza.\n\nWiktora skazano za zabójstwo Iwa i kradzież. Z jego majątku miasto odzyskało pieniądze za osiemnaście dostaw, które nigdy nie dotarły do portu.\n\nPo rozprawie Marta poprosiła o woreczek z odłamkami gliny. Długo składała na stole mysz z jednym uchem. Na samym dnie znalazła ogonek. W miejscu, gdzie zakręcał do góry, został ślad paznokcia jej brata.",
  "steps":[
   {
    "id":"victim",
    "a":"eye",
    "t":"98",
    "need":[],
    "group":"Cztery plomby",
    "q":"Co sprowadziło Iwa do Domu Miar?",
    "note":"Na Nabrzeżu, tuż na lewo od dużej wagi, stoi mężczyzna w berecie z otwartą księgą. Obok niego kobieta trzyma liczydło.",
    "text":"08:19. Z Domu Miar wychodzi starzec z księgą. Marta podbiega do niego, a on osuwa się w jej ramiona.\n\nZ księgi wypadają klucz do sali wag w Domu Miar i list od Rady. Na wniosek Marty inspektor Iwo miał sprawdzić, czy wymieniono miejski zapas śledzi. Po raz pierwszy od osiemnastu lat kontrolę powierzono komuś spoza Komory celnej.\n\nNa okładce widać dwa odciski tego samego kciuka. Jeden powstał przed kontrolą, drugi tuż po niej."
   },
   {
    "id":"accounts",
    "t":"116",
    "a":"past",
    "q":"Co skłoniło Martę do wystąpienia o kontrolę?",
    "note":"Na Nabrzeżu, po prawej stronie Iwa z otwartą księgą, stoi Marta z liczydłem. W jej wspomnieniach zachowała się rozmowa z bratem.",
    "text":"Wczoraj wieczorem, gdy już zgasły świeczki, Marta odciągnęła brata na bok.\n\n„Pamiętasz, jak ojciec plombował skrzynie ze śledziami? Ja rysowałam w miękkiej glinie myszy z jednym uchem, ty dodawałeś ogonki. Dziś pokazali mi cztery skrzynie z nowej dostawy. Iwo, na każdej była nasza mysz”.",
    "need":[
     "victim"
    ],
    "group":"Cztery plomby"
   },
   {
    "id":"lungs",
    "a":"matter",
    "t":"98",
    "need":[
     "victim"
    ],
    "group":"Cztery plomby",
    "q":"O ile lat postarzał się Iwo podczas kontroli?",
    "note":"Oba odciski są na księdze trzymanej przez Iwa. Ślad magii zachował się przy samym inspektorze w berecie, obok Marty na Nabrzeżu.",
    "text":"Blizna po haczyku przecina oba odciski. Z pierwszego da się odczytać wiek Iwa przed kontrolą. Miał trzydzieści lat. Kiedy ponownie wziął księgę do ręki, miał ich sto dwa.\n\nDo drugiego odcisku przywarł okruch gliny ze srebrną nicią. Na glinie odciśnięto znak sadzawki w Ogrodach Popiołu."
   },
   {
    "id":"scale",
    "a":"eye",
    "t":"97",
    "need":[
     "victim"
    ],
    "group":"Cztery plomby",
    "q":"Co wydarzyło się przy wadze w sali kontroli?",
    "note":"Klucz Iwa otwiera salę na karcie „Dom Miar”. Pośrodku stoi waga z dwiema szalkami i trzema odważnikami.",
    "text":"W podstawie wagi tkwią odłamki czterech plomb ze srebrnymi nićmi. Na mosiężnej tabliczce wyryto zasady przechowywania ryb.\n\n„Dopóki plomba jest cała, czas w skrzyni stoi. Ryby pozostają świeże, a lata gromadzą się w glinie. Gdy inspektor przypieczętuje protokół, plomby pękną. Uwolniony czas musi przejąć żywa istota”.\n\nKto miał go przejąć tym razem? Marta prowadzi rachunki portu. Powinna wiedzieć, gdzie to zapisano.",
    "card":5
   },
   {
    "id":"debt",
    "a":"eye",
    "t":"97",
    "need":[
     "scale",
     "accounts"
    ],
    "group":"Cztery plomby",
    "q":"Komu miał przypaść czas z czterech plomb?",
    "note":"Na karcie „Dom Miar” za wagą stoi biurko. Między piórem a zamkniętym tomem leży otwarta księga zapasów.",
    "text":"Co roku miasto kupuje cztery skrzynie śledzi po 60 funtów każda. Podczas kontroli świeżości czas z plomb przejmują cztery lilie w Ogrodach Popiołu. Na każdy kwiat przypada jedna plomba.\n\nWedług księgi wczoraj przyjęto nowe skrzynie. Rada zażądała kontroli świeżości nowej dostawy. Dziś przed siódmą mierniczy połączył wszystkie cztery plomby z wagą srebrnymi nićmi. Na protokole widnieje świeża pieczęć Iwa.\n\nMiędzy kartkami tkwi przepustka do Komory celnej.",
    "card":6
   },
   {
    "id":"pond",
    "a":"matter",
    "t":"147",
    "need":[
     "lungs"
    ],
    "group":"Cztery plomby",
    "q":"Dokąd prowadzi srebrna nić z okrucha gliny?",
    "note":"W Ogrodach Popiołu, powyżej zegara słonecznego, leży sadzawka z czterema kwitnącymi liliami.",
    "text":"W każdej łodydze biegnie srebrna nić, taka sama jak w okruchu gliny. Wszystkie cztery zbiegają się pod wodą u podstawy owalnego zwierciadła na brzegu.\n\nNa kwiatach nie ma śladu działania magii. Żadna z lilii nie postarzała się dziś nawet o dzień."
   },
   {
    "id":"harvest",
    "t":"harvest",
    "a":"deduce",
    "group":"Cztery plomby",
    "q":"Ile lat zebrała każda plomba, jeśli wszystkie założono tego samego dnia?",
    "note":"Przed kontrolą Iwo miał 30 lat, po niej 102. Cztery plomby pękły jednocześnie, a lilie nie przejęły ani dnia.",
    "text":"Na każdą plombę przypada osiemnaście lat. Iwo miał dwanaście, kiedy dorysował myszom ogonki. Skrzyń nie otwierano od tamtej pory.\n\nDlaczego czas ominął lilie? Srebrne nici prowadzą do zwierciadła nad sadzawką. Tuż obok pracuje miejska lustrzarka.",
    "need":[
     "debt",
     "pond"
    ],
    "options":[
     [
      "Jeden rok, zgodnie z umową.",
      "Cztery plomby z jednym rokiem na każdej to zaledwie cztery lata."
     ],
     [
      "Po osiemnaście lat na plombę.",
      "Cztery razy osiemnaście daje dokładnie 72 lata."
     ],
     [
      "Po siedemdziesiąt dwa lata na plombę.",
      "Cztery plomby po 72 lata dałyby w sumie 288 lat. Odciski Iwa świadczą o znacznie mniejszej różnicy."
     ]
    ],
    "correct":1,
    "sources":[
     "lungs",
     "scale"
    ]
   },
   {
    "id":"diary",
    "a":"eye",
    "t":"148",
    "need":[
     "harvest"
    ],
    "group":"Cztery plomby",
    "q":"Jaką rolę w kontroli zapasów odgrywa zwierciadło?",
    "note":"Na lewo od sadzawki w Ogrodach Popiołu, między wózkiem z kwiatami a owalnym zwierciadłem, stoi kobieta z małym lusterkiem w dłoni.",
    "text":"Lustrzarka ma przy sobie instrukcję dla ucznia.\n\n„Przy zapasach miejskich strzałka ma wskazywać «Lilie». Jeśli kupiec sam ręczy za świeżość towaru, strzałka powinna wskazywać słowo «Podpisujący». Wówczas czas przejmie ten, kto przyłoży pieczęć do protokołu.\n\nZwierciadło zachowuje ustawienie po wyjęciu klucza. Jedyny klucz wisi w szafce z kotwicą za Komorą celną”.\n\nNa odwrocie widnieje znak Odwróconego Słońca. Przywołuje ostatnie odbicie."
   },
   {
    "id":"sunSketch",
    "a":"draw",
    "t":"sun",
    "need":[
     "diary"
    ],
    "group":"Cztery plomby",
    "q":"Jak przywołać ostatni obraz zapamiętany przez zwierciadło?",
    "note":"Znak Odwróconego Słońca na odwrocie instrukcji to romb z krótką pionową kreską biegnącą w dół od dolnego wierzchołka.",
    "text":"Z lusterka w dłoni lustrzarki pada smuga światła na owalną taflę z kotwicą u podstawy. Za szkłem porusza się czyjaś ręka. W zwierciadle budzi się magia."
   },
   {
    "id":"secret",
    "a":"spark",
    "t":"149",
    "need":[
     "sunSketch"
    ],
    "group":"Cztery plomby",
    "q":"Co odbiło się w zwierciadle w chwili kontroli?",
    "note":"Blask utrzymuje się w dużym owalnym zwierciadle z kotwicą przy sadzawce, na lewo od zegara słonecznego w Ogrodach Popiołu.",
    "text":"08:18. Przy zwierciadle nie ma nikogo. W tafli widać salę wag. Iwo przykłada pieczęć do protokołu. Pękają cztery plomby. Przy każdej waga pokazuje osiemnaście lat.\n\nStrzałka na oprawie zwierciadła wskazuje słowo „Podpisujący”.",
    "after":""
   },
   {
    "id":"method",
    "a":"deduce",
    "t":"method",
    "need":[
     "secret",
     "lungs"
    ],
    "group":"Cztery plomby",
    "q":"Dlaczego kontrola postarzyła Iwa o 72 lata?",
    "note":"Znaczenie obu ustawień strzałki wyjaśnia instrukcja lustrzarki. Ostatnie odbicie pokazuje, kto przypieczętował protokół.",
    "text":"Ktoś przed kontrolą przestawił strzałkę z „Lilii” na „Podpisującego”. Kiedy Iwo przyłożył pieczęć, przejął cztery razy po osiemnaście lat. Osoba, która obróciła klucz, mogła już wtedy być na drugim końcu miasta.",
    "correct":2,
    "options":[
     [
      "Plomby pękły, zanim Iwo podpisał protokół.",
      "Lustro pokazuje inną kolejność: najpierw pieczęć, potem pęknięcie plomb."
     ],
     [
      "Iwo dostał czas z jednej plomby, lilie z pozostałych.",
      "Z jednej plomby przybyłoby mu 18 lat. Wiadomo też, że lilie nie przejęły niczego."
     ],
     [
      "Zwierciadło oddało cały czas osobie, która przyłożyła pieczęć do protokołu.",
      "Waga uwolniła lata dopiero po przyłożeniu pieczęci Iwa."
     ]
    ],
    "sources":[
     "debt",
     "harvest",
     "diary"
    ]
   },
   {
    "id":"cash",
    "a":"eye",
    "t":"113",
    "need":[
     "debt"
    ],
    "group":"Ładunek pod płótnem",
    "q":"Komu kasa wypłaciła pieniądze za wczorajszą dostawę?",
    "note":"Przepustka z księgi zapasów daje wstęp do środka. Na karcie „Komora celna” kasjer siedzi przy monetach i trzech sakiewkach.",
    "text":"Według rachunku pełną kwotę odebrał pełnomocnik dostawcy. Na kopii dla kasy jest tylko stempel z wagą. Podpis odbiorcy trafia do osobnego rejestru na placu.\n\nŻeby odnaleźć właściwy wpis, trzeba znać numer przewozu. Kasjer przygotował dla tragarzy cztery tabliczki z tym numerem. Zwykle zostawia je przy związanych skrzyniach u wejścia.",
    "card":3
   },
   {
    "id":"cord",
    "t":"113",
    "a":"eye",
    "q":"Jaki numer przewozu nadano skrzyniom ze śledziami?",
    "note":"Na dole karty „Komora celna”, na lewo od klęczącego marynarza zwijającego linę, stoją skrzynie przewiązane sznurem.",
    "text":"Pod sznurem tkwią cztery mosiężne tabliczki. Na każdej wczorajsza data i napis „Śledzie. Bor, przewóz nr 19”. Wciąż spina je jeden drut. Żadna nie trafiła na skrzynię z rybami.\n\nKasjer powinien wiedzieć, gdzie zapisano, co przewoził Bor.",
    "need":[
     "cash"
    ],
    "group":"Ładunek pod płótnem",
    "card":10
   },
   {
    "id":"ledger",
    "a":"eye",
    "t":"113",
    "need":[
     "cash",
     "cord"
    ],
    "group":"Ładunek pod płótnem",
    "q":"Jaki ładunek zgłoszono pod numerem 19?",
    "note":"Na karcie „Komora celna”, na lewo i nieco poniżej kasjera, leży otwarta księga z dwiema zakładkami. Obok stoi kałamarz z piórem.",
    "text":"Według księgi przewoźnik Bor miał wczoraj dostarczyć w jednym rejsie cztery skrzynie śledzi po 60 funtów każda. Wynajął łódź z jednym wiosłem. Przy śluzie pełnił wachtę marynarz o kuli.\n\nKażdy rejs dostaje własny numer. Pod tym samym numerem kwituje się odbiór zapłaty w rejestrze na placu przed Komorą celną.",
    "card":0
   },
   {
    "id":"pilot",
    "a":"spirit",
    "t":"102",
    "need":[
     "ledger"
    ],
    "group":"Ładunek pod płótnem",
    "q":"Co Bor pamięta z wczorajszego rejsu?",
    "note":"Za Magazynem na Nabrzeżu, między żurawiem a okutym kufrem, stoi odwrócony plecami mężczyzna w pelerynie. W ręce trzyma kartkę.",
    "text":"„Cały worek brudnego prania zawiozłem Róży. Już miałem odejść, kiedy mnie podkusiło, żeby dorzucić jeszcze koszulę z grzbietu. A w kieszeni kwit ze śluzy! Byle go jeszcze nie wyprała”."
   },
   {
    "id":"wash",
    "a":"eye",
    "t":"243",
    "need":[
     "pilot"
    ],
    "group":"Ładunek pod płótnem",
    "q":"Co wpisano na kwicie z kieszeni Bora?",
    "note":"Przy śluzie na Nabrzeżu, na lewo od marynarza o kuli, Róża pochyla się nad balią. Obok suszy się pranie.",
    "text":"Róża wyjęła kwit w porę. Wczorajsza data, jeden worek prania, rejs nr 19. Ten sam, którym według księgi przypłynęły śledzie.\n\nNa kwicie ze śluzy i na rachunku za ryby odciśnięto wagę. Na obu odciskach lewej szalce brakuje dokładnie tego samego kawałka."
   },
   {
    "id":"stamp",
    "t":"114",
    "a":"matter",
    "q":"Do kogo należy stempel z wyszczerbioną szalką?",
    "note":"Przed Komorą celną stoi celnik w futrzanej pelerynie z małą wagą w dłoni. Obok garncarz pokazuje mu duży dzban.",
    "text":"Stempel starszego celnika Wiktora ma identyczny ubytek. W zagłębieniu zachowały się drobiny wosku z obu kwitów. Wiktor potwierdził pod jednym numerem dwa różne ładunki.\n\nO tym, czy obok worka z praniem mogły płynąć cztery skrzynie ryb, rozstrzygną ślady na burcie i relacja marynarza ze śluzy.",
    "need":[
     "wash"
    ],
    "group":"Ładunek pod płótnem"
   },
   {
    "id":"mooring",
    "a":"past",
    "t":"238",
    "need":[
     "ledger"
    ],
    "group":"Ładunek pod płótnem",
    "q":"Ile razy Bor przepłynął wczoraj przez śluzę?",
    "note":"Wczorajszą wachtę pamięta marynarz wsparty na kuli. Stoi przy śluzie na Nabrzeżu, zaraz na prawo od praczki.",
    "text":"Marynarz otwiera wrota. Na rufie łodzi Bora leży worek, na dziobie widać coś przykrytego płótnem.\n\nLedwie łódź mija śluzę, a cieśle już zdejmują korbę. Do wieczora jedyna droga wodna do portu pozostaje zamknięta. Bor przepłynął raz.\n\nZe swojego miejsca marynarz mógł lepiej widzieć dziób łodzi. Warto zapytać go o płótno."
   },
   {
    "id":"draught",
    "t":"106",
    "a":"matter",
    "group":"Ładunek pod płótnem",
    "q":"Jak głęboko zanurzyła się wczoraj łódź Bora?",
    "note":"Na Nabrzeżu powyżej śluzy, tuż na lewo od pomostu, cumuje łódź z jednym wiosłem. Ślad po wodzie zachował się na jej burcie.",
    "text":"Kreska na burcie oznacza poziom wody, gdy oprócz wioślarza w łodzi jest 200 funtów ładunku.\n\nMagia odsłania cienki pasek mułu z wczorajszego przejścia przez śluzę. Ciągnie się wyraźnie poniżej kreski.",
    "need":[
     "mooring"
    ]
   },
   {
    "id":"fraud",
    "a":"deduce",
    "t":"fraud",
    "need":[
     "draught",
     "stamp"
    ],
    "group":"Ładunek pod płótnem",
    "q":"Czy rejs nr 19 mógł przebiec tak, jak zapisano w księdze Komory celnej?",
    "note":"Każda z czterech skrzyń ważyła 60 funtów. Bor przepłynął raz. Muł osiadł poniżej kreski oznaczającej 200 funtów ładunku.",
    "text":"Same skrzynie ważyłyby 240 funtów. Cały ładunek Bora ważył mniej niż 200. Numer prawdziwego rejsu z praniem posłużył do rozliczenia fikcyjnej dostawy śledzi.\n\nTo wystarcza, by uzyskać dostęp do rejestru na placu przed Komorą celną. Drugim warunkiem odczytania podpisu pod plamą oleju jest odpowiedni atrament. W skardze leżącej obok rejestru Marta opisała, co pozostało z liter.",
    "correct":1,
    "options":[
     [
      "Pod płótnem na dziobie były cztery pełne skrzynie.",
      "Przy 240 funtach woda sięgałaby powyżej kreski na burcie. Wczorajszy ślad mułu jest poniżej niej."
     ],
     [
      "Wczoraj nie przywieziono czterech skrzyń śledzi.",
      "Ładunek był za lekki, a drugiego rejsu nie było."
     ],
     [
      "Bor przywiózł po dwie skrzynie w każdym z dwóch rejsów.",
      "Po przejściu Bora śluzę zamknięto na resztę dnia. Drugi rejs był niemożliwy."
     ]
    ],
    "sources":[
     "ledger",
     "pilot",
     "mooring",
     "wash"
    ]
   },
   {
    "id":"stand",
    "a":"eye",
    "t":"348",
    "need":[
     "ledger"
    ],
    "group":"Podpis pod plamą",
    "q":"Co udało się ustalić osobie, która złożyła skargę?",
    "note":"Na placu przed Komorą celną, między garncarzem z dzbanem a biurkiem z piórem, stoi wąski pochyły pulpit z kotwicą na boku.",
    "text":"„Przy odbiorze zapłaty za śledzie ktoś tak mocno przycisnął pióro, że wyczuwam pod palcem każdą kreskę podpisu. Przez plamę oleju nie mogę odczytać ani jednej litery”. Pod skargą podpisała się Marta.\n\nPisarz celny zezwoli na badanie rejestru, jeśli uda się wykazać, że ładunek Bora nie zgadzał się z zapisem w księdze. Do pisma dołączył przepustkę do Archiwum. Po powodzi archiwistka Anna ratowała tam zalane dokumenty."
   },
   {
    "id":"archive",
    "a":"eye",
    "t":"17",
    "need":[
     "stand"
    ],
    "group":"Podpis pod plamą",
    "q":"Jak Anna odczytywała zalane dokumenty?",
    "note":"Na karcie „Archiwum” Anna niesie zwoje. Widać ją po lewej stronie drabiny, tuż nad beczułką z mapami.",
    "text":"„Po powodzi całe strony w księgach wyglądały jak czyste kartki. Uwarzyłam atrament, który wnika tylko w zagłębienia po piórze. Pamiętam, jak pierwszy raz spróbowaliśmy go na planie miasta. Pod palcami wyrosła nam cała ulica.\n\nPrzepis pożyczył ode mnie kartograf. Trzyma go pod mapą rzeki, na stole przy klepsydrze”.",
    "card":3
   },
   {
    "id":"bonusRecipe",
    "a":"eye",
    "t":"17",
    "need":[
     "archive"
    ],
    "group":"Podpis pod plamą",
    "q":"Czego wymaga przepis na Atrament prawdy?",
    "note":"Na dole karty „Archiwum”, na stole przy klepsydrze, leży mapa ze zwiniętym prawym brzegiem. Widać ją między kartografem a naczyniem z piórami.",
    "text":"„Na jedną porcję wystarczy dzbanek rosy spod daszku studni na Wzgórzu Kolegium. Swój kolor atrament zawdzięcza światłu przepuszczonemu przez pryzmat. Zostawiłam go w kryształowym słupie przed Laboratorium”.\n\nDalszą część przepisu Anna zapisała na karcie A02.",
    "card":6
   },
   {
    "id":"water",
    "a":"eye",
    "t":"95",
    "need":[
     "bonusRecipe"
    ],
    "group":"Podpis pod plamą",
    "q":"Skąd wziąć rosę do atramentu?",
    "note":"Przy lewej krawędzi Wzgórza Kolegium, niedaleko mostu, stoi studnia z daszkiem i dwoma dzbanami.",
    "text":"Z liści pod daszkiem studni spływają do dzbana ostatnie krople rosy. Jest jej w sam raz na jedną porcję atramentu."
   },
   {
    "id":"crystal",
    "a":"eye",
    "t":"76",
    "need":[
     "bonusRecipe"
    ],
    "group":"Podpis pod plamą",
    "q":"Gdzie Anna zostawiła swój pryzmat?",
    "note":"Na Wzgórzu Kolegium, na prawo od Łuku Gwiazd, przed Laboratorium stoi wysoki kryształ na niskiej podstawie.",
    "text":"U podstawy kryształu tkwi niewielki pryzmat. Na szkle wyryto imię Anny i strzałkę. Gdy skierować ją ku słońcu, ze szkła pada wąska smuga fioletowego światła."
   },
   {
    "id":"ink",
    "a":"brew",
    "t":"elixir",
    "need":[
     "water",
     "crystal"
    ],
    "group":"Podpis pod plamą",
    "q":"Jak uwarzyć Atrament prawdy?",
    "note":"W Pracowni potrzebna jest Butla. Rosa trafia na górne pole, pryzmat na dolne. Temperaturę, kierunek mieszania i moc podaje karta A02.",
    "text":"W fioletowym świetle rosa ciemnieje. Próbna kropla wsiąka w bruzdy po piórze i na papierze pojawiają się litery.\n\nAtrament jest gotowy. Pisarz pozwala zbadać wpis w rejestrze na placu przed Komorą celną, gdy Gildia przedstawi ustalenia w sprawie ładunku Bora."
   },
   {
    "id":"signature",
    "a":"use",
    "t":"115",
    "need":[
     "ink",
     "fraud"
    ],
    "group":"Podpis pod plamą",
    "q":"Czyj podpis kryje się pod plamą oleju?",
    "note":"Na mapie przed Komorą celną, na prawo od pulpitu skarg, stoi biurko z kotwicą i piórem. W kadrze muszą się znaleźć otwarty rejestr na biurku i leżący obok żeton Atramentu prawdy.",
    "text":"Spod plamy wyłania się podpis Wiktora. Starszy celnik potwierdził przyjęcie ryb, a potem sam odebrał zapłatę w imieniu dostawcy.\n\nJego podpis widnieje też w siedemnastu poprzednich rocznikach. Za każdym razem numer przewozu należał do innego ładunku. Przez osiemnaście lat Wiktor pobierał pieniądze za nowe śledzie, a w magazynie leżały wciąż te same cztery skrzynie."
   },
   {
    "id":"clerk",
    "a":"spirit",
    "t":"116",
    "need":[
     "signature"
    ],
    "group":"Świadkowie z rynku",
    "q":"Dlaczego Marta wątpi, że to Wiktor zabił jej brata?",
    "note":"Na Nabrzeżu obok Iwa stoi Marta z liczydłem. Tym razem liczą się jej myśli, a nie wspomnienie wczorajszej rozmowy.",
    "text":"„Kiedy czekałam na lekarza, nadbiegła Lea, ta w ciemnym welonie. Jeszcze trzymała kwit z licytacji na Starym Rynku. Powiedziała, że dopiero co zapłaciła Wiktorowi za łódź. Przecież to on prowadził licytację. Czy w ogóle był w porcie, kiedy Iwo umarł?”"
   },
   {
    "id":"widow",
    "a":"spirit",
    "t":"111",
    "need":[
     "clerk"
    ],
    "group":"Świadkowie z rynku",
    "q":"Co Lea pamięta z końca licytacji?",
    "note":"Na Nabrzeżu za mostkiem przy młynie, powyżej ławki nad kanałem, stoi kobieta w długim, ciemnym welonie.",
    "text":"„Trzecie uderzenie młotka i łódź była moja. Wiktor przeliczył pieniądze, wręczył mi kwit, a ja prosto z rynku pobiegłam na nabrzeże. Iwo już leżał na bruku.\n\nGdzie ja włożyłam ten kwit? Ach, pod ławkę w nowej łodzi. Tej z jednym wiosłem, którą wczoraj wynajmował Bor”."
   },
   {
    "id":"screen",
    "a":"eye",
    "t":"106",
    "need":[
     "widow"
    ],
    "group":"Świadkowie z rynku",
    "q":"Gdzie można sprawdzić, o której Wiktor prowadził licytację?",
    "note":"Kwit Lei został w tej samej łodzi, której zanurzenie już znacie. Na mapie Nabrzeża łódź z jednym wiosłem cumuje powyżej śluzy, na lewo od pomostu.",
    "text":"Na kwicie jako nabywczyni łodzi figuruje Lea. Jest podpis Wiktora, ale brakuje godziny. Na odwrocie drobnym pismem dopisano pouczenie.\n\n„W razie sporu rozstrzyga świadectwo miejskiej fontanny na Starym Rynku. Woda zachowuje obraz i dźwięk od pierwszej oferty do ostatniego uderzenia młotka”."
   },
   {
    "id":"fountain",
    "a":"past",
    "t":"13",
    "need":[
     "screen"
    ],
    "group":"Świadkowie z rynku",
    "q":"W jakich godzinach świadkowie widzieli Wiktora na rynku?",
    "note":"Na Starym Rynku, między studnią a mostem, stoi fontanna. Przy jej brzegu leży otwarta szkatułka.",
    "text":"08:14. Wiktor przyjmuje pierwszą ofertę. O 08:23 młotek uderza po raz trzeci. Łódź kupuje Lea.\n\nPrzez całe dziewięć minut w wodzie odbija się twarz Wiktora. Celnik ani na chwilę nie odszedł od fontanny."
   },
   {
    "id":"key",
    "a":"past",
    "t":"373",
    "need":[
     "clerk",
     "diary"
    ],
    "group":"Świadkowie z rynku",
    "q":"Kto miał rano dostęp do jedynego klucza do zwierciadła?",
    "note":"Za Komorą celną, na lewo od żurawia, stoi otwarta szafka z kluczami i kotwicą u góry. Ślad zachowała sama szafka, na którą pokazuje stojący obok mężczyzna.",
    "text":"07:25. Wiktor zdejmuje z haczyka klucz do zwierciadła. Oddaje go o 07:55. Aż do śmierci Iwa nikt więcej nie otwiera szafki.\n\nDroga z portu nad sadzawkę i z powrotem zajmuje dwadzieścia minut. Wiktor miał do dyspozycji trzydzieści."
   },
   {
    "id":"clock",
    "a":"timeline",
    "t":"373,13,149,98",
    "need":[
     "key",
     "fountain",
     "method"
    ],
    "group":"Świadkowie z rynku",
    "q":"W jakiej kolejności rozegrały się wydarzenia tego ranka?",
    "note":"W Kronice liczą się chwile, w których Wiktor zabrał klucz i przyjął pierwszą ofertę, a także godziny pęknięcia plomb i upadku Iwa.",
    "text":"Wiktor zdążył oddać klucz przed pierwszą ofertą. Kiedy pękły plomby, od czterech minut prowadził już licytację. Minutę później Iwo upadł przed Domem Miar. Młotek Wiktora uderzył po raz ostatni dopiero po jego śmierci."
   },
   {
    "id":"alibi",
    "a":"deduce",
    "t":"alibi",
    "need":[
     "clock"
    ],
    "group":"Świadkowie z rynku",
    "q":"Czy świadectwo fontanny wyklucza udział Wiktora w śmierci Iwa?",
    "note":"Wiktor miał klucz przez pół godziny. Instrukcja lustrzarki wyjaśnia, co dzieje się ze strzałką po wyjęciu klucza.",
    "text":"Wiktor mógł przestawić zwierciadło, zanim ruszył na rynek. Magia zadziałała dopiero wtedy, kiedy Iwo przyłożył pieczęć.\n\nTo wciąż mogła być pomyłka. Czy człowiek z kluczem wiedział, ile lat przejmie Iwo? O takie ostrzeżenie można już zapytać lustrzarkę z Ogrodów Popiołu.",
    "correct":0,
    "options":[
     [
      "Wiktor mógł przestawić zwierciadło jeszcze przed licytacją.",
      "Lustro zapamiętuje położenie strzałki. Późniejsze przyłożenie pieczęci uruchamia czar."
     ],
     [
      "Wiktor miał za mało czasu na drogę do sadzawki i z powrotem.",
      "Z klucza korzystał przez 30 minut, a droga w obie strony zajmuje 20."
     ],
     [
      "Wiktor musiał stać przy lustrze w chwili pękania plomb.",
      "Według instrukcji lustrzarki wystarczy zmienić ustawienie. Potem można odejść."
     ]
    ],
    "sources":[
     "diary",
     "secret",
     "screen"
    ]
   },
   {
    "id":"runes",
    "a":"eye",
    "t":"135",
    "need":[
     "alibi"
    ],
    "group":"Świadkowie z rynku",
    "q":"Co widzi człowiek z kluczem, zanim zatwierdzi zmianę?",
    "note":"Na mapie Nabrzeża, nieco poniżej i na prawo od wielkiej wagi przed Domem Miar, stoi porośnięty bluszczem głaz z runami.",
    "text":"Spod bluszczu wyłania się napis.\n\n„Po pierwszym obrocie klucza srebrne nici przekażą zwierciadłu liczbę lat zgromadzonych w plombach. W szkle ukaże się, kto je przejmie. Dopiero drugi obrót zatwierdzi zmianę”.\n\nNiżej ktoś dopisał, że lustro zachowuje również twarz człowieka z kluczem. To odbicie chroni Pieczęć zmierzchu z karty R01. Pod napisem wyryto Znak zamknięcia."
   },
   {
    "id":"sealSketch",
    "a":"draw",
    "t":"seal",
    "need":[
     "runes"
    ],
    "group":"Świadkowie z rynku",
    "q":"Jaki kształt ma znak pod napisem na głazie?",
    "note":"Znak zamknięcia składa się z dwóch pionowych kresek. Ich przeciwległe końce łączą dwie przekątne tworzące literę X.",
    "text":"Na przecięciu linii zapala się iskra. Spod bluszczu wyłaniają się trzy miejsca na runy. W pierwszym widać ukośne nacięcie."
   },
   {
    "id":"learned",
    "a":"learnRune",
    "t":"R01",
    "need":[
     "sealSketch"
    ],
    "group":"Świadkowie z rynku",
    "q":"W jakiej kolejności układają się runy Pieczęci zmierzchu?",
    "note":"Karta R01 pokazuje kolejność trzech run. W Księdze run pierwsza powinna pasować do ukośnego nacięcia w kamieniu.",
    "text":"Jedna po drugiej rozbłyskują trzy runy. Pod nimi pojawia się kotwica taka sama jak u podstawy zwierciadła w Ogrodach Popiołu. Pieczęć zmierzchu pozwoli odczytać z tafli ukryte wspomnienie."
   },
   {
    "id":"sealed",
    "a":"thread",
    "t":"149",
    "need":[
     "learned"
    ],
    "group":"Świadkowie z rynku",
    "q":"Kto obrócił klucz po raz drugi i co zdążył przedtem zobaczyć?",
    "note":"Ślad Pieczęci zmierzchu prowadzi do owalnego zwierciadła z kotwicą przy sadzawce, na lewo od zegara słonecznego w Ogrodach Popiołu. Potrzebne są dwa punkty many.",
    "text":"W tafli pojawia się Wiktor. Rozwija pismo Rady i czyta półgłosem. „Kontrolę świeżości przeprowadzi osobiście inspektor Iwo”.\n\nCelnik przesuwa strzałkę z „Lilii” na „Podpisującego”. Obraca klucz. Na szkle ukazują się imię i liczba. Wiktor przeciera taflę rękawem, pochyla się i czyta na głos.\n\n„Iwo. Siedemdziesiąt dwa lata”.\n\nPrzez chwilę trzyma rękę nieruchomo. Potem obraca klucz po raz drugi."
   }
  ],
  "beats":{
   "victim":"„Wczoraj Iwo zdmuchnął trzydzieści świeczek. Dziś umarł mi na rękach. Miał siwe włosy, pomarszczone dłonie… Pytacie, skąd wiem, że to mój brat? Po bliźnie na kciuku. Sama mu kiedyś wyciągałam stamtąd haczyk”.\n\nW zatrzymanym nurcie czasu zachował się obraz sprzed kontroli. Na nabrzeżu obok Marty stoi młody mężczyzna z otwartą księgą.",
   "cash":"W księdze zapasów widnieje wczorajsza dostawa. Na plombach Marta rozpoznała rysunki z dzieciństwa. Jeśli ktoś zapłacił za nowe śledzie, w kasie Komory celnej musi być rachunek.",
   "stand":"Każdy, kto odbiera pieniądze w Komorze celnej, musi pokwitować odbiór w rejestrze na placu. Przy numerze 19 papier nasiąkł olejem. Ktoś już próbował odczytać podpis i złożył skargę. Pismo leży na sąsiednim pulpicie.",
   "clerk":"Gdyby Iwo otworzył skrzynie przy świadkach, oszustwo wyszłoby na jaw. Wiktor miał powód, by się go pozbyć. Tylko jedna rzecz nie daje Marcie spokoju. Wciąż wraca myślami do chwili, gdy czekała na lekarza."
  }
 },
 "03":{
  "title":"Pogrzeb pana Erazma",
  "desc":"Na drzwiach Gabinetu ktoś wywiesił nekrolog mistrza Erazma. Pogrzeb dziś w południe. Sam mistrz zgłosił się do Gildii Czasu z wieścią, że o siódmej rano stracił całą swoją moc. Życie, jak dotąd, udało mu się zachować.",
  "questions":[
   "Pod którym małym dzwonkiem złożono fałszywy nekrolog Erazma?",
   "W której portowej dzwonnicy nagrano sygnał wykorzystany do złamania pieczęci?",
   "Kto zamierzał sprzedać ogień Erazma kupcowi z huty?",
   "Kto złapał iskrę po rozbiciu szklanej lampki?"
  ],
  "answers":[
   "407",
   "142",
   "180",
   "175"
  ],
  "order":[
   "407",
   "142",
   "354",
   "357"
  ],
  "events":{
   "142":"W porcie słychać trzy uderzenia dzwonu.",
   "354":"W lampce pod kloszem pojawia się płomień.",
   "357":"Ina dotyka laską srebrnej pieczęci.",
   "407":"Ktoś składa nekrolog pod dzwonkiem z gwiazdą."
  },
  "ending":"Kiedy czas ruszył, straż zastała Klemensa na drabinie pod Świątynią. O dwunastej zjawił się tam również kupiec z huty. Miał przy sobie tysiąc koron i drugą kopię umowy. Obie rzeczy bardzo zainteresowały strażników.\n\nPo południu Teo ułożył szczapy w piecu przy łóżku siostry. Erazm pstryknął palcami. Ogień zajął drewno od razu.\n\nJeszcze tego dnia mistrz podpisał poprawkę Iny. Odtąd jego pieczęć miała sama sprawdzać podpis lekarza. Na drzwiach Gabinetu, w miejscu nekrologu, pojawiła się kartka skreślona ręką Erazma.\n\n„Pogrzeb odwołany. W sprawach pilnych proszę pukać”.",
  "steps":[
   {
    "id":"master",
    "t":"50",
    "a":"eye",
    "need":[],
    "group":"Ostatnia wola mistrza",
    "q":"Co lśni na palcach Erazma?",
    "note":"Przed Gabinetem stoi mag w gwiaździstej szacie. Tuż obok dziewczyna zamiata bruk.",
    "text":"Na opuszkach palców mistrza połyskują drobiny srebra. Erazm przygląda im się z takim samym zdziwieniem jak wy. Może pamięta, kiedy je zauważył?"
   },
   {
    "id":"dust",
    "t":"222",
    "a":"matter",
    "need":[
     "master"
    ],
    "group":"Ostatnia wola mistrza",
    "q":"Od czego odłamały się drobiny srebra?",
    "note":"Dziewczyna z miotłą stoi na prawo od Erazma. Między witkami utkwiło kilka okruszków.",
    "text":"Srebrne drobiny łączą się w łuk. Widać na nim kilka liter i brzeg pieczęci. Reszta napisu błyszczy w oprawie uskrzydlonego kryształu obok."
   },
   {
    "id":"glass",
    "t":"60",
    "a":"matter",
    "need":[
     "master",
     "dust"
    ],
    "group":"Ostatnia wola mistrza",
    "q":"Co zabezpieczała srebrna pieczęć?",
    "note":"Na prawo od dziewczyny z miotłą stoi kryształ ze skrzydłami na trójnogu.",
    "text":"„Ostatnia wola Erazma z Wroniego Brodu”. Pęknięcie biegnie przez sam środek napisu. Na jednej z połówek widać świeżą rysę. W rowku został odprysk mosiądzu.\n\nWśród gapiów na placu ktoś ściska laskę z wyszczerbionym mosiężnym okuciem."
   },
   {
    "id":"staff",
    "t":"57",
    "a":"spirit",
    "need":[
     "glass"
    ],
    "group":"Ostatnia wola mistrza",
    "q":"Kto na placu nosi laskę z uszkodzonym okuciem?",
    "note":"Obok okrągłych tarcz łuczniczych stoi odwrócona plecami postać z laską. Spod kaptura wystaje długi warkocz.",
    "text":"To Ina, uczennica Erazma. Wciąż ma w uszach dźwięk dzwonu. Pamięta, jak biegła do kryształu i jak w szkle wielkiej klepsydry odbiły się jej laska i srebrna pieczęć."
   },
   {
    "id":"sand",
    "t":"357",
    "a":"past",
    "need":[
     "staff"
    ],
    "group":"Ostatnia wola mistrza",
    "q":"Czy to laska Iny rozłamała pieczęć?",
    "note":"Między posągiem astronoma a Gabinetem stoi klepsydra z gwiazdą. Pod nią leżą zwoje.",
    "text":"07:03. Pieczęć leży już w dwóch kawałkach. Ina podważa jeden z nich końcem laski. Krawędź okucia zostawia na srebrze rysę.\n\nNa odwrocie widnieje znak małego dzwonka z gwiazdą. Tak oznacza się we Wronim Brodzie miejsce, w którym zgłoszono czyjąś śmierć."
   },
   {
    "id":"tune",
    "t":"407",
    "a":"past",
    "need":[
     "sand"
    ],
    "group":"Ostatnia wola mistrza",
    "q":"Co widać w chwili zgłoszenia śmierci Erazma?",
    "note":"Na Wzgórzu Kolegium mały dzwonek z gwiazdą wisi na stojaku przy fleciście. Poniżej, nieco na prawo, wznosi się wieża Dzwonu Szkła.",
    "text":"06:40. Dłoń w skórzanej rękawicy wsuwa pod dzwonek nekrolog identyczny z tym, który wisiał na drzwiach Gabinetu. Przy kciuku lśnią trzy mosiężne nity.\n\nProfesor Neri pochyla się nad kartką. „Erazm? Przecież wczoraj był u mnie w Bibliotece po odpis testamentu. A zaraz po nim…”"
   },
   {
    "id":"scholar",
    "t":"59",
    "a":"spirit",
    "need":[
     "tune"
    ],
    "group":"Ostatnia wola mistrza",
    "q":"Komu jeszcze Neri wydał odpis testamentu?",
    "note":"Przed Biblioteką starszy mężczyzna w spiczastym kapeluszu rozmawia z palaczem fajki. Profesor podpiera się laską.",
    "text":"„Drugą kopię dostała Ina. Pamiętam, bo ledwie zmieściła w rejestrze wyjaśnienie, po co jej odpis. Rejestr ma teraz bibliotekarz przy fontannie”.\n\nW rejestrze figurują tylko osoby, które dostały pełny tekst. Wykonawcom zleceń Kolegium wysyła krótkie wyciągi."
   },
   {
    "id":"volumes",
    "t":"93",
    "a":"eye",
    "need":[
     "scholar"
    ],
    "group":"Ostatnia wola mistrza",
    "q":"Po co Inie był odpis?",
    "note":"Na Wzgórzu Kolegium, po prawej stronie fontanny, bibliotekarz dźwiga stos ksiąg.",
    "text":"Obok podpisu Iny widnieje dopisek. „Wniosek o zmianę testamentu. List u prawniczki w czytelni”. Między kartami rejestru tkwi przepustka do Biblioteki dla śledczych Gildii."
   },
   {
    "id":"reader",
    "t":"55",
    "a":"eye",
    "need":[
     "scholar",
     "volumes"
    ],
    "group":"Ostatnia wola mistrza",
    "q":"Co Ina chciała zmienić w testamencie?",
    "note":"Na karcie Biblioteki, na lewo od róży wiatrów, siedzi samotna czytelniczka. To prawniczka, do której pisała Ina.",
    "text":"„Mistrz zapisał swój ogień Lecznicy. Czy dałoby się tak zaczarować pieczęć, żeby uwolniła moc dopiero po sprawdzeniu podpisu lekarza na świadectwie zgonu?”\n\nPod listem Iny brakuje zgody Erazma. Prawniczka zaznaczyła obowiązujący przepis w księdze na pulpicie.",
    "card":3
   },
   {
    "id":"rules",
    "t":"55",
    "a":"eye",
    "need":[
     "reader"
    ],
    "group":"Ostatnia wola mistrza",
    "q":"Skąd pieczęć wie, że ma uwolnić moc?",
    "note":"Otwarta księga praw leży na podwyższeniu pod wysokim oknem, w głębi Biblioteki.",
    "text":"Dzwonek z gwiazdą przekazuje do portu nazwisko z nekrologu i budzi pieczęć na testamencie tej osoby. Dzwonnik musi sprawdzić podpis lekarza na świadectwie zgonu. Dopiero wtedy wolno mu trzykrotnie uderzyć w Dzwon Mgły.\n\nSama pieczęć nasłuchuje tylko dzwonu. Przy trzecim uderzeniu pęka, uwalnia dar i obsypuje palce darczyńcy srebrem.",
    "card":6
   },
   {
    "id":"bequest",
    "t":"bequest",
    "a":"deduce",
    "need":[
     "rules"
    ],
    "group":"Ostatnia wola mistrza",
    "q":"Co potrafimy udowodnić w sprawie Iny?",
    "note":"W rejestrze jest podpis Iny. Jej list tłumaczy, po co przyszła do Biblioteki. Odbicie w klepsydrze rozstrzyga, skąd wzięła się rysa.",
    "text":"Ina chciała dodatkowo zabezpieczyć dar. Kiedy dotknęła pieczęci, ta już była pęknięta.\n\nDzwonnik twierdzi, że od wczoraj nie dotykał liny. W Domu Echa przechowują zapisy miejskich sygnałów. Gildia uzyskała do nich dostęp.",
    "options":[
     [
      "Uderzeniem laski Ina rozłamała pieczęć.",
      "Klepsydra pokazuje dwie oddzielne połówki, zanim Ina dotyka jednej z nich."
     ],
     [
      "Ina usiłowała zdobyć ogień Erazma dla siebie.",
      "List Iny zawiera propozycję dodatkowego zabezpieczenia daru dla Lecznicy. Nic nie wskazuje na to, by chciała zmienić spadkobiercę."
     ],
     [
      "Ina zapoznała się z testamentem, a później dotknęła już pękniętej pieczęci.",
      "Profesor potwierdza, że odebrała odpis. W klepsydrze widać, kiedy powstała rysa."
     ]
    ],
    "correct":2,
    "sources":[
     "glass",
     "staff",
     "sand",
     "tune",
     "reader"
    ]
   },
   {
    "id":"relay",
    "t":"65",
    "a":"eye",
    "need":[
     "bequest"
    ],
    "group":"Trzy uderzenia",
    "q":"Co zapisano na szklanej płycie?",
    "note":"W Domu Echa na stole z wielką tubą leży okrągła płyta. Igła wciąż tkwi w rowku.",
    "text":"Jedno uderzenie dzwonu. Pies szczeka raz, drugi. W połowie trzeciego szczeknięcia słychać zgrzyt igły i zapada cisza.\n\nZegar odtwarzacza nastawiono na siódmą. Na fotelu obok stołu połyskuje coś małego.",
    "card":3
   },
   {
    "id":"chair",
    "t":"65",
    "a":"eye",
    "need":[
     "relay"
    ],
    "group":"Trzy uderzenia",
    "q":"Co połyskuje na fotelu w Domu Echa?",
    "note":"Po lewej stronie stołu z tubą stoi fotel z wysokim oparciem. Łatwo go poznać po prostokątnym dywanie.",
    "text":"O wystający gwóźdź zahaczył strzęp skóry z mosiężnym nitem. Takie same nity widać na rękawicy człowieka, który złożył nekrolog.\n\nSpod poduszki wystają kwit za nagranie wczorajszej próby Dzwonu Mgły i przepustka do portowej dzwonnicy.",
    "card":1
   },
   {
    "id":"bell",
    "t":"142",
    "a":"eye",
    "need":[
     "chair"
    ],
    "group":"Trzy uderzenia",
    "q":"Czy o siódmej drgnęło serce Dzwonu Mgły?",
    "note":"Na karcie Dzwonu Mgły nad środkiem sali wisi wielki dzwon. Na jego płaszczu odlano żaglowiec.",
    "text":"07:00. Człowiek przy oknie słyszy trzy uderzenia. Po każdym ktoś jakby kaszle.\n\nOd serca dzwonu do jego wewnętrznej ściany ciągnie się cała, niezerwana pajęczyna. Z dołu zaś dochodzi zapach świeżego laku.",
    "card":4
   },
   {
    "id":"rope",
    "t":"142",
    "a":"eye",
    "need":[
     "bell"
    ],
    "group":"Trzy uderzenia",
    "q":"Co zabezpieczono lakiem w dzwonnicy?",
    "note":"Lina zwisa spod dzwonu aż do posadzki. Jej koniec leży zwinięty przy róży wiatrów.",
    "text":"Po wczorajszej próbie linę przywiązano do pierścienia w posadzce. Plomba na węźle jest cała.\n\nNa czas napraw port odbiera sygnały z Domu Echa. Według planu dźwięk biegnie rurą tuż pod fontanną na Starym Rynku. Woda powinna pamiętać, co płynęło tą drogą o siódmej.",
    "card":5
   },
   {
    "id":"fountain",
    "t":"13",
    "a":"past",
    "need":[
     "rope"
    ],
    "group":"Trzy uderzenia",
    "q":"Co takiego słyszano po każdym uderzeniu?",
    "note":"Rura prowadzi pod dużą fontanną na Starym Rynku. W kamiennych misach woda przechowała poranne dźwięki.",
    "text":"Z wody dobiega głos dzwonu. Zaraz po nim dwa szczeknięcia, a w połowie trzeciego zgrzyt. Chwila ciszy. Potem wszystko powtarza się jeszcze dwa razy. Za każdym razem równie głośno, ze zgrzytem dokładnie w tym samym miejscu."
   },
   {
    "id":"voice",
    "t":"voice",
    "a":"deduce",
    "need":[
     "fountain"
    ],
    "group":"Trzy uderzenia",
    "q":"Skąd się wzięły trzy uderzenia, skoro dzwon wisiał nieruchomo?",
    "note":"Na płycie słychać psa i zgrzyt igły. Ile razy powtarza się ten sam odgłos w wodzie fontanny? Czy za każdym razem brzmi równie głośno?",
    "text":"O siódmej odtwarzacz trzykrotnie odegrał to samo nagranie. Dla pieczęci wystarczyło. Ten, kto nastawił zegar, mógł już być na drugim końcu miasta.\n\nDokąd trafił ogień? Prawniczka z Biblioteki powinna wiedzieć, gdzie zachowały się dokładne słowa Erazma. Warto znów ją o to zapytać.",
    "options":[
     [
      "Trzykrotnie odtworzono jedno nagranie dzwonu.",
      "W każdym z trzech powtórzeń igła urywa trzecie szczeknięcie w tym samym miejscu."
     ],
     [
      "Dzwonnik rozwiązał linę, zadzwonił i ponownie ją związał.",
      "Ani plomby na linie, ani pajęczyny przy sercu dzwonu nikt nie uszkodził."
     ],
     [
      "Dzwon uderzył raz, potem słyszano tylko echo.",
      "Echo z każdym razem byłoby cichsze. Trzy uderzenia miały jednak dokładnie tę samą głośność."
     ]
    ],
    "correct":0,
    "sources":[
     "relay",
     "chair",
     "bell",
     "rope"
    ]
   },
   {
    "id":"diary",
    "t":"65",
    "a":"eye",
    "need":[
     "voice"
    ],
    "group":"Trzy uderzenia",
    "q":"Gdzie dokładnie miał zapłonąć ogień mistrza?",
    "note":"Na karcie Domu Echa tuż pod nazwą sali widać lirę w wieńcu z liści, między dwoma proporcami.",
    "text":"Najniższa struna odzywa się głosem Erazma. „Zapisuję mój ogień Lecznicy. Niech zapłonie w lampionie z półksiężycem przed jej wejściem, na pierwszym knocie od góry”.\n\nPod struną błyszczy Odwrócone Słońce. Ten znak pozwala wyczuć magię daru w miejscu, do którego trafił.",
    "card":0
   },
   {
    "id":"sunSketch",
    "t":"sun",
    "a":"draw",
    "need":[
     "diary"
    ],
    "group":"Trzy uderzenia",
    "q":"Jak wygląda znak, który pozwoli wyczuć ogień Erazma?",
    "note":"Na lirze widać romb. Z jego dolnego wierzchołka biegnie krótka kreska pionowo w dół.",
    "text":"Odwrócone Słońce rozbłyska na kloszu lampionu przed Lecznicą w Ogrodach Popiołu. Można tam teraz wyczuć ślad ognia Erazma."
   },
   {
    "id":"secret",
    "t":"354",
    "a":"spark",
    "need":[
     "sunSketch"
    ],
    "group":"Trzy uderzenia",
    "q":"Gdzie pojawił się pierwszy płomień?",
    "note":"Przed Lecznicą, między pomocnikiem z pościelą a chłopcem na stołku, wisi na słupie lampion z półksiężycem.",
    "text":"07:01. Pod kloszem lampionu, tuż nad jego grubym knotem, wisi maleńka szklana lampka. Ogień zapala się na jej cienkim knocie. Gruby pozostaje biały.\n\nGoła ręka chwyta lampkę i natychmiast ją puszcza. Szkło rozpryskuje się na bruku. Ktoś krzyczy. Otwierają się drzwi Lecznicy.",
    "after":"W Kronice są już godziny czterech zdarzeń. Można odtworzyć przebieg poranka i poszukać świadków w Lecznicy. Kolejność tych dwóch tropów jest dowolna."
   },
   {
    "id":"clock",
    "t":"407,142,354,357",
    "a":"timeline",
    "need":[
     "secret"
    ],
    "group":"Trzy uderzenia",
    "q":"Ile czasu minęło od złożenia nekrologu do zapłonu lampki?",
    "note":"W Kronice przy czterech zdarzeniach widnieją godziny. Na osi czasu liczy się pora zdarzeń, nie kolejność odkryć. Ślady pochodzą z lampionu, dzwonka z gwiazdą, klepsydry i portowej dzwonnicy.",
    "text":"Od 06:40 do 07:01 minęło dwadzieścia jeden minut. Zegar mógł uruchomić płytę pod nieobecność sprawcy. Kiedy Ina podważyła pieczęć, od dwóch minut lampka leżała już rozbita na bruku."
   },
   {
    "id":"wick",
    "t":"wick",
    "a":"deduce",
    "need":[
     "clock"
    ],
    "group":"Trzy uderzenia",
    "q":"Dlaczego ktoś zawiesił małą lampkę wewnątrz lampionu?",
    "note":"Erazm wskazał „pierwszy knot od góry”. Który z dwóch knotów spełnił ten warunek? Co można było zabrać ze sobą?",
    "text":"Wystarczyło zawiesić przenośną lampkę odrobinę wyżej, by przejęła cały dar. Złodziej mógłby schować ogień Erazma do kieszeni, gdyby tylko zdołał utrzymać w ręce gorące szkło.",
    "options":[
     [
      "Chciano rozdzielić ogień między oba knoty.",
      "Gruby knot pozostał biały, nietknięty ogniem. Cały płomień trafił do małej lampki."
     ],
     [
      "Chciano wynieść cały ogień w małej lampce.",
      "Knot przenośnej lampki znalazł się najwyżej. Magia spełniła wolę Erazma co do słowa."
     ],
     [
      "Chciano w ogóle nie dopuścić do wykonania testamentu.",
      "Testament zadziałał. Tyle że „pierwszy od góry” nie był już tym knotem, który Erazm miał na myśli."
     ]
    ],
    "correct":1,
    "sources":[
     "diary",
     "rules",
     "secret"
    ]
   },
   {
    "id":"nurse",
    "t":"174",
    "a":"eye",
    "need":[
     "secret"
    ],
    "group":"Pod oknami Lecznicy",
    "q":"Kto pracował w Lecznicy tuż przed siódmą?",
    "note":"Na karcie Lecznicy po lewej stronie sali, między łóżkami a wózkiem z butelkami, idzie dyżurna z miską.",
    "text":"„Przyszedł fachowiec z drabiną. Wymienił knot w lampie nad łóżkiem przy wazonie i zostawił tam rękawicę. Chwilę później usłyszałam brzęk szkła i krzyk. Otworzyłam drzwi. Kobieta z bukietem pochylała się nad małym Teo.\n\nJego siostra siedzi na sąsiednim łóżku. Ma stamtąd widok na ulicę. Już zdążyła narysować, co widziała”.",
    "card":3
   },
   {
    "id":"bed",
    "t":"174",
    "a":"eye",
    "need":[
     "nurse"
    ],
    "group":"Pod oknami Lecznicy",
    "q":"Czy do rękawicy z Lecznicy pasuje strzęp skóry z Domu Echa?",
    "note":"W górnej części karty stoją trzy łóżka. Na szafce przy tym najbardziej na prawo stoi wazon z kwiatami.",
    "text":"Za poduszką tkwi rękawica. Przy kciuku ocalały dwa mosiężne nity. Strzęp z fotela w Domu Echa dokładnie wypełnia wyrwę po trzecim.\n\nNa mankiecie wyhaftowano literę K. Między nitkami osiadł jasny pył. Dyżurna widziała, gdzie pracował właściciel rękawicy. Może rozpozna pył?",
    "card":8
   },
   {
    "id":"sister",
    "t":"174",
    "a":"eye",
    "need":[
     "nurse"
    ],
    "group":"Pod oknami Lecznicy",
    "q":"Kto pomógł Teo po wypadku?",
    "note":"Na karcie Lecznicy przy środkowym łóżku siedzi dziewczynka z nogami spuszczonymi na podłogę. To siostra Teo.",
    "text":"Na rysunku mężczyzna w masce z długim dziobem trzyma dwa palce na nadgarstku Teo. Pod spodem kilka słów skreślonych dziecięcą ręką. „Doktor Kos liczy, jak szybko bije serce mojego brata. Potem pobiegł po pomoc do Kolegium”.",
    "card":4,
    "subject":"Dziewczynka na środkowym łóżku"
   },
   {
    "id":"candle",
    "t":"174",
    "a":"eye",
    "need":[
     "bed"
    ],
    "group":"Pod oknami Lecznicy",
    "q":"Co odcisnęło się na zakredowanym płótnie?",
    "note":"Po prawej stronie wózka z lekami stoi składany parawan. Każde skrzydło zdobi haft z gałązką.",
    "text":"W kredzie odcisnęły się dwie nogi drabiny. Jedną okuto mosiądzem. Drugą owinięto lnem w kratkę. Na hafcie został strzępek materiału ze stemplem szpitalnej pralni.\n\nZa dostawy płótna odpowiada sanitariuszka. Właśnie zmienia pacjentce opatrunek.",
    "card":9
   },
   {
    "id":"dressing",
    "t":"174",
    "a":"eye",
    "need":[
     "candle"
    ],
    "group":"Pod oknami Lecznicy",
    "q":"Kto ostatnio odebrał z pralni len w kratkę?",
    "note":"Poniżej parawanu siedzą dwie kobiety. Sanitariuszka po lewej pochyla się nad ręką pacjentki.",
    "text":"W torbie sanitariuszki jest kartka z pralni. „Len w kratkę skurczył się w praniu. Na opatrunki już się nie nadaje. Całą belę zabrał chłopak, który roznosi pościel”.\n\nZ okna widać go jeszcze przed Lecznicą.",
    "card":6
   },
   {
    "id":"linen",
    "t":"257",
    "a":"spirit",
    "need":[
     "dressing"
    ],
    "group":"Pod oknami Lecznicy",
    "q":"Czyją drabinę naprawiono lnem w kratkę?",
    "note":"Na mapie, na lewo od lampionu przed Lecznicą, młody pomocnik niesie wysoki stos pościeli.",
    "text":"„Klemens, nasz latarnik, przywlókł przed świtem drabinę. Jedna noga była krótsza. Podłożyłem pod nią len w kratkę i obwiązałem drewno. Gdy wiązałem węzeł, Klemens zahaczył o płótno nitem z rękawicy.\n\nMiał dzisiaj robotę w Lecznicy, a potem przy Świątyni”."
   },
   {
    "id":"witness",
    "t":"260",
    "a":"past",
    "need":[
     "nurse"
    ],
    "group":"Pod oknami Lecznicy",
    "q":"Co widziała kobieta z bukietem, zanim Teo krzyknął?",
    "note":"Na mapie przed Lecznicą kobieta z kwiatami pochyla się nad chłopcem na stołku. W jej wspomnieniu zachowała się chwila wypadku.",
    "text":"Mężczyzna na drabinie upuszcza lampkę. Ze szkła na bruku wyskakuje iskra. Teo łapie ją w dłoń i krzyczy.\n\nZ Lecznicy wybiega lekarz w masce z dziobem. W tej samej chwili za rogiem znika mężczyzna z drabiną na ramieniu. Z jednej nogi drabiny zwisa pasek płótna w kratkę."
   },
   {
    "id":"proof",
    "t":"proof",
    "a":"deduce",
    "need":[
     "wick",
     "witness",
     "sister",
     "linen"
    ],
    "group":"Pod oknami Lecznicy",
    "q":"Kto zgubił nit z rękawicy na fotelu w Domu Echa?",
    "note":"Litera K pasuje do dwóch nazwisk. Kto trzymał drabinę z łatą w kratkę, a kto wybiegł z Lecznicy? Wspomnienie kobiety z kwiatami uzupełnia rysunek siostry Teo.",
    "text":"Rękawica z trzema nitami pojawia się pod dzwonkiem. Jeden nit zostaje na fotelu w Domu Echa, reszta rękawicy w Lecznicy. Właściciela zdradza łata na drabinie. To Klemens.\n\nLatarnik jest teraz przy Świątyni. Doktor Kos dotarł do fontanny na Wzgórzu Kolegium. Trzeba jeszcze ustalić, po co Klemensowi był ogień i co stało się z chłopcem.",
    "options":[
     [
      "Doktor Kos, widziany przez siostrę Teo przy chłopcu.",
      "Lekarz wybiegł z Lecznicy dopiero na krzyk, już po rozbiciu lampki."
     ],
     [
      "Pomocnik z pralni, który zabrał len w kratkę.",
      "Pomocnik owinął drewnianą nogę płótnem. Drabinę trzymał wtedy jej właściciel."
     ],
     [
      "Latarnik Klemens, właściciel drabiny z lnem w kratkę.",
      "Pomocnik naprawił drabinę Klemensa. Świadek widziała tę samą łatę, gdy sprawca uciekał spod lampionu."
     ]
    ],
    "correct":2,
    "sources":[
     "chair",
     "bed",
     "candle",
     "dressing",
     "tune"
    ]
   },
   {
    "id":"ladder",
    "t":"180",
    "a":"eye",
    "need":[
     "proof"
    ],
    "group":"Pod oknami Lecznicy",
    "q":"Skąd Klemens znał treść testamentu i komu chciał sprzedać ogień?",
    "note":"Przy ścianie Świątyni w Ogrodach Popiołu latarnik wspina się po drabinie. Obok ma zapasową lampę.",
    "text":"W torbie Klemensa są próbny wydruk nekrologu i zlecenie naprawy lampionu z dokładnym cytatem z testamentu. Pieczęć na zleceniu wskazuje Bramę Snów. Tam przechowuje się zapis tętna darczyńcy.\n\nKupiec z huty obiecał tysiąc koron za ogień, który ogrzeje piece bez opału. Odbiór w południe pod Świątynią. Zapasowa lampa Klemensa jest pusta."
   },
   {
    "id":"doctor",
    "t":"84",
    "a":"spirit",
    "need":[
     "proof"
    ],
    "group":"Pod oknami Lecznicy",
    "q":"Co doktor Kos wyczuł na nadgarstku Teo?",
    "note":"Na Wzgórzu Kolegium po prawej stronie fontanny stoi lekarz w masce z dziobem. W dłoni trzyma fiolkę.",
    "text":"„Pod palcami wyczułem dwa tętna. Szybsze, dziewięćdziesiąt uderzeń na minutę, znam od lat. To serce Teo. Ale czyje jest drugie? Sześćdziesiąt uderzeń. Równo jak w zegarze”.\n\nW fiolce doktora pulsuje w tym wolniejszym rytmie kropla potu chłopca. By ustalić, czy to rytm serca Erazma, trzeba porównać próbkę z zapisem Kolegium. Gdzie go szukać? O tym mówi pieczęć na zleceniu latarnika."
   },
   {
    "id":"gate",
    "t":"188",
    "a":"thread",
    "need":[
     "doctor",
     "ladder"
    ],
    "group":"Pod oknami Lecznicy",
    "q":"Czyje tętno przechowała kropla z fiolki doktora?",
    "note":"Znak ze zlecenia prowadzi do Bramy Snów na południowym wschodzie Ogrodów Popiołu. Łuk bramy wieńczy uskrzydlony klejnot.",
    "text":"Za każdym razem, gdy kropla pulsuje, na łuku bramy rozbłyska imię Erazma. Sześćdziesiąt razy na minutę. Coś wciąż łączy serce mistrza z iskrą w ręce Teo.\n\nOd bramy biegnie smuga światła. Znika w szczelinie między płytami bruku."
   },
   {
    "id":"tear",
    "t":"192",
    "a":"matter",
    "need":[
     "gate"
    ],
    "group":"Pod oknami Lecznicy",
    "q":"Co stanie się z Teo, jeśli szczelina się zamknie?",
    "note":"Na lewo od Bramy Snów, u stóp obelisku z kwiatami, pękło kilka kamiennych płyt. W szczelinie pulsuje światło.",
    "text":"Przez szczelinę płynie ciepło z serca Erazma. Żywi się nim iskra. Gdy strumień na moment słabnie, iskra zaczyna czerpać ciepło z dłoni Teo. Na palcach chłopca pojawia się szron.\n\nŚwiatło wraca. Szron przestaje narastać."
   },
   {
    "id":"rescue",
    "t":"rescue",
    "a":"deduce",
    "need":[
     "tear"
    ],
    "group":"Pod oknami Lecznicy",
    "q":"W jakiej kolejności ratować Teo i zwrócić moc Erazmowi?",
    "note":"Gdy światło w szczelinie przygasło, na dłoni Teo pojawił się szron. Skąd iskra czerpałaby ciepło, gdyby światło zgasło na dobre?",
    "text":"Najpierw trzeba wydobyć iskrę z dłoni Teo. Dopiero wtedy będzie można bezpiecznie zamknąć szczelinę.\n\nDo fiolki doktora przywiązano klucz i bilecik. „Zostawiłem w Aptece na Starym Rynku receptę dla Teo. Leży obok moździerza. Kos”.",
    "options":[
     [
      "Uwolnić iskrę z dłoni Teo, dopiero potem zamknąć szczelinę.",
      "Do chwili uwolnienia iskry chłopca chroni ciepło z serca Erazma."
     ],
     [
      "Natychmiast zamknąć szczelinę, żeby iskra nie urosła.",
      "Odcinając ciepło Erazma, zmusimy iskrę do czerpania go z Teo."
     ],
     [
      "Rozbić zapasową lampę latarnika.",
      "Druga lampa jest pusta. Ogień pozostaje w dłoni chłopca."
     ]
    ],
    "correct":0,
    "sources":[
     "doctor",
     "gate"
    ]
   },
   {
    "id":"recipe",
    "t":"09",
    "a":"eye",
    "need":[
     "rescue"
    ],
    "group":"Ciepło dłoni",
    "q":"Jak przenieść iskrę z dłoni Teo z powrotem do szkła?",
    "note":"Na karcie Apteki przy bliższym brzegu głównego stołu leży pojedyncza kartka. Tuż za nią stoi duży moździerz.",
    "text":"„Nalewka świtu, A01. Jedna kropla na otwartą dłoń. Iskra powróci do szkła, w którym płonęła”.\n\nW Ogrodach Popiołu są potrzebne składniki. Rosa ze skalnego źródła i księżycowe ziele spod Oranżerii wymagają sprawdzenia. Esencję echa można wydobyć z odłamka lampki przed Lecznicą. Do wszystkich trzech badań posłuży pryzmat ogrodników.",
    "card":7
   },
   {
    "id":"empty",
    "t":"183",
    "a":"eye",
    "need":[
     "recipe"
    ],
    "group":"Ciepło dłoni",
    "q":"Co zachowało się w szkle rozbitej lampki?",
    "note":"Na bruku przed Lecznicą, poniżej stołka Teo i na prawo od słupa z lampionem, leży stłuczona lampka. Wokół niej widać drobne odłamki.",
    "text":"W grubym odłamku szkła widać płomień. Za nim twarz Teo i wyciągniętą dłoń. Do esencji potrzebny jest sam obraz ognia. Pryzmat w Pracowni pozwoli go oddzielić."
   },
   {
    "id":"water",
    "t":"191",
    "a":"eye",
    "need":[
     "recipe"
    ],
    "group":"Ciepło dłoni",
    "q":"Gdzie przy źródle zbiera się rosa?",
    "note":"Na wschodnim krańcu Ogrodów Popiołu, powyżej Bramy Snów, woda wypływa spomiędzy skał.",
    "text":"Z mchu pod skalną półką spływają do fiolki krople rosy. Do nalewki nada się tylko rosa, w której nie pozostało żadne wspomnienie. Można to sprawdzić w świetle pryzmatu."
   },
   {
    "id":"herbs",
    "t":"154",
    "a":"eye",
    "need":[
     "recipe"
    ],
    "group":"Ciepło dłoni",
    "q":"Która roślina z Ogrodów chroni skórę przed ogniem?",
    "note":"Pod Oranżerią, obok dwóch kobiet zajętych sadzeniem, stoi skrzynka z wąskimi liśćmi. Z ziemi wystają dwie tabliczki. Obok stoi dzbanek.",
    "text":"„Księżycowe ziele. Sok ze świeżych liści chroni skórę przed oparzeniami”. Pod tabliczką połyskuje srebrzysty meszek na spodzie liścia. Pozostaje sprawdzić, czy wciąż zatrzymuje żar."
   },
   {
    "id":"crystal",
    "t":"156",
    "a":"eye",
    "need":[
     "recipe"
    ],
    "group":"Ciepło dłoni",
    "q":"Gdzie ogrodnicy trzymają pryzmat do badania próbek?",
    "note":"Na prawo od Oranżerii, tuż pod studnią, stoi wysoki kryształ na mosiężnej stopce. Obok klęczy ogrodnik przy różach.",
    "text":"Na lewej ściance pryzmatu kwitnie róża. Na prawej ten sam kwiat jest jeszcze w pąku. Przy takim świetle można oddzielić wspomnienie od obrazu dzisiejszego dnia. Mosiężna stopka pasuje do dolnego uchwytu stołu badawczego."
   },
   {
    "id":"essence",
    "t":"empty,crystal",
    "a":"workshop",
    "need":[
     "empty",
     "crystal"
    ],
    "group":"Ciepło dłoni",
    "q":"Jak oddzielić obraz ognia od wspomnienia Teo?",
    "note":"Na Stole badawczym w Pracowni górne pole jest na żeton Odłamka szkła, a dolne na Pryzmat światła.",
    "text":"Twarz Teo blednie. W głębi szkła zostaje sam płomień. Zsuwa się po krawędzi pryzmatu w postaci złotej kropli. Esencja echa trafia do Torby. Odłamek wciąż będzie potrzebny przy leczeniu."
   },
   {
    "id":"pureWater",
    "t":"water,crystal",
    "a":"workshop",
    "need":[
     "water",
     "crystal"
    ],
    "group":"Ciepło dłoni",
    "q":"Czy rosa jest wolna od wspomnień?",
    "note":"Na Stole badawczym w Pracowni u góry powinien leżeć żeton Czystej rosy, u dołu Pryzmat światła.",
    "text":"Przez kroplę przechodzi czyste światło. Ani śladu mchu czy skały. W takiej rosie znajdzie się miejsce na obraz płomienia z esencji echa."
   },
   {
    "id":"herbTest",
    "t":"herbs,crystal",
    "a":"workshop",
    "need":[
     "herbs",
     "crystal"
    ],
    "group":"Ciepło dłoni",
    "q":"Czy liść ochroni dłoń Teo przed żarem?",
    "note":"Na Stole badawczym w Pracowni u góry powinien leżeć żeton Księżycowego ziela, u dołu Pryzmat światła.",
    "text":"Srebrzysty meszek ciemnieje w miejscu, w którym skupia się światło. Druga strona liścia pozostaje chłodna. Sok wciąż chroni przed żarem."
   },
   {
    "id":"potion",
    "t":"antidote",
    "a":"brew",
    "need":[
     "essence",
     "pureWater",
     "herbTest"
    ],
    "group":"Ciepło dłoni",
    "q":"Jak uwarzyć Nalewkę świtu?",
    "note":"Przy Butli na górnym polu leży Czysta rosa, na dolnym Księżycowe ziele. Esencję echa dodaje się z Torby. Temperatura, kierunek mieszania i moc są na karcie A01.",
    "text":"Esencja rozpływa się w rosie i soku z liścia. Nad butlą widać płonący knot w szklanej lampce. Nalewka świtu jest gotowa. Chłopiec wciąż siedzi przed Lecznicą."
   },
   {
    "id":"saved",
    "t":"175",
    "a":"use",
    "need":[
     "potion"
    ],
    "group":"Ciepło dłoni",
    "q":"Czy nalewka uwolni Teo od iskry?",
    "note":"Na mapie przed Lecznicą Teo siedzi na stołku obok kobiety z kwiatami. W kadrze muszą się zmieścić chłopiec i leżący obok niego żeton Nalewki świtu.",
    "text":"Kropla spływa po oszronionych palcach. Iskra przeskakuje na odłamek szkła. Na nadgarstku Teo czuć już tylko jeden puls. Dziewięćdziesiąt uderzeń na minutę.\n\nTeraz można zwrócić mistrzowi jego moc. Erazm spisywał testament osobiście. Warto zapytać go, jak cofnąć dar."
   },
   {
    "id":"runes",
    "t":"167",
    "a":"eye",
    "need":[
     "saved"
    ],
    "group":"Ciepło dłoni",
    "q":"Jak cofnąć dar żyjącego maga?",
    "note":"Między Klasztorem a Kryptą, przy świecy, leży otwarta Księga darowizn. Na prawej stronie widać szale wagi.",
    "text":"„Dopóki żyje darczyńca, dar można cofnąć. Pieczęć zmierzchu pozna go po biciu serca i zamknie drogę, którą odeszła jego moc”.\n\nNa marginesie widać Znak zamknięcia. Pasujące do niego trzy runy opisuje karta R01."
   },
   {
    "id":"sealSketch",
    "t":"seal",
    "a":"draw",
    "need":[
     "runes"
    ],
    "group":"Ciepło dłoni",
    "q":"Jak przygotować miejsce na trzy runy?",
    "note":"Znak zamknięcia ma dwie pionowe kreski i dwie przekątne. Każda przekątna łączy górny koniec jednej kreski z dolnym końcem drugiej.",
    "text":"Na przecięciu linii przeskakuje iskra. Wokół znaku otwierają się trzy wgłębienia na runy Pieczęci zmierzchu."
   },
   {
    "id":"learned",
    "t":"R01",
    "a":"learnRune",
    "need":[
     "sealSketch"
    ],
    "group":"Ciepło dłoni",
    "q":"W jakiej kolejności ułożyć runy Pieczęci zmierzchu?",
    "note":"Na karcie R01 widać kolejność trzech run. W Księdze run czekają na nie trzy miejsca, od lewej do prawej.",
    "text":"Runy pulsują sześćdziesiąt razy na minutę. To rytm serca Erazma. Gotowa pieczęć zadziała tam, gdzie iskra wciąż czerpie ciepło mistrza. Zamknięcie szczeliny wymaga dwóch punktów many."
   },
   {
    "id":"sealed",
    "t":"192",
    "a":"thread",
    "need":[
     "learned"
    ],
    "group":"Ciepło dłoni",
    "q":"Czy Pieczęć zmierzchu przywróci Erazmowi moc?",
    "note":"Pieczęć zadziała na świetlistej szczelinie między płytami bruku u stóp obelisku, po lewej stronie Bramy Snów.",
    "text":"Kamienne płyty zsuwają się. Z odłamka znika płomień. W szybach kolejnych domów odbija się światło biegnące ku Wzgórzu Kolegium.\n\nPrzed Gabinetem, w dłoniach Erazma, znów tańczy ogień."
   }
  ],
  "beats":{
   "master":"„O siódmej usłyszałem Dzwon Mgły. Przy trzecim uderzeniu zgasł mi w ręce płomień. A potem znalazłem na drzwiach własny nekrolog. Chciałem go spalić. Nie zdołałem wykrzesać nawet iskry”.\n\nNa Wzgórzu Kolegium, przed Gabinetem, Erazm wciąż trzyma dłonie tak, jakby osłaniał płomień przed wiatrem. Na palcach coś mu się srebrzy.",
   "relay":"Erazm poznałby głos Dzwonu Mgły nawet we śnie. Dzwonnik z równą pewnością twierdzi, że dziś nie dzwonił. W Domu Echa ktoś zostawił pod igłą szklaną płytę.",
   "nurse":"Z okien Lecznicy widać lampion i stołek pod ścianą. Ktoś z sali musiał usłyszeć brzęk szkła. Pierwsza do drzwi dobiegła dyżurna. Woda z jej miski jeszcze wisi w powietrzu.",
   "recipe":"Lekarstwo ma wywabić iskrę z dłoni Teo, zanim chłopcu zamarzną palce. W Aptece na Starym Rynku czeka recepta doktora Kosa. Nad kartką unosi się kropla atramentu, która nie zdążyła spaść z pióra."
  }
 }
};

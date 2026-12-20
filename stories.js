globalThis.Stories={
 "01": {
  "title": "Przesyłka za pokwitowaniem",
  "desc": "Hilary, kupiec ze Starego Rynku, sprowadził dla szkoły nasiono złotolista. Z takiego drobiazgu w ciągu jednego dnia wyrasta olbrzymie drzewo. Towar rzadki, drogi i na ogół źle znoszący zwłokę w doręczeniu.",
  "questions": [
   "Wskażcie kuriera, któremu powierzono szkatułkę Hilarego.",
   "Z kim Leon zderzył się podczas biegu przez rynek?",
   "Kto podniósł zgubę i zaniósł ją do fontanny?",
   "Gdzie sroka zaniosła nasiono i gdzie zaczęło kiełkować?"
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
  "ending": "Tym razem Hilary osobiście podpisał pokwitowanie, a urzędnik Poczty sprawdził, czy nie pomylono żadnej rubryki.\n\nJedno nasiono dzieci zasadziły na szkolnym podwórzu. Drugie ofiarowały Lecznicy, trzecie Poczcie w uznaniu zasług gołębi. Te ostatnie przynajmniej będą miały gdzie odpoczywać.\n\nNazajutrz cała klasa jadła śniadanie w cieniu ogromnego drzewa.",
  "steps": [
   {
    "id": "merchant",
    "a": "eye",
    "t": "27",
    "need": [],
    "group": "Kwit bez przesyłki",
    "q": "Po czym rozpoznamy paczkę Hilarego?",
    "note": "Szukajcie przy szachownicy kupca w berecie i z grubym łańcuchem na szyi.",
    "text": "Kupiec ściska w dłoni list od ogrodnika. Na dole strony widać szkic szkatułki. Na mosiężnym narożniku wyryto pół słońca z trzema promieniami.\n\nOgrodnik narysował też to, co zapakował do środka. Na aksamicie spoczywa jedno nasiono złotolista w szklanej łusce.",
    "chapter": 0
   },
   {
    "id": "rook",
    "t": "211",
    "a": "eye",
    "q": "Czy o 11.47 przy szachownicy pojawił się kurier?",
    "note": "Zapytajcie człowieka siedzącego naprzeciwko Hilarego. To on może potwierdzić, czy kurier się pojawił.",
    "text": "„Od wpół do dwunastej siedzę tu z Hilarym. Nikt do nas nie podchodził. Kwit? Sam go odwiązałem gołębiowi od nogi”.\n\nW miejscu podpisu widać trzy kreski. W rogu kwitu ktoś odcisnął pieczęć z wyszczerbionym liściem. Takie samo godło widnieje na skrzynce przed Pocztą.",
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
    "q": "Czy kwit Hilarego rzeczywiście pochodzi z Poczty?",
    "note": "Między wieżą a budynkiem z napisem POCZTA stoi skrzynka na listy. Rozpoznanie zadziała zarówno na skrzynkę, jak i na budynek Poczty.",
    "text": "Liść na skrzynce ma takie samo wyszczerbienie jak ten na pieczęci. Kwit wystawiła tutejsza Poczta.\n\nKto podpisał go za Hilarego? W środku, po prawej stronie lady, siedzi pisarz z piórem. To on prowadzi księgę doręczeń.",
    "chapter": 0,
    "mapAlternatives": [
     "28"
    ]
   },
   {
    "id": "dispatch",
    "a": "eye",
    "t": "28",
    "need": [
     "mail"
    ],
    "group": "Kwit bez przesyłki",
    "q": "Skąd wzięły się trzy kreski w miejscu podpisu?",
    "note": "Na karcie Poczty za prawym końcem lady siedzi pisarz. W ręku trzyma długie pióro.",
    "text": "W księdze pojawiają się trzy kreski, choć stalówka nadal wisi nad papierem.\n\n„Wpisy robi zaklęcie. Ja tylko tłumaczę ludziom, co znaczą. Ostatnio spisałem zasady na odwrocie koperty. Leży na ladzie, obok dzwonka”.",
    "card": 6,
    "chapter": 0,
    "subject": "Pisarz z piórem"
   },
   {
    "id": "sack",
    "t": "28",
    "a": "eye",
    "q": "Który kurier odebrał szkatułkę od ogrodnika?",
    "note": "Na dole karty Poczty, między otwartym workiem a tragarzem, stoi wózek z paczkami. Z tego wózka kurierzy odbierali dziś przesyłki.",
    "text": "Nad wózkiem na chwilę ukazuje się poranny wpis z rejestru wydań. Numer przesyłki zgadza się z numerem na kwicie Hilarego.\n\nOdbiór szkatułki od ogrodnika pokwitował kurier Leon. Podpisał się pełnym imieniem.",
    "need": [
     "mail"
    ],
    "group": "Kwit bez przesyłki",
    "card": 2,
    "chapter": 0,
    "subject": "Wózek z paczkami"
   },
   {
    "id": "post",
    "a": "eye",
    "t": "28",
    "need": [
     "dispatch"
    ],
    "group": "Kwit bez przesyłki",
    "q": "Kiedy Poczta uznaje przesyłkę za doręczoną?",
    "note": "Na środku lady, tuż na lewo od dzwonka, leży duża koperta. Pisarz zapisał na odwrocie zasady doręczeń.",
    "text": "Na odwrocie koperty pisarz zanotował trzy zasady.\n\n„Gdy zawartość opuszcza szkatułkę, księga zapisuje godzinę. Nazwisko odbiorcy przepisuje z etykiety. W miejscu podpisu odbija ślad po tym, co w tej chwili dotyka brzegu szkatułki”.",
    "card": 9,
    "chapter": 0,
    "subject": "Koperta na ladzie"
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
    "q": "Co wiemy na pewno z kwitu wystawionego o 11.47?",
    "note": "Przypomnijcie sobie zapis na odwrocie koperty. Co uruchamia czar? Skąd księga bierze nazwisko?",
    "text": "O 11.47 nasiono znalazło się poza szkatułką. Nazwisko Hilarego księga przepisała z etykiety. Wciąż nie wiemy, kto zostawił trzy kreski.\n\nZa to wiemy, komu ogrodnik powierzył paczkę. Kurier Leon wbiegł do miasta przez bramę z dwiema chorągwiami.",
    "correct": 1,
    "options": [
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
      "Wieko można otwierać do woli. Czar działa dopiero, gdy zawartość opuszcza pudełko."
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
    "q": "Jaki znak pozostawia na bruku prawy but Leona?",
    "note": "Przy bramie z dwiema chorągwiami wypatrzcie biegnącego człowieka w czapce z piórem.",
    "text": "11:42. Z podkówki prawego obcasa została połowa. Co drugi odcisk buta kończy się krótkim łukiem.\n\nWystający z torby mosiężny narożnik ma znak połowy słońca. Zamiast pękniętej klamry torbę spina luźno zawiązany sznurek.",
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
    "q": "Gdzie Leon znalazł się chwilę później?",
    "note": "Łuki na bruku skręcają za trębaczem ku Drukarni. Szukajcie czapki z piórem między krosnem a wozem pełnym beczek.",
    "text": "Ten sam ślad obcasa. To Leon. Tym razem torba wisi otwarta, a kurier tuli do piersi papierowy pakunek.\n\nNa jego plecach widnieje biały, okrągły ślad kredy. Spójrzcie na dłonie kuglarza: ma na nich identyczne kręgi.",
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
    "q": "Dlaczego Leon i kuglarz na siebie wpadli?",
    "note": "Herolda poznacie po trąbce z chorągiewką i po śladach kuriera biegnących tuż obok.",
    "text": "Herold dmie w trąbkę. Leon odruchowo odwraca głowę, a kuglarz cofa się za piłką. Wpadają na siebie. Z pękniętej klamry torby zsuwa się sznurek.",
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
    "q": "Ile pakunków wypadło z torby?",
    "note": "Zajrzyjcie w przeszłość kuglarza, który stał obok herolda.",
    "text": "11:44. Z otwartej torby lecą dwa pakunki. Duży, zawinięty w papier, spada pod nogi chłopca bawiącego się obręczą. Mniejszy przelatuje za plecy publiczności. Kuglarz, zajęty ratowaniem własnego występu, traci go z oczu.",
    "chapter": 2
   },
   {
    "id": "hoop",
    "t": "213",
    "a": "past",
    "q": "Co Leon zebrał z bruku?",
    "note": "Wypatrzcie chłopca z obręczą niedaleko lalkarza.",
    "text": "Obręcz rozdziera papier. Na bruku rozsypuje się kreda. Leon zgarnia ją i zawija z powrotem.\n\nZa plecami chłopca rozlega się głuche „bum”.",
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
    "q": "Czy na bębnie zachował się ślad tego, co weń trafiło?",
    "note": "Sprawdźcie bęben przy lutni i otwartych nutach.",
    "text": "W skórze bębna jest świeże wgniecenie po metalowym narożniku. Półkole i trzy krótkie kreski. Nie wygląda to na szczególnie pomysłowy sposób gry na instrumencie.",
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
    "q": "Komu Leon miał dostarczyć kredę?",
    "note": "Przy studni i obelisku zamiata uczeń. Przyjrzyjcie się papierowi w jego miotle.",
    "text": "W witkach miotły zaplątał się strzęp opakowania. Ocalał adres: warsztat krawiecki za Drukarnią.",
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
    "q": "Który pakunek Leon zabrał w stronę Drukarni?",
    "note": "Zestawcie wspomnienie chłopca z obręczą z adresem wypisanym na strzępie papieru.",
    "text": "Leon pobiegł do krawca, święcie przekonany, że uratował przesyłkę. Uratował owszem, ale kredę. Gdy ruszył w dalszą drogę, szkatułki nie miał już w torbie.",
    "correct": 2,
    "options": [
     [
      "Szkatułkę ukrytą w papierowym pakunku.",
      "Chłopiec widział, że Leon zbierał kredę i pakował ją w papier."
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
    "q": "Czy wzór z okucia odpowiada wgnieceniu na bębnie?",
    "note": "Zeskanujcie Leona przy bramie oraz bęben. Porównajcie pół słońca i trzy promienie.",
    "text": "Wzory pasują co do kreski.\n\nWizja układa się w całość: szkatułka uderza w bęben, odbija się od skóry i ląduje za skrzypkiem. Ktoś próbuje zawołać Leona.",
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
    "q": "Czyja ręka sięgnęła po zgubę kuriera?",
    "note": "Za skrzypkiem stoi mężczyzna z koszem pieczywa i łatą na kaftanie. Wyciąga rękę za Leonem.",
    "text": "11:45. Jan podnosi szkatułkę. Wieczko się rusza, więc przytrzymuje je kciukiem. Woła za kurierem, lecz Leon jest już za rogiem.\n\nJan kieruje się ku strażnicy. Po drodze usiłuje zetrzeć wosk z pieczęci, który oblepił mu palce.",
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
    "q": "Przy czym Jan zatrzymał się ze szkatułką?",
    "note": "Znajdźcie łatany kaftan jeszcze raz, między rynkiem a rzeką. Tym razem Jan pochyla się nad koszem.",
    "text": "Jan pochyla się nad koszem i przekłada bułki po jednej. Na skórce każdej z nich błyszczą drobinki złotego pyłu. Ten sam pył osiadł na kamiennym brzegu fontanny.",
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
    "q": "Gdzie stała szkatułka, zanim wpadła do wody?",
    "note": "Obejrzyjcie dolną misę fontanny tuż przy koszu, tam gdzie połyskuje złoty pył.",
    "text": "Na wilgotnym kamieniu zostało suche, prostokątne miejsce. Od niego aż do wody ciągnie się rysa.\n\nPoszukajcie otwartego pudełka przy stopniach po drugiej stronie fontanny.",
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
    "q": "Co stało się z zamkiem szkatułki?",
    "note": "Po prawej stronie fontanny leży pudełko z wgnieceniem przy zamku.",
    "text": "11:47. Zamek pękł przy uderzeniu w bęben. Gdy Jan postawił szkatułkę na brzegu fontanny i cofnął kciuk, wieczko odskoczyło. Na aksamit spadły krople wody.\n\nTeraz szkatułka jest pusta. Na brzegu zostały trzy świeże rysy, a na wyściółce błyszczy złoty pył.",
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
    "q": "Czy na mokrym aksamicie pozostał suchy ślad nasiona?",
    "note": "Skierujcie Magiczną analizę na pył, który utkwił we włóknach wyściółki.",
    "text": "Złoty pył pociemniał poza jednym owalem. Kształt i wielkość są takie same jak u nasiona w szklanej łusce z rysunku ogrodnika.\n\nW szwie tkwi też kawałek łuski. Zachowajcie go w Torbie, może się jeszcze przydać.",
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
    "q": "Czego możemy być pewni na podstawie śladu?",
    "note": "Zastanówcie się, co zasłaniało aksamit, kiedy woda opryskała wnętrze szkatułki.",
    "text": "Nasiono dotarło z Janem aż do fontanny. Zniknęło dopiero wtedy, kiedy wieko było otwarte. Wróćmy do 11.47.",
    "correct": 0,
    "options": [
     [
      "Nasiono dotarło z Janem do fontanny.",
      "Dokładnie. Leżąc na aksamicie, nasiono osłaniało pył przed wodą."
     ],
     [
      "Nasiono zgubiono jeszcze podczas zderzenia.",
      "Gdyby go tam nie było, woda zmoczyłaby całe wnętrze, również złoty owal."
     ],
     [
      "To Jan zabrał nasiono ze szkatułki.",
      "Aksamit pamięta kształt nasiona, nie rękę tego, kto je zabrał."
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
    "q": "Jak odtworzyć drogę szkatułki od bramy do fontanny?",
    "note": "W Kronice znajdziecie godziny wszystkich czterech zdarzeń. Kwit Poczty pojawił się o 11.47.",
    "text": "W chwili, gdy księga kreśli podpis, Jan odciąga kosz od wody. Wyraźnie widać obie jego dłonie zaciśnięte na uchwycie. A jednak coś dotyka brzegu szkatułki. To nie Jan.",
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
    "q": "Co Jan widział w chwili otwarcia szkatułki?",
    "note": "Odczytajcie myśli Jana, tego samego, który pochyla się nad koszem przy fontannie.",
    "text": "Na brzegu szkatułki ląduje sroka. Pudełko przechyla się pod jej ciężarem, a nasiono wpada między bułki.\n\nJan wyławia z fontanny pustą szkatułkę. Kiedy się odwraca, sroka siedzi już na latarni nad rzeką. Z daleka nie da się rozpoznać, co trzyma w dziobie.",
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
    "q": "Czy ślady ptasiej łapy pasują do podpisu?",
    "note": "Zbadajcie latarnię nad rzeką przy ławce otoczonej różami.",
    "text": "Na daszku odcisnęły się trzy przednie palce sroki. Trzy kreski jak wachlarz, najkrótsza po lewej. Zupełnie jak w rubryce podpisu Hilarego.",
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
    "q": "Czyj ślad Poczta wzięła za podpis Hilarego?",
    "note": "Przypomnijcie sobie moment, gdy nasiono opuściło szkatułkę. Co trzymało się wtedy jej brzegu?",
    "text": "Sroka przytrzymywała się szkatułki trzema palcami w chwili, gdy nasiono wypadło do kosza. Zaklęcie odcisnęło ślad łapy na kwicie. Poczta, w pełnej zgodzie z regulaminem, doręczyła zatem przesyłkę sroce.",
    "correct": 1,
    "options": [
     [
      "Odcisk ptasiego dzioba.",
      "Sroka sięgnęła dziobem dopiero do kosza, kiedy nasiono opuściło szkatułkę."
     ],
     [
      "Ślad trzech palców sroki.",
      "Porównajcie ślady: trzy kreski rozchodzą się identycznie."
     ],
     [
      "Odcisk dłoni Jana.",
      "W tej chwili Jan miał obie ręce zajęte trzymaniem kosza."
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
    "q": "Który znak pozwoli wytropić złotolist?",
    "note": "W grymuarze odszukajcie Odwrócone Słońce: romb, z którego dolnego wierzchołka biegnie krótka kreska w dół.",
    "text": "Na końcu kreski rodzi się złota iskierka. Od tej pory Wyczuwanie magii pozwoli zobaczyć blask złotolista nawet przez jego szklaną łuskę.",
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
    "q": "Czy sroka zabrała nasiono z kosza?",
    "note": "Przy fontannie, na daszku latarni, znajdziecie srokę.",
    "text": "Spomiędzy krawędzi dzioba przebija złoty blask. Szkło jest wyszczerbione, ale to na pewno nasiono Hilarego. Ptak właśnie zrywa się do lotu ku gospodzie.",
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
    "q": "W którą stronę poleciała sroka?",
    "note": "Szukajcie jej w powietrzu między gospodą a szklarnią po zachodniej stronie rynku.",
    "text": "Złota smuga zakręca na północ. Prowadzi nad Apteką, aż do dachu Archiwum.",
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
    "q": "Gdzie sroka zaniosła swoją zdobycz?",
    "note": "Prześledźcie lot ptaka nad lewym skrajem dachu Archiwum.",
    "text": "Sroka kieruje się ku wieży zegarowej. Złoty blask ginie w gnieździe z gałęzi, wysoko nad tarczą zegara.",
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
    "q": "Dlaczego nie można po prostu zabrać złotolista?",
    "note": "Przyjrzyjcie się gniazdu tuż poniżej chorągiewki wieży zegarowej.",
    "text": "Nasiono zdążyło wykiełkować! Korzenie pędu ciasno oplatają trzy jajka. Wyrywanie rośliny skończyłoby się tłuczonymi skorupkami. Nasiono odzyskane takim sposobem nie byłoby powodem do dumy.",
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
    "q": "Co pobudziło nasiono do wzrostu?",
    "note": "Zbadajcie korzenie przy skorupkach. Ogrodnik nie bez powodu zalecał trzymanie złotolista w chłodzie.",
    "text": "Nasiono ogrzało się od wysiadywanych jaj i wykiełkowało. Przy każdym jajku na korzeniu utworzyło się niewielkie zgrubienie.\n\nAptekarze potrafią cofnąć wzrost roślin. Gildia ma już przepustkę do Apteki, warto z niej skorzystać.",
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
    "q": "Czy da się uwolnić jajka bez rozbijania skorupek?",
    "note": "W Aptece zwróćcie się do kobiety przy stole z moździerzem, rozmawiającej z zakapturzonym klientem.",
    "text": "„Miałam już takie gniazdo, tyle że obrósł je bluszcz. Jedna kropla Nalewki świtu, roślina znowu była nasionkiem. Pisklęta? Zdrowe, głośne, niewdzięczne”.",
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
    "q": "Jak sprawić, żeby nalewka zadziałała tylko na złotolist?",
    "note": "Na przednim brzegu stołu, po prawej od rozsypanego ziela, leży recepta A01.",
    "text": "Notatka aptekarki: „Szkło pamięta kształt nasiona sprzed kiełkowania. Pryzmat pozwoli ci wydobyć ten obraz nawet z odłamka szkła. Otrzymasz esencję echa; dzięki niej nalewka rozpozna właściwą roślinę”.\n\nDo przepisu potrzebne są jeszcze czysta rosa i świeży liść księżycowego ziela.",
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
    "q": "Który kryształ nada się do stołu badawczego?",
    "note": "Wypatrzcie schodki i kryształ w mosiężnej oprawie między Apteką a Archiwum.",
    "text": "Z oprawy da się wysunąć pryzmat światła. Jego podstawa pasuje jak ulał do dolnego uchwytu stołu badawczego.",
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
    "q": "Gdzie znajdziemy porcję rosy?",
    "note": "Spójrzcie na bluszcz pod daszkiem rynkowej studni.",
    "text": "Z liści bluszczu rosa kapie do szklanej rurki. Wystarczy na jedną porcję nalewki. O ile, oczywiście, jest czysta.",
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
    "q": "Która roślina to księżycowe ziele?",
    "note": "Po prawej stronie szklarni, obok trzech buteleczek, stoi donica z kwiatami w kształcie gwiazd.",
    "text": "Księżycowe ziele, we własnej doniczce. Zerwijcie jeden świeży liść. Więcej recepta nie wymaga.",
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
    "q": "Co szkło zapamiętało ze starego nasiona?",
    "note": "Umieśćcie odłamek łuski w górnym uchwycie stołu, a pryzmat światła w dolnym.",
    "text": "W świetle pryzmatu ukazuje się nasiono sprzed kiełkowania. Obraz maleje, aż przybiera postać kropli i spływa do fiolki. Esencja echa gotowa.",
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
    "q": "Czy w rosie nie ma domieszki soku z bluszczu?",
    "note": "Połóżcie próbkę rosy nad pryzmatem i obserwujcie barwę przechodzącego światła.",
    "text": "Promień przechodzi przez kroplę i nie zmienia koloru. Rosa jest czysta, można jej użyć.",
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
    "q": "Czy liść zachował świeżość?",
    "note": "Zbadajcie liść nad pryzmatem. Świeże ziele daje srebrną smugę.",
    "text": "Sok błyszczy srebrzyście. Ziele nadaje się do nalewki. Pamiętajcie tylko, żeby przy warzeniu go nie przegrzać.",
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
    "q": "Jak przyrządzić Nalewkę świtu według recepty A01?",
    "note": "Sprawdźcie na karcie A01 temperaturę, moc i kierunek mieszania. Użyjcie rosy, liścia i esencji echa z Torby.",
    "text": "Po wymieszaniu składników nad naparem pojawia się obraz nasiona. Właśnie o to chodziło. Nalewka świtu jest gotowa.",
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
    "q": "Czy kropla nalewki odczepi korzenie od jajek?",
    "note": "Wróćcie do gniazda na wieży, użyjcie mikstury u nasady pędu, tam gdzie zbiegają się korzenie.",
    "text": "Korzenie rozluźniają splot i odwijają się ze skorupek. Wszystkie trzy jajka są całe.\n\nDo szkatułki wpada złote nasiono. Po chwili rozlegają się jeszcze dwa cichutkie stuknięcia. Zaraz, dwa?",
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
    "q": "Czy tym razem Hilary pokwituje odbiór przesyłki?",
    "note": "Wróćcie do kupca w berecie przy szachownicy na Starym Rynku.",
    "text": "Hilary unosi wieczko. „Zamawiałem jedno”, mówi po dłuższej chwili. Na aksamicie leżą trzy nasiona.\n\nPrzy każdym z trzech jajek ze zgrubienia korzenia zdążył wyrosnąć osobny pęd. Nalewka cofnęła wszystkie trzy do postaci nasion.",
    "chapter": 9
   }
  ],
  "chapters": [
   [
    "Kwit bez przesyłki",
    "",
    "Hilary czekał na kuriera przy szachownicy na Starym Rynku. Zamiast kuriera przyleciał gołąb. Do nóżki miał przywiązany kwit, według którego kupiec odebrał przesyłkę o 11.47. Hilary przysięga, że niczego nie dostał.\n\nW zatrzymanym czasie można rozmawiać z echem świadka. Rozpoznanie przywoła echo Hilarego. Jeśli później zechcecie o coś dopytać, znajdziecie go w Notatniku.",
    "merchant rook mail dispatch sack post paper",
    ""
   ],
   [
    "Pięć minut na rynku",
    "",
    "Leon odebrał paczkę od ogrodnika. Od bramy do rynku prowadzi jedna droga, ale w strumieniu czasu widać na niej dziesiątki przechodniów. Jak rozpoznać ślady kuriera wśród tylu odcisków butów?",
    "heel late",
    ""
   ],
   [
    "Przerwany występ",
    "",
    "Na plecach Leona zostały białe ślady dłoni. Kurier nie widział, kto go potrącił. Za to herold z trąbką stał tuż przy drodze i miał przed sobą cały rynek.",
    "herald collision hoop drum broom choice pair",
    "Gildia odblokowała Wizję przeszłości. Użyjcie jej, żeby zobaczyć wydarzenie z perspektywy świadka."
   ],
   [
    "Zguba na bruku",
    "",
    "Ktoś za plecami skrzypka woła za kurierem. Leon nie słyszy go wśród muzyki. Biegnie dalej, a człowiek, który go wołał, schyla się po coś na bruku.",
    "coat walk splash box",
    ""
   ],
   [
    "Pusta szkatułka",
    "",
    "Złoty pył na bułkach pochodzi z wyściółki szkatułki. Po co ogrodnik posypał nim aksamit? Może wspomniał o tym w liście do Hilarego.",
    "empty velvet clock",
    "Macie dostęp do Magicznej analizy. Pozwoli odczytać ślady, których bez czaru nie sposób dostrzec."
   ],
   [
    "Trzy kreski",
    "",
    "Gdy na kwicie pojawił się podpis, Jan trzymał kosz obiema rękami. Kto jeszcze był wtedy przy fontannie? W pamięci Jana zachowała się chwila, w której otworzyła się szkatułka.",
    "thought diary footprint sunSketch",
    "Gildia odblokowała Czytanie myśli. Wybierzcie świadka, by zajrzeć w jego ostatnie wspomnienie."
   ],
   [
    "Lot nad rynkiem",
    "",
    "Jan widział srokę na latarni nad rzeką. Z daleka nie rozpoznał, co trzymała w dziobie. Jeśli porwała nasiono, jego magię da się wyczuć nawet wysoko nad dachami.",
    "lamp inn roof",
    ""
   ],
   [
    "Gniazdo na wieży",
    "",
    "Z dołu dostrzec można trzy jajka i nic więcej. Złota poświata biegnie jednak spomiędzy gałązek. Sprawdźcie, co sroka schowała w gnieździe.",
    "nest warm herbalist recipe",
    "Macie już Badanie zaklęć. Można nim odnaleźć źródło magicznej mocy."
   ],
   [
    "Pamięć szkła",
    "",
    "Odłamek szklanej łuski macie w Torbie. Trzeba jeszcze zdobyć pryzmat, rosę i księżycowe ziele. Pryzmat posłuży nie tylko do odzyskania obrazu nasiona, lecz także do sprawdzenia pozostałych składników.",
    "crystal water herbs essence pureWater herbTest potion seed",
    "Pracownia jest otwarta. Próbki badajcie na stole badawczym, a mikstury sporządzajcie w butli."
   ],
   [
    "Do rąk własnych",
    "",
    "Hilary nadal czeka przy szachownicy obok szklarni. Tym razem macie mu co dostarczyć. Wróćcie do kupca, póki dzieci zdążą posadzić drzewo przed zmierzchem.",
    "delivery",
    ""
   ]
  ]
 },
 "02": {
  "title": "Cena świeżości",
  "desc": "Dziś rano przed Domem Miar umarł starzec. Portowa rachmistrzyni Marta poznała w nim brata, Iwa. Tyle że jeszcze wczoraj obchodzili jego trzydzieste urodziny.",
  "questions": [
   "Kto przyłożył pieczęć, wskutek czego pękły cztery plomby?",
   "Gdzie znajdują się cztery lilie przeznaczone do przejęcia czasu?",
   "Którego przedmiotu użyto, by skierować lata z plomb na inną osobę?",
   "Kto świadomie zatwierdził ustawienie, mimo ostrzeżenia o 72 latach?"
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
  "ending": "Sąd nie miał wątpliwości, że Wiktor prowadził licytację w chwili śmierci Iwa. Po obejrzeniu obrazu z fontanny sędziowie wysłuchali lustrzarki. Zobaczyli to, co zwierciadło pokazało im z wcześniejszej wizyty Wiktora.\n\n„Siedemdziesiąt dwa lata”, usłyszeli na nagraniu. A potem zobaczyli drugi obrót klucza.\n\nZa zabójstwo Iwa i kradzież skazano Wiktora. Z jego majątku miasto odzyskało pieniądze za osiemnaście niedostarczonych transportów.\n\nMarta po rozprawie złożyła z odłamków gliny małą mysz. Brakowało ucha, jak zawsze. Ogonek, dorysowany kiedyś przez Iwa, znalazła na dnie woreczka z dowodami.",
  "steps": [
   {
    "id": "victim",
    "a": "eye",
    "t": "98",
    "need": [],
    "group": "Cztery plomby",
    "q": "Dlaczego Iwo przyszedł dziś do Domu Miar?",
    "note": "Między studnią a dużą wagą na Nabrzeżu stoi mężczyzna w berecie z otwartą księgą.",
    "text": "08:19. Z Domu Miar wychodzi starzec z księgą. Chce wyciągnąć rękę do Marty, ale przewraca się na bruk.\n\nZ księgi wypada klucz do sali wag oraz pismo Rady. Iwo miał zweryfikować wymianę miejskich zapasów ryb. Od osiemnastu lat nikt spoza Komory celnej nie przeprowadzał tej kontroli."
   },
   {
    "id": "accounts",
    "t": "116",
    "a": "past",
    "q": "Co Marta rozpoznała na skrzyniach?",
    "note": "Sprawdźcie wspomnienie kobiety z liczydłem, stojącej przy księdze Iwa.",
    "text": "W pamięci Marty wraca wczorajsza rozmowa z bratem.\n\n„Pamiętasz, Iwo, jak ojciec zamykał skrzynie ze śledziami? Ja rysowałam w glinie myszy z jednym uchem, ty dodawałeś ogonki. Wczoraj widziałam nasze myszy. Na wszystkich czterech skrzyniach! A według księgi to nowa dostawa”.",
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
    "q": "O ile starszy był Iwo po wyjściu z sali wag?",
    "note": "Zbadajcie dwa odciski kciuka na okładce księgi, złożone przed kontrolą i po niej.",
    "text": "Oba odciski noszą tę samą bliznę. Czar pozwala odczytać wiek: pierwszy złożył trzydziestolatek, drugi człowiek liczący sto dwa lata.\n\nTuż obok drugiego odcisku został okruch gliny ze srebrną nicią. Na glinie znak sadzawki w Ogrodach Popiołu."
   },
   {
    "id": "scale",
    "a": "eye",
    "t": "97",
    "need": [
     "victim"
    ],
    "group": "Cztery plomby",
    "q": "Do czego służy waga z plombami?",
    "note": "W sali wag Domu Miar przyjrzyjcie się wadze z dwiema szalkami i trzema odważnikami.",
    "text": "W podstawie tkwią odłamki czterech glinianych plomb ze znakiem lilii. Nad nimi instrukcja: „Plomba zatrzymuje czas w skrzyni. Ryba pozostaje świeża, a wszystkie lata zmagazynowane w glinie”.\n\nPodczas kontroli inspektor przenosi plomby na wagę. Gdy pieczętuje protokół, glina pęka, a waga pokazuje zgromadzone lata. Czas musi przejąć żywa istota. Nawet magia nie rozdaje świeżości za darmo.",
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
    "q": "Kto lub co powinno przejąć lata przechowywania ryb?",
    "note": "Na biurku za wagą sprawdźcie większą z dwóch ksiąg, tę z zakładką.",
    "text": "Miasto co roku kupuje cztery nowe skrzynie śledzi po sześćdziesiąt funtów. Czas z każdej plomby trafia wtedy do oddzielnej lilii w sadzawce.\n\nW księdze czytamy, że zapasy wymieniono wczoraj. Na dzisiejszym protokole widnieje pieczęć Iwa. Między kartkami znajdziecie przepustkę do Komory celnej.",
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
    "q": "Czy lilie przejęły czas z czterech plomb?",
    "note": "Za mostem w Ogrodach Popiołu znajdźcie sadzawkę z czterema kwitnącymi liliami.",
    "text": "W każdej łodydze widać srebrną nić, taką samą jak w kawałku gliny. Wszystkie cztery biegną pod wodą do owalnego zwierciadła na brzegu.\n\nŻadna z lilii nie postarzała się dzisiaj choćby o dzień."
   },
   {
    "id": "harvest",
    "t": "harvest",
    "a": "deduce",
    "group": "Cztery plomby",
    "q": "Ile lat zbierała każda plomba, skoro skrzynie zamknięto razem?",
    "note": "Iwo zyskał aż 72 lata, lilie nie dostały ani dnia. Podzielcie czas między cztery plomby.",
    "text": "Osiemnaście lat na plombę. Gdy je zakładano, Iwo miał dwanaście lat. Myszy w glinie pochodzą z dzieciństwa rodzeństwa.\n\nPozostaje dowiedzieć się, dlaczego lata nie trafiły do lilii. Poszukajcie miejskiej lustrzarki na brzegu sadzawki.",
    "need": [
     "debt",
     "pond"
    ],
    "options": [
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
      "Wówczas już sama pierwsza plomba przydałaby Iwowi 72 lata, a były przecież cztery."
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
    "q": "Jak wybiera się odbiorcę czasu z plomb?",
    "note": "Na południowy zachód od sadzawki, między kwiatowym wózkiem a zwierciadłem, pracuje kobieta z lusterkiem.",
    "text": "Z instrukcji lustrzarki dla ucznia: „Przy zapasach miejskich ustaw strzałkę na «Lilie». Jeżeli kupiec ręczy za świeżość osobiście, wybierz «Podpisujący». Czas przejmie wówczas ten, kto opieczętuje protokół”.\n\n„Zwierciadło zapamiętuje wybór. Przestawić je można jedynie kluczem z szafki z kotwicą za Komorą celną”. Na odwrocie instrukcji widnieje znak ostatniego odbicia."
   },
   {
    "id": "sunSketch",
    "a": "draw",
    "t": "sun",
    "need": [
     "diary"
    ],
    "group": "Cztery plomby",
    "q": "Jak przywołać ostatni obraz zapamiętany przez lustro?",
    "note": "Przerysujcie znak Odwróconego Słońca z listu lustrzarki: romb z krótką kreską wychodzącą w dół.",
    "text": "Lusterko odpowiada błyskiem skierowanym ku owalnemu zwierciadłu z kotwicą. W tafli na moment ukazuje się czyjaś dłoń."
   },
   {
    "id": "secret",
    "a": "spark",
    "t": "149",
    "need": [
     "sunSketch"
    ],
    "group": "Cztery plomby",
    "q": "Jak ustawiono zwierciadło, gdy Iwo przyłożył pieczęć?",
    "note": "Zbadajcie zwierciadło z kotwicą na południe od sadzawki, po lewej stronie zegara słonecznego.",
    "text": "08:18. Nad sadzawką nie ma nikogo. W tafli widać salę wag: Iwo przykłada pieczęć, cztery plomby pękają. Na wadze każda z nich wskazuje osiemnaście lat.\n\nNa oprawie lustra strzałka stoi przy słowie „Podpisujący”.",
    "after": "Wyczuwanie magii nie jest już dostępne w Księdze czarów."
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
    "q": "Dlaczego kontrola postarzyła Iwa o 72 lata?",
    "note": "Połączcie ustawienie zwierciadła z wynikiem pomiaru dla każdej z czterech plomb.",
    "text": "Ktoś przed kontrolą wybrał „Podpisującego” zamiast lilii. Iwo niczego nie podejrzewał. Przyłożył pieczęć i w jednej chwili przejął cztery razy po osiemnaście lat. Sprawca nie musiał nawet być na miejscu.",
    "correct": 2,
    "options": [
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
    "q": "Kto odebrał pieniądze za wczorajszą dostawę?",
    "note": "W Komorze celnej kasjera znajdziecie za biurkiem z trzema sakiewkami.",
    "text": "Na rachunku stempel z wagą. Wypłacono całą kwotę pełnomocnikowi dostawcy, ale na kopii dla kasy nie zachowało się jego nazwisko.\n\nTragarze mieli przybić do skrzyń tabliczki z numerem przewozu. Tabliczek szukajcie przy wejściu.",
    "card": 3
   },
   {
    "id": "cord",
    "t": "113",
    "a": "eye",
    "q": "Czyj transport wpisano na tabliczkach?",
    "note": "Obejrzyjcie skrzynie ze sznurem przy wejściu do Komory, poniżej marynarza zwijającego linę.",
    "text": "Pod sznurem cztery tabliczki. Na każdej wczorajsza data i napis „Śledzie. Bor, przewóz nr 19”. Nadal są spięte drutem, tak jak je przygotowano. Do skrzyń nie przybito żadnej.",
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
    "q": "Jaki ładunek zgłoszono pod numerem przewozu 19?",
    "note": "Sprawdźcie otwartą księgę z dwiema zakładkami po lewej stronie Komory, naprzeciw kasjera.",
    "text": "Przewoźnik Bor miał przewieźć jednym rejsem cztery skrzynie śledzi po 60 funtów każda. Wynajęta łódź z jednym wiosłem. Przy śluzie dyżurował marynarz o kuli.\n\nNumer rejsu jest niepowtarzalny. Pod tym samym numerem kwituje się odbiór zapłaty w rejestrze na placu przed Komorą.",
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
    "q": "Co Bor naprawdę przewoził wczoraj łodzią?",
    "note": "Odczytajcie myśli człowieka w pelerynie między żurawiem a okutym kufrem za Magazynem.",
    "text": "„Zabrałem do Róży worek brudnego prania, własną koszulę wrzuciłem na wierzch. I jak głupi zostawiłem kwit w kieszeni. Byle go jeszcze nie wyprała”."
   },
   {
    "id": "wash",
    "a": "eye",
    "t": "243",
    "need": [
     "pilot"
    ],
    "group": "Ładunek pod płótnem",
    "q": "Jaki numer ma kwit znaleziony przez Różę?",
    "note": "Róża pracuje na prawo od śluzy, przy balii i sznurach z bielizną.",
    "text": "Kwit ocalał. Praczka odłożyła go na półkę. Worek prania dostarczono wczoraj rejsem numer 19, tym samym, którym rzekomo przybyły śledzie.\n\nOba kwity noszą stempel z wagą. Na lewej szalce odciśniętej w wosku brakuje kawałka."
   },
   {
    "id": "stamp",
    "t": "114",
    "a": "matter",
    "q": "Kto posługuje się uszkodzonym stemplem?",
    "note": "Przed Komorą celną szukajcie celnika z małą wagą przy garncarzu pokazującym dzban.",
    "text": "To stempel starszego celnika Wiktora. W jego wyszczerbieniu zostały włókna z obu dokumentów. Wiktor sam poświadczył i dostawę ryb, i przewóz prania. Sprawdźcie, czy Bor w ogóle mógł zabrać oba ładunki.",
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
    "q": "Czy Bor mógł wykonać drugi rejs tego samego dnia?",
    "note": "Sprawdźcie wspomnienie marynarza o kuli przy wrotach śluzy, niedaleko praczki.",
    "text": "Marynarz otwiera śluzę. Na rufie łodzi Bora leży worek, a na dziobie coś nakrytego płótnem.\n\nZaraz po przepłynięciu łodzi cieśle zdejmują korbę. Śluza jest jedyną drogą wodną do portu i do końca dnia pozostaje nieczynna. Bor przepłynął raz."
   },
   {
    "id": "draught",
    "t": "106",
    "a": "matter",
    "group": "Ładunek pod płótnem",
    "q": "Czy łódź Bora wiozła ciężar co najmniej dwustu funtów?",
    "note": "Znajdźcie łódź z jednym wiosłem między dwoma pomostami, na lewo od szerokiego mostu.",
    "text": "Kreska na burcie odpowiada zanurzeniu łodzi z wioślarzem i dwustu funtami ładunku.\n\nCzar ujawnia linię mułu z wczorajszego przejścia przez śluzę. Woda nie sięgała nawet do tej kreski.",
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
    "q": "Czy Bor mógł przywieźć cztery pełne skrzynie ryb?",
    "note": "Cztery skrzynie po 60 funtów. Jeden rejs i linia wody poniżej oznaczenia 200 funtów. Zestawcie te dane.",
    "text": "Ryby ważyłyby 240 funtów, bez prania. Bor wiózł mniej niż 200 i przypłynął tylko raz.\n\nKtoś wpisał do rachunku numer prawdziwego przewozu prania, by pobrać pieniądze za nieistniejący transport śledzi.",
    "correct": 1,
    "options": [
     [
      "Pod płótnem na dziobie były cztery pełne skrzynie.",
      "240 funtów zanurzyłoby łódź poniżej poziomu oznaczającego 200 funtów. Wczorajszy ślad wody jest niżej."
     ],
     [
      "Wczoraj nie przywieziono czterech skrzyń śledzi.",
      "Ciężar rzeczywistego ładunku jest za mały, a kolejnego rejsu nie było."
     ],
     [
      "Bor przywiózł po dwie skrzynie w każdym z dwóch rejsów.",
      "Po przejściu Bora śluzę zamknięto na resztę dnia. Drugi rejs był niemożliwy."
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
    "q": "Kto próbował ustalić nazwisko odbiorcy pieniędzy?",
    "note": "Pulpit z kotwicą stoi przed Komorą między garncarzem a biurkiem z gęsim piórem.",
    "text": "Marta napisała w skardze: „Chciałam odczytać nazwisko odbiorcy zapłaty za śledzie. Atrament rozmył olej, ale pióro zostawiło na papierze rowki, da się je wyczuć pod palcem”.\n\nDo skargi dołączono przepustkę do Archiwum. Podczas powodzi archiwistka Anna odzyskiwała tam teksty z całkiem zalanych ksiąg."
   },
   {
    "id": "archive",
    "a": "eye",
    "t": "17",
    "need": [
     "stand"
    ],
    "group": "Podpis pod plamą",
    "q": "Jak odzyskać litery z zalanych dokumentów?",
    "note": "Znajdźcie Annę w Archiwum. Niesie zwoje między drabiną a beczułką z mapami.",
    "text": "Anna: „Udało mi się zrobić atrament, który wnika wyłącznie w bruzdy po piórze. Raptem wszystkie stare wpisy znów były czytelne. Przepis ma kartograf, niech poszuka pod planem rzeki”.",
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
    "q": "Co jest potrzebne do Atramentu prawdy?",
    "note": "Na stole kartografa, przy klepsydrze, sprawdźcie mapę ze zwiniętym prawym brzegiem.",
    "text": "Z przepisu Anny: „Czysta rosa spod daszku studni w ogrodzie na Wzgórzu Kolegium. Do obudzenia właściwości atramentu potrzebny jest również pryzmat stojący przed Laboratorium”.\n\nPrzepis znajdziecie na karcie A02.",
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
    "q": "Gdzie czeka rosa do atramentu?",
    "note": "Na Wzgórzu Kolegium, przy zachodnim moście, jest studnia z daszkiem. Poznacie ją po dwóch dzbanach.",
    "text": "Spod daszku krople ściekają z liści do glinianego dzbana. Jest ich akurat tyle, ile Anna zaleciła na porcję atramentu."
   },
   {
    "id": "crystal",
    "a": "eye",
    "t": "76",
    "need": [
     "bonusRecipe"
    ],
    "group": "Podpis pod plamą",
    "q": "Który pryzmat należy do Anny?",
    "note": "Przed Laboratorium, na prawo od Łuku Gwiazd, stoi szklany słup na niskim postumencie.",
    "text": "U dołu słupa tkwi niewielki pryzmat. Na szkle wyryte są imię Anny i strzałka. Kiedy skieruje się ją ku słońcu, pryzmat rzuca na stół fioletowe światło."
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
    "q": "Jak uwarzyć atrament według karty A02?",
    "note": "Recepta Anny podaje moment podgrzania rosy oraz kierunek mieszania. Skorzystajcie z niej.",
    "text": "Pod fioletowym światłem rosa ciemnieje. Próbna kropla wypełnia bruzdy po piórze, ukazują się litery.\n\nTakie same ślady wyczuliście pod olejem w rejestrze przed Komorą celną. Czas sprawdzić, kto się tam podpisał."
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
    "q": "Kto naprawdę kwitował odbiór zapłaty?",
    "note": "Użyjcie Atramentu prawdy na rejestrze z piórem, na biurku z kotwicą po prawej stronie pulpitu skarg.",
    "text": "Spod oleju wychodzi podpis Wiktora. Starszy celnik potwierdził dostawę, po czym osobiście odebrał za nią pieniądze jako pełnomocnik.\n\nTen sam podpis pojawia się w siedemnastu poprzednich rocznikach. Za każdym razem wpisano numer cudzego rejsu. Wiktor mógł podpisać wymianę zapasów, nie otwierając skrzyń. Osiemnaście lat pobierał opłaty za ryby pozostające w magazynie."
   },
   {
    "id": "clerk",
    "a": "spirit",
    "t": "116",
    "need": [
     "signature"
    ],
    "group": "Świadkowie z rynku",
    "q": "Co podaje w wątpliwość winę Wiktora?",
    "note": "Wróćcie do Marty z liczydłem przy Domu Miar, obok Iwa.",
    "text": "„Kiedy czekałam na lekarza, przybiegła Lea, ta w ciemnym welonie. Jeszcze trzymała kwit z licytacji na rynku. Wiktor prowadził tę licytację. Jeżeli tam został, jak mógł zabić Iwa tutaj?”"
   },
   {
    "id": "widow",
    "a": "spirit",
    "t": "111",
    "need": [
     "clerk"
    ],
    "group": "Świadkowie z rynku",
    "q": "Kiedy Lea ostatni raz rozmawiała z Wiktorem?",
    "note": "Kobieta w długim welonie stoi za mostkiem przy młynie, powyżej ławki nad kanałem.",
    "text": "„Młotek uderzył po raz trzeci. Zapłaciłam Wiktorowi za łódź, zabrałam kwit i pobiegłam na nabrzeże. Iwo już leżał na ziemi. Kwit zostawiłam później straży pod ławką w nowej łodzi. Tej z jednym wiosłem”."
   },
   {
    "id": "screen",
    "a": "eye",
    "t": "106",
    "need": [
     "widow"
    ],
    "group": "Świadkowie z rynku",
    "q": "Gdzie zachował się dokładny czas licytacji?",
    "note": "Zajrzyjcie pod ławkę w łodzi z jednym wiosłem, między pomostami na zachód od szerokiego mostu.",
    "text": "Kwit sprzedaży łodzi Lei podpisany przez Wiktora. Godziny na nim nie ma, lecz na odwrocie pouczenie:\n\n„W razie sporu fontanna na Starym Rynku przechowuje obraz i dźwięk licytacji od pierwszej oferty do ostatniego uderzenia młotka”."
   },
   {
    "id": "fountain",
    "a": "past",
    "t": "13",
    "need": [
     "screen"
    ],
    "group": "Świadkowie z rynku",
    "q": "W jakich godzinach odbywała się licytacja Wiktora?",
    "note": "Zbadajcie fontannę na Starym Rynku, między studnią a mostem, tuż przy otwartej szkatułce.",
    "text": "08:14. Wiktor przyjmuje pierwszą ofertę. O 08:23 trzecie uderzenie młotka kończy licytację; łódź kupuje Lea.\n\nPrzez wszystkie dziewięć minut lustro wody ukazuje twarz Wiktora. Nie odszedł ani na chwilę."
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
    "q": "Kto pobierał jedyny klucz do zwierciadła?",
    "note": "Za Komorą celną, między rybakami a żurawiem, stoi człowiek wskazujący szafkę z kotwicą.",
    "text": "07:25. Wiktor wyjmuje klucz ze schowka. O 07:55 odkłada go na miejsce. Aż do śmierci Iwa nikt inny nie otwiera szafki.\n\nPrzejście do sadzawki i powrót zajmują dwadzieścia minut. Celnik miał na to aż trzydzieści."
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
    "q": "Co działo się przed śmiercią Iwa i w jej trakcie?",
    "note": "Co było najpierw? Porównajcie w Kronice godzinę pobrania klucza, początek licytacji, pęknięcie plomb i śmierć Iwa.",
    "text": "Wiktor zwrócił klucz, zanim zaczął licytację. Gdy plomby pękły, był już na rynku. Iwo zmarł minutę później, a celnik nadal przyjmował oferty."
   },
   {
    "id": "alibi",
    "a": "deduce",
    "t": "alibi",
    "need": [
     "clock"
    ],
    "group": "Świadkowie z rynku",
    "q": "Czy obecność na rynku wystarcza, żeby oczyścić Wiktora z zarzutu?",
    "note": "Fontanna dowodzi, gdzie był Wiktor, ale zwierciadło pamięta wcześniej wybraną pozycję strzałki.",
    "text": "Wiktor rzeczywiście był na rynku, kiedy zginął Iwo. Mógł jednak przestawić zwierciadło z samego rana. Czar zadziałał dopiero wtedy, gdy Iwo przyłożył pieczęć do protokołu.\n\nPozostaje jedno pytanie. Czy celnik wiedział, co się stanie z inspektorem?",
    "correct": 0,
    "options": [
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
    "q": "Co pokazuje lustro, zanim pozwoli zmienić odbiorcę czasu?",
    "note": "Na prawo od wielkiej wagi przed Domem Miar w bluszczu skrywa się głaz z runami.",
    "text": "„Pierwszy obrót klucza: zwierciadło odczytuje czas z plomb poprzez srebrne nici. Pokazuje przyszłego odbiorcę i liczbę lat. Drugi obrót: zatwierdzenie zmiany”.\n\nZwierciadło zachowuje obraz osoby zatwierdzającej ustawienie. Kryje go Pieczęć zmierzchu, opisana na karcie R01."
   },
   {
    "id": "sealSketch",
    "a": "draw",
    "t": "seal",
    "need": [
     "runes"
    ],
    "group": "Świadkowie z rynku",
    "q": "Jak odsłonić runy Pieczęci zmierzchu?",
    "note": "Pod inskrypcją jest Znak zamknięcia: dwie pionowe linie, których końce łączą się dwiema ukośnymi kreskami na krzyż.",
    "text": "W miejscu przecięcia kresek zapala się iskra. Spod bluszczu wychodzą trzy zagłębienia na runy, w pierwszym widać zarys znaku."
   },
   {
    "id": "learned",
    "a": "learnRune",
    "t": "R01",
    "need": [
     "sealSketch"
    ],
    "group": "Świadkowie z rynku",
    "q": "W jakiej kolejności należy włożyć trzy runy?",
    "note": "Sprawdźcie układ R01. Pierwszą runę rozpoznacie po kresce pasującej do ukośnego nacięcia.",
    "text": "Runy po kolei budzą się do życia. Poniżej lśni kotwica, identyczna jak na zwierciadle w Ogrodach Popiołu. Pieczęć zmierzchu pozwoli wam odczytać ukryte odbicie lustra."
   },
   {
    "id": "sealed",
    "a": "thread",
    "t": "149",
    "need": [
     "learned"
    ],
    "group": "Świadkowie z rynku",
    "q": "Kogo przechowało zwierciadło i czy znał skutki zmiany?",
    "note": "Zbadajcie lustro przy sadzawce. Dziurka od klucza jest nad kotwicą. Na odczyt potrzebujecie dwóch punktów many.",
    "text": "Z głębi tafli wyłania się Wiktor, czyta pismo Rady: „Protokół osobiście poświadczy inspektor Iwo”.\n\nPrzestawia strzałkę z lilii na „Podpisujący” i raz obraca klucz. Lustro pokazuje napis: „72 lata”. Wiktor przeciera szkło rękawem, po czym głośno odczytuje liczbę.\n\nDopiero wtedy obraca klucz po raz drugi."
   }
  ],
  "beats": {
   "victim": "„Wczoraj mój brat zdmuchnął trzydzieści świeczek. Dziś umarł mi na rękach, stary jak nasz dziad. Pytacie, skąd wiem, że to Iwo? Po bliźnie na kciuku. Sama mu kiedyś wyciągałam stamtąd haczyk”.\n\nW strumieniu czasu widać jeszcze Martę i Iwa na nabrzeżu. Inspektor trzyma otwartą księgę.",
   "cash": "Księga twierdzi, że wczoraj przypłynęły cztery nowe skrzynie śledzi. Marta twierdzi, że to skrzynie sprzed osiemnastu lat. Sprawdźcie, komu i za co wypłacono pieniądze w Komorze celnej.",
   "stand": "W porcie znajdziecie rejestr z wypłatą za przewóz numer 19. Niestety w miejscu podpisu rozlał się olej. Ktoś ma już tego dość i wniósł skargę. Zajrzyjcie do pulpitu skarg.",
   "clerk": "Wiktor miał wszelkie powody, by nie dopuścić do kontroli Iwa. Marta przypomniała sobie jednak coś, co może dać celnikowi alibi. Wysłuchajcie jej, zanim postawicie zarzut."
  }
 },
 "03": {
  "title": "Pogrzeb pana Erazma",
  "desc": "Erazm z Wroniego Brodu, mistrz ognia, zwraca się do Gildii Czasu. Nie może wyczarować najdrobniejszej iskry. Za to od rana ma własny nekrolog. Pogrzeb przewidziano na południe. Erazm stanowczo się nie wybiera.",
  "questions": [
   "Gdzie zgłoszono nieprawdziwą wiadomość o śmierci Erazma?",
   "Dźwięk którego dzwonu zapisano i odtworzono, żeby uwolnić moc?",
   "Kto podsunął nekrolog i chciał ukraść ogień Erazma?",
   "Kto został z iskrą w dłoni po stłuczeniu lampki?"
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
  "ending": "Kiedy czas ruszył, straż zajęła się Klemensem. W południe pod Świątynią zjawił się kupiec z huty, z tysiącem koron w torbie. Ogień otrzymał później wyłącznie pod postacią rozmowy z magistratem.\n\nTeo sam dołożył drew do pieca przy łóżku siostry. Erazm pstryknął palcami i drewno zapłonęło.\n\nJeszcze tego dnia mistrz podpisał poprawkę Iny do testamentu. Od tej pory pieczęć będzie weryfikowała podpis lekarza na świadectwie zgonu. Erazm miał nadzieję, że na kolejny nekrolog poczeka nieco dłużej.",
  "steps": [
   {
    "id": "master",
    "t": "50",
    "a": "eye",
    "need": [],
    "group": "Ostatnia wola mistrza",
    "q": "Co zostało na rękach mistrza po utracie mocy?",
    "note": "Przed Gabinetem wypatrzcie maga w gwiaździstej szacie przy dziewczynie z miotłą.",
    "text": "Na opuszkach palców Erazma połyskują drobiny srebra. Kiedy mistrz rozprostowuje dłoń, kilka z nich sypie się na bruk."
   },
   {
    "id": "dust",
    "t": "222",
    "a": "matter",
    "need": [
     "master"
    ],
    "group": "Ostatnia wola mistrza",
    "q": "Czy drobinki srebra tworzyły kiedyś jakiś przedmiot?",
    "note": "Zbadajcie kawałki srebra, które zaplątały się w witki miotły.",
    "text": "Pod działaniem czaru drobinki układają się w kawałek łuku z resztką napisu. To fragment pieczęci. Pozostałe części spoczywają w oprawie kryształu ze skrzydłami."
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
    "q": "Do czego należała złamana pieczęć?",
    "note": "Sprawdźcie uskrzydlony kryształ po prawej stronie dziewczyny z miotłą.",
    "text": "Na srebrze napis: „Ostatnia wola Erazma z Wroniego Brodu”. Pieczęć jest w dwóch częściach. Na jednej świeża rysa po okutym końcu laski.\n\nRozejrzyjcie się. Zakapturzona postać trzyma właśnie taką laskę."
   },
   {
    "id": "staff",
    "t": "57",
    "a": "spirit",
    "need": [
     "glass"
    ],
    "group": "Ostatnia wola mistrza",
    "q": "Kim jest osoba z okutą laską?",
    "note": "Między szermierzami a małą balistą znajdziecie człowieka w kapturze.",
    "text": "To Ina, uczennica Erazma. W jej pamięci widać, jak w chwili dźwięku dzwonu rusza do kryształu. Jej laska odbiła się razem z pieczęcią w szkle klepsydry z gwiazdą."
   },
   {
    "id": "sand",
    "t": "357",
    "a": "past",
    "need": [
     "staff"
    ],
    "group": "Ostatnia wola mistrza",
    "q": "Czy rysa powstała przed pęknięciem pieczęci?",
    "note": "Użyjcie Wizji przeszłości na klepsydrze z gwiazdą między Gabinetem a posągiem astronoma, przy zwojach.",
    "text": "07:03. Pieczęć już leży w dwóch kawałkach. Ina podważa jeden końcem laski. Oto skąd wzięła się rysa.\n\nNa spodzie pieczęci widać znak dzwonka z gwiazdą, przy którym zgłasza się śmierć Erazma."
   },
   {
    "id": "tune",
    "t": "407",
    "a": "past",
    "need": [
     "sand"
    ],
    "group": "Ostatnia wola mistrza",
    "q": "Jaki ślad zostawił człowiek składający nekrolog?",
    "note": "Dzwonek z gwiazdą wisi przy muzykach, po lewej stronie wieży Dzwonu Szkła.",
    "text": "06:40. Czyjaś dłoń w skórzanej rękawicy wsuwa pod dzwonek nekrolog Erazma. Widać trzy mosiężne nity przy kciuku.\n\nProfesor Neri czyta nazwisko. „Erazm? Wczoraj sam przyszedł do Biblioteki po odpis testamentu!”"
   },
   {
    "id": "scholar",
    "t": "59",
    "a": "spirit",
    "need": [
     "tune"
    ],
    "group": "Ostatnia wola mistrza",
    "q": "Komu jeszcze Neri wydał odpis testamentu?",
    "note": "Przed Biblioteką poszukajcie profesora w spiczastym kapeluszu, rozmawiającego z palaczem fajki.",
    "text": "„Najpierw Erazmowi, potem jego uczennicy Inie. Odpis kosztował ich trochę papieru, dużo atramentu i mnie pół popołudnia. Ina dopisała coś przy swoim nazwisku w rejestrze”.\n\nRejestr zabrał bibliotekarz stojący przy fontannie."
   },
   {
    "id": "volumes",
    "t": "93",
    "a": "eye",
    "need": [
     "scholar"
    ],
    "group": "Ostatnia wola mistrza",
    "q": "Czego dotyczy dopisek Iny?",
    "note": "Po prawej stronie fontanny na Wzgórzu Kolegium stoi bibliotekarz ze stosem ksiąg.",
    "text": "Ina wystąpiła o zmianę testamentu. Jej list jest u prawniczki w czytelni. W rejestrze pozostawiono dla Gildii przepustkę do Biblioteki."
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
    "q": "Dlaczego Ina chciała zmienić testament Erazma?",
    "note": "Po lewej stronie czytelni siedzi prawniczka. Z jej książki wystaje list.",
    "text": "Ina pisze: „Mistrz przekazuje swój ogień Lecznicy. Może dałoby się zabezpieczyć dar tak, żeby pieczęć uwalniała moc dopiero po sprawdzeniu podpisu lekarza na świadectwie zgonu?”\n\nPrawniczka dopisała: „Wymagana zgoda darczyńcy”. Na marginesie wskazała przepis z księgi na pulpicie.",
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
    "q": "Co musi się wydarzyć, aby testament uwolnił ogień?",
    "note": "Zajrzyjcie do księgi praw na podwyższeniu pod wysokim oknem.",
    "text": "Dzwonek przesyła nazwisko z nekrologu do portu. Dzwonnik ma obowiązek najpierw sprawdzić podpis lekarza na świadectwie zgonu, dopiero potem trzy razy uderzyć w Dzwon Mgły.\n\nPieczęć nie sprawdza dokumentów. Słyszy jedynie dźwięk. Po trzecim uderzeniu pęka, uwalnia moc, a dłonie darczyńcy obsypuje srebrnym pyłem.",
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
    "q": "Czy dowody obciążają Inę?",
    "note": "Porównajcie propozycję zmiany testamentu z obrazem z klepsydry o 07:03.",
    "text": "Ina chciała zabezpieczyć testament, nie odebrać mistrzowi ogień. Laską podważała już rozbitą pieczęć.\n\nSkoro kluczowy był dźwięk, pora sprawdzić Dom Echa. Gildia otrzymała dostęp do jego nagrań.",
    "options": [
     [
      "Uderzeniem laski Ina rozłamała pieczęć.",
      "Kiedy Ina przyłożyła laskę, pieczęć leżała już w dwóch częściach."
     ],
     [
      "Ina usiłowała zdobyć ogień Erazma dla siebie.",
      "Dar był przeznaczony dla Lecznicy. W swoim liście Ina prosi o zabezpieczenie go przed fałszywym zgłoszeniem."
     ],
     [
      "Ina zapoznała się z testamentem, a później dotknęła już pękniętej pieczęci.",
      "Rejestr odpisów potwierdza pierwsze, klepsydra drugie."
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
    "q": "Co oprócz dzwonu zarejestrowano na szkle?",
    "note": "Na środku Domu Echa, niedaleko tuby, obejrzyjcie szklaną płytę pod igłą aparatu.",
    "text": "Słychać jedno uderzenie dzwonu, potem psa. Trzecie szczeknięcie urywa zgrzyt igły. Nagranie kończy się ciszą.\n\nZegar odtwarzacza nastawiono na siódmą. Na fotelu obok korby coś połyskuje.",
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
    "q": "Co w rozdarciu fotela pozostawił jego ostatni użytkownik?",
    "note": "Zbadajcie fotel z wysokim oparciem i rozprutą tapicerką przy stole.",
    "text": "O gwóźdź zahaczył kawałek skóry z mosiężnym nitem. Bardzo podobnym do tych przy kciuku rękawicy z nekrologiem.\n\nPod poduszką są kwit za nagranie próby Dzwonu Mgły i przepustka do tej dzwonnicy na Nabrzeżu.",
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
    "q": "Czy o siódmej poruszyło się serce Dzwonu Mgły?",
    "note": "W środku dzwonnicy obejrzyjcie dzwon z odlanym żaglowcem.",
    "text": "07:00. Portowy skryba słyszy trzy uderzenia. Po każdym rozlega się coś w rodzaju kaszlu.\n\nMiędzy sercem dzwonu a jego ścianą biegnie cienka pajęczyna. Jest nienaruszona, pająk najwyraźniej miał wyjątkowo spokojny poranek.",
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
    "q": "Dlaczego dzwon nie był w stanie zadzwonić?",
    "note": "Zbadajcie linę zwisającą z Dzwonu Mgły, ze zwojem na posadzce.",
    "text": "Po wczorajszej próbie linę przywiązano do pierścienia w posadzce i opieczętowano węzeł. Plomba jest nietknięta.\n\nNa czas napraw dzwonu port słucha sygnałów z Domu Echa, przesyłanych rurą pod fontanną na Starym Rynku. Tam warto poszukać dźwięku.",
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
    "q": "Czym był odgłos, który skryba usłyszał po każdym uderzeniu?",
    "note": "Przywołajcie poranne dźwięki zapisane w wodzie rynkowej fontanny.",
    "text": "Dzwon, szczeknięcie, szczeknięcie, zgrzyt w samym środku trzeciego szczeknięcia. Potem to samo. I znowu to samo. Trzy identyczne sekwencje, równie głośne, z tym samym defektem nagrania."
   },
   {
    "id": "voice",
    "t": "voice",
    "a": "deduce",
    "need": [
     "fountain"
    ],
    "group": "Trzy uderzenia",
    "q": "Jak uzyskano trzy uderzenia bez poruszania dzwonem?",
    "note": "Porównajcie dźwięk ze szklanej płyty i dźwięki z fontanny. Czy naturalne echo dałoby trzy identyczne szczeknięcia i zgrzyty?",
    "text": "O siódmej aparat trzykrotnie odtworzył tę samą płytę. Pieczęć po trzecim uderzeniu posłusznie pękła. Człowiek, który nastawił zegar, mógł spokojnie odejść przed odtworzeniem.",
    "options": [
     [
      "Trzykrotnie odtworzono jedno nagranie dzwonu.",
      "Na płycie i w każdej sekwencji z fontanny występuje ten sam szczekający pies i przerwanie zapisu przez igłę."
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
    "q": "Do kogo i do którego knota miał trafić ogień?",
    "note": "W Domu Echa wysoko nad stołem, pomiędzy gałązkami wawrzynu, wisi lira.",
    "text": "Najniższa struna odzywa się głosem Erazma: „Zapisuję mój ogień Lecznicy. Niech zapłonie w lampionie z półksiężycem, przed wejściem, na pierwszym knocie od góry”.\n\nPod struną błyszczy znak Odwróconego Słońca. Przy jego pomocy da się odnaleźć ogień mistrza.",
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
    "q": "Jak odnaleźć płomień zapisany Lecznicy?",
    "note": "Przerysujcie znak z liry: romb, a od dolnego wierzchołka krótka pionowa kreska.",
    "text": "Znak rozbłyskuje. Taki sam pojawia się na kloszu lampionu przed Lecznicą w Ogrodach Popiołu."
   },
   {
    "id": "secret",
    "t": "354",
    "a": "spark",
    "need": [
     "sunSketch"
    ],
    "group": "Trzy uderzenia",
    "q": "Który knot zapalił się po odczytaniu testamentu?",
    "note": "Lampion z półksiężycem stoi między chłopcem na stołku a pomocnikiem niosącym płótno.",
    "text": "07:01. Wewnątrz klosza nad grubym knotem lampionu ktoś zawiesił małą szklaną lampkę. Płomień pojawia się na jej cienkim knocie, dolny pozostaje biały.\n\nCzyjaś goła dłoń sięga po lampkę. Szkło parzy, wypada z palców i rozbija się o bruk. Od wewnątrz otwierają się drzwi Lecznicy.",
    "after": "Wyczuwanie magii nie jest już dostępne w Księdze czarów."
   },
   {
    "id": "clock",
    "t": "407,142,354,357",
    "a": "timeline",
    "need": [
     "secret"
    ],
    "group": "Trzy uderzenia",
    "q": "Ile czasu upłynęło między nekrologiem a zapaleniem ognia w lampce?",
    "note": "Ułóżcie cztery zdarzenia według godzin z Kroniki. Dwie godziny zapisano na Wzgórzu Kolegium.",
    "text": "Dwadzieścia jeden minut. Dosyć, by nastawić zegar odtwarzacza i przemieścić się pod Lecznicę. Ina przyłożyła laskę do pieczęci już dwie minuty po rozbiciu lampki."
   },
   {
    "id": "wick",
    "t": "wick",
    "a": "deduce",
    "need": [
     "clock"
    ],
    "group": "Trzy uderzenia",
    "q": "Po co umieszczono drugi knot nad właściwym?",
    "note": "Przeczytajcie dosłownie testament. Który z dwóch knotów jest pierwszy od góry i który rzeczywiście zapłonął?",
    "text": "Ktoś bardzo uważnie wysłuchał słów „na pierwszym knocie od góry”. Wystarczyło zawiesić małą lampkę nad tym prawdziwym. Otrzymałaby cały ogień Erazma, gotowy do wyniesienia.",
    "options": [
     [
      "Chciano rozdzielić ogień między oba knoty.",
      "Dolny knot jest biały, nie tknięty ogniem. Wszystko trafiło do małej lampki."
     ],
     [
      "Chciano wynieść cały ogień w małej lampce.",
      "Knot małej lampki znajdował się najwyżej, zgodnie z literalnym brzmieniem testamentu."
     ],
     [
      "Chciano w ogóle nie dopuścić do wykonania testamentu.",
      "Testament zadziałał. Tyle że „pierwszy od góry” nie był już tym knotem, który Erazm miał na myśli."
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
    "q": "Kto przyszedł do Lecznicy przed rozbiciem lampki?",
    "note": "Znajdźcie dyżurną z miską między łóżkami a wózkiem z lekarstwami.",
    "text": "„Przed siódmą zjawił się fachowiec z drabiną, zmienił knot nad łóżkiem. Rękawicę zostawił na łóżku koło wazonu z kwiatami”.\n\n„Wracałam z miską wody, kiedy usłyszałam brzęk szkła, a potem krzyk. Otworzyłam drzwi. Kobieta z bukietem klęczała nad Teo, braciszkiem naszej pacjentki”.",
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
    "q": "Czy znaleziona rękawica pasuje do strzępka z Domu Echa?",
    "note": "Spójrzcie pod poduszkę łóżka przy tylnej ścianie, obok wazonu z kwiatami.",
    "text": "Rękawica ma dwa mosiężne nity przy kciuku. Skórzany strzęp z fotela pasuje dokładnie do miejsca po trzecim nicie.\n\nNa mankiecie wyhaftowano literę K. W nitkach osiadł jasny pył.",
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
    "q": "Kogo siostra Teo widziała przy bracie?",
    "note": "Na kolanach dziewczynki leżącej na łóżku jest rysunek. Obejrzyjcie go.",
    "text": "Dziecko narysowało lekarza w masce z długim dziobem i podpisało: „Doktor Kos trzyma Teo za rękę. Mówi, że musi biec po pomoc do Kolegium”.",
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
    "q": "Jaki przedmiot przetarł parawan?",
    "note": "Na prawo od wózka z lekami stoi parawan haftowany w rośliny.",
    "text": "Na płótnie pozostały ślady dwóch nóg drabiny. Jedna miała mosiężne okucie, drugą owinięto bandażem w kratkę. Jego kawałek zaczepił się o haft.",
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
    "q": "Kto zabrał z pralni len w kratkę?",
    "note": "Przy parawanie sanitariuszka z torbą właśnie bada opatrunek pacjentki.",
    "text": "W torbie leży wiadomość z pralni: „Len w kratkę skurczył się w praniu. Zabrał go chłopak od roznoszenia pościeli”.",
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
    "q": "Czyją drabinę naprawiono lnem w kratkę?",
    "note": "Przed Lecznicą spotkacie młodzieńca niosącego stos pościeli.",
    "text": "„Klemens, nasz latarnik, przywlókł przed świtem drabinę. Jedna noga krótsza od drugiej, chwiała się okropnie. Podwiązałem ją lnem w kratkę. Miał dziś naprawiać lampy w Lecznicy i Świątyni”."
   },
   {
    "id": "witness",
    "t": "260",
    "a": "past",
    "need": [
     "nurse"
    ],
    "group": "Pod oknami Lecznicy",
    "q": "Co wydarzyło się pod lampionem, zanim zjawił się doktor?",
    "note": "Zbadajcie wspomnienie kobiety z bukietem nachylającej się nad chłopcem przed Lecznicą.",
    "text": "Człowiek na drabinie upuszcza lampkę. Szkło rozpryskuje się na bruku. Teo wyciąga rękę, łapie płomień i krzyczy z bólu.\n\nDopiero wtedy z Lecznicy wybiega lekarz w masce z dziobem. Mężczyzna z drabiną tymczasem znika za rogiem."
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
    "q": "Kogo łączą rękawica, aparat z nagraniem i lampion?",
    "note": "Inicjał K pasuje do Kosa i Klemensa. Sprawdźcie, kto miał charakterystyczną drabinę, i kto był przed Lecznicą przed krzykiem.",
    "text": "Len w kratkę prowadzi do Klemensa. Miał trzy nity na rękawicy w chwili złożenia nekrologu, jeden oderwał w Domu Echa, a resztę rękawicy zostawił w Lecznicy.\n\nLatarnika widziano później przy Świątyni. Doktor Kos ruszył w przeciwną stronę, do fontanny na Wzgórzu Kolegium.",
    "options": [
     [
      "Doktor Kos, widziany przez siostrę Teo przy chłopcu.",
      "Lekarz wybiegł z Lecznicy dopiero na krzyk, już po rozbiciu lampki."
     ],
     [
      "Pomocnik z pralni, który zabrał len w kratkę.",
      "Nie on używał drabiny. To on owinął jej krótszą nogę lnem."
     ],
     [
      "Latarnik Klemens, właściciel drabiny z lnem w kratkę.",
      "Dyżurna widziała człowieka z drabiną i rękawicę, a pomocnik potwierdził, że drabina należy do Klemensa."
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
    "note": "Przy ścianie Świątyni w Ogrodach Popiołu znajdziecie latarnika na drabinie, z zapasową lampą.",
    "text": "W torbie Klemensa jest próbny wydruk nekrologu. W zleceniu naprawy lampionu otrzymał od Kolegium fragment testamentu mówiący, gdzie ma płonąć ogień.\n\nPod spodem umowa z hutą szkła: tysiąc koron za ogień ogrzewający piece bez opału. Spotkanie z kupcem o południu przed Świątynią. Zapasowa lampa latarnika jest pusta."
   },
   {
    "id": "doctor",
    "t": "84",
    "a": "spirit",
    "need": [
     "proof"
    ],
    "group": "Pod oknami Lecznicy",
    "q": "Co doktor Kos odkrył podczas badania Teo?",
    "note": "Po prawej stronie fontanny na Wzgórzu Kolegium znajdziecie lekarza w masce z dziobem, trzymającego fiolkę.",
    "text": "„Dwa tętna! Jedno bije dziewięćdziesiąt razy na minutę, jak powinno u chłopca. Drugie sześćdziesiąt. Skąd Teo wziął drugie serce?”\n\nKropla jego potu w fiolce pulsuje w wolniejszym rytmie. Brama Snów pamięta tętno każdego maga, który spisał testament. Sprawdźcie, czyj to rytm."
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
    "q": "Do kogo należy wolniejsze tętno w nadgarstku Teo?",
    "note": "Na południowym wschodzie Ogrodów jest Brama Snów zwieńczona uskrzydlonym klejnotem.",
    "text": "Za każdym razem, gdy kropla pulsuje, na bramie rozbłyska imię Erazma. Drugie tętno należy do mistrza. To jego serce zasila iskrę w dłoni chłopca.\n\nOd bramy ku szczelinie między płytami bruku prowadzi jasna smuga."
   },
   {
    "id": "tear",
    "t": "192",
    "a": "matter",
    "need": [
     "gate"
    ],
    "group": "Pod oknami Lecznicy",
    "q": "Co stałoby się z Teo po natychmiastowym zamknięciu szczeliny?",
    "note": "U podnóża obelisku, po lewej stronie Bramy Snów, przyjrzyjcie się pękniętym płytom.",
    "text": "Przez szczelinę iskra pobiera ciepło z serca Erazma. Gdy strumień na moment słabnie, zaczyna czerpać je z Teo. Na dziecięcych palcach wyrasta szron.\n\nNie wolno zamykać szczeliny, póki iskra tkwi w dłoni. Chłopiec by zamarzł."
   },
   {
    "id": "rescue",
    "t": "rescue",
    "a": "deduce",
    "need": [
     "tear"
    ],
    "group": "Pod oknami Lecznicy",
    "q": "W jakiej kolejności ratować Teo i zwrócić ogień Erazmowi?",
    "note": "Pamiętajcie, że szczelina dostarcza iskrze ciepło mistrza. Po jej zamknięciu ciepło pochodziłoby z chłopca.",
    "text": "Najpierw wyjmijcie iskrę z dłoni Teo, dopiero potem zamknijcie szczelinę.\n\nDo fiolki doktor przywiązał klucz do Apteki na Starym Rynku i karteczkę: „Recepta dla Teo jest przy moździerzu. Pośpieszcie się”.",
    "options": [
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
    "q": "Jak bezpiecznie przenieść iskrę z dłoni do szkła?",
    "note": "Przy moździerzu w Aptece szukajcie recepty oznaczonej imieniem Teo.",
    "text": "Zalecenie doktora Kosa: „Nalewka świtu, recepta A01. Jedną kroplę nanieść na dłoń. Iskra powróci do szkła, w którym płonęła”.\n\nPotrzebne są rosa ze skalnego źródła, księżycowe ziele oraz esencja echa. Uzyskacie ją, badając odłamek lampki, w którym widać płomień, za pomocą pryzmatu z Ogrodów.",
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
    "q": "Czy rozbita lampka pamięta wygląd płomienia?",
    "note": "Między stołkiem Teo a lampionem, na bruku, lśni gruby odłamek podstawy lampki.",
    "text": "W odłamku nadal płonie obraz ognia. Widać też twarz Teo i jego wyciągniętą dłoń. Do esencji potrzebujecie jednak samego obrazu ognia."
   },
   {
    "id": "water",
    "t": "191",
    "a": "eye",
    "need": [
     "recipe"
    ],
    "group": "Ciepło dłoni",
    "q": "Gdzie przy źródle znajdziemy rosę?",
    "note": "Na wschodnim krańcu Ogrodów, powyżej Bramy Snów, poszukajcie bijącego źródła.",
    "text": "Na mchu pod skalną półką jest porcja rosy. Zanim dodacie ją do nalewki, sprawdźcie, czy nie przechowała wspomnień."
   },
   {
    "id": "herbs",
    "t": "154",
    "a": "eye",
    "need": [
     "recipe"
    ],
    "group": "Ciepło dłoni",
    "q": "Która roślina ma właściwości chroniące przed ogniem?",
    "note": "Przed Oranżerią, obok konewki, znajdziecie donicę z wąskimi liśćmi i dwiema tabliczkami.",
    "text": "Od spodu liść jest pokryty srebrzystym meszkiem. Na tabliczce ogrodnik zanotował: „Księżycowe ziele. Sok ze świeżych liści chroni skórę przed oparzeniami”."
   },
   {
    "id": "crystal",
    "t": "156",
    "a": "eye",
    "need": [
     "recipe"
    ],
    "group": "Ciepło dłoni",
    "q": "Który pryzmat pomoże odzyskać obraz płomienia?",
    "note": "Między Oranżerią a ogrodnikiem przy różach wypatrzcie kryształ z mosiężną stopką.",
    "text": "Na lewej ściance pryzmatu widać rozkwitłą różę. Na prawej ten sam kwiat, jeszcze w pąku. Takie szkło pozwala zajrzeć w przeszłość. Stopka pasuje do dolnego uchwytu stołu w Pracowni."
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
    "q": "Jak wydobyć ze szkła sam płomień?",
    "note": "Odłamek lampki umieśćcie w górnym uchwycie stołu, a pryzmat pod nim.",
    "text": "Odbicie twarzy i dłoni Teo blednie. W świetle pryzmatu zostaje sam płomień płonący w lampce. Maleje do złotej kropli. Esencję echa można schować do Torby."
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
    "q": "Czy rosa zachowała obraz czegoś innego niż ogień?",
    "note": "Umieśćcie próbkę rosy nad pryzmatem. Powinna przepuszczać światło bez żadnego obrazu.",
    "text": "Ani śladu mchu, ani skały, ani jakiegokolwiek innego wspomnienia. Rosa jest czysta. Przyjmie obraz, który przyniesie esencja echa."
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
    "q": "Czy księżycowe ziele zabezpieczy dłoń Teo?",
    "note": "Za pomocą pryzmatu skupcie światło na świeżym liściu i sprawdźcie ciepło po drugiej stronie.",
    "text": "Srebrny meszek ciemnieje od skupionego żaru, a spód liścia pozostaje chłodny. Sok z tej rośliny ochroni dłoń chłopca."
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
    "q": "Jak sporządzić Nalewkę świtu dla Teo?",
    "note": "Karta A01 opisuje temperaturę, siłę i kierunek mieszania. Nie zapomnijcie o esencji echa z Torby.",
    "text": "Esencja rozpływa się w rosie i soku z liścia. Nad butlą pojawia się wyraźny obraz płonącego knota w szklanej lampce. Nalewka świtu jest gotowa."
   },
   {
    "id": "saved",
    "t": "175",
    "a": "use",
    "need": [
     "potion"
    ],
    "group": "Ciepło dłoni",
    "q": "Czy po użyciu nalewki iskra opuści dłoń Teo?",
    "note": "Wróćcie do Teo na stołku przed Lecznicą. Zgodnie z receptą wystarczy kropla na dłoń.",
    "text": "Nalewka spływa po oszronionych palcach. Iskra skacze na odłamek lampki. Nadgarstek Teo pulsuje już jednym, jego własnym rytmem."
   },
   {
    "id": "runes",
    "t": "167",
    "a": "eye",
    "need": [
     "saved"
    ],
    "group": "Ciepło dłoni",
    "q": "W jaki sposób odwrócić testament żyjącego maga?",
    "note": "Sprawdźcie księgę leżącą przy świecy za konduktem, po lewej stronie Krypty.",
    "text": "Z przepisów o dziedziczeniu mocy: „Jeżeli darczyńca żyje, dar można cofnąć. Pieczęć zmierzchu rozpoznaje bicie serca i zamyka drogę, którą odeszła moc”.\n\nObok przepisu jest Znak zamknięcia, a trzy wymagane runy przedstawia karta R01."
   },
   {
    "id": "sealSketch",
    "t": "seal",
    "a": "draw",
    "need": [
     "runes"
    ],
    "group": "Ciepło dłoni",
    "q": "Jaki znak otworzy miejsca na runy?",
    "note": "Narysujcie według ryciny dwie pionowe kreski, a ich końce połączcie na krzyż.",
    "text": "Iskra przeskakuje w miejscu przecięcia linii. Wokół znaku otwierają się trzy wgłębienia przeznaczone na runy Pieczęci zmierzchu."
   },
   {
    "id": "learned",
    "t": "R01",
    "a": "learnRune",
    "need": [
     "sealSketch"
    ],
    "group": "Ciepło dłoni",
    "q": "Jak ułożyć runy, by pieczęć rozpoznała Erazma?",
    "note": "Sprawdźcie pozycję wszystkich trzech run na karcie R01 i odtwórzcie ich kolejność.",
    "text": "Znaki pulsują sześćdziesiąt razy na minutę. Rytm serca Erazma. Pieczęć jest gotowa, pozostaje zamknąć szczelinę przy Bramie Snów. Zużyjecie na to dwa punkty many."
   },
   {
    "id": "sealed",
    "t": "192",
    "a": "thread",
    "need": [
     "learned"
    ],
    "group": "Ciepło dłoni",
    "q": "Czy uda się zwrócić ogień Erazmowi?",
    "note": "Użyjcie Pieczęci zmierzchu na świecącej szczelinie pod obeliskiem, po lewej stronie Bramy Snów.",
    "text": "Płyty bruku zamykają się. Z odłamka znika płomień, w szybach miasta migocze światełko biegnące ku Wzgórzu Kolegium.\n\nErazm przed Gabinetem obraca dłoń. Na jego palcach znów tańczy ogień."
   }
  ],
  "beats": {
   "master": "„O siódmej odezwał się portowy dzwon. W mieście naraz zgasły ognie podtrzymywane moją magią. Na drzwiach Gabinetu wisiał mój nekrolog. Chciałem go spalić, lecz, wyobraźcie sobie, nie mogłem wykrzesać iskry”.\n\nMistrz Erazm stoi przed Gabinetem na Wzgórzu Kolegium, nader żywy i wyjątkowo nieszczęśliwy. Przyjrzyjcie się jego dłoniom.",
   "relay": "Erazm rozpoznał Dzwon Mgły, ale jego dzwonnik zaklina się, że od wczoraj nie dotykał liny. Obaj mogą mówić prawdę. Zacznijcie od szklanych nagrań w Domu Echa.",
   "nurse": "Ktoś z Lecznicy wybiegł na dźwięk tłuczonego szkła. Parterowa sala wychodzi właśnie na lampion. Sprawdźcie, kto widział, co się stało, i kto zajmował się lampami przed siódmą.",
   "recipe": "Na razie chłopcu towarzyszy szron, a nie gorączka. Doktor Kos zostawił receptę w Aptece. Nalewka musi być gotowa, zanim czas wróci do zwykłego biegu."
  }
 }
};

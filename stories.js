globalThis.Stories={
 "01": {
  "title": "Przesyłka za pokwitowaniem",
  "desc": "Kupiec Hilary zamówił dla szkoły nasiono złotolista. Jeśli dzieci posadzą je przed zmrokiem, już jutro cała klasa zmieści się w cieniu drzewa.",
  "questions": [
   "Który kurier niósł przesyłkę Hilarego?",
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
  "ending": "Tym razem Hilary sam podpisał pokwitowanie.\n\nJedno nasiono dzieci posadziły na szkolnym podwórzu. Drugie podarowały Lecznicy, a trzecie zaniosły na Pocztę, żeby i gołębie miały trochę cienia.\n\nNazajutrz cała klasa jadła śniadanie pod drzewem.",
  "steps": [
   {
    "id": "merchant",
    "a": "eye",
    "t": "27",
    "need": [],
    "group": "Kwit bez przesyłki",
    "q": "Jak wyglądała przesyłka Hilarego?",
    "note": "Kupiec w berecie stoi przy szachownicy. Na szyi ma gruby łańcuch.",
    "text": "W liście do Hilarego ogrodnik naszkicował szkatułkę. Na mosiężnym narożniku widać pół słońca z trzema promieniami.\n\nW środku, na aksamicie, leżało jedno nasiono złotolista w szklanej łusce.",
    "chapter": 0
   },
   {
    "id": "rook",
    "t": "211",
    "a": "eye",
    "q": "Czy ktoś podszedł do Hilarego o 11.47?",
    "note": "Mężczyzna przy szachownicy siedział wtedy naprzeciwko kupca.",
    "text": "„Siedzę tu z Hilarym od wpół do dwunastej. Nikt do nas nie podchodził. Sam odwiązałem kwit od nóżki gołębia”.\n\nW miejscu na podpis widać trzy kreski ułożone w wachlarz. W rogu kwitu ktoś odcisnął pieczęć w kształcie liścia.",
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
    "q": "Skąd przysłano pokwitowanie?",
    "note": "Przed Pocztą obok klatki dla gołębi stoi skrzynka na listy z godłem urzędu.",
    "text": "Na skrzynce i na pieczęci widnieje ten sam liść z wyszczerbionym brzegiem. Kwit pochodzi z tutejszej Poczty.\n\nNumer przesyłki z kwitu wystarczy, by Gildia uzyskała dostęp do ksiąg w sortowni.",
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
    "q": "Skąd wzięły się trzy kreski na kwicie?",
    "note": "Przy prawym końcu lady w sortowni pisarz prowadzi księgę doręczeń.",
    "text": "W księdze doręczeń same pojawiają się trzy kreski. Identyczne jak na kwicie. Pisarz wciąż trzyma pióro nad kartką.\n\nNa ladzie leży koperta z opisem pocztowego zaklęcia.",
    "card": 6,
    "chapter": 0
   },
   {
    "id": "sack",
    "t": "28",
    "a": "eye",
    "q": "Komu ogrodnik powierzył przesyłkę?",
    "note": "W sortowni, obok otwartego worka, stoi wózek. Pod uchwytem wisi rejestr przesyłek.",
    "text": "W rejestrze obok numeru z pokwitowania widnieje podpis kuriera Leona. Odebrał od ogrodnika szkatułkę z nasionem złotolista.",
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
    "q": "Kiedy w księdze pojawia się podpis?",
    "note": "Koperta z regulaminem leży na ladzie obok dzwonka.",
    "text": "Z regulaminu Poczty\n\n„Gdy zawartość opuszcza szkatułkę, księga wpisuje na kwicie godzinę odbioru. Zamiast podpisu przenosi na kwit odcisk z brzegu szkatułki. Nazwisko adresata przepisuje z etykiety”.",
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
    "note": "Kiedy działa zaklęcie i czy sprawdza, kto dotyka szkatułki?",
    "text": "O 11.47 nasiono opuściło szkatułkę. Nazwisko Hilarego było na etykiecie. Nadal nie wiemy, kto zostawił odcisk.\n\nOstatnią osobą, która na pewno miała przesyłkę, był kurier Leon.",
    "correct": 1,
    "options": [
     [
      "Hilary odebrał paczkę.",
      "Nazwisko podał ogrodnik. Czar nie sprawdza tożsamości odbiorcy."
     ],
     [
      "O 11.47 nasiono opuściło szkatułkę.",
      "Właśnie tę chwilę odnotowuje księga."
     ],
     [
      "O 11.47 Leon otworzył szkatułkę.",
      "Samo otwarcie wieka nie uruchamia zaklęcia."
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
    "q": "Co wyróżnia ślady butów Leona?",
    "note": "Od bramy z dwiema chorągwiami biegnie kurier w czapce z piórem.",
    "text": "11:42 · Na prawym obcasie brakuje połowy podkówki. Co drugi ślad kończy się krótkim łukiem.\n\nSpod klapy torby wystaje narożnik z połową słońca. Pękniętą klamrę trzyma luźny sznurek.",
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
    "q": "Dokąd prowadzą ślady Leona?",
    "note": "Za trębaczem ślady skręcają ku Drukarni. Między krosnem a wozem z beczkami widać czapkę z piórem.",
    "text": "Na bruku znów widać odcisk połowy podkówki. To Leon. Torba jest otwarta, a kurier niesie w rękach papierowy pakunek.\n\nNa plecach ma okrągły ślad kredy. Takie same białe kręgi widać na dłoniach kuglarza.",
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
    "q": "Co widział trębacz?",
    "note": "Tuż przy śladach Leona stoi herold. Z jego trąbki zwisa chorągiewka.",
    "text": "Na dźwięk trąbki Leon odwraca głowę. Kuglarz cofa się, żeby złapać piłkę. Wpadają na siebie, a sznurek zsuwa się z klamry torby.",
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
    "q": "Co wypadło z torby?",
    "note": "Kuglarz obok trębacza widział otwartą torbę Leona.",
    "text": "11:44 · Kuglarz widzi, jak z torby wypadają dwa pakunki. Większy, owinięty w papier, ląduje pod nogami chłopca z obręczą. Mniejszy znika za plecami widzów.",
    "chapter": 2
   },
   {
    "id": "hoop",
    "t": "213",
    "a": "past",
    "q": "Co podniósł Leon?",
    "note": "Obok lalkarza widać chłopca z obręczą.",
    "text": "Papier rozdziera się o obręcz. Leon zbiera rozsypaną kredę i znów zawija ją w papier.\n\nZa chłopcem odzywa się bęben, choć obie pałeczki leżą na nim bez ruchu.",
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
    "q": "Co uderzyło w bęben?",
    "note": "Bęben stoi obok lutni i otwartych nut.",
    "text": "Na skórze odcisnął się metalowy narożnik. We wgnieceniu widać półkole i trzy krótkie kreski.",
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
    "q": "Do kogo miał trafić papierowy pakunek?",
    "note": "Między studnią a obeliskiem uczeń zamiata bruk. W miotle utkwił strzęp papieru.",
    "text": "Na strzępie papieru z rozerwanej paczki ocalał adres warsztatu krawieckiego za Drukarnią.",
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
    "q": "Co Leon niósł w rękach przy wozie z beczkami?",
    "note": "Co widział chłopiec z obręczą? Dokąd prowadzi adres z etykiety?",
    "text": "Leon pobiegł do krawca z kredą. Nie zauważył, że zgubił też drugi pakunek.",
    "correct": 2,
    "options": [
     [
      "Szkatułkę owiniętą w papier.",
      "Chłopiec widział, jak Leon zawijał w papier rozsypaną kredę."
     ],
     [
      "Obie przesyłki.",
      "Leon podniósł tylko jeden pakunek."
     ],
     [
      "Kredę dla krawca.",
      "Zawartość paczki pasuje do adresu na etykiecie."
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
    "q": "Czy to szkatułka uderzyła w bęben?",
    "note": "Przy bramie spod klapy torby Leona wystawało okucie. Jaki wzór odcisnął się na bębnie?",
    "text": "Wszystkie trzy promienie pasują do odcisku.\n\nWizja ukazuje, jak szkatułka odbija się od bębna i spada za skrzypkiem. Ktoś woła za Leonem.",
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
    "note": "Za skrzypkiem mężczyzna z koszem pieczywa wyciąga rękę w stronę Leona. Na kaftanie ma łatę.",
    "text": "11:45 · Jan podnosi szkatułkę i przytrzymuje kciukiem luźne wieczko. Woła za Leonem, ale kurier już znika za rogiem.\n\nJan rusza ze zgubą w stronę strażnicy. Po drodze próbuje zetrzeć z palców wosk z pieczęci.",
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
    "q": "Gdzie Jan zatrzymał się w drodze do strażnicy?",
    "note": "Między rynkiem a rzeką nad koszem pochyla się mężczyzna z łatą na kaftanie.",
    "text": "Jan stoi przy fontannie. Przekłada bułki w koszu, jakby czegoś szukał. Na pieczywie i na kamiennym brzegu fontanny połyskuje złoty pył.",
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
    "q": "Gdzie Jan postawił szkatułkę?",
    "note": "Złote drobiny widać na brzegu dolnej misy fontanny, tuż przy koszu.",
    "text": "Na mokrym kamieniu został suchy prostokąt. Od niego biegnie rysa aż do wody.\n\nPo drugiej stronie fontanny przy stopniach leży otwarte pudełko.",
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
    "note": "Pudełko po prawej stronie fontanny ma wgnieciony narożnik tuż przy zamku.",
    "text": "11:47 · Zamek pękł od uderzenia w bęben. Jan postawił szkatułkę na brzegu fontanny. Kiedy cofnął kciuk, wieczko odskoczyło. Woda z fontanny opryskała aksamit.\n\nTeraz szkatułka jest pusta. Na brzegu ma trzy świeże rysy.",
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
    "q": "Jak woda zmieniła kolor pyłu?",
    "note": "W szkatułce obok fontanny zostały drobiny pyłu między włóknami aksamitu.",
    "text": "Pył ściemniał wszędzie poza jednym miejscem. Pośrodku został złoty owal. Ma dokładnie taki kształt i rozmiar jak nasiono w szklanej łusce na rysunku ogrodnika.\n\nW szwie tkwi odłamek łuski. Trafia do Torby.",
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
    "q": "Czego dowodzi złoty owal?",
    "note": "Co osłoniło ten skrawek aksamitu, gdy woda opryskała wnętrze szkatułki?",
    "text": "Nasiono wciąż leżało w szkatułce, gdy Jan postawił ją na brzegu fontanny. Co działo się tam o 11.47?",
    "correct": 0,
    "options": [
     [
      "Jan przyniósł nasiono do fontanny.",
      "To nasiono osłoniło pył przed wodą."
     ],
     [
      "Nasiono wypadło przy zderzeniu.",
      "Wtedy woda zmoczyłaby też miejsce po nasionie."
     ],
     [
      "Jan wyjął nasiono.",
      "Ślad na aksamicie nie zdradza, kto zabrał nasiono."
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
    "q": "W jakiej kolejności rozegrały się zdarzenia?",
    "note": "W Kronice przy każdym zdarzeniu widnieje godzina. Pokwitowanie wystawiono o 11.47.",
    "text": "W chwili, gdy księga zapisuje trzy kreski, Jan odsuwa kosz od wody. Obie dłonie zaciska na uchwycie. Ktoś inny dotyka brzegu szkatułki.",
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
    "note": "Jan pochylony nad koszem wciąż ma przed oczami to, co właśnie się stało.",
    "text": "Na brzegu otwartej szkatułki siada sroka. Szkatułka przechyla się pod jej ciężarem. Nasiono wypada prosto do kosza z bułkami.\n\nJan wyławia z wody pustą szkatułkę. Kiedy się odwraca, sroka siedzi już na latarni nad rzeką. Z tej odległości nie widać, co trzyma w dziobie.",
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
    "note": "Latarnia nad rzeką stoi przy ławce otoczonej różami.",
    "text": "Na wąskiej krawędzi daszka odbiły się trzy przednie palce sroki. Tworzą wachlarz. Najkrótsza kreska jest po lewej, tak jak na kwicie.",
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
    "note": "Co dotykało brzegu szkatułki, gdy nasiono wypadło do kosza?",
    "text": "Gdy nasiono wypadło, sroka trzymała się brzegu szkatułki trzema palcami. Według regulaminu Poczty to ona pokwitowała odbiór przesyłki.",
    "correct": 1,
    "options": [
     [
      "Ślad dzioba sroki.",
      "Sroka sięgnęła dziobem do kosza, gdy nasiono było już wśród bułek."
     ],
     [
      "Odcisk trzech palców sroki.",
      "Kreski na kwicie i na daszku układają się tak samo."
     ],
     [
      "Odcisk palców Jana.",
      "Jan trzymał kosz obiema rękami."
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
    "q": "Który znak pomoże rozpoznać magię złotolista?",
    "note": "Przy opisie złotolista w grymuarze widnieje Odwrócone Słońce. To romb z krótką kreską u dołu.",
    "text": "Na końcu kreski zapala się złota iskra. Wyczuwanie magii pozwoli teraz dostrzec blask nasiona nawet przez szkło.",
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
    "q": "Co połyskuje w dziobie sroki?",
    "note": "Sroka przysiadła na daszku latarni niedaleko fontanny.",
    "text": "Przez wyszczerbioną łuskę przenika złote światło. To nasiono Hilarego! Sroka zrywa się do lotu w stronę gospody.",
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
    "q": "Dokąd leci sroka z nasionem?",
    "note": "Na zachodzie rynku między gospodą a szklarnią widać srokę w locie.",
    "text": "Złoty ślad ciągnie się na północ, nad dachem Apteki aż po Archiwum.",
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
    "q": "Gdzie kończy się złoty ślad?",
    "note": "Sroka przelatuje nad lewym skrajem dachu Archiwum.",
    "text": "Ptak leci ku wieży zegarowej. Blask znika wśród gałązek gniazda nad tarczą zegara.",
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
    "q": "Co kryje się pod jajkami?",
    "note": "Gniazdo leży tuż pod chorągiewką na wieży zegarowej.",
    "text": "Z pękniętej łuski wyrasta pęd złotolista. Korzenie tak ciasno oplotły jajka, że przy próbie wyrwania rośliny skorupki mogłyby pęknąć.",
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
    "q": "Dlaczego złotolist tak szybko wykiełkował?",
    "note": "W gnieździe korzenie dotykają skorupek. Ogrodnik radził przechowywać nasiono w chłodzie.",
    "text": "Ciepło wysiadywanych jaj pobudziło nasiono do wzrostu. Przy każdym jajku na korzeniu widać małe zgrubienie.\n\nW Aptece znają sposób na cofnięcie wzrostu roślin. Gildia wystawia przepustkę.",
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
    "q": "Jak uwolnić jajka, żeby nie uszkodzić skorupek?",
    "note": "W Aptece przy stole z moździerzem aptekarka rozmawia z klientem w kapturze.",
    "text": "Aptekarka ratowała już gniazdo oplecione bluszczem. Kropla Nalewki świtu przywróciła roślinie postać nasiona. Pisklęta wykluły się zdrowe.\n\nRecepta nosi numer A01.",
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
    "q": "Dzięki czemu nalewka rozpozna złotolist?",
    "note": "Recepta leży przy przedniej krawędzi stołu w Aptece, na prawo od rozsypanych ziół.",
    "text": "Z notatek aptekarki\n\n„Szkło pamięta kształt nasiona. Pryzmat wydobędzie z odłamka jego obraz. Tak powstaje esencja echa, dzięki której nalewka zadziała tylko na tę roślinę”.\n\nPotrzeba jeszcze czystej rosy i świeżego liścia księżycowego ziela.",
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
    "q": "Gdzie znaleźć pryzmat?",
    "note": "Między Apteką a Archiwum schodki prowadzą do kryształu w mosiężnej oprawie.",
    "text": "Z oprawy można wyjąć pryzmat światła. Pasuje do dolnego uchwytu na stole badawczym.",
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
    "q": "Gdzie zebrać rosę?",
    "note": "Pod daszkiem studni na rynku rośnie bluszcz. Na liściach lśnią krople.",
    "text": "Rosa z liści ścieka do szklanej rurki. Zebrało się jej dość na jedną porcję nalewki.",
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
    "note": "Na prawo od szklarni, obok trzech buteleczek, stoi donica z gwiaździstymi kwiatami.",
    "text": "To księżycowe ziele. Do nalewki wystarczy jeden świeży liść.",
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
    "q": "Jaki obraz zachował odłamek łuski?",
    "note": "Na stole badawczym jest miejsce na odłamek szkła w górnym uchwycie i pryzmat w dolnym.",
    "text": "Obraz nasiona sprzed kiełkowania kurczy się do rozmiarów kropli i spływa do fiolki. Esencja echa jest gotowa.",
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
    "q": "Czy rosa jest czysta?",
    "note": "Pryzmat pod próbką rosy wykaże, czy z liści przedostał się do niej sok.",
    "text": "Światło przechodzi przez kroplę bez zmiany barwy. Rosa jest czysta.",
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
    "q": "Czy liść jest świeży?",
    "note": "Na pryzmacie pod świeżym liściem powinna pojawić się srebrna smuga.",
    "text": "Sok lśni jak srebro. Żeby zachował swoje właściwości, nie wolno go przegrzać.",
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
    "note": "Recepta A01 podaje temperaturę, moc i kierunek mieszania. Oprócz rosy i ziela potrzebna jest esencja echa z Torby.",
    "text": "Na powierzchni naparu pojawia się obraz nasiona. Nalewka świtu jest gotowa.",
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
    "q": "Czy nalewka uwolni jajka?",
    "note": "W gnieździe na wieży zegarowej korzenie zbiegają się u nasady pędu. Tam wystarczy jedna kropla.",
    "text": "Korzenie odwijają się ze skorupek. Wszystkie jajka są całe.\n\nDo szkatułki wpada złote nasiono. Po chwili słychać jeszcze dwa ciche stuknięcia.",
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
    "q": "Co zobaczy Hilary, gdy otworzy szkatułkę?",
    "note": "Kupiec w berecie stoi przy stoliku na Starym Rynku.",
    "text": "Hilary otwiera szkatułkę. Na aksamicie leżą trzy nasiona.\n\nZ każdego zgrubienia na korzeniu wyrósł osobny pęd, po jednym przy każdym jajku. Nalewka zmieniła każdy z nich w nasiono.",
    "chapter": 9
   }
  ],
  "chapters": [
   [
    "Kwit bez przesyłki",
    "",
    "Kupiec Hilary czekał na kuriera przy szachownicy na Starym Rynku. Tuż przed południem na stoliku usiadł gołąb pocztowy. Do nóżki miał przywiązane pokwitowanie.\n\nWedług Poczty Hilary odebrał przesyłkę o 11.47. Kupiec zarzeka się, że kuriera dziś nawet nie widział.",
    "merchant rook mail dispatch sack post paper",
    ""
   ],
   [
    "Pięć minut na rynku",
    "",
    "O 11.42 Leon minął bramę. Pięć minut później księga odnotowała odbiór paczki.\n\nW strumieniu czasu widać tę samą osobę w kilku miejscach. Jak rozpoznać Leona w tłumie?",
    "heel late",
    ""
   ],
   [
    "Przerwany występ",
    "",
    "Ślady Leona biegną między kuglarzem a trębaczem. Z miejsca, w którym stał trębacz, dobrze widać drogę od bramy.",
    "herald collision hoop drum broom choice pair",
    "Gildia udostępnia Wizję przeszłości. Czar ukazuje zdarzenia oczami świadka."
   ],
   [
    "Zguba na bruku",
    "",
    "Muzyka zagłuszyła wołanie. Za plecami skrzypka ktoś schylił się po zgubę.",
    "coat walk splash box",
    ""
   ],
   [
    "Pusta szkatułka",
    "",
    "Ogrodnik posypał aksamit złotym pyłem, który ciemnieje od wody. Czy w chwili otwarcia szkatułki coś osłoniło tkaninę przed kroplami?",
    "empty velvet clock",
    "Gildia udostępnia Magiczną analizę. Ujawnia ona ślady niewidoczne gołym okiem."
   ],
   [
    "Trzy kreski",
    "",
    "Jan przytrzymywał wieczko, dopóki nie postawił szkatułki przy fontannie. Co się stało, kiedy puścił je, żeby umyć ręce?",
    "thought diary footprint sunSketch",
    "Gildia udostępnia Czytanie myśli. Czar pozwala poznać ostatnie wspomnienie świadka."
   ],
   [
    "Lot nad rynkiem",
    "",
    "Jan widział srokę na latarni. Czy odleciała z nasionem, czy wciąż leży ono w koszu?",
    "lamp inn roof",
    ""
   ],
   [
    "Gniazdo na wieży",
    "",
    "Z dołu widać tylko trzy jajka. Między gałązkami wciąż jednak migocze złote światło.",
    "nest warm herbalist recipe",
    "Gildia udostępnia Badanie zaklęć. Czar ujawnia źródło magicznej mocy."
   ],
   [
    "Pamięć szkła",
    "",
    "Odłamek łuski ze szkatułki jest już w Torbie. Pryzmat przyda się także do sprawdzenia czystości rosy i świeżości ziela.",
    "crystal water herbs essence pureWater herbTest potion seed",
    "Gildia otwiera Pracownię. Stół służy do badania próbek, a butla do warzenia mikstur."
   ],
   [
    "Do rąk własnych",
    "",
    "Hilary wciąż czeka przy szachownicy obok szklarni. Do zmroku zostało dość czasu na posadzenie drzewa.",
    "delivery",
    ""
   ]
  ]
 },
 "02": {
  "title": "Cena świeżości",
  "desc": "Przed Domem Miar zmarł dziś starzec. Marta, portowa rachmistrzyni, rozpoznała w nim swojego brata Iwa.\n\nWczoraj świętowali jego trzydzieste urodziny.",
  "questions": [
   "Czyja pieczęć uruchomiła wagę?",
   "Gdzie rosły lilie, które miały przejąć czas z plomb?",
   "Który przedmiot pozwalał wybrać, kto przejmie czas?",
   "Kto zatwierdził zmianę, wiedząc, ile lat przybędzie Iwowi?"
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
  "ending": "Wiktor mówił prawdę. Gdy Iwo umierał, celnik prowadził licytację. Sąd obejrzał zapis z fontanny. Potem lustrzarka pokazała sędziom, co Wiktor zrobił wcześniej.\n\nUsłyszeli, jak czyta na głos „72 lata”. Widzieli, jak po raz drugi obraca klucz.\n\nWiktora skazano za zabójstwo Iwa i kradzież. Z jego majątku miasto odzyskało pieniądze za osiemnaście fikcyjnych dostaw.\n\nPo rozprawie Marta ułożyła z odłamków gliny mysz z jednym uchem. Na dnie woreczka z dowodami znalazła ogonek, który dorysował jej brat.",
  "steps": [
   {
    "id": "victim",
    "a": "eye",
    "t": "98",
    "need": [],
    "group": "Cztery plomby",
    "q": "Co sprowadziło Iwa do Domu Miar?",
    "note": "Na nabrzeżu między studnią a wielką wagą stoi mężczyzna w berecie. Trzyma otwartą księgę.",
    "text": "08:19 · Z Domu Miar wychodzi starzec z księgą. Wyciąga rękę do Marty i osuwa się na bruk.\n\nZ księgi wypada klucz do sali wag i pismo Rady. Iwo miał sprawdzić, czy w porcie wymieniono zapasy ryb. Po raz pierwszy od osiemnastu lat kontrolę prowadził inspektor spoza Komory celnej."
   },
   {
    "id": "accounts",
    "t": "116",
    "a": "past",
    "q": "Co zaniepokoiło Martę przed kontrolą?",
    "note": "Kobieta z liczydłem zagląda do księgi Iwa przed Domem Miar.",
    "text": "Słowa Marty do Iwa\n\n„Pamiętasz, jak ojciec plombował skrzynie z rybami? Rysowałam w glinie myszy z jednym uchem, a ty dorabiałeś im ogonki. Wczoraj w magazynie widziałam nasze myszy na wszystkich czterech skrzyniach. A tu piszą, że to nowa dostawa”.",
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
    "q": "Ile lat przybyło Iwowi podczas kontroli?",
    "note": "Na okładce księgi Iwa zostały dwa odciski kciuka. Jeden sprzed kontroli, drugi tuż po niej.",
    "text": "Blizna na kciuku potwierdza, że oba odciski należą do Iwa. Z odcisków można odczytać wiek Iwa. Do Domu Miar wszedł jako trzydziestolatek. Kiedy wyszedł, miał sto dwa lata.\n\nPrzy drugim odcisku tkwi okruch gliny ze srebrną nicią i znakiem sadzawki w Ogrodach Popiołu."
   },
   {
    "id": "scale",
    "a": "eye",
    "t": "97",
    "need": [
     "victim"
    ],
    "group": "Cztery plomby",
    "q": "Co mierzy waga w sali kontroli?",
    "note": "W Domu Miar obok wagi z dwiema szalkami leżą trzy odważniki.",
    "text": "W podstawie wagi tkwią odłamki czterech plomb ze znakiem lilii. Nad nimi wyryto instrukcję.\n\nPlomba zatrzymuje czas w skrzyni. Ryby pozostają świeże, a lata spędzone w magazynie gromadzą się w glinie.\n\nInspektor przenosi plomby na wagę. Gdy stawia pieczęć na protokole, plomby pękają. Waga pokazuje, ile lat zebrała każda z nich. Te lata musi przejąć żywa istota.",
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
    "q": "Dokąd powinien trafić czas z plomb?",
    "note": "Na biurku za wagą w Domu Miar leżą dwie księgi. Z większej wystaje zakładka.",
    "text": "Co roku miasto wymienia zapas śledzi na cztery nowe skrzynie po sześćdziesiąt funtów. Czas z każdej plomby powinna przejąć osobna lilia w sadzawce.\n\nWedług księgi cały zapas wymieniono wczoraj. Na dzisiejszym protokole widnieje pieczęć Iwa. Między kartkami leży przepustka do Komory celnej.",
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
    "q": "Co łączy okruch gliny z sadzawką?",
    "note": "Za mostem w Ogrodach Popiołu na sadzawce kwitną cztery lilie.",
    "text": "W każdej łodydze połyskuje srebrna nić taka jak w glinie. Wszystkie cztery biegną pod wodą do owalnego zwierciadła na brzegu.\n\nŻadna z lilii nie postarzała się dziś nawet o dzień."
   },
   {
    "id": "harvest",
    "t": "harvest",
    "a": "deduce",
    "group": "Cztery plomby",
    "q": "Jeśli wszystkie skrzynie zamknięto tego samego dnia, ile lat stały w magazynie?",
    "note": "Iwowi przybyły 72 lata. Lilie nie przejęły ani dnia. Na wadze były cztery plomby.",
    "text": "Każda z czterech plomb oddała po osiemnaście lat. Kiedy ojciec zamykał skrzynie, Iwo miał dwanaście lat. Rysunki, które rozpoznała Marta, pochodzą z tamtego dnia.\n\nDlaczego czas ominął lilie? Przy zwierciadle na brzegu pracuje miejska lustrzarka.",
    "need": [
     "debt",
     "pond"
    ],
    "options": [
     [
      "Rok, jak przewiduje umowa.",
      "Cztery plomby po roku dałyby razem tylko cztery lata."
     ],
     [
      "Osiemnaście lat.",
      "Cztery razy osiemnaście daje siedemdziesiąt dwa."
     ],
     [
      "Siedemdziesiąt dwa lata.",
      "Tyle lat dodałaby Iwowi już pierwsza z czterech plomb."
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
    "q": "Co decyduje o tym, kto przejmie czas z plomb?",
    "note": "Między wózkiem z kwiatami a zwierciadłem na południowy zachód od sadzawki kobieta unosi lusterko.",
    "text": "Z listu lustrzarki do ucznia\n\n„Dla miejskich zapasów strzałkę ustawiamy na »Lilie«. Gdy kupiec sam ręczy za świeżość towaru, wybiera »Podpisujący«. Wtedy cały czas przejmuje ten, kto przyłoży pieczęć do protokołu. Zwierciadło pamięta ustawienie. Do zmiany potrzebny jest klucz. Wisi w szafce z kotwicą za Komorą celną”.\n\nNa odwrocie listu widać znak przywołujący ostatnie odbicie."
   },
   {
    "id": "sunSketch",
    "a": "draw",
    "t": "sun",
    "need": [
     "diary"
    ],
    "group": "Cztery plomby",
    "q": "Który znak przywołuje ostatnie odbicie?",
    "note": "Lustrzarka naszkicowała Odwrócone Słońce. Od dolnego wierzchołka rombu biegnie w dół krótka kreska.",
    "text": "Z małego lusterka pada promień na owalne zwierciadło z kotwicą. W tafli ukazuje się czyjaś dłoń."
   },
   {
    "id": "secret",
    "a": "spark",
    "t": "149",
    "need": [
     "sunSketch"
    ],
    "group": "Cztery plomby",
    "q": "Co widać w zwierciadle w chwili kontroli?",
    "note": "Zwierciadło z kotwicą stoi na południe od sadzawki, na lewo od zegara słonecznego.",
    "text": "08:18 · Brzeg jest pusty. W zwierciadle widać, jak Iwo przykłada pieczęć do protokołu. Pękają cztery plomby. Przy każdej waga pokazuje osiemnaście lat.\n\nStrzałka na oprawie wskazuje słowo „Podpisujący”."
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
    "q": "Dlaczego Iwowi przybyły aż 72 lata?",
    "note": "Zwierciadło wskazuje, kto przejmie czas. Waga pokazuje liczbę lat dla każdej plomby osobno.",
    "text": "Ktoś zmienił ustawienie zwierciadła przed kontrolą. Gdy Iwo przyłożył pieczęć, przejął po osiemnaście lat z każdej skrzyni. Osoba, która przestawiła strzałkę, mogła już być daleko.",
    "correct": 2,
    "options": [
     [
      "Plomby pękły, zanim Iwo przyłożył pieczęć.",
      "W odbiciu widać, że plomby pękły dopiero po przyłożeniu pieczęci."
     ],
     [
      "Iwo przejął czas z jednej plomby, a lilie z pozostałych.",
      "Jedna plomba dodałaby mu tylko osiemnaście lat. Lilie nie przejęły ani dnia."
     ],
     [
      "Zwierciadło skierowało czas z czterech plomb na osobę, która przypieczętowała protokół.",
      "Na protokole widnieje pieczęć Iwa."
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
    "q": "Komu kasjer zapłacił za śledzie?",
    "note": "W Komorze celnej kasjer liczy monety za biurkiem z trzema sakiewkami.",
    "text": "Na rachunku widnieje stempel w kształcie wagi. Całą zapłatę odebrał pełnomocnik dostawcy. Na kopii dla kasy brakuje nazwiska.\n\nWedług instrukcji tragarze mają przybić do każdej skrzyni tabliczkę z numerem przewozu. Tabliczki czekają przy wejściu.",
    "card": 3
   },
   {
    "id": "cord",
    "t": "113",
    "a": "eye",
    "q": "Kto miał przywieźć skrzynie ze śledziami?",
    "note": "Przy wejściu do Komory celnej, poniżej marynarza zwijającego linę, stoją skrzynie przewiązane sznurem.",
    "text": "Pod sznurem tkwią cztery tabliczki z wczorajszą datą i napisem „Śledzie. Bor, przewóz nr 19”. Nadal spina je drut. Żadna nie trafiła na skrzynię z rybami.",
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
    "q": "Co zapisano w księdze przewozów pod numerem 19?",
    "note": "Po lewej stronie Komory celnej, naprzeciw kasjera, leży otwarta księga z dwiema zakładkami.",
    "text": "Przewoźnik Bor miał przywieźć za jednym razem cztery skrzynie śledzi po sześćdziesiąt funtów. Wynajął łódź z jednym wiosłem. Przy śluzie dyżurował marynarz o kuli.\n\nKażdy rejs ma osobny numer. Pod tym samym numerem odbiorca kwituje zapłatę w rejestrze na placu przed Komorą.",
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
    "note": "Za Magazynem między portowym żurawiem a okutym kufrem stoi Bor w pelerynie.",
    "text": "Myśli Bora\n\n„Zawiozłem Róży worek prania i na koniec dorzuciłem własną koszulę. Kwit za przewóz został w kieszeni! Oby jeszcze nie zaczęła prać”."
   },
   {
    "id": "wash",
    "a": "eye",
    "t": "243",
    "need": [
     "pilot"
    ],
    "group": "Ładunek pod płótnem",
    "q": "Co zostało z kwitu Bora?",
    "note": "Na prawo od śluzy, między kanałem a sznurami z bielizną, praczka Róża pochyla się nad balią.",
    "text": "Róża odłożyła kwit na półkę. Wczorajszy rejs z workiem prania ma numer 19. Ten sam co dostawa śledzi.\n\nNa obu dokumentach widnieje taki sam odcisk stempla. Wadze brakuje kawałka lewej szalki."
   },
   {
    "id": "stamp",
    "t": "114",
    "a": "matter",
    "q": "Do kogo należy stempel z wyszczerbioną szalką?",
    "note": "Przed Komorą celną celnik z małą wagą ogląda dzban, który trzyma garncarz.",
    "text": "W wyszczerbieniu stempla Wiktora tkwią włókna z obu dokumentów. Starszy celnik poświadczył i przewóz prania, i dostawę ryb. Czy łódź Bora pomieściłaby oba ładunki?",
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
    "q": "Ile razy Bor wpłynął wczoraj do portu?",
    "note": "Przy wrotach śluzy obok praczki stoi marynarz o kuli.",
    "text": "Marynarz otwiera śluzę. Na rufie łodzi Bora widać worek. Coś na dziobie przykryto płótnem.\n\nZaraz potem cieśle zdejmują korbę do naprawy. To jedyna droga wodna do portu. Do końca dnia nikt już nie przepłynie."
   },
   {
    "id": "draught",
    "t": "106",
    "a": "matter",
    "group": "Ładunek pod płótnem",
    "q": "Co ślad na burcie mówi o wadze ładunku Bora?",
    "note": "Między dwoma pomostami na lewo od szerokiego mostu cumuje łódź z jednym wiosłem.",
    "text": "Kreska na burcie pokazuje, dokąd sięga woda, kiedy oprócz wioślarza łódź wiezie dwieście funtów towaru.\n\nCzar odsłania smugę mułu z wczorajszego przejścia przez śluzę. Ślad biegnie poniżej kreski.",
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
    "q": "Co można ustalić o wczorajszej dostawie śledzi?",
    "note": "Według księgi każda z czterech skrzyń ważyła 60 funtów. Marynarz widział łódź przy śluzie. Na burcie został ślad wody.",
    "text": "Cztery skrzynie ważyłyby 240 funtów. Bor wpłynął do portu raz i wiózł mniej niż 200 funtów.\n\nKtoś wykorzystał numer rejsu z praniem, żeby odebrać pieniądze za ryby, których nie dostarczono.",
    "correct": 1,
    "options": [
     [
      "Wszystkie skrzynie leżały pod płótnem.",
      "Pod takim ciężarem woda sięgałaby powyżej kreski."
     ],
     [
      "Wpis o dostawie czterech skrzyń jest fałszywy.",
      "Ładunek był za lekki, a drugiego rejsu nie było."
     ],
     [
      "Bor przewiózł po dwie skrzynie w dwóch rejsach.",
      "Po pierwszym rejsie śluzę zamknięto do końca dnia."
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
    "q": "Kto złożył skargę w sprawie rejestru?",
    "note": "Przed Komorą celną, między garncarzem a biurkiem z gęsim piórem, stoi pulpit z kotwicą.",
    "text": "Ze skargi złożonej w porcie\n\n„Chciałam sprawdzić, kto odebrał zapłatę za śledzie. Olej zatarł podpis, ale pod palcem wciąż czuję ślad pióra”.\n\nDo skargi Marty dołączono przepustkę do Archiwum. Po powodzi archiwistka Anna odtworzyła tam zapisy z zalanych ksiąg."
   },
   {
    "id": "archive",
    "a": "eye",
    "t": "17",
    "need": [
     "stand"
    ],
    "group": "Podpis pod plamą",
    "q": "Jak Anna odczytała zatarte pismo?",
    "note": "W Archiwum na Starym Rynku, między drabiną a beczułką z mapami, kobieta niesie zwoje.",
    "text": "Z zapisków Anny\n\n„Sporządziłam atrament, który wypełnia tylko rowki po piórze. Znów widać całe zdania. Przepis ma kartograf. Trzyma go pod planem rzeki”.",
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
    "note": "Na stole kartografa w Archiwum obok klepsydry leży mapa ze zwiniętym prawym brzegiem.",
    "text": "Z przepisu Anny na Atrament prawdy\n\n„Czystą rosę zbieram pod daszkiem studni w ogrodzie na Wzgórzu Kolegium. Żeby atrament nabrał mocy, potrzebuję jeszcze pryzmatu. Stoi przed Laboratorium”.\n\nKarta nosi numer A02.",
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
    "q": "Czy przy studni została czysta rosa?",
    "note": "W ogrodzie przy zachodnim moście na Wzgórzu Kolegium stoi studnia z daszkiem. Obok widać dwa dzbany.",
    "text": "Z liści pod daszkiem rosa spływa do glinianego dzbana. Zebrało się jej dość na jedną porcję Atramentu prawdy."
   },
   {
    "id": "crystal",
    "a": "eye",
    "t": "76",
    "need": [
     "bonusRecipe"
    ],
    "group": "Podpis pod plamą",
    "q": "Jak rozpoznać pryzmat Anny?",
    "note": "Na prawo od Łuku Gwiazd przed Laboratorium stoi szklany słup na niskim postumencie.",
    "text": "U podstawy słupa tkwi mały pryzmat z imieniem Anny i wyrytą strzałką. Gdy strzałka wskazuje słońce, na stół pada pas fioletowego światła."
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
    "q": "Jak powstaje Atrament prawdy?",
    "note": "Na karcie A02 Anna opisała, kiedy podgrzać rosę i w którą stronę mieszać wywar.",
    "text": "W fioletowym świetle rosa ciemnieje. Kropla atramentu na próbnej kartce wypełnia ślady po piórze. Litery znów są czytelne.\n\nPod plamą w rejestrze przed Komorą celną zachowały się podobne ślady."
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
    "note": "Na prawo od pulpitu skarg przed Komorą celną stoi biurko z kotwicą. Obok gęsiego pióra leży rejestr.",
    "text": "Spod plamy wyłania się podpis Wiktora. Celnik zatwierdził dostawę i sam odebrał pieniądze w imieniu dostawcy.\n\nW siedemnastu wcześniejszych rocznikach widnieje ten sam podpis. Co roku Wiktor przepisywał na rachunek numer cudzego rejsu. Jako starszy celnik mógł potwierdzić wymianę zapasów bez otwierania skrzyń."
   },
   {
    "id": "clerk",
    "a": "spirit",
    "t": "116",
    "need": [
     "signature"
    ],
    "group": "Świadkowie z rynku",
    "q": "Dlaczego Marta wątpi, że Wiktor zabił Iwa?",
    "note": "Przed Domem Miar tuż obok Iwa stoi Marta z liczydłem.",
    "text": "Zeznanie Marty\n\n„Czekałam na lekarza, kiedy podbiegła do nas Lea. Poznałam ją po ciemnym welonie. Wciąż trzymała w ręku kwit z licytacji na rynku. Przecież tę licytację prowadził Wiktor. Może wciąż tam był, gdy umierał Iwo?”"
   },
   {
    "id": "widow",
    "a": "spirit",
    "t": "111",
    "need": [
     "clerk"
    ],
    "group": "Świadkowie z rynku",
    "q": "Kiedy Lea widziała Wiktora?",
    "note": "Za mostkiem przy młynie, powyżej ławki nad kanałem, stoi kobieta w długim welonie.",
    "text": "Zeznanie Lei\n\n„Po trzecim uderzeniu młotka zapłaciłam Wiktorowi za łódź. Wzięłam kwit i pobiegłam na nabrzeże. Iwo już leżał na bruku. Potem zostawiłam kwit dla strażnika pod ławką w mojej łodzi. Tej z jednym wiosłem”."
   },
   {
    "id": "screen",
    "a": "eye",
    "t": "106",
    "need": [
     "widow"
    ],
    "group": "Świadkowie z rynku",
    "q": "Jak ustalić dokładną godzinę sprzedaży?",
    "note": "Łódź, którą do wczoraj wynajmował Bor, cumuje między pomostami na zachód od szerokiego mostu.",
    "text": "Kwit potwierdza, że Wiktor sprzedał dziś łódź Lei. Brakuje godziny.\n\nPouczenie na odwrocie kwitu\n\n„Na wypadek sporu fontanna na Starym Rynku zachowuje obraz i głosy od pierwszej oferty do ostatniego uderzenia młotka”."
   },
   {
    "id": "fountain",
    "a": "past",
    "t": "13",
    "need": [
     "screen"
    ],
    "group": "Świadkowie z rynku",
    "q": "Kiedy Wiktor prowadził licytację?",
    "note": "Fontanna stoi na skraju Starego Rynku między studnią a mostem. Obok leży otwarta szkatułka.",
    "text": "08:14 · Wiktor przyjmuje pierwszą ofertę. O 8.23 trzecim uderzeniem młotka kończy licytację. Łódź kupuje Lea. Przez całe dziewięć minut w wodzie widać twarz celnika."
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
    "q": "Kto miał klucz do zwierciadła przed kontrolą?",
    "note": "Za Komorą celną, między rybakami a żurawiem, mężczyzna pokazuje szafkę z kotwicą.",
    "text": "07:25 · Wiktor zabiera jedyny klucz do zwierciadła. Oddaje go o 7.55. Do chwili śmierci Iwa nikt więcej nie otwiera szafki.\n\nDroga do sadzawki i z powrotem zajmuje dwadzieścia minut."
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
    "q": "Jak wyglądała ostatnia godzina życia Iwa?",
    "note": "Godziny zachowały się w obrazach z portu, Starego Rynku i Ogrodów Popiołu.",
    "text": "Wiktor oddał klucz przed rozpoczęciem licytacji. Kiedy pękły plomby, przyjmował już oferty na rynku. Minutę później Iwo upadł przed Domem Miar. Licytacja jeszcze trwała."
   },
   {
    "id": "alibi",
    "a": "deduce",
    "t": "alibi",
    "need": [
     "clock"
    ],
    "group": "Świadkowie z rynku",
    "q": "Czy alibi Wiktora wyklucza jego udział w śmierci Iwa?",
    "note": "Fontanna zachowała obraz licytacji. Lustrzarka opisała, co się dzieje po odejściu od zwierciadła.",
    "text": "Wiktor był na licytacji, gdy pękły plomby. Mógł jednak przestawić zwierciadło dużo wcześniej. Wystarczyło poczekać, aż Iwo przyłoży pieczęć.\n\nCzy celnik wiedział, co stanie się z Iwem? Na głazie przy Domu Miar wyryto zasady obsługi zwierciadła.",
    "correct": 0,
    "options": [
     [
      "Wiktor mógł przygotować pułapkę przed licytacją.",
      "Zwierciadło pamięta ustawienie. Czar uruchamia pieczęć."
     ],
     [
      "Wiktor nie zdążyłby dojść do sadzawki i wrócić.",
      "Miał klucz przez pół godziny. Droga w obie strony zajmuje dwadzieścia minut."
     ],
     [
      "Wiktor musiałby być przy zwierciadle, gdy pękły plomby.",
      "Z listu wynika, że po zmianie ustawienia można odejść."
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
    "q": "Co widać w zwierciadle przed zatwierdzeniem zmiany?",
    "note": "Na prawo od wielkiej wagi przed Domem Miar leży głaz. Spod bluszczu widać fragment runy.",
    "text": "Napis przy Domu Miar\n\n„Po pierwszym obrocie klucza zwierciadło odczyta przez srebrne nici czas z plomb. Pokaże, kto go przejmie i o ile lat się postarzeje. Drugi obrót zatwierdzi zmianę”.\n\nOprawa zachowuje też obraz osoby, która zatwierdziła zmianę. Chroni go Pieczęć zmierzchu z karty R01."
   },
   {
    "id": "sealSketch",
    "a": "draw",
    "t": "seal",
    "need": [
     "runes"
    ],
    "group": "Świadkowie z rynku",
    "q": "Jaki znak odsłania runy na głazie?",
    "note": "Pod napisem widać Znak zamknięcia. Dwie ukośne kreski łączą na krzyż końce dwóch pionowych linii.",
    "text": "Na przecięciu kresek błyska iskra. Pod bluszczem widać trzy zagłębienia. W pierwszym majaczy zarys runy Pieczęci zmierzchu."
   },
   {
    "id": "learned",
    "a": "learnRune",
    "t": "R01",
    "need": [
     "sealSketch"
    ],
    "group": "Świadkowie z rynku",
    "q": "W jakiej kolejności układają się runy Pieczęci zmierzchu?",
    "note": "Na karcie R01 widać trzy runy. Kreska na pierwszej pasuje do ukośnego nacięcia w kamieniu.",
    "text": "Runy rozbłyskują po kolei. Pod nimi ukazuje się kotwica jak na zwierciadle w Ogrodach Popiołu. Pieczęć zmierzchu otwiera dostęp do ukrytego odbicia."
   },
   {
    "id": "sealed",
    "a": "thread",
    "t": "149",
    "need": [
     "learned"
    ],
    "group": "Świadkowie z rynku",
    "q": "Kto obrócił klucz i co zobaczył przed drugim obrotem?",
    "note": "Nad kotwicą w oprawie zwierciadła przy sadzawce jest dziurka od klucza. Odczytanie zapisu kosztuje dwa punkty many.",
    "text": "W tafli pojawia się Wiktor. Czyta na głos pismo Rady. Protokół opieczętuje osobiście inspektor Iwo.\n\nCelnik przestawia strzałkę z lilii na „Podpisujący”. Obraca klucz. Na szkle pojawia się napis „72 lata”. Wiktor przeciera taflę rękawem i odczytuje liczbę na głos.\n\nPotem obraca klucz po raz drugi."
   }
  ],
  "beats": {
   "victim": "Zeznanie Marty\n\n„Mój brat Iwo miał wczoraj trzydzieste urodziny. Dziś przed Domem Miar umarł mi na rękach jako starzec. Poznałam go po bliźnie na kciuku. Sama wyciągałam mu z palca haczyk”.\n\nW strumieniu czasu Iwo i Marta wciąż stoją nad otwartą księgą na nabrzeżu.",
   "cash": "Według księgi wczoraj do portu przypłynęły cztery nowe skrzynie śledzi. Skąd na nich rysunki sprzed lat?\n\nW kasie Komory celnej powinien być rachunek.",
   "stand": "W rejestrze przewozów przed Komorą celną pod numerem 19 widnieje kwota za dostawę ryb. Plama oleju zasłania podpis odbiorcy pieniędzy. Ktoś już złożył w tej sprawie skargę.",
   "clerk": "Kontrola Iwa mogła ujawnić, że Wiktor od lat okrada miasto. Celnik miał powód, by uciszyć inspektora.\n\nJednak Marta przypomniała sobie coś, co przemawia na korzyść Wiktora."
  }
 },
 "03": {
  "title": "Pogrzeb pana Erazma",
  "desc": "Mistrz ognia Erazm prosi Gildię Czasu o pomoc. Dziś rano ktoś odebrał mu moc.\n\nDo listu dołączył własny nekrolog. Pogrzeb ma się odbyć w południe.",
  "questions": [
   "Pod którym dzwonkiem złożono nekrolog Erazma?",
   "Dźwięk którego dzwonu złamał pieczęć testamentu?",
   "Kto upozorował śmierć Erazma, żeby wykraść jego moc?",
   "Kto złapał płomień, gdy rozbiła się lampka?"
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
  "ending": "Gdy czas znów ruszył, straż zatrzymała Klemensa. W południe pod Świątynią wpadł też kupiec z huty. Miał przy sobie tysiąc koron.\n\nW Lecznicy Teo sam podłożył drewno do pieca przy łóżku siostry. Erazm pstryknął palcami. Ogień zapłonął od razu.\n\nJeszcze tego dnia mistrz podpisał poprawkę do testamentu, o którą prosiła Ina. Odtąd jego pieczęć miała sprawdzać podpis lekarza na świadectwie zgonu.",
  "steps": [
   {
    "id": "master",
    "t": "50",
    "a": "eye",
    "need": [],
    "group": "Ostatnia wola mistrza",
    "q": "Co błyszczy na palcach mistrza?",
    "note": "Przed Gabinetem stoi mag w gwiaździstej szacie. Obok dziewczyna zamiata bruk.",
    "text": "Z palców Erazma sypią się drobiny srebra. Dziewczyna zgarnia je miotłą razem z kurzem."
   },
   {
    "id": "dust",
    "t": "222",
    "a": "matter",
    "need": [
     "master"
    ],
    "group": "Ostatnia wola mistrza",
    "q": "Skąd się wzięło srebro na dłoniach Erazma?",
    "note": "W witkach miotły utkwiły większe kawałki srebra.",
    "text": "Czar łączy drobiny w łuk z fragmentem napisu. To część pieczęci. Reszta tkwi w oprawie uskrzydlonego kryształu."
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
    "q": "Co chroniła pieczęć?",
    "note": "Kryształ ze skrzydłami widać na prawo od dziewczyny z miotłą.",
    "text": "Na pieczęci widnieje napis „Ostatnia wola Erazma z Wroniego Brodu”.\n\nPieczęć pękła na pół. Na jednej połówce widać świeżą rysę po okutym końcu laski. Taką laskę trzyma postać w kapturze."
   },
   {
    "id": "staff",
    "t": "57",
    "a": "spirit",
    "need": [
     "glass"
    ],
    "group": "Ostatnia wola mistrza",
    "q": "Kto trzyma okutą laskę?",
    "note": "Postać w kapturze stoi między szermierzami a małą balistą.",
    "text": "To Ina, uczennica Erazma. Pamięta, jak na dźwięk dzwonu pobiegła do kryształu. Jej laska i pieczęć odbiły się w klepsydrze z gwiazdą."
   },
   {
    "id": "sand",
    "t": "357",
    "a": "past",
    "need": [
     "staff"
    ],
    "group": "Ostatnia wola mistrza",
    "q": "Czy to Ina rozbiła pieczęć?",
    "note": "Klepsydra z gwiazdą stoi przy zwojach, między Gabinetem a posągiem astronoma.",
    "text": "07:03 · Pieczęć już leży w dwóch kawałkach. Ina podważa jeden z nich laską. Okucie rysuje srebro.\n\nNa spodzie widnieje znak dzwonka z gwiazdą. Właśnie tam zgłoszono śmierć Erazma."
   },
   {
    "id": "tune",
    "t": "407",
    "a": "past",
    "need": [
     "sand"
    ],
    "group": "Ostatnia wola mistrza",
    "q": "Co widać w chwili zgłoszenia zgonu?",
    "note": "Dzwonek z gwiazdą wisi przy muzykach, na lewo od wieży Dzwonu Szkła.",
    "text": "06:40 · Ktoś wsuwa nekrolog Erazma pod dzwonek. Widać tylko dłoń w skórzanej rękawicy. Przy kciuku lśnią trzy mosiężne nity.\n\nProfesor Neri czyta nazwisko i blednie.\n\n„Erazm? Przecież wczoraj wydałem mu w Bibliotece odpis testamentu!”"
   },
   {
    "id": "scholar",
    "t": "59",
    "a": "spirit",
    "need": [
     "tune"
    ],
    "group": "Ostatnia wola mistrza",
    "q": "Kto jeszcze pytał o testament?",
    "note": "Przed Biblioteką profesor Neri w spiczastym kapeluszu rozmawia z mężczyzną z fajką.",
    "text": "Wspomnienie profesora Neriego\n\n„Wczoraj wydałem odpis Erazmowi, a potem Inie. Widziałem, jak dopisała coś przy swoim nazwisku w rejestrze”.\n\nRejestr ma teraz bibliotekarz przy fontannie."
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
    "note": "Bibliotekarz ze stosem ksiąg stoi na prawo od fontanny na Wzgórzu Kolegium.",
    "text": "Ina poprosiła o zmianę testamentu. List ma prawniczka w czytelni. W rejestrze czeka na Gildię przepustka do Biblioteki."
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
    "note": "Prawniczka siedzi sama po lewej stronie czytelni. Z jej książki wystaje list.",
    "text": "Z listu Iny do prawniczki\n\n„Mistrz zapisał swój ogień Lecznicy. Czy pieczęć mogłaby sprawdzać podpis lekarza na świadectwie zgonu, zanim uwolni moc?”\n\nPrawniczka dopisała, że potrzeba zgody Erazma. Przywołała przepis z księgi na pulpicie.",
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
    "q": "Kiedy pieczęć uwalnia moc?",
    "note": "Na podwyższeniu pod wysokim oknem Biblioteki leży otwarta księga praw.",
    "text": "Dzwonek przekazuje nazwisko z nekrologu do portu. Dzwonnik musi sprawdzić podpis lekarza na świadectwie zgonu. Dopiero wtedy wolno mu trzy razy uderzyć w Dzwon Mgły.\n\nPieczęci wystarczy sam dźwięk. Po trzecim uderzeniu pęka, uwalnia moc i osypuje dłonie maga srebrem.",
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
    "q": "Co wiadomo na pewno o Inie?",
    "note": "List wyjaśnia zamiary Iny. W klepsydrze widać, co zrobiła przy krysztale.",
    "text": "Ina chciała zabezpieczyć testament mistrza. Kiedy podważyła laską kawałek pieczęci, srebro było już pęknięte.\n\nGildia uzyskała dostęp do nagrań w Domu Echa.",
    "options": [
     [
      "Ina rozbiła pieczęć laską.",
      "Gdy Ina dotknęła pieczęci, obie połówki leżały już osobno."
     ],
     [
      "Ina chciała przejąć ogień mistrza.",
      "Ogień miała dostać Lecznica. Ina prosiła jedynie o dodatkowe zabezpieczenie."
     ],
     [
      "Ina czytała testament i dotknęła pękniętej pieczęci.",
      "Potwierdzają to rejestr odpisów i obraz w klepsydrze."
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
    "q": "Co odtworzono o siódmej w Domu Echa?",
    "note": "Pośrodku sali przy tubie widać szklaną płytę pod igłą aparatu.",
    "text": "Na płycie nagrano jedno uderzenie dzwonu i szczekanie psa. Przy trzecim szczeknięciu igła zgrzyta i zapada cisza.\n\nZegar aparatu nastawiono na siódmą. W fotelu przy korbie coś błyszczy.",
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
    "q": "Jaki ślad został w fotelu przy aparacie?",
    "note": "Fotel przed stołem ma wysokie oparcie i rozdartą tapicerkę.",
    "text": "Na gwoździu tkwi strzępek skóry z mosiężnym nitem. Takie same nity widać na rękawicy przy dzwonku.\n\nPod poduszką leżą kwit za nagranie próby Dzwonu Mgły i przepustka do dzwonnicy na Nabrzeżu.",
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
    "q": "Czy Dzwon Mgły rzeczywiście dziś zadzwonił?",
    "note": "Na środku dzwonnicy wisi dzwon z wizerunkiem żaglowca.",
    "text": "07:00 · Portowy skryba słyszy trzy uderzenia. Po każdym ktoś jakby kaszle.\n\nSerce dzwonu łączy z jego ścianą cienka pajęczyna. Ani jedna nić nie pękła.",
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
    "q": "Co unieruchomiło dzwon?",
    "note": "Lina zwisa ze środka Dzwonu Mgły. Jej zwinięty koniec leży na posadzce.",
    "text": "Po wczorajszej próbie linę przywiązano do uchwytu w posadzce. Plomba na węźle jest cała.\n\nNa czas remontu sygnały do portu nadaje Dom Echa. Dźwięk płynie rurą pod fontanną na Starym Rynku.",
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
    "note": "Woda w fontannie na Starym Rynku pamięta poranne dźwięki.",
    "text": "Woda powtarza trzy uderzenia dzwonu. Po każdym słychać psa. Za każdym razem ten sam zgrzyt urywa trzecie szczeknięcie w połowie."
   },
   {
    "id": "voice",
    "t": "voice",
    "a": "deduce",
    "need": [
     "fountain"
    ],
    "group": "Trzy uderzenia",
    "q": "Jak wywołano trzy uderzenia dzwonu?",
    "note": "Po każdym uderzeniu słychać dokładnie ten sam odgłos w tle.",
    "text": "O siódmej aparat trzy razy odtworzył tę samą płytę. Po trzecim uderzeniu pieczęć pękła. Ktoś, kto nastawił zegar, mógł już czekać na ogień w innym miejscu.\n\nGdy pęka pieczęć, lira w Domu Echa powtarza słowa testamentu.",
    "options": [
     [
      "Aparat trzy razy odtworzył to samo nagranie.",
      "Woda i płyta zachowały to samo szczekanie i zgrzyt igły."
     ],
     [
      "Dzwonnik odwiązał linę i znów ją związał.",
      "Plomba na węźle i pajęczyna w dzwonie są całe."
     ],
     [
      "Dzwon uderzył raz, a echo powtórzyło dźwięk.",
      "Echo cichłoby z każdym powtórzeniem. Wszystkie trzy uderzenia były równie głośne."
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
    "q": "Gdzie miał zapłonąć ogień mistrza?",
    "note": "W Domu Echa wysoko nad stołem, między gałązkami wawrzynu, wisi lira.",
    "text": "Z najniższej struny dobiega głos Erazma.\n\n„Zapisuję mój ogień Lecznicy. Niech zapłonie w lampionie z półksiężycem przed wejściem, na pierwszym knocie od góry”.\n\nPod struną lśni znak Odwróconego Słońca. Pozwala odnaleźć ogień mistrza.",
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
    "q": "Jaki ślad zostawił ogień Erazma?",
    "note": "Na lirze widać romb. Z dolnego wierzchołka biegnie w dół krótka kreska.",
    "text": "Ten sam znak rozświetla klosz lampionu przed Lecznicą w Ogrodach Popiołu."
   },
   {
    "id": "secret",
    "t": "354",
    "a": "spark",
    "need": [
     "sunSketch"
    ],
    "group": "Trzy uderzenia",
    "q": "Gdzie trafił ogień pod kloszem?",
    "note": "Lampion z półksiężycem stoi między chłopcem na stołku a pomocnikiem z płótnem.",
    "text": "07:01 · Nad grubym knotem lampionu wisi mała szklana lampka. Zapala się tylko jej cienki knot. Gruby pozostaje biały.\n\nKtoś wyjmuje lampkę gołą ręką. Szkło parzy. Lampka spada na bruk i rozbija się. Drzwi Lecznicy otwierają się od środka."
   },
   {
    "id": "clock",
    "t": "407,142,354,357",
    "a": "timeline",
    "need": [
     "secret"
    ],
    "group": "Trzy uderzenia",
    "q": "Ile czasu minęło od zgłoszenia zgonu do zapłonu?",
    "note": "W Kronice są cztery godziny. Dwie z nich pochodzą ze Wzgórza Kolegium.",
    "text": "Minęło 21 minut. Sprawca miał czas nastawić zegar i dojść do Lecznicy. Ina dotknęła pieczęci dwie minuty po rozbiciu lampki."
   },
   {
    "id": "wick",
    "t": "wick",
    "a": "deduce",
    "need": [
     "clock"
    ],
    "group": "Trzy uderzenia",
    "q": "Po co ktoś zawiesił drugą lampkę?",
    "note": "Pod kloszem widać dwa knoty. Erazm wskazał w testamencie tylko jeden.",
    "text": "Sprawca znał słowa „na pierwszym knocie od góry”. Zawiesił lampkę nad knotem lampionu, żeby wynieść w niej cały ogień Erazma.",
    "options": [
     [
      "Żeby podzielić ogień między oba knoty.",
      "Dolny knot pozostał biały. Cały ogień trafił do lampki."
     ],
     [
      "Żeby przejąć cały ogień w przenośnej lampce.",
      "Knot lampki był pierwszy od góry."
     ],
     [
      "Żeby powstrzymać wykonanie testamentu.",
      "Ogień zapłonął dokładnie tam, gdzie wskazał Erazm."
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
    "q": "Kto był w Lecznicy tuż przed wypadkiem?",
    "note": "Między łóżkami a wózkiem z lekarstwami dyżurna niesie miskę.",
    "text": "Z raportu dyżurnej\n\n„Przed siódmą przyszedł fachowiec z drabiną. Wymienił knot w lampie nad łóżkiem. Zostawił rękawicę na łóżku przy kwiatach. Szłam za nim, gdy usłyszałam brzęk szkła i krzyk. Otworzyłam drzwi. Kobieta z bukietem pochylała się nad Teo, bratem naszej małej pacjentki”.",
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
    "q": "Co zdradza rękawica zostawiona w sali?",
    "note": "Przy łóżku pod tylną ścianą stoi wazon z kwiatami. Spod poduszki wystaje mankiet.",
    "text": "Przy kciuku zostały dwa mosiężne nity. Do rozdarcia po trzecim pasuje strzępek skóry z fotela w Domu Echa.\n\nNa mankiecie wyszyto literę K. Na hafcie osiadł jasny pył, taki jak na parawanie.",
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
    "note": "Dziewczynka na łóżku trzyma na kolanach rysunek.",
    "text": "Mała narysowała lekarza w masce z długim dziobem. Pod spodem dopisała kilka słów.\n\n„Doktor Kos trzyma Teo za rękę. Mówi, że musi biec po pomoc do Kolegium”.",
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
    "q": "Co zostawiło na parawanie dwie smugi pyłu?",
    "note": "Parawan z haftowanymi roślinami stoi na prawo od wózka z lekami.",
    "text": "O płótno otarły się nogi drabiny. Na jednej było mosiężne okucie, na drugiej bandaż w kratkę. Skrawek bandaża zaczepił się o haft.",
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
    "note": "Przy parawanie sanitariuszka z torbą sprawdza opatrunek pacjentki.",
    "text": "W torbie leży notatka z pralni. Len w kratkę skurczył się w praniu. Zabrał go pomocnik, który roznosi pościel.",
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
    "q": "Czyją drabinę owinięto płótnem w kratkę?",
    "note": "Przed Lecznicą młodzieniec dźwiga stos poskładanej pościeli.",
    "text": "Zeznanie pomocnika z pralni\n\n„Nasz latarnik Klemens przyniósł chwiejną drabinę. Jedna noga była krótsza. Owinąłem ją przed świtem lnem w kratkę. Miał dziś robotę przy Lecznicy i Świątyni”."
   },
   {
    "id": "witness",
    "t": "260",
    "a": "past",
    "need": [
     "nurse"
    ],
    "group": "Pod oknami Lecznicy",
    "q": "Co widziała kobieta z bukietem?",
    "note": "Przed Lecznicą kobieta z kwiatami pochyla się nad chłopcem na stołku.",
    "text": "Mężczyzna na drabinie upuszcza lampkę. Gdy szkło rozbija się o bruk, Teo łapie płomień w gołą dłoń. Krzyczy z bólu.\n\nDopiero wtedy z Lecznicy wybiega lekarz w masce z dziobem. Mężczyzna z drabiną znika za rogiem."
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
    "q": "Kogo ślady łączą z nekrologiem, nagraniem i lampką?",
    "note": "Litera K pasuje do dwóch osób. Kto był przy lampionie przed krzykiem Teo?",
    "text": "Klemensa zdradził len w kratkę na nodze drabiny. Na rękawicy miał trzy nity, gdy składał nekrolog. Jeden zgubił w Domu Echa, a samą rękawicę zostawił w Lecznicy.\n\nLatarnika widziano później przy Świątyni. Doktor Kos pobiegł do fontanny na Wzgórzu Kolegium.",
    "options": [
     [
      "Doktora Kosa. Siostra Teo widziała go przy bracie.",
      "Doktor wybiegł z Lecznicy dopiero na krzyk Teo."
     ],
     [
      "Pomocnika z pralni. To on miał len w kratkę.",
      "Pomocnik owinął lnem cudzą drabinę."
     ],
     [
      "Latarnika Klemensa. To jego drabina otarła się o parawan.",
      "Dyżurna widziała, jak mężczyzna z drabiną zostawił rękawicę. Pomocnik rozpoznał drabinę Klemensa."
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
    "q": "Skąd Klemens znał testament i po co mu był ogień?",
    "note": "Przy ścianie Świątyni w Ogrodach Popiołu latarnik stoi na drabinie z drugą lampą.",
    "text": "W torbie latarnika leży próbny wydruk nekrologu. Do zlecenia naprawy lampionu Kolegium dołączyło fragment testamentu o położeniu knota.\n\nNa dnie torby jest umowa z hutą szkła. Za ogień, który ogrzeje piece bez opału, kupiec zapłaci Klemensowi tysiąc koron. Ma przyjść w południe pod Świątynię. Zapasowa lampa jest pusta."
   },
   {
    "id": "doctor",
    "t": "84",
    "a": "spirit",
    "need": [
     "proof"
    ],
    "group": "Pod oknami Lecznicy",
    "q": "Dlaczego doktor Kos szuka pomocy magów?",
    "note": "Na prawo od fontanny na Wzgórzu Kolegium mężczyzna w masce z dziobem trzyma fiolkę.",
    "text": "Myśli doktora Kosa\n\n„W nadgarstku Teo wyczułem dwa tętna. Serce chłopca bije dziewięćdziesiąt razy na minutę. Czyje bije sześćdziesiąt?”\n\nKropla potu Teo w fiolce pulsuje w wolniejszym rytmie. Brama Snów pamięta tętno każdego maga, który spisał testament."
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
    "q": "Skąd wzięło się drugie tętno Teo?",
    "note": "Bramę Snów na południowym wschodzie Ogrodów wieńczy uskrzydlony klejnot.",
    "text": "Przy każdym drgnieniu kropli na bramie rozbłyska imię Erazma. Drugie tętno należy do mistrza. To jego serce podtrzymuje iskrę w dłoni Teo.\n\nOd bramy do szczeliny w bruku biegnie smuga światła."
   },
   {
    "id": "tear",
    "t": "192",
    "a": "matter",
    "need": [
     "gate"
    ],
    "group": "Pod oknami Lecznicy",
    "q": "Co grozi Teo, gdy zgaśnie światło w szczelinie?",
    "note": "Na lewo od Bramy Snów, u stóp obelisku, pęknięcie przecina kilka płyt bruku.",
    "text": "Przez szczelinę płynie do iskry ciepło z serca Erazma. Gdy na chwilę ten strumień słabnie, iskra zaczyna odbierać ciepło chłopcu. Na jego palcach pojawia się szron.\n\nJeśli zamkniemy szczelinę za wcześnie, Teo zamarznie."
   },
   {
    "id": "rescue",
    "t": "rescue",
    "a": "deduce",
    "need": [
     "tear"
    ],
    "group": "Pod oknami Lecznicy",
    "q": "Jak zwrócić moc mistrzowi bez narażania Teo?",
    "note": "Zamknięcie szczeliny odetnie dopływ ciepła od Erazma.",
    "text": "Najpierw iskra musi opuścić dłoń Teo. Dopiero wtedy można zamknąć szczelinę.\n\nDo fiolki doktor Kos przywiązał klucz do Apteki na Starym Rynku i kartkę.\n\n„Receptę dla Teo zostawiłem przy moździerzu”.",
    "options": [
     [
      "Najpierw uwolnić iskrę z dłoni, potem zamknąć szczelinę.",
      "Ciepło mistrza ochroni chłopca, zanim iskra opuści dłoń."
     ],
     [
      "Zamknąć szczelinę, zanim iskra urośnie.",
      "Bez ciepła od Erazma iskra zacznie wyziębiać dłoń Teo."
     ],
     [
      "Rozbić drugą lampę Klemensa.",
      "Zapasowa lampa jest pusta. Iskra tkwi w dłoni Teo."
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
    "q": "Jak doktor Kos zamierza uwolnić iskrę?",
    "note": "Przy kamiennym moździerzu na stole w Aptece leży kartka z imieniem Teo.",
    "text": "Z recepty doktora Kosa\n\n„Nalewka świtu, przepis A01. Jedna kropla na dłoń Teo. Iskra wróci do szkła, w którym płonęła”.\n\nPotrzebne są rosa z okolic skalnego źródła, księżycowe ziele i esencja echa. Pryzmat z Ogrodów pozwoli wydobyć esencję z odłamka, w którym widać płomień.",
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
    "q": "Czy w odłamku pozostał obraz płomienia?",
    "note": "Na bruku między stołkiem Teo a lampionem lśni odłamek grubej podstawy lampki.",
    "text": "W szkle widać płomień, a na jego tle twarz i dłoń Teo. Do nalewki potrzebny jest sam obraz ognia."
   },
   {
    "id": "water",
    "t": "191",
    "a": "eye",
    "need": [
     "recipe"
    ],
    "group": "Ciepło dłoni",
    "q": "Gdzie przy źródle zachowała się rosa?",
    "note": "Na wschodzie Ogrodów, na północ od Bramy Snów, bije źródło.",
    "text": "Na mchu pod skalną półką wciąż lśni rosa. Starczy na jedną porcję, o ile krople nie zachowały żadnych wspomnień."
   },
   {
    "id": "herbs",
    "t": "154",
    "a": "eye",
    "need": [
     "recipe"
    ],
    "group": "Ciepło dłoni",
    "q": "Po czym poznać księżycowe ziele?",
    "note": "Przed Oranżerią obok konewki stoi donica. Wśród wąskich liści widać dwie tabliczki.",
    "text": "Spód liścia pokrywa srebrny meszek. Ogrodnik zapisał na tabliczce, że sok ze świeżych liści chroni przed oparzeniem."
   },
   {
    "id": "crystal",
    "t": "156",
    "a": "eye",
    "need": [
     "recipe"
    ],
    "group": "Ciepło dłoni",
    "q": "Jak pryzmat odsłania przeszłość?",
    "note": "Między Oranżerią a ogrodnikiem przy różach stoi pryzmat na mosiężnej stopce.",
    "text": "Z lewej widać rozkwitłą różę. Prawa ścianka pokazuje ten sam kwiat, gdy był jeszcze pąkiem. Stopka pasuje do dolnego uchwytu stołu w Pracowni."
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
    "q": "Jak oddzielić obraz ognia od odbicia Teo?",
    "note": "Odłamek lampki pasuje do górnego uchwytu nad pryzmatem.",
    "text": "Twarz i dłoń Teo znikają. Zostaje sam płomień w lampce. Jego obraz zamyka się w złotej kropli esencji echa."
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
    "q": "Czy rosa zachowała cudze wspomnienia?",
    "note": "Kropla rosy nad pryzmatem powinna przepuszczać czyste światło.",
    "text": "Nie widać śladu mchu ani skały. Rosa przyjmie tylko obraz z esencji echa."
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
    "note": "Pryzmat skupia światło na liściu. Świeże ziele zatrzyma żar.",
    "text": "Meszek ciemnieje pod promieniem. Druga strona liścia pozostaje chłodna. Sok ochroni dłoń Teo."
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
    "q": "Jak zachować obraz ognia w nalewce?",
    "note": "Na karcie A01 podano temperaturę, kierunek mieszania i siłę zaklęcia. W Torbie są już rosa, ziele i esencja echa.",
    "text": "Złota kropla miesza się z rosą i sokiem z liścia. Nad butlą widać płomień w szklanej lampce. Nalewka świtu jest gotowa."
   },
   {
    "id": "saved",
    "t": "175",
    "a": "use",
    "need": [
     "potion"
    ],
    "group": "Ciepło dłoni",
    "q": "Czy iskra wróci z dłoni Teo do szkła?",
    "note": "Teo siedzi na stołku przed Lecznicą. Kos zalecił jedną kroplę na dłoń.",
    "text": "Kropla spływa po palcach Teo. Iskra przeskakuje na odłamek szkła. W nadgarstku chłopca czuć już tylko jedno tętno.\n\nTeraz można cofnąć dar Erazma. Zasady opisuje Księga darowizn przy Krypcie."
   },
   {
    "id": "runes",
    "t": "167",
    "a": "eye",
    "need": [
     "saved"
    ],
    "group": "Ciepło dłoni",
    "q": "Jak cofnąć dar Erazma?",
    "note": "Księga leży przy świecy za konduktem pogrzebowym, na lewo od Krypty.",
    "text": "Z przepisów o dziedziczeniu mocy\n\n„Jeśli darczyńca żyje, Gildia może cofnąć dar. Pieczęć zmierzchu rozpozna bicie jego serca i zamknie drogę, którą odeszła moc”.\n\nObok widnieje Znak zamknięcia. Układ run podano na karcie R01."
   },
   {
    "id": "sealSketch",
    "t": "seal",
    "a": "draw",
    "need": [
     "runes"
    ],
    "group": "Ciepło dłoni",
    "q": "Jak wygląda Znak zamknięcia?",
    "note": "Na rycinie końce dwóch pionowych kresek łączą się na krzyż.",
    "text": "Na skrzyżowaniu linii błyska iskra. Wokół niej otwierają się trzy wgłębienia na runy Pieczęci zmierzchu."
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
    "note": "Na karcie R01 każda z trzech run ma swoje miejsce.",
    "text": "Runy pulsują sześćdziesiąt razy na minutę. To tętno Erazma. Zamknięcie szczeliny przy Bramie Snów kosztuje dwa punkty many."
   },
   {
    "id": "sealed",
    "t": "192",
    "a": "thread",
    "need": [
     "learned"
    ],
    "group": "Ciepło dłoni",
    "q": "Czy po zamknięciu szczeliny Erazm odzyska ogień?",
    "note": "Pod obeliskiem na lewo od Bramy Snów wciąż widać światło między płytami bruku.",
    "text": "Szczelina się zamyka. Blask w odłamku gaśnie. W oknach domów aż po Wzgórze Kolegium odbija się wędrujące światełko.\n\nPrzed Gabinetem na dłoni Erazma znów płonie ogień."
   }
  ],
  "beats": {
   "master": "Z listu mistrza Erazma\n\n„O siódmej od strony portu dobiegł głos dzwonu. W całym mieście zgasły ognie, które podtrzymuję zaklęciem. Na drzwiach Gabinetu wisiał mój nekrolog. Chciałem go spalić. Nie zdołałem wykrzesać nawet iskry”.\n\nPrzed Gabinetem na Wzgórzu Kolegium Erazm przygląda się swoim dłoniom.",
   "relay": "Erazm rozpoznał głos portowego Dzwonu Mgły. Dzwonnik przysięga, że od wczoraj nie dotknął liny. W Domu Echa zachowało się nagranie dzwonu.",
   "nurse": "Ktoś otworzył drzwi Lecznicy tuż po tym, jak rozbiła się lampka. Z sali chorych na parterze dobrze widać lampion i bruk pod nim.",
   "recipe": "Doktor Kos posłał do Apteki receptę dla Teo. Palce chłopca już pokrywa szron. Zanim czas ruszy, nalewka musi być gotowa."
  }
 }
};

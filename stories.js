globalThis.Stories={
  "01": {
    "title": "Zaginiona przesyłka",
    "desc": "Jedenaście lat Hilary spłacał dług za kram. Wczoraj zastawił go znowu, żeby kupić jedno nasionko złotolista. Z wybiciem południa miał je odebrać na rynku. Zegar wybił, kupiec czeka, a po kurierze ani śladu. Poczmistrz przysiągł na honor cechu, że jego człowiek dotarł do miasta. Zresztą ma na to świadków.",
    "questions": [
      "Kto miał dostarczyć przesyłkę?",
      "Z kim zderzył się kurier?",
      "Kto otworzył szkatułkę?",
      "Gdzie wykiełkowało nasiono?"
    ],
    "answers": [
      "06",
      "22",
      "44",
      "193"
    ],
    "ending": "W księdze pocztowej Lew skreśla „jedno nasiono” i wpisuje „trzy”. Rubryka na wyjaśnienie jest za krótka. Hilary wypłaca ci dziesięć srebrników, a do Gildii posyła list pochwalny. Dla sroki zostawia na parapecie trzy błyszczące guziki.",
    "steps": [
      {
        "id": "merchant",
        "a": "eye",
        "t": "27",
        "group": "Kupiec bez towaru",
        "chapter": 0,
        "need": [],
        "q": "Dlaczego Hilary zamknął kram w sam dzień targowy?",
        "note": "Na Starym Rynku tylko jeden kupiec nosi na worku takie samo godło, jakie widnieje na kwicie. Mały listek na krótkiej łodydze.",
        "text": "„Dostawa do rąk własnych. Tak stoi w umowie. Ręce, jak widać, mam obie”. Hilary pokazuje puste dłonie. Do kwitu za nasionko złotolista przypięto mosiężny klucz z pocztową trąbką. Otwiera boczne drzwi, dla klientów ze skargą."
      },
      {
        "id": "dispatch",
        "a": "eye",
        "t": "28",
        "group": "Kupiec bez towaru",
        "chapter": 0,
        "need": [
          "merchant"
        ],
        "q": "Który z posłańców dostał zlecenie Hilarego?",
        "note": "Na poczcie tłok. Jeden z posłańców ogląda coś pod światło, drugi zdążył już odwrócić list. Hilary zawsze stawia swój znak na odwrocie.  ·  Karta „Poczta”",
        "text": "Kurier odwraca list. Na odwrocie widnieje listek złotolista i zastrzeżenie Hilarego. „Żadnych zastępstw”. Obok ktoś dopisał „Nawet gdyby znów urwał mu się obcas?”. Kopia musiała trafić do wykazu doręczeń.",
        "card": 3
      },
      {
        "id": "post",
        "a": "eye",
        "t": "28",
        "group": "Kupiec bez towaru",
        "chapter": 0,
        "need": [
          "dispatch"
        ],
        "q": "Kto ostatni pokwitował odbiór przesyłki?",
        "note": "Skargi przyjmują przy tym samym kontuarze, przy którym kurierzy podpisują listę doręczeń.  ·  Karta „Poczta”",
        "text": "Pod kopertą na ladzie leży dzisiejszy wykaz. Przy złotoliście ktoś nabazgrał „Lew, odbiór przy południowej bramie”. Poniżej poczmistrz dopisał „Potrącić z pensji za naprawę obcasa”. To już trzecie takie potrącenie w tym miesiącu.",
        "card": 2
      },
      {
        "id": "gate",
        "a": "eye",
        "t": "41",
        "group": "Człowiek w dwóch miejscach",
        "chapter": 1,
        "need": [
          "post"
        ],
        "q": "Po której stronie bramy zaczyna się ślad kuriera?",
        "note": "Znad rzeki najkrótsza droga prowadzi między dwiema basztami.",
        "text": "Pod łukiem bramy odcisnęły się dwa rzędy podeszew. W każdym prawym śladzie brakuje tego samego rożka. Po stronie rynku kroki są dłuższe. Lew najwyraźniej się spieszył."
      },
      {
        "id": "heel",
        "a": "eye",
        "t": "07",
        "group": "Człowiek w dwóch miejscach",
        "chapter": 1,
        "need": [
          "gate"
        ],
        "q": "Kto zostawił pierwszy ślad za bramą?",
        "note": "Z torby wystaje koperta. Na tym obrazie kurier jest jeszcze blisko wejścia na plac.",
        "text": "09:10 · Lew poprawia torbę. Przez niedomkniętą klapę prześwituje wstążka na szkatułce. Na widok pustego placu kurier rusza truchtem. Ktoś właśnie zaczyna występ."
      },
      {
        "id": "late",
        "a": "eye",
        "t": "06",
        "group": "Człowiek w dwóch miejscach",
        "chapter": 1,
        "need": [
          "heel"
        ],
        "q": "Gdzie kończy się ślad wyszczerbionego obcasa?",
        "note": "Te same buty, ta sama koperta. Tym razem bliżej wozu niż bramy.",
        "text": "Przy wozie Lew wciąż tuli do piersi jakąś paczkę. Na papierze wyraźnie widać napis „Dwanaście łyżeczek”. Za to z torby zniknęła wstążka. Do butów kuriera przywarła kreda z kręgu, który kuglarz zakreślił na bruku."
      },
      {
        "id": "collision",
        "a": "past",
        "t": "22",
        "group": "Numer popisowy",
        "chapter": 2,
        "need": [
          "late"
        ],
        "q": "Skąd na bruku tyle piłek?",
        "note": "Występ trwa w najlepsze, choć pod nogami artysty leżą już rekwizyty. Co wydarzyło się chwilę wcześniej?",
        "text": "09:12 · Kuglarz cofa się o krok. Lew wpada na niego z całym rozpędem. W powietrzu wirują piłki, czapka i mała szkatułka. Publiczność wybucha śmiechem. Kurier kłania się odruchowo."
      },
      {
        "id": "pair",
        "a": "connect",
        "t": "06+22",
        "group": "Numer popisowy",
        "chapter": 2,
        "need": [
          "collision"
        ],
        "q": "Co umknęło kurierowi, kiedy się kłaniał?",
        "note": "Kredowy pył na bucie przy wozie ma ten sam kolor co kreda na podeszwach artysty.",
        "text": "Kiedy szkatułka uderza o bruk, Lew jeszcze się kłania, a kuglarz liczy piłki. Ktoś z pierwszego rzędu schyla się po zgubę. Przy kieszeni jego płaszcza widać łatę przyszytą na krzyż."
      },
      {
        "id": "coat",
        "a": "past",
        "t": "03",
        "group": "Uczciwy znalazca",
        "chapter": 3,
        "need": [
          "pair"
        ],
        "q": "Kto w pierwszym rzędzie schylił się po zgubę?",
        "note": "Przy Archiwum ktoś wskazuje oddalającego się kuriera. Chwilę wcześniej ta sama ręka sięgała po coś na bruku.",
        "text": "09:13 · To Jan, pomocnik introligatora. Podnosi szkatułkę i wskazuje na oddalającego się kuriera. „Panie! Coś panu wypadło!” Ostatnie słowa giną w oklaskach."
      },
      {
        "id": "walk",
        "a": "eye",
        "t": "44",
        "group": "Uczciwy znalazca",
        "chapter": 3,
        "need": [
          "coat"
        ],
        "q": "Dokąd poszedł Jan, kiedy Lew go nie usłyszał?",
        "note": "Łatę z grubym krzyżykiem można dostrzec po raz drugi, bliżej rzeki.",
        "text": "Znów ta sama łata zszyta na krzyż. Mężczyzna pochyla się nad wodą, jakby czegoś w niej szukał. Z mankietu zwisa kropla, a koszyk przechyla się tak mocno, że za chwilę wypadnie z niego całe śniadanie."
      },
      {
        "id": "splash",
        "a": "eye",
        "t": "13",
        "group": "Uczciwy znalazca",
        "chapter": 3,
        "need": [
          "walk"
        ],
        "q": "Gdzie Jan zamoczył rękaw?",
        "note": "Woda wytryska z kamiennej misy między gospodą a bramą. Nie trzeba było schodzić aż do rzeki.",
        "text": "Na brzegu fontanny zaczepiła się wstążka. Drugi koniec zwisa nad brukiem, tuż obok małego, otwartego pudełka."
      },
      {
        "id": "box",
        "a": "eye",
        "t": "31",
        "group": "Uczciwy znalazca",
        "chapter": 3,
        "need": [
          "splash"
        ],
        "q": "Co zostało z przesyłki?",
        "note": "Na prawo od misy widać odchylone wieczko. Zamek jest cały.",
        "text": "Złoty listek na wieczku wygląda dokładnie jak godło Hilarego. W wyściółce została połowa szklanej osłonki. Po nasionku ani śladu. Czy Jan znalazł już pustą szkatułkę?"
      },
      {
        "id": "empty",
        "a": "matter",
        "t": "31",
        "group": "Ślad w aksamicie",
        "chapter": 4,
        "need": [
          "box"
        ],
        "q": "Czy szkatułka była pusta, kiedy Jan ją otworzył?",
        "note": "Wgniecenie w aksamicie jest świeże. Najwięcej powiedzą drobiny tkwiące w jego włóknach.",
        "text": "09:15 · Na aksamicie złoci się odcisk nasionka. Jest tak wyraźny, że można policzyć żyłki na łupinie. Kiedy Jan uniósł wieczko, nasionko wciąż tam było. Zachowujesz odłamek szklanej osłonki."
      },
      {
        "id": "clock",
        "a": "timeline",
        "t": "07,22,03,31",
        "group": "Ślad w aksamicie",
        "chapter": 4,
        "need": [
          "empty"
        ],
        "q": "Kiedy po raz ostatni widziano nasionko w szkatułce?",
        "note": "W Kronice zachowały się cztery chwile z drogi przez rynek. Jedna z nich wyklucza kradzież podczas zderzenia.",
        "text": "Lew zgubił zamkniętą szkatułkę. Jan otworzył ją dopiero przy wodzie. Między skrzypnięciem zawiasu a okrzykiem Jana upłynęło jedno uderzenie serca. Tylko on widział, co się stało."
      },
      {
        "id": "thought",
        "a": "spirit",
        "t": "44",
        "group": "Zeznanie Jana",
        "chapter": 5,
        "need": [
          "clock"
        ],
        "q": "Co tak przeraziło Jana przy fontannie?",
        "note": "Najżywsze wspomnienie zostało przy wodzie, w chwili gdy Jan stał z mokrym rękawem.",
        "text": "„Myślałem, że to cukierek. Nachyliłem się, żeby powąchać, a tu łup! Prosto w nos!” Przez chwilę widzisz rynek oczami Jana. Nad fontanną miga czarny ogon. Na latarni przysiada sroka. W dziobie trzyma nasionko."
      },
      {
        "id": "diary",
        "a": "eye",
        "t": "38",
        "group": "Zeznanie Jana",
        "chapter": 5,
        "need": [
          "thought"
        ],
        "q": "Co zaczepiło się o daszek latarni?",
        "note": "Jan zapamiętał trzepot skrzydeł i brzęk szkła. Między gospodą a rzeką latarnik zostawił po sobie coś, co przydałoby się pocztowym magom.",
        "text": "Czarno-białe piórko. Pod warstwą sadzy na oprawie latarni rozpoznajesz znak Odwróconego Słońca. Tak pocztowi magowie odnajdują ptaki, które zboczyły z trasy."
      },
      {
        "id": "sunSketch",
        "a": "draw",
        "t": "sun",
        "group": "Zeznanie Jana",
        "chapter": 5,
        "need": [
          "diary"
        ],
        "q": "Dlaczego słońce latarnika ma tylko jeden promień?",
        "note": "Tę runę dawniej kreślono palcem na szybie. Romb na górze, krótka kreska na dole.",
        "text": "Wzdłuż kresek biegnie złota iskra. Na moment widać ten sam blask w dziobie ptaka, który przysiadł na latarni."
      },
      {
        "id": "lamp",
        "a": "spark",
        "t": "19",
        "group": "Podniebna poczta",
        "chapter": 6,
        "need": [
          "sunSketch"
        ],
        "q": "Czy ptak na latarni wciąż coś niesie?",
        "note": "Na daszku, od strony rzeki, złocisty ślad jest najświeższy. Interesuje nas ptak, nie słup pod nim.",
        "text": "Sroka obraca nasionko w dziobie. Z gospody dobiega brzęk talerzy. Ptak podrywa się w stronę dachu nad szynkiem."
      },
      {
        "id": "inn",
        "a": "spark",
        "t": "23",
        "group": "Podniebna poczta",
        "chapter": 6,
        "need": [
          "lamp"
        ],
        "q": "Co skusiło srokę nad gospodą?",
        "note": "Tuż nad dachem, pod szklarnią, widać znajomy ogon. W dziobie wciąż tkwi coś, co promieniuje magią.",
        "text": "Na parapecie gospody leży srebrna łyżeczka. Sroka przekrzywia łeb. Przez chwilę ważą się losy majątku Hilarego. W końcu ptak z nasionkiem w dziobie rusza ku dachom Archiwum."
      },
      {
        "id": "roof",
        "a": "spark",
        "t": "25",
        "group": "Podniebna poczta",
        "chapter": 6,
        "need": [
          "inn"
        ],
        "q": "Gdzie ptak przysiadł przed ostatnim lotem?",
        "note": "Wysoko nad napisem „Archiwum”, z lewej strony kalenicy, widać ostatni ślad złotolista w locie.",
        "text": "Na dachu Archiwum sroka przekłada zdobycz w dziobie. Potem już tylko kilka uderzeń skrzydeł. Z sąsiedniej wieży dobiega tykanie i bardzo niezadowolone skrzeczenie."
      },
      {
        "id": "nest",
        "a": "eye",
        "t": "193",
        "group": "Podniebna poczta",
        "chapter": 6,
        "need": [
          "roof"
        ],
        "q": "Co błyszczy między gałązkami wysoko nad rynkiem?",
        "note": "Tuż przy spiczastym dachu wieży zegarowej sterczą patyki. Między nimi widać dwa listki.",
        "text": "Trzy nakrapiane jajka, kawałek sznurka i dwa złote listki. Sadzonka jest tak drobna, że zmieściłaby się w naparstku. Jej korzenie zdążyły już opleść wszystkie trzy skorupki."
      },
      {
        "id": "warm",
        "a": "thread",
        "t": "193",
        "group": "Najmniejsza cieplarnia świata",
        "chapter": 7,
        "need": [
          "nest"
        ],
        "q": "Jak siedem lat zmieściło się w kilku minutach?",
        "note": "Cienkie jak pajęczyna nici oplatają korzenie i znikają pod nakrapianymi skorupkami.",
        "text": "Spod każdej skorupki dobiega szybkie stukanie. W jego rytm złotolist wypuszcza korzonki. Zaklęcie, które utrzymuje ciepło w gnieździe, przyspieszyło też kiełkowanie. Gildia przysyła klucz do apteki. Mistrzyni pamięta podobny wypadek. „Wtedy poszło o dynię. Do dziś widać pęknięcie w murze”."
      },
      {
        "id": "herbalist",
        "a": "eye",
        "t": "09",
        "group": "Najmniejsza cieplarnia świata",
        "chapter": 7,
        "need": [
          "warm"
        ],
        "q": "Co pomogło wtedy na dynię?",
        "note": "Mistrzyni mówiła o kobiecie, która każdą porcję ziela odmierza osobiście.  ·  Karta „Apteka”",
        "text": "Na fartuchu aptekarki widać zaschnięty miąższ. Z kieszeni wystaje skrawek sznurka z numerem A01. Identycznym sznurkiem przewiązano jeden z pęków pod sufitem.",
        "card": 3
      },
      {
        "id": "recipe",
        "a": "eye",
        "t": "09",
        "group": "Najmniejsza cieplarnia świata",
        "chapter": 7,
        "need": [
          "herbalist"
        ],
        "q": "Jak przywrócić złotolistowi postać nasiona?",
        "note": "Aptekarka przywiązuje przepisy do pęków suszonych roślin. Dzięki temu nawet jej roztargniony uczeń nigdy nie pomylił wywarów.  ·  Karta „Apteka”",
        "text": "Między łodygami szeleści recepta A01. „Nalewka świtu przywraca roślinie postać, jaką miała o poranku”. Pod rysunkiem pryzmatu aptekarka wymienia rosę, księżycowe ziele i echo nasiona. Szkło z rozbitej osłonki może jeszcze pamiętać jego kształt.",
        "card": 1
      },
      {
        "id": "crystal",
        "a": "eye",
        "t": "11",
        "group": "Poranek w butelce",
        "chapter": 8,
        "need": [
          "recipe"
        ],
        "q": "Do czego aptekarce przyrząd rodem z pracowni szlifierza?",
        "note": "Między apteką a Archiwum światło rozszczepia się na ściankach małego przyrządu.",
        "text": "Na spodzie pryzmatu widać inicjały aptekarki. W jego świetle szkło, liście i woda ujawniają swoje tajemnice."
      },
      {
        "id": "water",
        "a": "eye",
        "t": "08",
        "group": "Poranek w butelce",
        "chapter": 8,
        "need": [
          "recipe"
        ],
        "q": "Gdzie na rynku zachowała się poranna rosa?",
        "note": "Przy kramie Hilarego jest studnia. Pod jej daszkiem nawet w południe panuje chłód.",
        "text": "Na kamiennej cembrowinie perli się rosa. Wystarczy na jedną butlę nalewki."
      },
      {
        "id": "herbs",
        "a": "eye",
        "t": "10",
        "group": "Poranek w butelce",
        "chapter": 8,
        "need": [
          "recipe"
        ],
        "q": "Co hoduje się obok szklarni?",
        "note": "Wystawiona na rynek donica stoi po tej samej stronie placu co apteka.",
        "text": "Na spodzie każdego liścia widnieje srebrny półksiężyc. To ziele z przepisu aptekarki."
      },
      {
        "id": "essence",
        "a": "workshop",
        "t": "empty,crystal",
        "group": "Poranek w butelce",
        "chapter": 8,
        "need": [
          "crystal"
        ],
        "q": "Czy w osłonce zostało jeszcze echo nasiona?",
        "note": "W Pracowni szklane próbki bada się w świetle rozszczepionym przez drugie szkło. Odprysk ze szkatułki to wszystko, co zostało z porannej dostawy.",
        "text": "W świetle pryzmatu na szkle pojawia się złota kropelka. Spływa do fiolki. Esencja echa pachnie miodem, a na dnie, nie wiedzieć skąd, pływa maleńkie piórko."
      },
      {
        "id": "pureWater",
        "a": "workshop",
        "t": "water,crystal",
        "group": "Poranek w butelce",
        "chapter": 8,
        "need": [
          "crystal",
          "water"
        ],
        "q": "Czy w tej wodzie nie ma żadnych domieszek?",
        "note": "Woda zebrana zbyt późno w świetle pryzmatu przybiera barwę bursztynu.",
        "text": "W świetle pryzmatu kropla jest zupełnie przejrzysta. To czysta rosa. Można na niej warzyć."
      },
      {
        "id": "herbTest",
        "a": "workshop",
        "t": "herbs,crystal",
        "group": "Poranek w butelce",
        "chapter": 8,
        "need": [
          "crystal",
          "herbs"
        ],
        "q": "Czy ziele zebrano w porę?",
        "note": "Dojrzałe ziele zdradza się w rozszczepionym świetle. Na spodzie liści widać wtedy srebrne żyłki.",
        "text": "Pod pryzmatem liście srebrzą się aż po ogonki. Jedna garść wystarczy."
      },
      {
        "id": "potion",
        "a": "brew",
        "t": "antidote",
        "group": "Poranek w butelce",
        "chapter": 8,
        "need": [
          "essence",
          "pureWater",
          "herbTest"
        ],
        "q": "Jak zamknąć poranek w butelce?",
        "note": "Na karcie A01 jest przepis na Nalewkę świtu. Obok składników na etykiecie pozostało miejsce na esencję echa z Torby.",
        "text": "Przez chwilę w szkle widać różowe niebo i dachy miasta o świcie. Kiedy obraz gaśnie, na dnie butli zostaje jedna złota kropla."
      },
      {
        "id": "seed",
        "a": "use",
        "t": "193",
        "group": "Poranek w butelce",
        "chapter": 8,
        "need": [
          "potion"
        ],
        "q": "Czy złotolist znów zmieści się w szkatułce?",
        "note": "Tylko roślinie przy zegarze przyda się odrobina dzisiejszego poranka. Kropla powinna trafić na liście.",
        "text": "Listki zwijają się ciasno, korzenie puszczają skorupki. Z gniazda wyjmujesz złoty kłębuszek wielkości ziarnka grochu. Jajka są całe. Zamykasz szkatułkę. Dziwne, że tak mała rzecz robi w niej tyle hałasu."
      },
      {
        "id": "delivery",
        "a": "eye",
        "t": "27",
        "group": "Do rąk własnych",
        "chapter": 9,
        "need": [
          "seed"
        ],
        "q": "Kto może pokwitować odbiór?",
        "note": "Na Starym Rynku ktoś wciąż czeka przy worku z listkiem. Wróciła do niego przesyłka, choć stanowczo później, niż obiecywała poczta.",
        "text": "Hilary przechyla szkatułkę. Na ladę spada jedno nasionko, za nim drugie i trzecie. Na każdej łupinie widać wzór z innej skorupki. Złotolist wykiełkował przy trzech jajkach i przy każdym zawiązał osobne nasiono. Kupiec długo przygląda się tej trójce. „A ja już zdążyłem napisać skargę”."
      }
    ],
    "chapters": [
      [
        "Kupiec bez towaru",
        "Rozpoznanie",
        "Gdy zegar na Starym Rynku wybił dwunastą, Hilary spuścił płótno nad kramem i zażądał obecności maga. W skardze napisał tylko, że jeśli kurier się nie znajdzie, od jutra będzie tu handlował ktoś inny.",
        "merchant dispatch post",
        ""
      ],
      [
        "Człowiek w dwóch miejscach",
        "Ślady czasu",
        "Poczmistrz może i nie pamięta twarzy wszystkich swoich ludzi, ale te buty poznałby wszędzie. Droga od bramy do kramu powinna zająć Lewowi najwyżej dwie minuty.",
        "gate heel late",
        ""
      ],
      [
        "Numer popisowy",
        "Wizja przeszłości",
        "Kuglarz obiecał dzieciom, że złapie wszystkie piłki za plecami. W kredowym kręgu na rynku leżą trzy. Żadna z nich nie jest tym, po co tak zgodnie schylają się ludzie w pierwszym rzędzie.",
        "collision pair",
        "Gildia odsłania przed tobą Wizję przeszłości. To, co przemknęło ludziom przed oczami, można zobaczyć raz jeszcze."
      ],
      [
        "Uczciwy znalazca",
        "Wspomnienia rynku",
        "Lew jest pewien, że nikt go nie wołał. Przy takim aplauzie równie dobrze mógłby nie usłyszeć miejskiego dzwonu.",
        "coat walk splash box",
        ""
      ],
      [
        "Ślad w aksamicie",
        "Magiczna analiza",
        "Jan utrzymuje, że ledwie zdążył uchylić wieczko. Złotolist pachnie miodem, a od pustego pudełka wciąż nie sposób odpędzić pszczół.",
        "empty clock",
        "Gildia powierza ci Magiczną analizę. W materii zostaje ślad wszystkiego, czego dotykała."
      ],
      [
        "Zeznanie Jana",
        "Czytanie myśli",
        "„Wysoki sądzie…” Jan w myślach zaczyna zeznanie już po raz czwarty. Za każdym razem zacina się w tym samym miejscu.",
        "thought diary sunSketch",
        "Mistrzyni Gildii dopuszcza cię do sekretu Czytania myśli."
      ],
      [
        "Podniebna poczta",
        "Wyczuwanie magii",
        "Nad rynkiem odezwał się suchy stukot. Potem drugi, nieco dalej. Jan zna ten dźwięk. Zeszłej wiosny przez tydzień zdejmował z dachu błyszczące guziki, których tak brakowało w warsztacie introligatora.",
        "lamp inn roof nest",
        "Odwrócone Słońce budzi Wyczuwanie magii."
      ],
      [
        "Najmniejsza cieplarnia świata",
        "Badanie zaklęć",
        "W zielniku Hilarego przy złotoliście jest dopisek. „Pierwszych liści można się spodziewać po siedmiu latach”. Od występu kuglarza nie minął nawet kwadrans.",
        "warm herbalist recipe",
        "Gildia udostępnia Badanie zaklęć. Czasem czar kryje się w najzwyklejszym miejscu."
      ],
      [
        "Poranek w butelce",
        "Pracownia i alchemia",
        "Na odwrocie recepty aptekarka zostawiła uczniowi przestrogę. „Najpierw próbki pod pryzmat. Ostatnim razem z twojej nalewki wyrósł mi w zlewie dąb”.",
        "crystal water herbs essence pureWater herbTest potion seed",
        "Gildia przysyła klucz do Pracowni. Na stole czeka miejsce na próbkę i narzędzie, obok stoi pusta butla."
      ],
      [
        "Do rąk własnych",
        "Doręczenie",
        "Na kwicie zostało jedno puste miejsce. Hilary już trzy razy maczał pióro w kałamarzu. Teraz trzyma je nad kartką, a na końcu stalówki wisi kropla atramentu. Wystarczy na jeden podpis.",
        "delivery",
        ""
      ]
    ],
    "order": [
      "07",
      "22",
      "03",
      "31"
    ],
    "events": {
      "07": "Lew przechodzi przez bramę.",
      "22": "Piłki rozsypują się po bruku.",
      "03": "Mężczyzna z łatą podnosi szkatułkę.",
      "31": "Wieczko otwiera się przy fontannie."
    }
  },
  "02": {
    "title": "Suchy pokój",
    "desc": "„Utonął” - tyle medyk napisał w protokole śmierci miejskiego mierniczego. Na żądanie Rady dopisał, że oględzin dokonał na piętrze Domu Miar, a podeszwy miał przez cały czas suche. Tymczasem z portu nadeszła druga wiadomość. Kilku tragarzy widziało Iwa na placu, z księgą pod pachą. Podali nawet godzinę. Według medyka Iwo już wtedy nie żył.",
    "questions": [
      "Kto zginął w zamkniętym pokoju?",
      "Skąd pochodziła woda, w której utonęła ofiara?",
      "Kto dopuścił się zabójstwa?",
      "Który dokument pozwala ustalić motyw?"
    ],
    "answers": [
      "98",
      "147",
      "102",
      "115"
    ],
    "ending": "W protokole Iwa zostało wolne miejsce na imię winnego. Księgowa wpisuje tam „Bor” i składa podpis. Potem prosi, żeby do rozprawy wynieść z jej domu wszystkie lustra.",
    "steps": [
      {
        "a": "eye",
        "t": "98",
        "id": "victim",
        "need": [],
        "group": "Pokój na piętrze",
        "q": "Kogo widziano na placu już po śmierci mierniczego?",
        "text": "Widzisz ostatnie odbicie Iwa. Do jego ust przylgnął płatek lilii obsypany srebrnym pyłkiem. W dłoni ściska kwit za przewóz zboża. Podpisała go Lea, wdowa po przewoźniku. Do kwitu przypięto zapasowy klucz do kancelarii Domu Miar.",
        "note": "Na południu portu mężczyzna w berecie wciąż czyta zapiski, choć na placu pod Domem Miar dawno już zgasły latarnie."
      },
      {
        "a": "eye",
        "t": "97",
        "id": "ledgerMan",
        "need": [
          "victim"
        ],
        "group": "Pokój na piętrze",
        "q": "Co Iwo sprawdzał w kancelarii tuż przed śmiercią?",
        "text": "Na jednej szalce została odrobina zboża. Na drugiej widać odcisk ołowianej plomby i wyryty w niej numer. Iwo zdążył go przepisać. Od podstawy wagi aż do krawędzi otwartej księgi ciągnie się smuga atramentu.",
        "note": "Na blacie kurz układa się w dwa równe koła. Jedno z nich przecina świeża rysa.  ·  Karta „Dom Miar”",
        "card": 1
      },
      {
        "a": "eye",
        "t": "97",
        "id": "room",
        "need": [
          "ledgerMan"
        ],
        "group": "Pokój na piętrze",
        "q": "Dlaczego straż musiała wyważyć drzwi na piętrze?",
        "text": "Ten sam numer widnieje przy dwóch różnych transportach. Między stronicami tkwią okruchy lustra. W największym odbija się pokój na piętrze. Rygiel wciąż tkwi w skoblach, a na ścianie po lustrze został prostokąt jasnego tynku. Za oknem, na placu, stoi sam Iwo.",
        "note": "W kancelarii Iwo zapisywał wyniki ważenia. Ostatni wpis urywa się w połowie wiersza.  ·  Karta „Dom Miar”",
        "card": 2
      },
      {
        "a": "past",
        "t": "98",
        "id": "last",
        "need": [
          "victim"
        ],
        "group": "Pokój na piętrze",
        "q": "Co zapamiętało odbicie Iwa?",
        "text": "21:06 · Iwo próbuje zaczerpnąć powietrza. W lustrze woda sięga mu już ponad głowę. Po tej stronie tafli nawet kołnierz koszuli jest suchy. Szkło pęka.",
        "note": "W odbiciu ocalało kilka ostatnich chwil człowieka, do którego należało."
      },
      {
        "a": "spirit",
        "t": "111",
        "id": "widow",
        "need": [
          "victim"
        ],
        "group": "Pokój na piętrze",
        "q": "Dlaczego Iwo tak kurczowo ściskał cudzy kwit?",
        "text": "„Sama mu dałam ten kwit. Pytał, ile płacą za przewóz worka. Kiedy odbijaliśmy od zachodniego pomostu, w jego oknie coś błysnęło”. Lea pamięta też skrzypienie wioseł.",
        "note": "Po śmierci męża Lea często przesiaduje przy targu rybnym. Nawet na lądzie nie rozstaje się z wiosłem."
      },
      {
        "a": "past",
        "t": "106",
        "id": "alibi",
        "need": [
          "widow"
        ],
        "group": "Pokój na piętrze",
        "q": "Czy Lea miała czas wrócić na brzeg?",
        "text": "Od 21:00 do 21:10 łódź ani razu nie przybija do brzegu. Przez cały rejs Lea siedzi naprzeciw przewoźnika. Z wody rzeczywiście widać okno Iwa. Dopiero kiedy łódź mija pomost, Lea odwraca głowę. W oknie gaśnie światło. Po chwili w tym samym miejscu pojawia się odbicie księżyca, choć księżyc jest za jej plecami.",
        "note": "Przy zachodnim pomoście została łódź. W drewnie dobrze zachowują się wspomnienia przeprawy."
      },
      {
        "a": "eye",
        "t": "115",
        "id": "book1",
        "need": [],
        "group": "Portowe rachunki",
        "q": "Kto grzebał w dokumentach po zamknięciu portu?",
        "text": "Pod rachunkiem za składowanie zboża ktoś wyskrobał podpis. Ocalała pieczęć. Na wewnętrznej stronie okładki widnieje stary stempel archiwistów ze Starego Rynku. W kieszonce pod stemplem ocalała przepustka do czytelni Archiwum.",
        "note": "Kancelarię już zamknięto. Na zewnątrz została otwarta księga z odciskiem kotwicy."
      },
      {
        "a": "matter",
        "t": "99",
        "id": "scale",
        "need": [
          "room"
        ],
        "group": "Portowe rachunki",
        "q": "Czemu mierniczy zażądał ponownego ważenia całego transportu?",
        "text": "20:30 · Pod warstwą mosiądzu kryje się ołowiany wkład. Odważnik jest cięższy, niż wskazuje liczba na jego boku. Iwo zapisał wynik próby pod szalką. Na każde dziesięć worków waga wykazuje dziewięć.",
        "note": "Na pierwszy rzut oka szalki przed Domem Miar wiszą równo. Ciekawsze jest to, z czego odlano odważnik."
      },
      {
        "a": "eye",
        "t": "17",
        "id": "archiveKeeper",
        "need": [
          "book1"
        ],
        "group": "Portowe rachunki",
        "q": "Kto jeszcze pamięta dawne sposoby ratowania ksiąg?",
        "text": "Spomiędzy niesionych przez archiwistkę ksiąg wysuwa się kartka. „Plamy, zalania i inne nieszczęścia”. Przy wyskrobanych podpisach ktoś postawił gwiazdkę. Ten sam znak widnieje na brzegu bibuły na pulpicie.",
        "note": "Na rynku archiwistka dźwiga cały stos tomów. W czytelni zachowała się wcześniejsza chwila.  ·  Karta „Archiwum”",
        "card": 3
      },
      {
        "a": "eye",
        "t": "17",
        "id": "bonusRecipe",
        "need": [
          "archiveKeeper"
        ],
        "group": "Portowe rachunki",
        "q": "Jak odczytać podpis wyskrobany nożem?",
        "text": "Pod bibułą na pulpicie znajdujesz przepis A02. Atrament prawdy zbiera się w zagłębieniach po stalówce. Do jego sporządzenia wystarczą rosa z ogrodu Kolegium i światło rozszczepione przez pryzmat.",
        "note": "Na starych aktach bywają plamy po atramencie. Archiwiści trzymają przepisy na ich usuwanie i przywracanie pod ręką, tam gdzie pracują nad dokumentami.  ·  Karta „Archiwum”",
        "card": 2
      },
      {
        "a": "eye",
        "t": "95",
        "id": "water",
        "need": [
          "bonusRecipe"
        ],
        "group": "Portowe rachunki",
        "q": "Skąd archiwiści brali rosę do atramentu?",
        "text": "Między kamieniami cembrowiny zebrało się dość rosy na jedną porcję atramentu. Na dnie fiolki widać odwrócone grządki.",
        "note": "W dzielnicy Kolegium są dwie studnie. W zapiskach mowa o tej, z której podlewano grządki."
      },
      {
        "a": "eye",
        "t": "76",
        "id": "crystal",
        "need": [
          "bonusRecipe"
        ],
        "group": "Portowe rachunki",
        "q": "Jak rozszczepić światło, żeby na papierze znów ukazały się litery?",
        "text": "Przez pryzmat nawet czysty papier wygląda jak gęsto zapisana strona. Na podstawce wyryto godło archiwistów.",
        "note": "Na marginesie recepty ktoś naszkicował trójkąt. Pod laboratorium Kolegium, tuż obok alchemiczki, słońce rozlewa się po bruku we wszystkich kolorach tęczy."
      },
      {
        "a": "brew",
        "t": "elixir",
        "id": "ink",
        "need": [
          "water",
          "crystal"
        ],
        "group": "Portowe rachunki",
        "q": "Czy stara receptura wystarczy, żeby ocalić podpis?",
        "text": "Atrament prawdy jest niemal przezroczysty. Dopiero w zagłębieniach po stalówce przybiera barwę świeżego pisma.",
        "note": "Na karcie A02 są plamy po rosie i trójkątny ślad. Przy dolnym brzegu papier jest mocno osmalony."
      },
      {
        "a": "use",
        "t": "115",
        "id": "signature",
        "need": [
          "ink"
        ],
        "group": "Portowe rachunki",
        "q": "Czyj podpis zniknął z rejestru?",
        "text": "Z zadrapań wyłania się podpis Bora, nadzorcy magazynu. Pobierał opłaty za składowanie zboża nawet po opróżnieniu spichlerza. Przy każdym takim wpisie widnieje kotwica i numer plomby.",
        "note": "Ktoś zadał sobie sporo trudu, żeby usunąć jeden podpis. Włókna papieru wciąż pamiętają nacisk ręki."
      },
      {
        "a": "connect",
        "t": "99+115",
        "id": "motive",
        "need": [
          "signature",
          "scale"
        ],
        "group": "Portowe rachunki",
        "q": "Kto zarabiał na błędzie pomiaru?",
        "text": "Numery są identyczne. Bor sprzedawał co dziesiąty worek na własny rachunek. Za składowanie tych samych worków nadal brał pieniądze. Nazajutrz Iwo miał zeznawać przed Radą.",
        "note": "Tę samą plombę odciśnięto w dwóch miejscach. W jednym ustalano ciężar ładunku, w drugim należność za przechowanie."
      },
      {
        "a": "eye",
        "t": "148",
        "id": "diary",
        "need": [
          "room"
        ],
        "group": "Srebrny pył",
        "q": "Kto mógł wykonać lustro z pokoju Iwa?",
        "text": "W notesie lustrzarki znajdujesz zamówienie na dwie tafle związane z jednym człowiekiem. Zamiast podpisu kupiec zostawił odcisk kotwicy. Na odwrocie rachunku widnieje Odwrócone Słońce.",
        "note": "Rzemieślniczka z Ogrodów Popiołu przegląda się w małym lusterku. Ponoć każdy jej wyrób ma swoją metrykę."
      },
      {
        "a": "draw",
        "t": "sun",
        "id": "sunSketch",
        "need": [
          "diary"
        ],
        "group": "Srebrny pył",
        "q": "Dlaczego lustrzarka zostawiła na rachunku niedokończony rysunek?",
        "text": "Spod palców wybiega wąska smuga światła. Na szkle przez chwilę widać odciski dłoni. Najwyraźniej lustrzarka nie ufała swojemu klientowi.",
        "note": "Ostatnią kreskę stawia zwykle właściciel lustra. Od tej chwili widzi ślady każdego, kto dotykał tafli."
      },
      {
        "a": "spark",
        "t": "149",
        "id": "secret",
        "need": [
          "sunSketch"
        ],
        "group": "Srebrny pył",
        "q": "Kto tak starannie wytarł taflę w ogrodzie?",
        "text": "20:54 · Ktoś w rękawicach stawia lustro na brzegu sadzawki. W tafli odbija się pokój. Iwo siedzi przy biurku, plecami do szkła.",
        "note": "Małe lusterko rzemieślniczki jest czyste. W ogrodach jest jeszcze drugie, ze znakiem portowego kupca. Gołym okiem niewiele na nim widać."
      },
      {
        "a": "matter",
        "t": "147",
        "id": "pond",
        "need": [
          "victim"
        ],
        "group": "Srebrny pył",
        "q": "Gdzie kwitną lilie, których pyłek znalazł się na ustach Iwa?",
        "text": "Lilie z sadzawki mają dokładnie taki sam pyłek. Srebrne drobiny osiadły też w rowkach drewnianej ramy tuż obok kotwicy.",
        "note": "Na ogrodowych alejkach rośnie wiele kwiatów. Ta odmiana potrzebuje stojącej wody. Jej pyłek zawiera śladowe ilości srebra."
      },
      {
        "a": "past",
        "t": "147",
        "id": "dip",
        "need": [
          "pond",
          "secret"
        ],
        "group": "Srebrny pył",
        "q": "Co spłoszyło ryby tuż przed śmiercią Iwa?",
        "text": "21:05 · Dłoń w rękawicy wciska ramę pod wodę. Na palcu błyska sygnet z kotwicą. Iwo w odbiciu chwyta się za gardło. Kiedy ręka puszcza ramę, sygnet zsuwa się za listwę.",
        "note": "Na powierzchni nie ma już śladu po tamtym plusku. Pozostał w pamięci wody."
      },
      {
        "a": "thread",
        "t": "149",
        "id": "twins",
        "need": [
          "secret",
          "room"
        ],
        "group": "Srebrny pył",
        "q": "Dlaczego z głębi tafli dobiega skrobanie pióra?",
        "text": "Wodzisz palcem po zaklęciu wyrytym na ramie. W pokoju Iwa odzywa się cichy stuk, jakby ktoś zapukał w szybę.",
        "note": "Dwa lustra miały wspólne odbicie. Nawet po pęknięciu jednego z nich mogła przetrwać więź między ramami."
      },
      {
        "a": "connect",
        "t": "97+149",
        "id": "method",
        "need": [
          "twins",
          "dip",
          "last"
        ],
        "group": "Srebrny pył",
        "q": "Jak człowiek zamknięty w pokoju mógł utonąć w ogrodzie?",
        "text": "Wystarczyło zanurzyć odbicie. Przez minutę Iwo tonął przy własnym biurku, choć woda nie przekroczyła progu. Na tafli w ogrodzie pojawia się już inna twarz. To księgowa z portu.",
        "note": "Z okna w porcie nie widać ogrodów. A jednak w szkle nad wodą dało się dostrzec wnętrze pokoju Iwa."
      },
      {
        "a": "spirit",
        "t": "102",
        "id": "guilt",
        "need": [
          "motive",
          "alibi",
          "method"
        ],
        "group": "Drugi egzemplarz",
        "q": "Kto w porcie obawiał się zeznań Iwa?",
        "text": "Na chwilę widzisz jego twarz w tafli. To Bor. „Iwo miał zeznawać rano. Wystarczyło przytrzymać ramę. Tylko ten sygnet…”. W myślach Bora widzisz jeszcze kopię rachunków, którą księgowa ukryła pod podszewką płaszcza.",
        "note": "W porcie ktoś odwraca się plecami i chowa dłoń pod płaszcz. Czy wciąż czuje na palcu ciężar sygnetu?"
      },
      {
        "a": "timeline",
        "t": "99,149,147,98",
        "id": "clock",
        "need": [
          "guilt"
        ],
        "group": "Drugi egzemplarz",
        "q": "Ile czasu zabójca potrzebował na dokonanie zbrodni?",
        "text": "Od zanurzenia tafli do śmierci Iwa upłynęła minuta. W porcie przed laty zakazano wiązania luster. Sposób na zerwanie takiej więzi wykuto w kamieniu.",
        "note": "Najwcześniejszą godzinę zanotował sam mierniczy. Ostatnią wpisał do protokołu medyk."
      },
      {
        "a": "eye",
        "t": "135",
        "id": "runes",
        "need": [
          "clock"
        ],
        "group": "Drugi egzemplarz",
        "q": "Co zostało po dawnym zakazie portowym?",
        "text": "Na kamieniu zachowały się dwie pionowe kreski połączone na krzyż. Podpis głosi „Pieczęć zmierzchu, R01”. Tej samej formuły używano do rozdzielania zaklętych przedmiotów.",
        "note": "Papier dawno by tu zgnił. Na niskim głazie przy placu przed Domem Miar wciąż widać ślady dłuta."
      },
      {
        "a": "draw",
        "t": "seal",
        "id": "sealSketch",
        "need": [
          "runes"
        ],
        "group": "Drugi egzemplarz",
        "q": "Jak wyglądał znak, który rozdzielał związane ze sobą przedmioty?",
        "text": "Gdy ostatnia linia przecina pierwszą, twarz księgowej na moment znika z tafli. Sam znak działa zaledwie przez mgnienie oka.",
        "note": "Dwie pionowe kreski stoją naprzeciw siebie jak lustra. Linie biegną od górnego końca jednej do dolnego końca drugiej."
      },
      {
        "a": "learnRune",
        "t": "R01",
        "id": "learned",
        "need": [
          "sealSketch"
        ],
        "group": "Drugi egzemplarz",
        "q": "Co nadawało pieczęci trwałość?",
        "text": "Atrament wsiąka w pergamin. Pieczęć zmierzchu jest gotowa. Z lustra znów słychać cichy oddech.",
        "note": "Wpis R01 zawiera trzy runy. Sam rysunek jest dla nich tym, czym rama dla szkła."
      },
      {
        "a": "thread",
        "t": "149",
        "id": "sealed",
        "need": [
          "learned"
        ],
        "group": "Drugi egzemplarz",
        "q": "Gdzie zabójca zostawił swoją broń?",
        "text": "Więź pęka. W lustrze widać już tylko lilie. Spod obluzowanej listwy wypada sygnet Bora. Księgowa będzie mogła zeznawać.",
        "note": "Odłamki w pokoju są już bezsilne. Tylko jedna cała tafla wciąż czeka na kolejną ofiarę."
      }
    ],
    "order": [
      "99",
      "149",
      "147",
      "98"
    ],
    "events": {
      "99": "Mierniczy odkrywa oszustwo na wadze.",
      "149": "Lustro trafia nad wodę.",
      "147": "Ręka z sygnetem zanurza ramę.",
      "98": "Tafla w pokoju Iwa pęka."
    }
  },
  "03": {
    "title": "Ostatnie słowo Erazma",
    "desc": "Erazm zdążył wypowiedzieć pół zaklęcia. Potem stracił głos i całą moc. Sześć minut później rybacy w porcie usłyszeli, jak tuż nad ich głowami ktoś kończy czar głosem mistrza. W Kolegium trwa spór, kto miał klucz do gabinetu. Tylko stary odźwierny milczy. O świcie sam widział, jak drzwi ustępują, choć nikt nie przekręcił klucza.",
    "questions": [
      "Kto utracił moc w Kolegium?",
      "Kto odebrał magowi moc?",
      "Co jako pierwsze przejęło moc zaklęcia?",
      "Kogo miał ocalić skradziony czar?"
    ],
    "answers": [
      "50",
      "57",
      "60",
      "175"
    ],
    "ending": "Erazm kończy przerwane zaklęcie. Na parapecie lecznicy rozkwita polna róża. Taki drobiazg chciał wyczarować dla chorego chłopca. Ina sama prosi Radę o głos. Tym razem opowie wszystko od początku.",
    "steps": [
      {
        "a": "eye",
        "t": "50",
        "id": "mage",
        "need": [],
        "group": "Przed świtem",
        "q": "Co Erazm trzymał między dłońmi, gdy urwał mu się głos?",
        "text": "Maleńkie nasionko róży. Erazm nie zdołał nawet rozchylić łupiny. W progu za jego plecami widnieje znajomy ślad. Taką rozetę zostawia okucie laski mistrza Neriego.",
        "note": "Mistrz rzadko opuszcza swój gabinet. Tego ranka stanął przed budynkiem i uniósł obie ręce, jakby chciał coś wypuścić w powietrze."
      },
      {
        "a": "past",
        "t": "51",
        "id": "scene",
        "need": [],
        "group": "Przed świtem",
        "q": "Kogo zamek wpuścił do gabinetu przed świtem?",
        "text": "04:10 · Ktoś w płaszczu mistrza przykłada laskę do zamka. Za długi rękaw zsuwa się aż po końce palców. Drzwi ustępują. Pod oknem rozbłyska kryształ. Przez szparę w drzwiach słychać cichy szept. Ktoś liczy pod nosem. Przy siódemce urywa i zaczyna od początku.",
        "note": "Zamek pamięta ostatni dotyk lepiej niż odźwierny twarze gości."
      },
      {
        "a": "spirit",
        "t": "59",
        "id": "master",
        "need": [
          "mage"
        ],
        "group": "Przed świtem",
        "q": "Komu Neri mógł powierzyć swoją laskę?",
        "text": "„Jeszcze jeden rozdział i pozwolę skrybie odpocząć. Oby do rana zdążyli mi też podszyć płaszcz i poprawić okucie laski”. Za zamkniętymi powiekami Neriego widać rzędy bibliotecznych półek. Wspomnienie zachowało też hasło do czytelni. „Jeszcze jeden rozdział”.",
        "note": "Na dziedzińcu Kolegium starzec w spiczastym kapeluszu podpiera się laską. Wciąż porusza ustami, jakby komuś dyktował."
      },
      {
        "a": "eye",
        "t": "55",
        "id": "reader",
        "need": [
          "master"
        ],
        "group": "Przed świtem",
        "q": "Z kim Neri spędził noc w zamkniętej czytelni?",
        "text": "Neri dyktuje z pamięci. Gdy przerywa, żeby ziewnąć, po sali jeszcze przez chwilę niesie się ciche skrobanie. Przy pulpicie nie ma nikogo, ale na papierze przybywa słów.",
        "note": "W czytelni widać tylko jednego człowieka. A jednak co kilka słów milknie, jakby dawał komuś czas na zapisanie zdania.  ·  Karta „Biblioteka”",
        "card": 3
      },
      {
        "a": "eye",
        "t": "55",
        "id": "proof",
        "need": [
          "reader"
        ],
        "group": "Przed świtem",
        "q": "Kto może poświadczyć, gdzie Neri spędził noc?",
        "text": "Zaczarowane pióro zanotowało każde słowo Neriego od północy do szóstej. O czwartej wciąż dyktował rozdział o snach. Między stronicami tkwi kwit z warsztatu. Płaszcz i laskę odebrała w imieniu mistrza adeptka Ina.",
        "note": "Neri dyktuje całymi nocami. Jego skryba nigdy nie odchodzi od pulpitu. Wystarczy mu raz w tygodniu dolać atramentu.  ·  Karta „Biblioteka”",
        "card": 2
      },
      {
        "a": "matter",
        "t": "60",
        "id": "storage",
        "need": [
          "scene",
          "mage"
        ],
        "group": "Przed świtem",
        "q": "Dlaczego pod oknem zrobiło się jasno, skoro czar się nie powiódł?",
        "text": "04:12 · W krysztale na podstawce z uskrzydlonym rombem rozpoznajesz głos i moc Erazma. Jedna ze ścianek drży tak nisko, że aż bolą zęby. Brzmi jak wielki dzwon.",
        "note": "Wewnątrz szlifowanego kamienia bywają całe światy. Czy zmieściłoby się w nim także zaklęcie?"
      },
      {
        "a": "eye",
        "t": "64",
        "id": "diary",
        "need": [],
        "group": "Za rzeką",
        "q": "Co oznacza godło, które powtarza się w różnych dzielnicach?",
        "text": "„Uskrzydlonym rombem znaczymy przedmioty, które przenoszą głos na odległość”. Autor dorysował pod tekstem Odwrócone Słońce. Dzięki tej runie można podążyć za dźwiękiem, nawet gdy ten dawno już umilkł.",
        "note": "Ktoś zostawił pod biblioteką otwarty tom. Na marginesach widać szkice przedmiotów rozrzuconych po całym mieście."
      },
      {
        "a": "draw",
        "t": "sun",
        "id": "sunSketch",
        "need": [
          "diary"
        ],
        "group": "Za rzeką",
        "q": "Jak odzyskać dźwięk, po którym nie zostało nawet echo?",
        "text": "Gdy promień dotyka dolnej krawędzi znaku, słyszysz wodę bijącą o pale pomostu. Potem przeciągły ton, dobrze znany każdemu, kto wracał do portu we mgle.",
        "note": "Autor księgi zostawił wzór. Dopiero kreska położona własną ręką przywraca runie brzmienie."
      },
      {
        "a": "spark",
        "t": "142",
        "id": "secret",
        "need": [
          "sunSketch"
        ],
        "group": "Za rzeką",
        "q": "Co naprawdę słyszeli rybacy na rzece?",
        "text": "04:15 · Dzwon Mgły przemawia głosem Erazma. Wypowiada ostatnią sylabę zaklęcia. Echo biegnie nad rzeką w stronę Ogrodów Popiołu.",
        "note": "Na jednej z wież nad wodą powtarza się znak z księgi. W spiżu mógł ocaleć ślad głosu."
      },
      {
        "a": "thread",
        "t": "142",
        "id": "route",
        "need": [
          "secret",
          "storage"
        ],
        "group": "Za rzeką",
        "q": "Skąd w głosie dzwonu wziął się brzęk szkła?",
        "text": "W każdym uderzeniu słychać tę samą chropawą nutę co w krysztale spod gabinetu. Między jednym a drugim odgłosem mijają trzy minuty.",
        "note": "Sznur nie ma z tym nic wspólnego. Pod uskrzydlonym rombem ktoś zostawił splot wyjątkowo drobnych zaklęć."
      },
      {
        "a": "connect",
        "t": "60+142",
        "id": "relay",
        "need": [
          "route"
        ],
        "group": "Za rzeką",
        "q": "Czy głos i moc mistrza wędrowały razem?",
        "text": "Uderzenie dzwonu opróżniło kryształ do ostatniej iskry. W ogrodach odpowiedział mu kolejny uskrzydlony romb. Jest tak wysoko, że można pod nim przejść.",
        "note": "Ten sam dźwięk zachował się w dwóch materiałach. Jeden pochwycił go w Kolegium, drugi oddał nad rzeką."
      },
      {
        "a": "past",
        "t": "188",
        "id": "gate",
        "need": [
          "relay"
        ],
        "group": "Za rzeką",
        "q": "Co czekało na drugim brzegu, kiedy ucichł dzwon?",
        "text": "04:16 · Znak nad Bramą Snów rozbłyska. Ze szczeliny po lewej stronie dobiega nierówne bicie serca. Gdy dociera tu moc Erazma, uderzenia stają się miarowe. Na progu leży przepustka do lecznicy z imieniem Teo.",
        "note": "W Ogrodach Popiołu jest przejście, przez które podobno wędrują sny. Ciekawe, co przedostało się tamtędy o świcie."
      },
      {
        "a": "eye",
        "t": "174",
        "id": "nurse",
        "need": [
          "gate"
        ],
        "group": "Obietnica",
        "q": "Przy kim czuwała dyżurna?",
        "text": "Na kubku wydrapano siedem nierównych kresek. „Dalej nie umie doliczyć”, szepcze dyżurna we wspomnieniu. „Leży między tymi dwoma z portu. Obaj udają, że śpią, a jeden nawet nauczył się dla niego kołysanki”.",
        "note": "Jedna z kobiet niesie koc, druga osłania płomień. Dyżurną Teo poznałby po stukaniu glinianego kubka.  ·  Karta „Lecznica”",
        "card": 3
      },
      {
        "a": "eye",
        "t": "174",
        "id": "clinic",
        "need": [
          "nurse"
        ],
        "group": "Obietnica",
        "q": "Kogo wezwano do Teo przed świtem?",
        "text": "Na karcie u wezgłowia łóżka Teo widnieje dopisek „Powiadomić siostrę w Kolegium”. Pod poduszką leży amulet z uskrzydlonym rombem. Pod palcami wyczuwasz słaby puls.",
        "note": "Na każdej karcie u wezgłowia jest miejsce na nazwisko najbliższej osoby.  ·  Karta „Lecznica”",
        "card": 1
      },
      {
        "a": "spirit",
        "t": "175",
        "id": "boy",
        "need": [
          "clinic"
        ],
        "group": "Obietnica",
        "q": "Na kogo czeka Teo?",
        "text": "„Policz do dziesięciu, a ja wrócę”. Teo słyszy głos starszej siostry, Iny. We śnie ciągle zaczyna liczyć od nowa. Za każdym razem przy siódemce jego serce gubi uderzenie.",
        "note": "Pacjent siedzi z opuszczoną głową. Pod powiekami wciąż rozgrywa się ta sama scena."
      },
      {
        "a": "thread",
        "t": "192",
        "id": "crack",
        "need": [
          "boy",
          "gate"
        ],
        "group": "Obietnica",
        "q": "Dlaczego serce jednego chłopca słychać w dwóch miejscach?",
        "text": "Szczelina kradnie chłopcu siły przy każdym uderzeniu serca. Czar Erazma wyrównuje tę stratę. Gdyby teraz odebrać mu tę podporę, serce Teo mogłoby stanąć.",
        "note": "Sam łuk bramy jest cały. Ziemia obok niego pękła, a w głębi coś bije dokładnie w rytmie amuletu."
      },
      {
        "a": "spirit",
        "t": "57",
        "id": "confession",
        "need": [
          "proof",
          "crack"
        ],
        "group": "Obietnica",
        "q": "Co Ina obiecała bratu, a co przed nim zataiła?",
        "text": "Spod kaptura dobiega głos, który Teo słyszał we śnie. To Ina. „Z laską Neriego mogłam wejść do środka. Chciałam pożyczyć odrobinę mocy, tylko do rana. Skąd miałam wiedzieć, że dzwon zabierze wszystko?” W pamięci Iny aptekarka ze Starego Rynku składa na pół zapisaną kartkę. W zagięciu kartki tkwi cienki klucz do apteki.",
        "note": "Na terenie Kolegium mignął długi warkocz. Ktoś niesie laskę, która o wiele lepiej pasowałaby do starego mistrza."
      },
      {
        "a": "timeline",
        "t": "51,60,142,188",
        "id": "clock",
        "need": [
          "confession"
        ],
        "group": "Obietnica",
        "q": "Jak w ciągu sześciu minut czar przemierzył miasto?",
        "text": "Gabinet, kryształ, dzwon i brama. Gdy serce chłopca znów będzie bić samodzielnie, moc Erazma zdoła wrócić tą samą drogą.",
        "note": "Wszystko zaczęło się przy zamkniętych drzwiach. Ostatnie echo dotarło tam, gdzie na moment uspokoiło się serce Teo."
      },
      {
        "a": "eye",
        "t": "09",
        "id": "recipe",
        "need": [
          "confession"
        ],
        "group": "Rytm serca",
        "q": "Czy ktoś przed Iną próbował już pomóc chłopcu?",
        "text": "W aptece zachowała się kopia recepty A01. „Szkło pamięta dźwięki. Gdybym miała kawałek, który słyszał jeszcze zdrowe serce chłopca…” Poniżej aptekarka wymienia rosę, księżycowe ziele i pryzmat. Wszystko to można znaleźć w ogrodach.",
        "note": "Aptekarka zachowuje kopie recept. Te, po które nikt się nie zgłosił, leżą przy moździerzu na blacie.  ·  Karta „Apteka”",
        "card": 2
      },
      {
        "a": "eye",
        "t": "183",
        "id": "empty",
        "need": [
          "recipe"
        ],
        "group": "Rytm serca",
        "q": "Co nosił Teo przy sercu, zanim zachorował?",
        "text": "Na odprysku widać końcówkę imienia chłopca. Pasuje do wyszczerbienia w amulecie. Pod szkłem słychać równy, mocny puls.",
        "note": "Na brzegu amuletu brakuje małego kawałka. W ogrodach można jeszcze znaleźć szkło o podobnym przełomie."
      },
      {
        "a": "eye",
        "t": "156",
        "id": "crystal",
        "need": [
          "recipe"
        ],
        "group": "Rytm serca",
        "q": "Jakim przyrządem posługiwała się aptekarka?",
        "text": "Na krawędzi pryzmatu widać delikatne nacięcia. Każde odpowiada innej wysokości dźwięku.",
        "note": "Podobny stoi w ogrodach na niewielkiej podstawce. Na jego ściankach światło rozdziela się na barwy."
      },
      {
        "a": "eye",
        "t": "154",
        "id": "herbs",
        "need": [
          "recipe"
        ],
        "group": "Rytm serca",
        "q": "Które ziele zatrzyma echo w butelce?",
        "text": "Księżycowe ziele szumi, choć nie ma wiatru. Wystarczy szepnąć nad donicą, a liście powtarzają każde słowo.",
        "note": "O świcie z jednej z donic w ogrodach słychać podobno śpiew ptaków, które odleciały jeszcze jesienią."
      },
      {
        "a": "eye",
        "t": "191",
        "id": "water",
        "need": [
          "recipe"
        ],
        "group": "Rytm serca",
        "q": "Gdzie w Ogrodach można jeszcze znaleźć czystą rosę?",
        "text": "Na kamieniach perli się rosa. W jednej z kropel odbija się brama. Odruchowo nasłuchujesz, czy i tutaj słychać bicie serca.",
        "note": "Powyżej bramy bije małe źródło. Wilgoć osiada na kamieniach wokół niego."
      },
      {
        "a": "workshop",
        "t": "empty,crystal",
        "id": "essence",
        "need": [
          "empty",
          "crystal"
        ],
        "group": "Rytm serca",
        "q": "Czy amulet pamięta jeszcze zdrowe serce Teo?",
        "text": "Pryzmat oddziela od głosu Iny cichy, miarowy puls. To bicie serca Teo sprzed choroby. W fiolce z esencją echa powierzchnia płynu leciutko drży.",
        "note": "W szkle pomieszały się głosy i uderzenia. Na stole aptekarki da się je rozdzielić, jeśli światło padnie pod właściwym kątem."
      },
      {
        "a": "workshop",
        "t": "herbs,crystal",
        "id": "herbTest",
        "need": [
          "herbs",
          "crystal"
        ],
        "group": "Rytm serca",
        "q": "Czy liście nadają się do lekarstwa?",
        "text": "Jeszcze długo po odsunięciu pryzmatu liście powtarzają jego brzęk. Jedna garść wystarczy na całą butlę.",
        "note": "Szlifowane szkło na stole wydaje czysty ton. Łatwo będzie usłyszeć, czy roślina go powtórzy."
      },
      {
        "a": "workshop",
        "t": "water,crystal",
        "id": "pureWater",
        "need": [
          "water",
          "crystal"
        ],
        "group": "Rytm serca",
        "q": "Czy magia bramy dosięgła także rosy?",
        "text": "Promień przechodzi przez kroplę bez przeszkód. W rosie nie ma śladu czaru Erazma.",
        "note": "W rozszczepionym świetle nawet najdrobniejszy ślad obcej magii zmąciłby kroplę."
      },
      {
        "a": "brew",
        "t": "antidote",
        "id": "potion",
        "need": [
          "essence",
          "herbTest",
          "pureWater"
        ],
        "group": "Rytm serca",
        "q": "Jak przywrócić chłopcu jego własny rytm?",
        "text": "Po powierzchni Nalewki świtu rozchodzą się równe kręgi. Przy siódmym nic się nie zmienia. Za nim pojawia się ósmy.",
        "note": "W przepisie A01 aptekarka zostawiła miejsce na jeden składnik, którego nie miała. Teraz w małej fiolce bije zdrowe serce."
      },
      {
        "a": "use",
        "t": "175",
        "id": "saved",
        "need": [
          "potion"
        ],
        "group": "Rytm serca",
        "q": "Czy tym razem uda mu się doliczyć do dziesięciu?",
        "text": "Kropla nalewki znika na ustach Teo. „Osiem. Dziewięć. Dziesięć”. Po raz pierwszy chłopiec doliczył do końca. Na odwrocie recepty widnieje dopisek Iny. „O zwrocie cudzej mocy pisali bracia z klasztoru”.",
        "note": "Lekarstwo zachowało rytm tylko jednego serca. W bramie słychać zaledwie jego odbicie."
      },
      {
        "a": "eye",
        "t": "167",
        "id": "runes",
        "need": [
          "saved",
          "clock"
        ],
        "group": "Prawo gościnności",
        "q": "Jak zwrócić Erazmowi moc, nie narażając życia Teo?",
        "text": "„Zamknij ostatnie przejście, a czar odnajdzie drogę do swego pana”. Pod tekstem widnieje rysunek i odsyłacz do karty R01, Pieczęci zmierzchu.",
        "note": "W ogrodach pod klasztorem leży otwarta księga. Jeden z mnichów całe życie spisywał w niej zasady gościnności, także tej magicznej."
      },
      {
        "a": "draw",
        "t": "seal",
        "id": "sealSketch",
        "need": [
          "runes"
        ],
        "group": "Prawo gościnności",
        "q": "Co mnich narysował pod ostatnim wersetem?",
        "text": "Gdy kreski przecinają się pośrodku, papier pod palcami staje się ciepły. W Księdze run na karcie R01 pojawiają się trzy znaki.",
        "note": "Dwa proste brzegi i dwie drogi na krzyż. Podobny znak zostawia się na drzwiach, których nikt już nie powinien otworzyć."
      },
      {
        "a": "learnRune",
        "t": "R01",
        "id": "learned",
        "need": [
          "sealSketch"
        ],
        "group": "Prawo gościnności",
        "q": "Czego jeszcze brakuje, by pieczęć nabrała mocy?",
        "text": "Trzy runy zamykają formułę. Na moment widać każdą rysę w ziemi wokół Bramy Snów. Tylko z jednej wciąż sączy się światło.",
        "note": "Mnich zostawił po sobie rysunek. Sposób, w jaki należy go odczytać, przechowuje Gildia w Księdze run."
      },
      {
        "a": "thread",
        "t": "192",
        "id": "sealed",
        "need": [
          "learned"
        ],
        "group": "Prawo gościnności",
        "q": "W którym miejscu trzeba przerwać zaklęcie?",
        "text": "Brzegi szczeliny zrastają się. W porcie dzwon wydaje krótki ton. Pod oknem gabinetu gaśnie kryształ, a między dłońmi Erazma pojawia się iskra.",
        "note": "Brama służy snom od stuleci. To, co niedawno otworzyło się tuż obok, nigdy nie powinno było powstać."
      }
    ],
    "order": [
      "51",
      "60",
      "142",
      "188"
    ],
    "events": {
      "51": "Laska mistrza otwiera zamek.",
      "60": "Kryształ pochłania głos Erazma.",
      "142": "Rybacy słyszą ostatnią sylabę zaklęcia.",
      "188": "Pod Bramą Snów serce zaczyna bić równo."
    }
  }
}
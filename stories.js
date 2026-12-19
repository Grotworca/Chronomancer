globalThis.Stories={
 "01": {
  "title": "Zaginiona przesyłka",
  "desc": "Poczta ma pokwitowanie, kupiec ma puste ręce, a za godzinę ma się rozpocząć pokaz jedynego złotolista w mieście.",
  "questions": [
   "Kto przewoził szkatułkę L7?",
   "Z kim zderzył się kurier?",
   "Kto zaniósł szkatułkę nad wodę?",
   "Gdzie nasiono wykiełkowało?"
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
   "07": "Bieg z torbą",
   "22": "Zderzenie z kuglarzem",
   "03": "Jan podnosi szkatułkę",
   "31": "Otwarcie wieczka"
  },
  "ending": "Hilary wypłacił Gildii dziesięć srebrników. Dwa nasiona posadził w ogrodzie. Trzecie oddał poczcie za pokwitowaniem. Po raz pierwszy w dziejach Wroniego Brodu urzędnik przeczytał numer przesyłki na głos. Dwa razy.",
  "steps": [
   {
    "id": "merchant",
    "a": "eye",
    "t": "27",
    "need": [],
    "group": "Kupiec i dwie paczki",
    "q": "Po czym Hilary pozna swoją przesyłkę?",
    "note": "Na lewo od straganu z owocami kupiec z medalionem wyciąga rękę nad szachownicą.",
    "text": "Na kwicie Hilarego widnieje L7. Zielona wstążka, mosiężne okucia, odbiór za podpisem. „Przez cały ranek siedziałem tutaj. Niech pan spyta mojego przeciwnika!”. Szachista bez słowa przesuwa wieżę. Spod podstawki wystaje róg papieru.",
    "chapter": 0
   },
   {
    "id": "rook",
    "t": "211",
    "a": "eye",
    "q": "Co szachista podłożył pod wieżę?",
    "note": "Naprzeciw Hilarego siedzi gracz pochylony nad szachownicą. Pilnuje, żeby wiatr nie porwał kartki.",
    "text": "To awizo, a nie pokwitowanie odbioru. Na odwrocie jest zgoda na wejście do sortowni i znak liścia. „Listonosz zostawił je przed partią. Od tego czasu przyszedł tu tylko goniec z rachunkiem za stolik”.",
    "need": [
     "merchant"
    ],
    "group": "Kupiec i dwie paczki",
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
    "group": "Kupiec i dwie paczki",
    "q": "Co właściwie potwierdziła poczta?",
    "note": "Pod Pocztą stoi skrzynka z tym samym znakiem, który odbito na awizie spod wieży.",
    "text": "W szczelinie tkwi kopia zawiadomienia. „Doręczono do rąk własnych. L1”. Atrament przy ostatniej cyfrze rozlał się po papierze. Na oryginale powinien zostać ślad nacisku pióra.",
    "chapter": 0
   },
   {
    "id": "dispatch",
    "a": "eye",
    "t": "28",
    "need": [
     "mail"
    ],
    "group": "Kupiec i dwie paczki",
    "q": "Kto sporządził odpis?",
    "note": "Na Poczcie, między ladą a stolikiem z paczką, kopista przytrzymuje oburącz rozwinięty zwój.",
    "text": "Kopista przepisuje numery ze zwoju. Dolny brzeg papieru podwinął się dokładnie pod poprzeczką siódemki. Na odwrocie przebija zdanie „L1, komplet łyżeczek, odebrano”. Oryginały obu pokwitowań leżą pod kopertą na kontuarze.",
    "card": 5,
    "chapter": 0
   },
   {
    "id": "post",
    "a": "eye",
    "t": "28",
    "need": [
     "dispatch"
    ],
    "group": "Kupiec i dwie paczki",
    "q": "Co pokwitowano przy okienku?",
    "note": "Na długiej ladzie Poczty między piórem a dzwonkiem leży koperta.",
    "text": "Na L1 jest podpis właściciela gospody. Na L7 rubryka odbiorcy świeci pustką. Niżej, w rubryce kuriera, podpisał się Lew. Na obu drukach widnieje ten sam dzień.",
    "card": 2,
    "chapter": 0
   },
   {
    "id": "paper",
    "a": "deduce",
    "t": "paper",
    "need": [
     "post"
    ],
    "group": "Kupiec i dwie paczki",
    "q": "Co wynika z porównania obu pokwitowań?",
    "note": "Odbiorca i kurier podpisują się w różnych rubrykach.",
    "text": "Kopista wystawił zaświadczenie do niewłaściwej paczki. Teraz trzeba ustalić, czy Lew miał przy sobie L7, gdy minął bramę.",
    "correct": 1,
    "options": [
     [
      "Hilary odebrał obie paczki",
      "Na L7 brakuje podpisu Hilarego."
     ],
     [
      "Podpis właściciela gospody dotyczy łyżeczek",
      "Tak. Numer L1 i towar zgadzają się na oryginale."
     ],
     [
      "Kurier podpisał się za Hilarego",
      "Podpis Lwa jest w rubryce kuriera."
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
    "group": "Droga przez targ",
    "q": "Co miał przy sobie biegnący od bramy posłaniec?",
    "note": "Od bramy w stronę placu prowadzą ślady butów. Biegacz z torbą mija wagę po prawej stronie kuglarza.",
    "text": "11:42 · Klapa torby odskakuje. Widać zieloną wstążkę i mosiężny narożnik z literą L. Przy każdym kroku prawy obcas odbija w pyle tylko pół podkówki.",
    "chapter": 1
   },
   {
    "id": "late",
    "a": "eye",
    "t": "06",
    "need": [
     "heel"
    ],
    "group": "Droga przez targ",
    "q": "Gdzie urywa się ślad uszkodzonego obcasa?",
    "note": "Na prawo od herolda, powyżej wozu, widać znajome pióro przy czapce i torbę.",
    "text": "To również Lew, kilka minut później. Owinął papierem rozbite pudełko łyżeczek i wkrótce doręczy je do gospody. Po zielonej wstążce ani śladu. Na plecach ma biały krąg wielkości piłki.",
    "chapter": 1
   },
   {
    "id": "herald",
    "a": "past",
    "t": "207",
    "need": [
     "late"
    ],
    "group": "Brawa na komendę",
    "q": "Co zagłuszyło ostrzeżenie z tłumu?",
    "note": "Na rynku trąbka niemal dotyka piłek podrzucanych przez kuglarza. Kto dał sygnał do oklasków?",
    "text": "Herold daje sygnał do oklasków. Lew odwraca głowę w jego stronę, a zza pleców kuriera wylatuje biała piłka. Z lewej strony dobiega głuche uderzenie.",
    "chapter": 2
   },
   {
    "id": "collision",
    "a": "past",
    "t": "22",
    "need": [
     "herald"
    ],
    "group": "Brawa na komendę",
    "q": "Kiedy klapa torby otworzyła się po raz drugi?",
    "note": "Tuż obok trębacza piłki zawisły w powietrzu. Jednej z nich brakuje do pełnego obiegu.",
    "text": "11:44 · Kuglarz wpada na Lwa. Piłka zostawia ślad na jego plecach. Z torby wypadają dwa przedmioty. Lew zbiera zawartość grzechoczącego pakunku w podarty papier. Drugi odbija się od napiętej skóry.",
    "chapter": 2
   },
   {
    "id": "drum",
    "a": "eye",
    "t": "311",
    "need": [
     "collision"
    ],
    "group": "Brawa na komendę",
    "q": "Na czym wylądował drugi pakunek?",
    "note": "Powyżej występującej pary stoi bęben z liściem. Napięta skóra pamięta nawet najlżejsze uderzenie.",
    "text": "Na skórze odcisnął się metalowy narożnik. W otarciu tkwi zielona nić i maleńka cyfra 7.",
    "chapter": 2
   },
   {
    "id": "broom",
    "a": "eye",
    "t": "202",
    "need": [
     "collision"
    ],
    "group": "Brawa na komendę",
    "q": "Co znalazł uczeń zamiatający plac?",
    "note": "Niżej, między studnią a obeliskiem, chłopak zgarnia śmieci miotłą.",
    "text": "We włosiu miotły utkwił kawałek papieru z cyfrą 1. Pachnie pastą do srebra. Obok leży drewniana przegródka z sześcioma wąskimi wycięciami.",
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
    "group": "Brawa na komendę",
    "q": "Który pakunek podniósł Lew po zderzeniu?",
    "note": "Wiadomo już, gdzie zostały resztki papieru i co uderzyło w bęben. Lew podniósł tylko jeden pakunek.",
    "text": "Sześć przegródek, pasta do srebra i hałas przy upadku pasują do łyżeczek. Papier z jedynką pochodził z L1. Szkatułka potoczyła się dalej.",
    "correct": 2,
    "options": [
     [
      "Szkatułkę L7",
      "Jej metalowy narożnik uderzył w bęben, a Lew pozbierał zawartość papierowego pakunku."
     ],
     [
      "Oba pakunki",
      "Wizja pokazała, że Lew podniósł tylko jeden."
     ],
     [
      "Łyżeczki w paczce L1",
      "Pasują do przegródek i grzechotały przy upadku."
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
    "group": "Brawa na komendę",
    "q": "Które dwa ślady łączą torbę przy bramie z miejscem upadku?",
    "note": "Na jednym zachowała się litera. Na drugim cyfra. Obie należały do tego samego narożnika.",
    "text": "Litera i cyfra tworzą L7. Szkatułka odbiła się od bębna w stronę człowieka z łatą na płaszczu.",
    "chapter": 2
   },
   {
    "id": "coat",
    "a": "past",
    "t": "03",
    "need": [
     "pair"
    ],
    "group": "Człowiek z koszem",
    "q": "Kto ruszył za kurierem?",
    "note": "Na lewo od kuglarza ktoś wyciąga rękę. Przy płaszczu widać łatę z krzyżykiem.",
    "text": "11:45 · Jan, pomocnik introligatora, podnosi zamkniętą szkatułkę. Woła za Lwem, ale oklaski zagłuszają głos. Na dłoni zostaje mu lepki wosk. Jan skręca tam, gdzie można umyć ręce.",
    "chapter": 3
   },
   {
    "id": "walk",
    "a": "eye",
    "t": "44",
    "need": [
     "coat"
    ],
    "group": "Człowiek z koszem",
    "q": "Co zdradza drugie miejsce pobytu Jana?",
    "note": "Po lewej stronie fontanny człowiek z taką samą łatą pochyla się nad koszem.",
    "text": "Na uchwycie kosza został zielony strzępek. Mankiet Jana ocieka wodą. W koszu jest chleb, dwie cebule i książka o pożytkach płynących z uczciwości.",
    "chapter": 3
   },
   {
    "id": "splash",
    "a": "eye",
    "t": "13",
    "need": [
     "walk"
    ],
    "group": "Człowiek z koszem",
    "q": "Gdzie urwała się wstążka?",
    "note": "Woda z kamiennej misy spada na brzeg najbliższy Janowi.",
    "text": "W odpływie tkwi węzeł. Oba końce przecięto ostrą krawędzią wieczka. Pod strumieniem wody widać drobiny szklanej osłonki. Na prawo od misy leży otwarte pudełko.",
    "chapter": 3
   },
   {
    "id": "box",
    "a": "eye",
    "t": "31",
    "need": [
     "splash"
    ],
    "group": "Człowiek z koszem",
    "q": "Czy szkatułkę wyłamano?",
    "note": "Na bruku po prawej stronie fontanny leży pudełko z uniesionym wieczkiem.",
    "text": "11:47 · Zatrzask jest cały. Wilgoć rozpuściła klej na plombie. Aksamit zachował okrągłe wgłębienie. Wewnątrz nie ma nasiona.",
    "chapter": 3
   },
   {
    "id": "empty",
    "a": "matter",
    "t": "31",
    "need": [
     "box"
    ],
    "group": "Odcisk",
    "q": "Co pozostało we wgłębieniu pod wieczkiem?",
    "note": "Aksamit w otwartym pudełku wchłonął wodę i pył. Można je od siebie odróżnić.",
    "text": "Woda odbarwiła aksamit wszędzie poza jednym okrągłym polem. Dokładnie na jego brzegu zachował się pierścień świeżego pyłu złotolista. Nasiono osłoniło tkaninę przed pierwszym strumieniem. Zachowujesz odłamek szkła z osłonki.",
    "chapter": 4
   },
   {
    "id": "clock",
    "a": "timeline",
    "t": "07,22,03,31",
    "need": [
     "empty"
    ],
    "group": "Odcisk",
    "q": "Jak przebiegała droga L7 od bramy do otwarcia wieczka?",
    "note": "Cztery odciski czasu dotyczą biegu, zderzenia, podniesienia i otwarcia.",
    "text": "Jan podniósł zamkniętą szkatułkę minutę po zderzeniu. Minęły jeszcze dwie, zanim do środka dostała się woda. To przy fontannie trzeba szukać ostatniego świadka.",
    "chapter": 4
   },
   {
    "id": "thought",
    "a": "spirit",
    "t": "44",
    "need": [
     "clock"
    ],
    "group": "Najkrótsze zeznanie",
    "q": "Co Jan widział z bliska, zanim zamknął oczy?",
    "note": "Najświeższe wspomnienie Jana zostało przy koszu, tuż obok fontanny.",
    "text": "„Powącham tylko. Miód albo… Au!” Połysk dzioba. Czarno-białe skrzydło. Jan widzi, jak sroka z nasionkiem w dziobie siada nad płomieniem ulicznej latarni.",
    "chapter": 5
   },
   {
    "id": "diary",
    "a": "eye",
    "t": "38",
    "need": [
     "thought"
    ],
    "group": "Najkrótsze zeznanie",
    "q": "Co latarnik zostawił pod daszkiem latarni?",
    "note": "Latarnia stoi przy nabrzeżu, na zachód od fontanny. U jej szczytu siedzi ptak.",
    "text": "Na słupie wyryto znak słońca. Latarnik oznacza nim rzeczy, które świecą własnym światłem. W szkle klosza zostało kilka złotych iskier.",
    "chapter": 5
   },
   {
    "id": "sunSketch",
    "a": "draw",
    "t": "sun",
    "need": [
     "diary"
    ],
    "group": "Najkrótsze zeznanie",
    "q": "Jak latarnik oznaczał świecące przedmioty?",
    "note": "W notatkach Gildii ocalał wzór znaku słońca. Każda kreska jest potrzebna.",
    "text": "Znak nabiera ciepła. Teraz można wyczuć iskry złotolista nawet tam, gdzie przysiadł tylko na moment.",
    "chapter": 5
   },
   {
    "id": "lamp",
    "a": "spark",
    "t": "19",
    "need": [
     "sunSketch"
    ],
    "group": "Trzy przystanki",
    "q": "Czy ptak na latarni wciąż miał nasiono?",
    "note": "Ciemny ogon wystaje ponad daszek. Źródło blasku jest przy dziobie.",
    "text": "Iskra między połówkami dzioba. Druga na dachu gospody, skąd dobiega muzyka.",
    "chapter": 6
   },
   {
    "id": "inn",
    "a": "spark",
    "t": "23",
    "need": [
     "lamp"
    ],
    "group": "Trzy przystanki",
    "q": "Którędy sroka ominęła komin gospody?",
    "note": "Po lewej stronie rynku drugi ślad jest przy ptaku nad gospodą.",
    "text": "Ptak ociera dziób o dach. Ciepły pył ciągnie się w stronę gmachu Archiwum.",
    "chapter": 6
   },
   {
    "id": "roof",
    "a": "spark",
    "t": "25",
    "need": [
     "inn"
    ],
    "group": "Trzy przystanki",
    "q": "Dokąd poleciała znad Archiwum?",
    "note": "Ostatni czarno-biały ogon widać ponad dachem Archiwum, na lewo od zegara.",
    "text": "Na końcu pióra błyszczy pył. Dalej ślad wznosi się do tarczy zegara i znika w gałązkach ponad nią.",
    "chapter": 6
   },
   {
    "id": "nest",
    "a": "eye",
    "t": "193",
    "need": [
     "roof"
    ],
    "group": "Siedem lat w kwadrans",
    "q": "Co znajduje się w gnieździe nad tarczą?",
    "note": "Wśród gałązek na szczycie wieży widać liście.",
    "text": "Trzy ciepłe jajka i jedna łodyga z trzema zgrubieniami. Korzeń wciąż tkwi w srebrzystej łupinie z numerem L7.",
    "chapter": 7
   },
   {
    "id": "warm",
    "a": "thread",
    "t": "193",
    "need": [
     "nest"
    ],
    "group": "Siedem lat w kwadrans",
    "q": "Dlaczego na łodydze są trzy zgrubienia?",
    "note": "Pędy nad gniazdem są ciepłe tylko od strony jaj. Co łączy je z lęgiem?",
    "text": "Od każdego jajka biegnie osobna nić zaklęcia lęgowego. Ciepło lęgu przyspieszyło wzrost. Łodyga zapamiętała trzy początki. Opiekunka gniazd odsyła was do aptekarki i daje klucz do apteki.",
    "chapter": 7
   },
   {
    "id": "herbalist",
    "a": "eye",
    "t": "09",
    "need": [
     "warm"
    ],
    "group": "Siedem lat w kwadrans",
    "q": "Kto w aptece zna skutki przyspieszonego wzrostu?",
    "note": "W głębi Apteki kobieta z małą wagą odmierza susz. Uczeń zajmuje się moździerzem.",
    "text": "Aptekarka ma w kieszeni ostrzeżenie. „Nie cofać całego gniazda. Zeszłej wiosny z kury zrobiło się jajko”. Na dole dopisała „Recepta na szkatułce pod suszem”.",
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
    "group": "Siedem lat w kwadrans",
    "q": "Jak przywrócić roślinie poranną postać?",
    "note": "Pod pękami suszu, na szkatułce stojącej na szafce z szufladami, leży kartka.",
    "text": "Recepta A01. Rosa ze studni na rynku, ziele spod szklarni i echo nasiona z osłonki. Do oddzielenia echa służy pryzmat między apteką a Archiwum.",
    "card": 1,
    "chapter": 7
   },
   {
    "id": "crystal",
    "a": "eye",
    "t": "11",
    "need": [
     "recipe"
    ],
    "group": "Poranek w butelce",
    "q": "Co rozdzieli światło uwięzione w osłonce?",
    "note": "Na rynku między apteką a Archiwum stoi szlifowany pryzmat.",
    "text": "Na jednej ściance jest wyryta strzałka. Pryzmat pasuje do dolnego uchwytu stołu badawczego.",
    "chapter": 8
   },
   {
    "id": "water",
    "a": "eye",
    "t": "08",
    "need": [
     "recipe"
    ],
    "group": "Poranek w butelce",
    "q": "Gdzie na Starym Rynku zebrała się poranna rosa?",
    "note": "Drewniany daszek studni niedaleko kuglarza jest jeszcze mokry.",
    "text": "Zimna kropla zwisa z brzegu daszku. Wystarczy na jedną próbkę.",
    "chapter": 8
   },
   {
    "id": "herbs",
    "a": "eye",
    "t": "10",
    "need": [
     "recipe"
    ],
    "group": "Poranek w butelce",
    "q": "Co wyrosło przy szklarni na rynku?",
    "note": "Roślina obok szklarni ma liście podobne do półksiężyców.",
    "text": "Łodyga pęka z cichym trzaskiem. W środku połyskuje sok.",
    "chapter": 8
   },
   {
    "id": "essence",
    "a": "workshop",
    "t": "empty,crystal",
    "need": [
     "crystal"
    ],
    "group": "Poranek w butelce",
    "q": "Czy osłonka pamięta jeszcze nasiono?",
    "note": "Odłamek jest próbką. Pryzmat pozwala zajrzeć w jego głąb.",
    "text": "Z pryzmatu spływa kropla złotego światła. To echo nasiona.",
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
    "group": "Poranek w butelce",
    "q": "Czy w rosie jest domieszka rzecznej wody?",
    "note": "Kropla na szkle pryzmatu powinna pozostać bezbarwna.",
    "text": "Promień pozostaje biały. Rosa jest czysta.",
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
    "group": "Poranek w butelce",
    "q": "Czy ziele zebrano przed południem?",
    "note": "Pryzmat ujawnia barwę soku z liści.",
    "text": "Srebrne żyłki. Po południu zabarwiłyby się na rudo.",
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
    "group": "Poranek w butelce",
    "q": "Jak zamknąć poranek w butelce?",
    "note": "Karta A01 podaje kolejność składników i ustawienia butli. Echo jest w Torbie.",
    "text": "W chłodnej butli wiruje srebrna kropla. Na szkle pojawiają się trzy maleńkie listki.",
    "chapter": 8
   },
   {
    "id": "seed",
    "a": "use",
    "t": "193",
    "need": [
     "potion"
    ],
    "group": "Poranek w butelce",
    "q": "Która część gniazda powinna odzyskać dawną postać?",
    "note": "Łupina L7 nadal otacza korzeń na wieży zegarowej.",
    "text": "Kropla dotyka korzenia. Listki zwijają się i znikają w łupinie. Pod palcami coś stuka. Raz, drugi, trzeci. Wszystkie jajka zostają na miejscu.",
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
    "q": "Kto podpisze pokwitowanie L7?",
    "note": "Kupiec z medalionem nadal czeka przy szachownicy. Przeciwnik najwyraźniej nie zamierza oddać mu ruchu.",
    "text": "Hilary otwiera dłoń. W środku leżą trzy nasiona. Każde jajo dało początek osobnemu złotolistowi. „Na przyszłość”, mówi kupiec, „odbiorę osobiście”.",
    "chapter": 9
   }
  ],
  "chapters": [
   [
    "Kupiec i dwie paczki",
    "",
    "Hilary miał dziś pokazać radnym jedyne w mieście nasiono złotolista. Zamiast tego od kwadransa kłóci się na rynku z człowiekiem, który nawet nie wstał od szachów. Poczta twierdzi, że paczka dotarła. Kupiec gotów jest przysiąc, że nikt mu jej nie wręczył.",
    "merchant rook mail dispatch post paper",
    ""
   ],
   [
    "Droga przez targ",
    "",
    "Od południowej bramy do kramu można dojść w dwie minuty. Lew nie zdążył przez kwadrans. Na rynku tego dnia odbywał się pierwszy w dziejach miasta pokaz żonglerki ubezpieczony od szkód w drobiu.",
    "heel late",
    ""
   ],
   [
    "Brawa na komendę",
    "",
    "Herold utrzymuje, że wszystko widział. Zapytany, co dokładnie, wyjaśnił, że przede wszystkim własną trąbkę. Gildia zezwala wam zajrzeć w minione chwile.",
    "herald collision drum broom choice pair",
    "Gildia otwiera drugą stronę księgi. Wizja przeszłości odtwarza krótkie zdarzenia."
   ],
   [
    "Człowiek z koszem",
    "",
    "W protokole herolda są już trzy nazwiska podejrzanych. Dwa z nich należą do jednego człowieka, a trzecie do konia. Więcej powie wam droga szkatułki.",
    "coat walk splash box",
    ""
   ],
   [
    "Odcisk",
    "",
    "Hilary sprzedaje również puste szkatułki. Kosztują mniej więcej tyle, ile poczta życzy sobie za rozpatrzenie skargi. Czy od początku wieziono pustą?",
    "empty clock",
    "Magiczna analiza rozdziela substancje zmieszane w jednym śladzie."
   ],
   [
    "Najkrótsze zeznanie",
    "",
    "Jan wysunął podbródek i zacisnął oczy. Jeszcze chwila, a kichnie. Dla człowieka uwięzionego w jednej sekundzie to dość ponura perspektywa.",
    "thought diary sunSketch",
    "Gildia udziela zgody na Czytanie myśli. Najwyraźniejsze są ostatnie wspomnienia."
   ],
   [
    "Trzy przystanki",
    "",
    "Sroki z rynku słyną z własnego zdania na temat prawa własności. Ta jedna zostawia za sobą smużkę światła.",
    "lamp inn roof",
    ""
   ],
   [
    "Siedem lat w kwadrans",
    "",
    "Zielnik Hilarego podaje, że złotolist kiełkuje po siedmiu latach. Od zderzenia minął kwadrans.",
    "nest warm herbalist recipe",
    "Badanie zaklęć odsłania więzi między przedmiotami."
   ],
   [
    "Poranek w butelce",
    "",
    "Odłamek pamięta nasiono. Potrzebne będą jeszcze dwie czyste próbki. W pracowni górne pole stołu służy do badania, dolne mieści narzędzie.",
    "crystal water herbs essence pureWater herbTest potion seed",
    "Gildia udostępnia stół badawczy i stanowisko alchemiczne."
   ],
   [
    "Do rąk własnych",
    "",
    "Na kwicie został pusty wiersz. Na stalówce Hilarego od godziny wisi kropla atramentu. Powinna wystarczyć na jeden podpis.",
    "delivery",
    ""
   ]
  ]
 },
 "02": {
  "title": "Waga wody",
  "desc": "Inspektor Iwo umarł na progu Domu Miar. Lekarz stwierdził utonięcie. Według stróża od chwili wejścia do budynku Iwo ani razu nie zbliżył się do wody. W strumieniu czasu przetrwał jeszcze obraz sprzed kontroli. Inspektor porównuje księgę z rachunkami kobiety przy liczydle.",
  "questions": [
   "Kto zginął przy kontroli rachunków?",
   "Z którego zbiornika pochodziła woda w płucach Iwa?",
   "Które urządzenie w Ogrodach posłużyło do zabójstwa?",
   "Kto je uruchomił?"
  ],
  "answers": [
   "98",
   "147",
   "149",
   "116"
  ],
  "order": [
   "13",
   "373",
   "149",
   "98"
  ],
  "events": {
   "13": "Przerwanie przekazu",
   "373": "Pobranie klucza",
   "149": "Otwarcie połączenia",
   "98": "Iwo na progu"
  },
  "ending": "Marta liczyła na to, że każdy uwierzy Lei. I słusznie. W jej zeznaniu nie było ani jednego kłamstwa. Na rozprawie Lea poprosiła, żeby w protokole po słowach „widziałam ją” dopisać „na ekranie”. Z odzyskanych pieniędzy port ufundował stypendium imienia Iwa dla uczniów rachunkowości.",
  "steps": [
   {
    "id": "victim",
    "a": "eye",
    "t": "98",
    "need": [],
    "group": "Suche utonięcie",
    "q": "Co Iwo zabrał ze sobą na ostatnią kontrolę?",
    "note": "Pod Domem Miar w porcie mężczyzna w berecie trzyma otwartą księgę. Obok niego kobieta przesuwa paciorki liczydła.",
    "text": "18:14 · Księga zachowała ostatnią chwilę życia Iwa. Inspektor wychodzi sam. Z ust płynie mu woda. Na stronie otwartej przy upadku widnieje zapis „Ładunek 48. Wypłacono dwa razy”. Spomiędzy kart wypada klucz do Domu Miar."
   },
   {
    "id": "accounts",
    "t": "116",
    "a": "past",
    "q": "Kiedy pojawiła się różnica w rachunkach?",
    "note": "Kobieta obok Iwa kończy dodawanie. Księga i liczydło powinny pokazywać tę samą sumę.",
    "text": "17:40 · Jeszcze przed kontrolą Iwo kładzie palec na numerze 48. Kobieta cofa rząd paciorków. „Skreśliłam drugi kurs, tak jak pan chciał”. „Wtedy zgadzają się pieniądze, ale brakuje łodzi” - mówi inspektor. Gdy wchodzi do Domu Miar, kobieta zostaje na ulicy.",
    "need": [
     "victim"
    ],
    "group": "Suche utonięcie"
   },
   {
    "id": "lungs",
    "a": "matter",
    "t": "98",
    "need": [
     "victim"
    ],
    "group": "Suche utonięcie",
    "q": "Skąd pochodzi woda w płucach Iwa?",
    "note": "Na kołnierzu inspektora została kropla. Woda w porcie jest słonawa, w ogrodach słodka.",
    "text": "Woda jest słodka. W kropli widać drobne nitki niebieskiej rzęsy. Miejski ogrodnik hoduje ją w jednej sadzawce. Podobno dla urody. Zapach sugeruje inny powód."
   },
   {
    "id": "scale",
    "a": "eye",
    "t": "97",
    "need": [
     "victim"
    ],
    "group": "Suche utonięcie",
    "q": "Jak wyglądało ostatnie ważenie?",
    "note": "Na karcie Domu Miar szalki wiszą nad stołem. Jedna z nich odbija światło jak lustro.",
    "text": "Na srebrnej szalce została mokra obwódka wielkości ludzkiej twarzy. Podłoga i belka wagi są suche. Pod szalką tkwi zakładka do księgi z napisem „Próba”.",
    "card": 1,
    "also": [
     3
    ]
   },
   {
    "id": "debt",
    "a": "eye",
    "t": "97",
    "need": [
     "scale",
     "accounts"
    ],
    "group": "Suche utonięcie",
    "q": "Dlaczego Iwo ważył pustą szalkę?",
    "note": "Na pierwszym stole w Domu Miar leży otwarta księga. Za nią stoi waga.",
    "text": "Wezwanie na próbę lustra. „O 18.12 pochylić się nad srebrną szalką, aż będzie widać całą twarz”. Pieczęć Komory Celnej. Iwo dopisał „Kto zlecił próbę?”. Dołączył przepustkę do Komory.",
    "card": 2
   },
   {
    "id": "pond",
    "a": "matter",
    "t": "147",
    "need": [
     "lungs"
    ],
    "group": "Suche utonięcie",
    "q": "Co oprócz rzęsy zawiera woda z sadzawki?",
    "note": "W Ogrodach, na południe od rzeki, widać owalną sadzawkę z liśćmi na powierzchni.",
    "text": "Ten sam gatunek rzęsy. Na powierzchni pływają okruchy srebra. Ktoś zanurzył tu posrebrzany przedmiot. Ślady wody prowadzą do stojącego lustra."
   },
   {
    "id": "diary",
    "a": "eye",
    "t": "148",
    "need": [
     "pond",
     "debt"
    ],
    "group": "Suche utonięcie",
    "q": "Co łączy wagę z wyposażeniem ogrodu?",
    "note": "Po lewej stronie stojącego lustra kobieta trzyma niewielkie zwierciadło.",
    "text": "W notesie lustrzarki jest opis pary numer 8. Szalka i ogrodowe lustro służą do kontroli szczelności beczek. Po otwarciu połączenia woda z tafli zalewa wnętrze odbite w srebrze. Znak słońca wydobywa zapis ostatniej próby."
   },
   {
    "id": "sunSketch",
    "a": "draw",
    "t": "sun",
    "need": [
     "diary"
    ],
    "group": "Suche utonięcie",
    "q": "Jak odczytać pamięć srebra?",
    "note": "Lustrzarka zostawiła w notesie wzór słońca.",
    "text": "Na palcach zostaje srebrna poświata. Ślad ostatniego otwarcia będzie widoczny na większej z dwóch tafli."
   },
   {
    "id": "secret",
    "a": "spark",
    "t": "149",
    "need": [
     "sunSketch"
    ],
    "group": "Suche utonięcie",
    "q": "Czy ktoś uruchomił parę numer osiem?",
    "note": "Duże lustro stoi na południowy zachód od sadzawki.",
    "text": "18:12 · W tafli ukazuje się twarz Iwa. Czyjaś dłoń przyciska dźwignię i zanurza lustro w wodzie. Na kciuku widać szeroką opaskę z trzema kwadratowymi otworami. Dźwignia wraca na miejsce, gdy dłoń ją puszcza."
   },
   {
    "id": "method",
    "a": "deduce",
    "t": "method",
    "need": [
     "secret"
    ],
    "group": "Suche utonięcie",
    "q": "Jak Iwo mógł utonąć w suchym pomieszczeniu?",
    "note": "Wiadomo, co odbijała szalka i kiedy dłoń nacisnęła dźwignię.",
    "text": "Ktoś zwabił Iwa przed szalkę o oznaczonej porze. Drugi koniec połączenia był w Ogrodach. Tam trzeba umieścić sprawcę w chwili próby.",
    "correct": 2,
    "options": [
     [
      "Iwo wpadł do portu",
      "W porcie nie rośnie niebieska rzęsa. Woda w płucach była słodka."
     ],
     [
      "Zalana została cała izba",
      "Belka wagi i podłoga pozostały suche."
     ],
     [
      "Woda dostała się do ust przez odbicie",
      "Zapis lustra potwierdza połączenie."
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
    "group": "Dwa kwity na jeden worek",
    "q": "Kto wypłacał pieniądze za ładunek 48?",
    "note": "W Komorze celnej, na prawo od otwartej księgi, kasjerka ogląda monetę pod światło.",
    "text": "W kieszeni fartucha są dwa odcinki kasowe. Jeden dla przewoźnika Bora, drugi dla zastępcy. Każdy na pełną kwotę frachtu. W obu rubrykach widnieje numer 48.",
    "card": 4
   },
   {
    "id": "ledger",
    "a": "eye",
    "t": "113",
    "need": [
     "cash"
    ],
    "group": "Dwa kwity na jeden worek",
    "q": "Ile razy łódź przeszła odprawę?",
    "note": "Na pierwszym stole Komory celnej leży rozłożona księga. Dalej stoi waga.",
    "text": "Jeden wpis. Przybyła jedna łódź z jednym ładunkiem żyta. Druga wypłata wymagała zgody księgowej. Nazwisko odbiorcy na portowym rejestrze zamazano.",
    "card": 2
   },
   {
    "id": "pilot",
    "a": "spirit",
    "t": "102",
    "need": [
     "ledger"
    ],
    "group": "Dwa kwity na jeden worek",
    "q": "Co Bor zrobił z pokwitowaniem?",
    "note": "Na północ od Magazynu, pod nabrzeżem, stoi odwrócony plecami człowiek w pelerynie.",
    "text": "„Znów mi powiedzą, że człowiek w moim zawodzie nie potrzebuje paragonu”. Bor pamięta, że oddał kwit praczce przy zachodnich pomostach. W spodniach, które dał do prania."
   },
   {
    "id": "wash",
    "a": "eye",
    "t": "243",
    "need": [
     "pilot"
    ],
    "group": "Dwa kwity na jeden worek",
    "q": "Czy paragon przetrwał pranie?",
    "note": "Przy zachodnich pomostach kobieta trzyma dłonie w balii. Podniosła głowę, żeby usłyszeć, co mówi marynarz.",
    "text": "Na wyżętym papierze ocalał numer pierwszej wypłaty i odcisk celnego stempla. Bor odebrał należność osobiście. Kto w takim razie był jego zastępcą?"
   },
   {
    "id": "stand",
    "a": "eye",
    "t": "348",
    "need": [
     "ledger"
    ],
    "group": "Dwa kwity na jeden worek",
    "q": "Kto miał dostęp do zamazanego wpisu?",
    "note": "Na lewo od dużego rejestru w porcie stoi mały pulpit z kotwicą.",
    "text": "Na pulpicie leży odmowa wydania gumki do ścierania. „Po ostatnim incydencie nazwiska przywraca wyłącznie Archiwum”. Na odwrocie pozwolenie na wgląd do zbiorów."
   },
   {
    "id": "archive",
    "a": "eye",
    "t": "17",
    "need": [
     "stand"
    ],
    "group": "Dwa kwity na jeden worek",
    "q": "Kto w Archiwum przywraca wymazane litery?",
    "note": "W Archiwum, na prawo od drabiny, kobieta niesie stos książek. Widać ją od tyłu.",
    "text": "Za uchem ma pióro bez stalówki. Do odczytu starych zapisów wystarcza sam atrament. Jego receptura leży na pulpicie.",
    "card": 3
   },
   {
    "id": "bonusRecipe",
    "a": "eye",
    "t": "17",
    "need": [
     "archive"
    ],
    "group": "Dwa kwity na jeden worek",
    "q": "Jak odtworzyć pierwotny zapis?",
    "note": "Na karcie Archiwum na pulpicie przy kałamarzu leży mała kartka z recepturą.",
    "text": "A02, Atrament prawdy. Potrzebna jest rosa ze studni na południe od Biblioteki i pryzmat poniżej Laboratorium w dzielnicy Kolegium. Atrament ujawnia nacisk pierwszego pióra.",
    "card": 2
   },
   {
    "id": "water",
    "a": "eye",
    "t": "95",
    "need": [
     "bonusRecipe"
    ],
    "group": "Dwa kwity na jeden worek",
    "q": "Która studnia zasila Archiwum?",
    "note": "Studnia na samym zachodzie dzielnicy Kolegium stoi tuż nad rzeką.",
    "text": "Na wiadrze jest pieczęć Archiwum. Na uchwycie zbierasz czystą rosę. Nie zawiera żelaza, które mogłoby zabarwić papier."
   },
   {
    "id": "crystal",
    "a": "eye",
    "t": "76",
    "need": [
     "bonusRecipe"
    ],
    "group": "Dwa kwity na jeden worek",
    "q": "Jak oddzielić dwie warstwy pisma?",
    "note": "Pryzmat poniżej Laboratorium stoi blisko bramy nad rzeką.",
    "text": "Szkło rozszczepia światło na dwa pasma. Każde uwydatnia inną warstwę atramentu."
   },
   {
    "id": "ink",
    "a": "brew",
    "t": "elixir",
    "need": [
     "water",
     "crystal"
    ],
    "group": "Dwa kwity na jeden worek",
    "q": "Jak wydobyć pierwszy podpis spod plamy?",
    "note": "Karta A02 opisuje temperaturę i kierunek mieszania. Pryzmat trafia do uchwytu po wodzie.",
    "text": "Atrament jest gotowy. Na etykiecie ktoś napisał „Nie stosować do prywatnej korespondencji”. Pod spodem prześwituje słowo „ponownie”."
   },
   {
    "id": "mooring",
    "a": "past",
    "t": "238",
    "need": [
     "ledger"
    ],
    "group": "Dwa kwity na jeden worek",
    "q": "Czy mogła istnieć druga dostawa poza księgą?",
    "note": "Marynarz o kuli unosi jeden palec. Praczka przy balii przerwała mu w pół zdania. O ilu łodziach mówili?",
    "text": "Marynarz podnosi łańcuch dla łodzi Bora. Po jej przejściu celnik zakłada na ogniwa plombę z datą. Ta sama plomba wisi na nich do końca dnia."
   },
   {
    "id": "fraud",
    "a": "deduce",
    "t": "fraud",
    "need": [
     "mooring",
     "wash"
    ],
    "group": "Dwa kwity na jeden worek",
    "q": "Za co wypłacono pieniądze po raz drugi?",
    "note": "Dwa odcinki kasowe dotyczą tego samego dnia. Znamy już liczbę przepraw i wiemy, kto dostał pierwszą wypłatę.",
    "text": "Na obydwu kwitach jest pełna kwota za jedną przeprawę. Z kasy zniknęła równowartość całego frachtu. Drugi podpis pozwoli ustalić, do czyjej kieszeni trafiła.",
    "correct": 1,
    "options": [
     [
      "Za drugą łódź",
      "Zamknięty łańcuch uniemożliwił drugą przeprawę."
     ],
     [
      "Ponownie za ten sam przewóz",
      "Tylko jedna łódź weszła do portu."
     ],
     [
      "Była to druga rata",
      "Obydwa odcinki opiewają na całą należność."
     ]
    ]
   },
   {
    "id": "signature",
    "a": "use",
    "t": "115",
    "need": [
     "ink",
     "fraud"
    ],
    "group": "Dwa kwity na jeden worek",
    "q": "Kto pobrał drugą wypłatę?",
    "note": "Duży rejestr pod Komorą celną leży na podpórce. Po lewej stoi mniejszy pulpit z kotwicą.",
    "text": "Pod plamą widnieje „Odebrałam osobiście, Marta, księgowa”. Pokwitowała pieniądze jako zastępca człowieka, który zdążył już odebrać całą należność. Iwo miał zgłosić to rano."
   },
   {
    "id": "clerk",
    "a": "spirit",
    "t": "116",
    "need": [
     "signature"
    ],
    "group": "Świadek z brązu",
    "q": "Na kogo powołała się Marta?",
    "note": "Księgowa z podpisu to kobieta z liczydłem, z którą Iwo porównywał kwoty przed kontrolą. Komu miała się pokazać później?",
    "text": "„Lea mnie widziała. O osiemnastej dwanaście przy fontannie. Powtórzy to choćby przed samym królem”. Marta wyobraża sobie kobietę w welonie przed młynem."
   },
   {
    "id": "widow",
    "a": "spirit",
    "t": "111",
    "need": [
     "clerk"
    ],
    "group": "Świadek z brązu",
    "q": "Co dokładnie widziała Lea?",
    "note": "Kobieta w długim welonie stoi na lewo od Komory, ponad kołem młyna.",
    "text": "Lea widziała Martę w wodnym ekranie przy zachodnim pomoście. Nad głową księgowej widać było strumień z fontanny na Starym Rynku. Na ekranie świeciło 18.12. Lea nie słyszała odpowiedzi na powitanie."
   },
   {
    "id": "screen",
    "a": "eye",
    "t": "106",
    "need": [
     "widow"
    ],
    "group": "Świadek z brązu",
    "q": "Co mierzy zegar na ekranie?",
    "note": "Na burcie łodzi przy zachodnim pomoście jest instrukcja obsługi ekranu.",
    "text": "„Zegar podaje czas wyświetlania. W razie przerwy w dopływie wody urządzenie powtarza ostatni pełny obraz”. Pod tekstem dopisek „Zdarza się nawet w trakcie ślubów”."
   },
   {
    "id": "fountain",
    "a": "past",
    "t": "13",
    "need": [
     "screen"
    ],
    "group": "Świadek z brązu",
    "q": "Kiedy ustał dopływ wody do ekranu?",
    "note": "Kamienna fontanna na Starym Rynku stoi po lewej stronie otwartej szkatułki.",
    "text": "18:02 · Marta stoi pod strumieniem. Hydraulik zamyka dopływ do ekranu na pół godziny. Sama fontanna tryska dalej. Na próbę macha ręką. Na ekranie Marta wciąż poprawia kołnierz."
   },
   {
    "id": "key",
    "a": "past",
    "t": "373",
    "need": [
     "clerk"
    ],
    "group": "Świadek z brązu",
    "q": "Co pobrano z depozytu Komory?",
    "note": "Nad dachem Komory celnej widać małą szafkę na klucze z kotwicą.",
    "text": "18:05 · Marta odbiera klucz do lustra numer 8. Wkłada na kciuk mosiężny ochraniacz z trzema kwadratowymi otworami. Klucz chowa do kieszeni."
   },
   {
    "id": "clock",
    "a": "timeline",
    "t": "13,373,149,98",
    "need": [
     "key",
     "fountain",
     "method"
    ],
    "group": "Świadek z brązu",
    "q": "Jak układają się cztery poświadczone chwile?",
    "note": "Zachowały się godziny przerwania przekazu, wydania klucza, próby lustra i wyjścia Iwa.",
    "text": "Od wyłączenia przekazu do próby upłynęło dziesięć minut. Od szafki do sadzawki idzie się sześć. Marta miała dość czasu, by tam dotrzeć."
   },
   {
    "id": "alibi",
    "a": "deduce",
    "t": "alibi",
    "need": [
     "clock"
    ],
    "group": "Świadek z brązu",
    "q": "Która część zeznań Lei wymaga sprostowania?",
    "note": "Lea dobrze rozpoznała twarz i prawidłowo odczytała godzinę. Co połączyła błędnie?",
    "text": "Lea zobaczyła o 18.12 obraz sprzed dziesięciu minut. Ochraniacz w zapisie lustra pasuje do tego, który Marta założyła przy szafce. Pozostaje sprawdzić, czy mogła go komuś przekazać.",
    "correct": 0,
    "options": [
     [
      "Godzina emisji nie jest godziną powstania obrazu",
      "Podczas przerwy obraz się powtarzał."
     ],
     [
      "Lea pomyliła Martę z Borem",
      "Zapis fontanny pokazuje Martę przy strumieniu."
     ],
     [
      "Zegar przy pomoście się spieszył",
      "Zegar podawał prawidłowy czas emisji."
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
    "group": "Świadek z brązu",
    "q": "Gdzie przechowuje się podpis operatora lustra?",
    "note": "Na prawo od Iwa, blisko dolnego brzegu portu, stoi kamień z runami.",
    "text": "Regulamin par srebrnych. Każde otwarcie zapisuje na ramie imię osoby naciskającej dźwignię. Pieczęć R01 zabezpiecza zapis, zanim lustro znowu połączy się z wagą."
   },
   {
    "id": "sealSketch",
    "a": "draw",
    "t": "seal",
    "need": [
     "runes"
    ],
    "group": "Świadek z brązu",
    "q": "Jaki znak zabezpiecza ramę?",
    "note": "Wzór przy kamieniu pokazuje zamknięty obrys pieczęci.",
    "text": "Linie schodzą się w jednym punkcie. Brakuje jeszcze trzech run z karty R01."
   },
   {
    "id": "learned",
    "a": "learnRune",
    "t": "R01",
    "need": [
     "sealSketch"
    ],
    "group": "Świadek z brązu",
    "q": "Jak powiązać znak z zapisem operatora?",
    "note": "Kolejność run zachowała się na karcie R01.",
    "text": "Pieczęć jest gotowa. Odczyta ostatnie otwarcie na ramie ogrodowego lustra."
   },
   {
    "id": "sealed",
    "a": "thread",
    "t": "149",
    "need": [
     "learned"
    ],
    "group": "Świadek z brązu",
    "q": "Kto trzymał dźwignię, kiedy w tafli pojawił się Iwo?",
    "note": "Para numer osiem ma zapis na stojącym lustrze przy sadzawce. Pieczęć wymaga dwóch punktów many.",
    "text": "Litery układają się w imię Marty i numer jej urzędowej pieczęci. Ten sam numer urzędowej pieczęci widnieje na wezwaniu Iwa. Rama gaśnie. Srebrna szalka znów służy wyłącznie do ważenia."
   }
  ]
 },
 "03": {
  "title": "Kołysanka na cudzy koszt",
  "desc": "Dziś rano Erazm próbował zagotować wodę na herbatę. Trzy ulice dalej zagotowała się woda w miednicy. Teraz mag stoi pod Gabinetem z rękami w górze i boi się poprosić o cokolwiek. Ktoś korzysta z jego mocy.",
  "questions": [
   "Czyja moc zasilała przewód?",
   "Na którym małym dzwonku nagrano głos?",
   "Kto zablokował wyłącznik?",
   "Dla kogo uruchomiono linię?"
  ],
  "answers": [
   "50",
   "407",
   "84",
   "175"
  ],
  "order": [
   "407",
   "142",
   "354",
   "357"
  ],
  "events": {
   "407": "Nagranie pieśni",
   "142": "Odpowiedź Dzwonu Mgły",
   "354": "Rozbłysk lampionu",
   "357": "Ina podpiera kryształ"
  },
  "ending": "Kos przyznał się do kradzieży mocy. Koszty naprawy potrącono mu z honorarium, a klucze do Domu Echa odebrała Rada. Wieczorem Erazm przyszedł do Lecznicy. Zapytał Teo, czy może mu zaśpiewać. „Może pan”, odparł chłopiec. „Ale tylko raz”.",
  "steps": [
   {
    "id": "master",
    "a": "eye",
    "t": "50",
    "need": [],
    "group": "Głos bez właściciela",
    "q": "Co dokładnie stracił Erazm?",
    "note": "Pod Gabinetem mag w szerokich rękawach wyciąga dłonie. Dziewczyna z miotłą cofa się przed zaklęciem.",
    "text": "Erazm mówi zupełnie normalnie. Kiedy prosi o ogień, lampa w oknie Lecznicy po drugiej stronie rzeki rozbłyska. Tuż przed nim uczennica odruchowo osłania twarz. Z miotły posypały się drobiny, które błyszczą jak szkło."
   },
   {
    "id": "dust",
    "t": "222",
    "a": "matter",
    "q": "Czy ogień dotarł choćby do stóp uczennicy?",
    "note": "Dziewczyna z miotłą była najbliżej wyciągniętych dłoni Erazma. Zanim odskoczyła, koniec miotły znajdował się tuż pod jego dłońmi.",
    "text": "Słoma jest zimna, bez śladów ognia. W pyle tkwi drobina kryształu, który powinien zasilać pierścień Erazma. Ciepło płynęło przez nią w odwrotnym kierunku. Czy ten sam ślad został w krysztale na placu?",
    "need": [
     "master"
    ],
    "group": "Głos bez właściciela"
   },
   {
    "id": "glass",
    "a": "matter",
    "t": "60",
    "need": [
     "master",
     "dust"
    ],
    "group": "Głos bez właściciela",
    "q": "Czy zapas mocy się wyczerpał?",
    "note": "Na prawo od uczennicy z miotłą stoi kryształ pomiarowy. Rejestruje każdy przepływ mocy przez pierścień.",
    "text": "Kryształ jest pełny. Wszystko, co powinno trafić do dłoni Erazma, płynie na południe. Do podstawki przywarł odcisk laski z podwójnym okuciem."
   },
   {
    "id": "staff",
    "a": "spirit",
    "t": "57",
    "need": [
     "glass"
    ],
    "group": "Głos bez właściciela",
    "q": "Kto podchodził do kryształu?",
    "note": "Na południowy zachód od Erazma stoi zakapturzona postać z laską.",
    "text": "„Gdybym tylko nie prosiła go o tę kołysankę”. To Ina, uczennica Erazma. Pamięta, jak podtrzymywała kryształ laską. Wspomnienie urywa się na dźwięku przesypywanego piasku."
   },
   {
    "id": "sand",
    "a": "past",
    "t": "357",
    "need": [
     "staff"
    ],
    "group": "Głos bez właściciela",
    "q": "Kiedy Ina dotknęła podstawki?",
    "note": "Po lewej stronie dachu Gabinetu stoi mała klepsydra z gwiazdą.",
    "text": "09:11 · Kryształ przechyla się pod naporem płynącej na południe mocy. Dopiero wtedy Ina podpiera go laską. Na szyjce klepsydry odbija się mały dzwonek z gwiazdą."
   },
   {
    "id": "tune",
    "a": "past",
    "t": "407",
    "need": [
     "sand"
    ],
    "group": "Głos bez właściciela",
    "q": "Co nagrał dzwonek przed awarią?",
    "note": "Mały dzwonek z gwiazdą wisi powyżej wysokiej wieży Dzwonu Szkła.",
    "text": "09:04 · Erazm śpiewa dla pacjentów Lecznicy. W drugim wersie kicha. Ktoś w rękawiczce zdejmuje z dzwonka cienką płytkę. Na jej brzegu widać stempel Biblioteki."
   },
   {
    "id": "scholar",
    "a": "spirit",
    "t": "59",
    "need": [
     "tune"
    ],
    "group": "Głos bez właściciela",
    "q": "Kto rozpozna biblioteczny stempel?",
    "note": "Pod Biblioteką starzec w spiczastym kapeluszu pochyla się nad dymem z fajki rozmówcy. Wspiera się na lasce.",
    "text": "Profesor Neri liczy w pamięci niezwrócone płytki. Jednej brakuje od rana. Zostawił dla Gildii kartę wstępu. Ostatni czytelnik jeszcze nie wyszedł."
   },
   {
    "id": "reader",
    "a": "eye",
    "t": "55",
    "need": [
     "scholar"
    ],
    "group": "Głos bez właściciela",
    "q": "Kto zamówił pustą płytkę?",
    "note": "Na karcie Biblioteki czytelnik trzyma książkę otwartą na kolanach.",
    "text": "Spomiędzy kartek wystaje wtórnik zamówienia. „Lecznica. Jedna płytka do zapisu głosu. Cel zakupu - ukojenie pacjentów”. Regulamin nagrań leży na pulpicie.",
    "card": 3
   },
   {
    "id": "rules",
    "a": "eye",
    "t": "55",
    "need": [
     "reader"
    ],
    "group": "Głos bez właściciela",
    "q": "Co potrafi nagranie głosu maga?",
    "note": "Na karcie Biblioteki regulamin spoczywa na pulpicie pod regałami.",
    "text": "Płytka odtwarza każdy dźwięk, ale nie przechowuje mocy. Dawne przekaźniki otwierają się na znajomy głos, również nagrany. Cel przesyłu ustawia się ręcznie w Domu Echa. Do regulaminu dołączono klucz.",
    "card": 2
   },
   {
    "id": "relay",
    "a": "eye",
    "t": "65",
    "need": [
     "rules"
    ],
    "group": "Drugie kichnięcie",
    "q": "Jakie urządzenie zostało na stole?",
    "note": "Na długim stole w Domu Echa, na lewo od bliższego świecznika, widać okrągłą płytkę z igłą.",
    "text": "Na stole wiruje płytka z numerem zamówienia Lecznicy. Igła zatrzymała się tuż za drugim wersem. W fotelu zostało coś, co wypadło z kieszeni operatora.",
    "card": 3
   },
   {
    "id": "chair",
    "a": "eye",
    "t": "65",
    "need": [
     "relay"
    ],
    "group": "Drugie kichnięcie",
    "q": "Kto mógł siedzieć przy aparacie?",
    "note": "Na siedzeniu wysokiego fotela pod godłem Domu Echa widać skrawek papieru.",
    "text": "Bilet serwisowy z dyżuru przy Dzwonie Mgły. Osoba, która go okazała, miała prawo wejść do wieży w porcie. Na odwrocie widnieje godzina otwarcia kabiny.",
    "card": 2
   },
   {
    "id": "bell",
    "a": "eye",
    "t": "142",
    "need": [
     "chair"
    ],
    "group": "Drugie kichnięcie",
    "q": "Co zarejestrował portowy dzwon?",
    "note": "Pod belką Dzwonu Mgły, po prawej stronie okna z widokiem na statki, wisi wielki dzwon.",
    "text": "09:08 · Przez linię przebiega melodia. Kichnięcie w drugim wersie, potem jeszcze raz dokładnie to samo kichnięcie. Dzwon odzywa się, choć obserwator stoi z dala od liny.",
    "card": 1
   },
   {
    "id": "rope",
    "a": "eye",
    "t": "142",
    "need": [
     "bell"
    ],
    "group": "Drugie kichnięcie",
    "q": "Czy ktoś pociągnął za linę?",
    "note": "Po prawej stronie wieży Dzwonu Mgły, tuż nad zwojem liny, widać okrągłą plombę.",
    "text": "Plomba jest cała. Lina nie poruszyła się od świtu. Zadziałał odbiornik głosowy. Drugi odbiornik tej linii bada wodociągi rynku.",
    "card": 4
   },
   {
    "id": "fountain",
    "a": "past",
    "t": "13",
    "need": [
     "rope"
    ],
    "group": "Drugie kichnięcie",
    "q": "Czy źródłem sygnału był żywy głos?",
    "note": "Na Starym Rynku, obok otwartej szkatułki, fontanna przenosi drgania wodociągu.",
    "text": "Woda kreśli dwa identyczne wzory. Nawet szmer igły między nutami wraca w tym samym miejscu. W obu powtórzeniach brakuje końca piosenki."
   },
   {
    "id": "voice",
    "a": "deduce",
    "t": "voice",
    "need": [
     "fountain"
    ],
    "group": "Drugie kichnięcie",
    "q": "Dlaczego odbiornik uznał, że śpiewa Erazm?",
    "note": "Regulamin rozróżnia klucz głosowy i źródło przesyłanej mocy.",
    "text": "Wystarczyło dwukrotnie odtworzyć fragment pieśni. Ktoś posłużył się głosem Erazma jak dorobionym kluczem. Jego moc nadal płynie z kryształu.",
    "correct": 1,
    "options": [
     [
      "Płytka przejęła całą moc maga",
      "Płytki zapisują dźwięk. Kryształ wciąż jest pełny."
     ],
     [
      "Odbiornik przyjął nagranie za żywy głos",
      "Powtarzają się nawet trzaski igły."
     ],
     [
      "Ina uruchomiła odbiornik laską",
      "Laska dotknęła podstawki trzy minuty po sygnale."
     ]
    ]
   },
   {
    "id": "diary",
    "a": "eye",
    "t": "65",
    "need": [
     "voice"
    ],
    "group": "Drugie kichnięcie",
    "q": "Na jaki adres skierowano przesył?",
    "note": "Na karcie Domu Echa godło nad stołem skrywa tarczę adresową.",
    "text": "Wskazówka jest ustawiona na półksiężyc. W księdze adresów widnieje lampion przy Lecznicy. Połączenie widać w świetle runy słońca.",
    "card": 0
   },
   {
    "id": "sunSketch",
    "a": "draw",
    "t": "sun",
    "need": [
     "diary"
    ],
    "group": "Drugie kichnięcie",
    "q": "Co pozwoli odróżnić przesył od zwykłego światła?",
    "note": "Godło zawiera wzór słońca, którym konserwatorzy oznaczają czynne linie.",
    "text": "Światło zwykłych lamp blednie. Pozostaje blask przewodów zasilanych przez Erazma."
   },
   {
    "id": "secret",
    "a": "spark",
    "t": "354",
    "need": [
     "sunSketch"
    ],
    "group": "Drugie kichnięcie",
    "q": "Czy moc dociera do Lecznicy?",
    "note": "Mały lampion z półksiężycem stoi pod Lecznicą, na lewo od chłopca na stołku.",
    "text": "09:09 · Lampion rozbłyska. Strumień mocy skręca za parawan, przechodzi przez środkowe łóżko i zamiast wrócić do Kolegium, uchodzi pod Bramą Snów. Na latarni wisi klucz dyżurnej."
   },
   {
    "id": "clock",
    "a": "timeline",
    "t": "407,142,354,357",
    "need": [
     "secret"
    ],
    "group": "Drugie kichnięcie",
    "q": "Co wydarzyło się przed interwencją Iny?",
    "note": "Zapis obejmuje nagranie, sygnał w porcie, rozbłysk lampy i przechylenie kryształu.",
    "text": "Gdy Ina dotknęła kryształu, lampa od dwóch minut pobierała moc. Uczennica uratowała sprzęt wart trzy roczne pensje. Kolegium może zechce zaliczyć jej praktyki."
   },
   {
    "id": "nurse",
    "a": "eye",
    "t": "174",
    "need": [
     "secret"
    ],
    "group": "Łóżko numer trzy",
    "q": "Dla kogo przygotowano środkowe łóżko?",
    "note": "W Lecznicy kobieta w czepku niesie kubek w obu dłoniach. Jest już przy wózku z miską.",
    "text": "Teo, lat osiem. Od pięciu nocy budzi się z cudzymi wspomnieniami. Zalecono jedną pieśń przed snem. W rubryce „zgoda na zabieg magiczny” nie ma podpisu.",
    "card": 3
   },
   {
    "id": "bed",
    "a": "eye",
    "t": "174",
    "need": [
     "nurse"
    ],
    "group": "Łóżko numer trzy",
    "q": "Czy zabieg miał trwać całą noc?",
    "note": "Na karcie Lecznicy są trzy łóżka. Przy nodze środkowego widać pasek bandaża.",
    "text": "Na ramie ustawiono czas jednego odtworzenia. Ktoś obwiązał wyłącznik bandażem tak mocno, że nie może odskoczyć. Na bandażu jest ślad zielonego wosku.",
    "card": 1
   },
   {
    "id": "sister",
    "a": "eye",
    "t": "174",
    "need": [
     "nurse"
    ],
    "group": "Łóżko numer trzy",
    "q": "Co zapamiętała osoba siedząca najbliżej?",
    "note": "Przy najdalszym łóżku siedzi dziewczyna. Trzyma na kolanach brzeg koca.",
    "text": "Na kocu haftuje ptaka. Długi dziób, szklane okulary, guzik zamiast oka. Tak wyglądał człowiek, który obiecał jej bratu przespać całą noc bez snów.",
    "card": 4
   },
   {
    "id": "candle",
    "a": "eye",
    "t": "174",
    "need": [
     "bed"
    ],
    "group": "Łóżko numer trzy",
    "q": "Kto dostarczył wosk do opieczętowania bandaża?",
    "note": "Na karcie Lecznicy służąca osłania płomień świecy.",
    "text": "Wosk świecy jest biały. Zielonym woskiem zamyka się wyłącznie torby lekarzy. Służąca zapisała nazwisko lekarza na kwicie za pościel. Doktor Kos, konsultant z Kolegium.",
    "card": 5
   },
   {
    "id": "witness",
    "a": "past",
    "t": "260",
    "need": [
     "nurse"
    ],
    "group": "Łóżko numer trzy",
    "q": "Kto wyszedł z Lecznicy po wizycie?",
    "note": "Pod Lecznicą kobieta podaje bukiet siedzącemu chłopcu. Chwilę wcześniej czekała przy drzwiach.",
    "text": "Kobieta odsuwa bukiet, przepuszczając człowieka w masce z dziobem. Z jego torby zwisa naderwany bandaż. Na klamce zostaje zielona grudka."
   },
   {
    "id": "proof",
    "a": "deduce",
    "t": "proof",
    "need": [
     "witness",
     "candle",
     "sister"
    ],
    "group": "Łóżko numer trzy",
    "q": "Czy zielony wosk pochodził ze świecy w sali?",
    "note": "Liczą się barwa świecy, miejsce drugiego śladu i to, co niósł wychodzący lekarz.",
    "text": "Na bandażu i przy drzwiach są resztki tej samej plomby z torby. Dyżurny lekarz mógł dotknąć wyłącznika. Wciąż nie wiadomo, w jakim celu.",
    "correct": 0,
    "options": [
     [
      "Nie, ślady prowadzą do torby lekarza",
      "Zgadza się barwa wosku i droga lekarza."
     ],
     [
      "Tak, służąca oświetlała łóżko",
      "Jej świeca jest z białego wosku."
     ],
     [
      "Wosk dowodzi, że wyłącznik zablokowała Ina",
      "Żaden ślad wosku nie łączy Iny z łóżkiem."
     ]
    ]
   },
   {
    "id": "doctor",
    "a": "spirit",
    "t": "84",
    "need": [
     "proof"
    ],
    "group": "Łóżko numer trzy",
    "q": "Po co Kos zablokował wyłącznik?",
    "note": "W dzielnicy Kolegium, na prawo od fontanny, lekarz nosi maskę z ptasim dziobem.",
    "text": "„Jeszcze jedna noc i chłopak odeśpi cały tydzień. Zanim Erazm wstanie, odwieszę płytkę”. Kos pamięta, jak owinął dźwignię bandażem. Nie wiedział, że przewód powrotny pękł."
   },
   {
    "id": "gate",
    "a": "thread",
    "t": "188",
    "need": [
     "clock",
     "doctor"
    ],
    "group": "Łóżko numer trzy",
    "q": "Gdzie powinien zamknąć się obieg?",
    "note": "W prawym dolnym rogu Ogrodów nad bramą widać oszlifowany kamień.",
    "text": "Brama odprowadza sny. Zasilanie uruchamia się tuż po każdym kichnięciu. Z pęknięcia na lewo od bramy dobiega głos Teo, choć chłopiec siedzi pod Lecznicą."
   },
   {
    "id": "tear",
    "a": "matter",
    "t": "192",
    "need": [
     "gate"
    ],
    "group": "Łóżko numer trzy",
    "q": "Co stałoby się po nagłym przerwaniu przesyłu?",
    "note": "Pęknięcie w bruku leży między bramą a dolną krawędzią Ogrodów, po lewej stronie łuku.",
    "text": "We wnętrzu szczeliny są dwie warstwy. Na wierzchu płynie moc Erazma, pod nią tkwi echo chłopca. Pieczęć zamyka obie. Dopóki echo tu jest, Teo nie odzyska własnych snów."
   },
   {
    "id": "rescue",
    "a": "deduce",
    "t": "rescue",
    "need": [
     "tear"
    ],
    "group": "Łóżko numer trzy",
    "q": "W jakiej kolejności można bezpiecznie przerwać zabieg?",
    "note": "Echo trzeba oddać właścicielowi. Pieczęć zamyka wszystko, co pozostało w szczelinie.",
    "text": "Najpierw Teo musi odzyskać własne echo. Wtedy będzie można zamknąć odpływ bez szkody dla chłopca. Dyżurna przekazuje wam klucz do apteki.",
    "correct": 0,
    "options": [
     [
      "Najpierw zwrócić echo, potem zamknąć szczelinę",
      "To ochroni sny Teo."
     ],
     [
      "Od razu zamknąć szczelinę",
      "W ten sposób uwięzimy echo chłopca."
     ],
     [
      "Rozbić kryształ Erazma",
      "Kryształ zasila zaklęcie, ale echo znajduje się w szczelinie."
     ]
    ]
   },
   {
    "id": "recipe",
    "a": "eye",
    "t": "09",
    "need": [
     "rescue"
    ],
    "group": "Recepta na własny sen",
    "q": "Jaki lek przywraca utracone wspomnienia?",
    "note": "Na środkowym stole w Aptece, obok ziół i moździerza, leży kartka.",
    "text": "Nalewka świtu przywraca stan sprzed pierwszego dźwięku. Potrzebne są szkło z rozbitego przewodu, rosa ze źródła i księżycowe ziele. Pryzmat z Ogrodów oddzieli echo od szkła.",
    "card": 2
   },
   {
    "id": "empty",
    "a": "eye",
    "t": "183",
    "need": [
     "recipe"
    ],
    "group": "Recepta na własny sen",
    "q": "Gdzie upadło szkło z przewodu?",
    "note": "Na południowy zachód od Lecznicy, blisko pielęgniarki, leży odłamek.",
    "text": "W szkle drży głos chłopca. „Moje łóżko w domu skrzypi po lewej stronie”. To wystarczy, by przywołać resztę wspomnienia."
   },
   {
    "id": "water",
    "a": "eye",
    "t": "191",
    "need": [
     "recipe"
    ],
    "group": "Recepta na własny sen",
    "q": "Gdzie zebrała się rosa wolna od zaklęcia?",
    "note": "Źródło bije na północ od Bramy Snów, przy wschodniej krawędzi Ogrodów.",
    "text": "Na chłodnym brzegu źródła zebrały się trzy krople rosy. Słychać tylko wodę."
   },
   {
    "id": "herbs",
    "a": "eye",
    "t": "154",
    "need": [
     "recipe"
    ],
    "group": "Recepta na własny sen",
    "q": "Która roślina rośnie z dala od przewodu?",
    "note": "Księżycowe ziele rośnie przy zachodniej granicy Ogrodów, na lewo od Lecznicy.",
    "text": "Liście zamykają się pod dotykiem. W środku każdej łodygi jest jedna kropla chłodnego soku."
   },
   {
    "id": "crystal",
    "a": "eye",
    "t": "156",
    "need": [
     "recipe"
    ],
    "group": "Recepta na własny sen",
    "q": "Co posłuży do rozdzielenia głosów?",
    "note": "Pryzmat w Ogrodach stoi nad dachem Lecznicy, na lewo od lustrzarki.",
    "text": "Trzy ścianki i uchwyt do stołu. Przy badaniu szkła, rosy i ziela pryzmat trafia zawsze do dolnego pola."
   },
   {
    "id": "essence",
    "a": "workshop",
    "t": "empty,crystal",
    "need": [
     "empty",
     "crystal"
    ],
    "group": "Recepta na własny sen",
    "q": "Jak brzmi własny sen Teo?",
    "note": "W odłamku szkła zostało echo. Pryzmat oddzieli je od melodii.",
    "text": "Skrzypnięcie deski. Potem chłopięcy śmiech. Esencja echa osiada na dnie fiolki."
   },
   {
    "id": "pureWater",
    "a": "workshop",
    "t": "water,crystal",
    "need": [
     "water",
     "crystal"
    ],
    "group": "Recepta na własny sen",
    "q": "Czy rosa zachowała cudze wspomnienia?",
    "note": "Gdy pryzmat prześwietla wodę, każde wspomnienie rzuca na stół obraz.",
    "text": "Blat pozostaje pusty. Woda nie przeniesie obcego snu."
   },
   {
    "id": "herbTest",
    "a": "workshop",
    "t": "herbs,crystal",
    "need": [
     "herbs",
     "crystal"
    ],
    "group": "Recepta na własny sen",
    "q": "Czy ziele uciszy nagraną melodię?",
    "note": "Światło pryzmatu pobudza sok w liściach.",
    "text": "Przy pierwszej kropli słychać początek piosenki. Przy drugiej zapada cisza."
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
    "group": "Recepta na własny sen",
    "q": "Jak zmieścić sen w jednej łyżce?",
    "note": "Karta A01 opisuje dwa składniki i esencję echa z Torby.",
    "text": "Gotowa nalewka pachnie drewnem i czystą pościelą. W sam raz na powrót do domu."
   },
   {
    "id": "saved",
    "a": "use",
    "t": "175",
    "need": [
     "potion"
    ],
    "group": "Recepta na własny sen",
    "q": "Kto rozpozna skrzypienie łóżka?",
    "note": "Pod Lecznicą chłopiec na stołku wyciąga ręce po kwiaty. Jego własny głos wciąż czeka po drugiej stronie szczeliny.",
    "text": "Teo przymyka oczy. „Trzeba przestawić nogę łóżka o dwie deski”. Ze szczeliny przestaje dobiegać jego głos. Pozostał tylko refren."
   },
   {
    "id": "runes",
    "a": "eye",
    "t": "167",
    "need": [
     "saved"
    ],
    "group": "Recepta na własny sen",
    "q": "Jak odciąć uszkodzony odcinek?",
    "note": "Otwarta księga w Ogrodach leży na lewo od Krypty, na północ od nagrobka.",
    "text": "Księga napraw przewiduje pieczęć R01. Nałożona na szczelinę odcina odpływ i zawraca moc do kryształu."
   },
   {
    "id": "sealSketch",
    "a": "draw",
    "t": "seal",
    "need": [
     "runes"
    ],
    "group": "Recepta na własny sen",
    "q": "Jaki obrys ma pieczęć naprawcza?",
    "note": "Wzór znaku zachował się na marginesie księgi napraw.",
    "text": "Ostatnia kreska zamyka obwód. Pozostały trzy puste miejsca na runy."
   },
   {
    "id": "learned",
    "a": "learnRune",
    "t": "R01",
    "need": [
     "sealSketch"
    ],
    "group": "Recepta na własny sen",
    "q": "Które runy zamykają odpływ?",
    "note": "Porządek trzech run podaje karta R01.",
    "text": "Pieczęć jest gotowa. Potrzeba jeszcze dwóch punktów many i dostępu do pękniętego przewodu."
   },
   {
    "id": "sealed",
    "a": "thread",
    "t": "192",
    "need": [
     "learned"
    ],
    "group": "Recepta na własny sen",
    "q": "Czy moc wróci do Erazma?",
    "note": "Na lewo od Bramy Snów pozostała otwarta szczelina.",
    "text": "Szczelina gaśnie. Erazm wyciąga rękę. Płomyk wreszcie pojawia się na właściwym palcu. W Lecznicy tymczasem rozlega się pierwszy od pięciu nocy zdrowy odgłos chrapania."
   }
  ]
 }
}
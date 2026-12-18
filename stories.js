globalThis.Stories={
  "01": {
    "title": "Rozbita pieczęć",
    "desc": "Samouczek. Na rynku rozległ się rozkaz otwarcia bramy. Strażnicy poznali głos Oda. Tylko dlaczego dobiegał z pustej dzwonnicy?",
    "questions": [
      "Kto dostarczył pieczęć na rynek?",
      "Czyj głos rozpoznała straż?",
      "Co powtórzyło rozkaz?",
      "Co przekazało rozkaz bramie?"
    ],
    "answers": [
      "06",
      "02",
      "04",
      "47"
    ],
    "ending": "W księdze warty Odo podkreśla pierwsze słowo rozkazu. „Nie otwierać!” Potem zamyka kałamarz. „Następnym razem poślemy gońca”.",
    "steps": [
      {
        "a": "eye",
        "t": "02",
        "id": "body",
        "need": [],
        "group": "Dwie połówki",
        "q": "Co leży przy halabardzie strażnika pod zegarem?",
        "text": "Pół szklanego słońca. Brzeg jest gładki, a przez środek biegnie zygzak pęknięcia. Po lewej stronie Oda mężczyzna wyciąga rękę. Co próbuje pokazać straży?",
        "chapter": 0
      },
      {
        "id": "witness",
        "a": "eye",
        "t": "03",
        "q": "Dokąd wskazuje mężczyzna na lewo od Oda?",
        "text": "Palec Jana wskazuje w prawo, w stronę wozu. Tuż przed nim stoi kurier z torbą. Przy jego bucie coś błyszczy.",
        "group": "Dwie połówki",
        "chapter": 0,
        "need": [
          "body"
        ]
      },
      {
        "id": "wax",
        "a": "eye",
        "t": "06",
        "q": "Czy szkło przy kurierze pasuje do fragmentu przy Odzie?",
        "text": "Obie części pasują do siebie co do ząbka. To pieczęć Gildii. Lew, miejski kurier, wciąż przyciska do piersi otwartą paczkę. Czy to z niej wypadło szkło?",
        "group": "Dwie połówki",
        "chapter": 0,
        "need": [
          "witness"
        ]
      },
      {
        "a": "spirit",
        "t": "06",
        "id": "parcel",
        "need": [
          "body",
          "witness",
          "wax"
        ],
        "group": "Paczka dla Gildii",
        "q": "Co kurier pamięta z dostawy?",
        "text": "15:57 · W myślach Lwa słyszysz trzask. „Miałem tylko oddać pieczęć do naprawy. Ledwie uchyliłem wieko, a już pękła. Odo schylił się po kawałek. Wtedy coś zadźwięczało za moimi plecami”.",
        "chapter": 1
      },
      {
        "id": "metal",
        "a": "eye",
        "t": "04",
        "q": "Na której wieży widać całe słońce?",
        "text": "Po prawej stronie ratusza, tuż pod dzwonem, widnieje znak Gildii. Ze środka dobiega urwane „…wierać!”. Sprawdź zegar po drugiej stronie ratusza.",
        "group": "Paczka dla Gildii",
        "chapter": 1,
        "need": [
          "parcel"
        ]
      },
      {
        "id": "dial",
        "a": "eye",
        "t": "01",
        "q": "O której godzinie zamarł rynek?",
        "text": "Wskazówki stanęły o czwartej po południu. Od chwili, gdy Lew otworzył paczkę, upłynęły trzy minuty. Co w tym czasie zaszło na rynku?",
        "group": "Paczka dla Gildii",
        "chapter": 1,
        "need": [
          "metal"
        ]
      },
      {
        "a": "past",
        "t": "04",
        "id": "sound",
        "need": [
          "parcel",
          "metal",
          "dial"
        ],
        "group": "Trzy minuty",
        "q": "Czy ktoś pociągnął za sznur dzwonu?",
        "text": "15:58 · Sznur wisi nieruchomo. Z bruku dobiega cichy, wysoki ton. Dzwon odpowiada mu tak potężnym głosem, że Odo odwraca się ku bramie.",
        "chapter": 2
      },
      {
        "a": "past",
        "t": "02",
        "id": "stop",
        "need": [
          "sound"
        ],
        "group": "Trzy minuty",
        "q": "Co naprawdę krzyknął Odo?",
        "text": "15:59 · „Nie otwierać!” Pierwsze słowo grzęźnie w szkle. Nad placem niesie się już tylko „Otwierać!”. Skąd dzwon zna głos strażnika? Odpowiedzi poszukaj w Archiwum.",
        "chapter": 2
      },
      {
        "a": "eye",
        "t": "17",
        "id": "diary",
        "need": [
          "stop"
        ],
        "group": "Trzy minuty",
        "q": "Do czego służyły pieczęcie z godłem słońca?",
        "text": "Na marginesie regulaminu ktoś dopisał „Mów do szkła. Dzwon cię usłyszy, nawet gdybyś szeptał”. Obok widnieje runa Odwróconego Słońca. Pozwala prześledzić drogę głosu.",
        "chapter": 2
      },
      {
        "a": "draw",
        "t": "sun",
        "id": "sunSketch",
        "need": [
          "sound",
          "stop",
          "diary"
        ],
        "group": "Droga głosu",
        "q": "Jak odnaleźć ślad rozkazu?",
        "text": "Z ostatniej kreski dobiega ciche „otwierać”. Poszukaj całej tarczy słońca w pobliżu bramy. Użyj tam Wyczuwania magii.",
        "chapter": 3
      },
      {
        "a": "spark",
        "t": "47",
        "id": "secret",
        "need": [
          "sunSketch"
        ],
        "group": "Droga głosu",
        "q": "Gdzie odezwało się echo dzwonu?",
        "text": "16:00 · Na obelisku po lewej stronie bramy rozbłyska słońce. Kamień powtarza rozkaz i zasuwa zaczyna się cofać. W tej właśnie chwili czas stanął.",
        "chapter": 3
      },
      {
        "a": "connect",
        "t": "04+47",
        "id": "link",
        "need": [
          "secret"
        ],
        "group": "Droga głosu",
        "q": "Co łączy dzwon z obeliskiem?",
        "text": "Głos biegnie od dzwonu do obelisku i wraca. Z każdym obiegiem słowo „otwierać” brzmi coraz wyraźniej.",
        "chapter": 3
      },
      {
        "a": "thread",
        "t": "47",
        "id": "tie",
        "need": [
          "sunSketch",
          "secret",
          "link"
        ],
        "group": "Rozkaz straży",
        "q": "Dlaczego echo nie milknie?",
        "text": "W kamieniu tkwi zaklęcie straży. Powtarza rozkaz, dopóki ten sam głos go nie odwoła. Odtwórz przebieg zdarzeń i ustal, w którym momencie polecenie zmieniło sens.",
        "chapter": 4
      },
      {
        "a": "timeline",
        "t": "06,04,02,47",
        "id": "clock",
        "need": [
          "tie"
        ],
        "group": "Rozkaz straży",
        "q": "W jakiej kolejności rozegrały się wydarzenia na rynku?",
        "text": "Odo wydał właściwy rozkaz. To pęknięta pieczęć zatrzymała słowo „nie”. Żeby je odzyskać, trzeba wydobyć ze szkła głos strażnika. W aptece znają na to sposób.",
        "chapter": 4
      },
      {
        "a": "eye",
        "t": "09",
        "id": "recipe",
        "need": [
          "clock"
        ],
        "group": "Rozkaz straży",
        "q": "Jak wydobyć głos ze szkła?",
        "text": "W zielniku aptekarki znajdujesz przepis na Nalewkę świtu. Odkryj kartę A01. Potrzebujesz drobnego odprysku szkła, rosy i ziela. Do badań przyda się pryzmat.",
        "chapter": 4
      },
      {
        "a": "eye",
        "t": "16",
        "id": "empty",
        "need": [
          "tie",
          "clock",
          "recipe"
        ],
        "group": "Receptura aptekarki",
        "q": "Gdzie upadł drobny odprysk pieczęci?",
        "text": "Na bruku pod dzwonnicą leży ostry odłamek. Gdy zbliżasz go do ucha, słyszysz czyjś wdech. Weź żeton odłamka.",
        "chapter": 5
      },
      {
        "a": "eye",
        "t": "11",
        "id": "crystal",
        "need": [
          "tie",
          "clock",
          "recipe"
        ],
        "group": "Receptura aptekarki",
        "q": "Czym zbadać próbki z rynku?",
        "text": "Między apteką a Archiwum stoi pryzmat. Na jednej ze ścianek wyryto znak aptekarki. Weź żeton pryzmatu. Przyda się przy każdym badaniu.",
        "chapter": 5
      },
      {
        "a": "eye",
        "t": "08",
        "id": "water",
        "need": [
          "tie",
          "clock",
          "recipe"
        ],
        "group": "Receptura aptekarki",
        "q": "Gdzie zebrać rosę, zanim spadnie na bruk?",
        "text": "Na brzegu studni przy kramie wisi kropla rosy. Ostrożnie zbierasz ją do fiolki. Weź żeton rosy.",
        "chapter": 5
      },
      {
        "a": "eye",
        "t": "10",
        "id": "herbs",
        "need": [
          "tie",
          "clock",
          "recipe"
        ],
        "group": "Receptura aptekarki",
        "q": "Co rośnie przy szklarni?",
        "text": "Podłużne liście zwijają się ciasno wokół łodygi. To księżycowe ziele. Weź żeton ziela.",
        "chapter": 5
      },
      {
        "a": "matter",
        "t": "16",
        "id": "glass",
        "need": [
          "empty",
          "crystal",
          "water",
          "herbs"
        ],
        "group": "Głos w szkle",
        "q": "Co słychać w odłamku spod dzwonnicy?",
        "text": "Po krótkim wdechu rozpoznajesz głos Oda. „Nie”. W Pracowni połóż odłamek na górnym polu stołu, a pryzmat na dolnym.",
        "chapter": 6
      },
      {
        "a": "workshop",
        "t": "empty,crystal",
        "id": "essence",
        "need": [
          "glass"
        ],
        "group": "Głos w szkle",
        "q": "Jak oddzielić głos od szkła?",
        "text": "Szkło milknie. Teraz to w pustej fiolce słychać głos Oda. Esencja echa jest już w Torbie. Przy warzeniu zaznacz ją w aplikacji.",
        "chapter": 6
      },
      {
        "a": "workshop",
        "t": "water,crystal",
        "id": "pureWater",
        "need": [
          "glass"
        ],
        "group": "Głos w szkle",
        "q": "Czy rosa nadaje się do nalewki?",
        "text": "W kropli odbija się tylko światło pryzmatu. Rosa jest czysta. Użyj jej jako bazy nalewki.",
        "chapter": 6
      },
      {
        "a": "workshop",
        "t": "herbs,crystal",
        "id": "herbTest",
        "need": [
          "glass"
        ],
        "group": "Głos w szkle",
        "q": "Czy liście są już dojrzałe?",
        "text": "Pod pryzmatem na spodzie liści występują srebrne żyłki. Ziele jest dojrzałe. Połóż je na polu dodatku przy warzeniu.",
        "chapter": 6
      },
      {
        "a": "brew",
        "t": "antidote",
        "id": "potion",
        "need": [
          "essence",
          "pureWater",
          "herbTest"
        ],
        "group": "Głos w szkle",
        "q": "Jak przyrządzić Nalewkę świtu?",
        "text": "Nad butlą unosi się znajomy szept. Weź żeton Nalewki świtu. W Magii wybierz „Użyj mikstury” i wskaż Oda.",
        "chapter": 6
      },
      {
        "a": "use",
        "t": "02",
        "id": "rescue",
        "need": [
          "potion"
        ],
        "group": "Głos w szkle",
        "q": "Kto może odwołać rozkaz?",
        "text": "Kropla nalewki dotyka warg Oda. Tym razem słyszysz każde słowo. „Nie otwierać!” Zasuwa wraca na miejsce. W dzwonie wciąż jednak drży poprzedni rozkaz.",
        "chapter": 6
      },
      {
        "id": "runes",
        "a": "eye",
        "t": "20",
        "q": "Gdzie straż zapisała sposób na uciszenie dzwonu?",
        "text": "Na niskim kamieniu po prawej stronie bramy widnieją dwie pionowe kreski połączone na krzyż. To znak zamknięcia. Odkryj kartę R01.",
        "group": "Ostatnie echo",
        "chapter": 7,
        "need": [
          "glass",
          "essence",
          "pureWater",
          "herbTest",
          "potion",
          "rescue"
        ]
      },
      {
        "id": "sealSketch",
        "a": "draw",
        "t": "seal",
        "q": "Jak wygląda znak zamknięcia?",
        "text": "Linie zbiegają się w środku znaku. Otwórz Księgę run i wpisz trzy runy z karty R01 w podanej kolejności.",
        "group": "Ostatnie echo",
        "chapter": 7,
        "need": [
          "runes"
        ]
      },
      {
        "id": "learned",
        "a": "learnRune",
        "t": "R01",
        "q": "W jakiej kolejności ułożyć runy pieczęci?",
        "text": "Pieczęć zmierzchu jest gotowa. Wybierz Badanie zaklęć i wskaż obelisk po lewej stronie bramy.",
        "group": "Ostatnie echo",
        "chapter": 7,
        "need": [
          "sealSketch"
        ]
      },
      {
        "id": "sealed",
        "a": "thread",
        "t": "47",
        "q": "Jak przerwać zaklęcie straży?",
        "text": "Dzwon próbuje powtórzyć ostatnie słowo. Tym razem z wieży dobiega tylko krótki, metaliczny stuk. Brama jest bezpieczna. Złóż raport Radzie.",
        "group": "Ostatnie echo",
        "chapter": 7,
        "need": [
          "learned"
        ]
      }
    ],
    "order": [
      "06",
      "04",
      "02",
      "47"
    ],
    "chapters": [
      [
        "Dwie połówki",
        "Rozpoznanie",
        "Zacznij od strażnika z halabardą pod zegarem. Wybierz Rozpoznanie i wskaż strażnika. Kolejne tropy znajdziesz w Aktach.",
        "body witness wax"
      ],
      [
        "Paczka dla Gildii",
        "Czytanie myśli",
        "W zatrzymanym czasie kurier nie odpowie na pytania. Odczytaj jego ostatnią myśl. Dzwon i zegar zbadaj Rozpoznaniem.",
        "parcel metal dial"
      ],
      [
        "Trzy minuty",
        "Wizja przeszłości",
        "Sprawdź, co działo się tuż przed czwartą. Najpierw przywołaj przeszłość dzwonu, potem strażnika.",
        "sound stop diary"
      ],
      [
        "Droga głosu",
        "Rysowanie run i Wyczuwanie magii",
        "W Magii wybierz „Rysuj znak”. Odtwórz runę z Archiwum, a następnie odszukaj drugą tarczę słońca przy bramie.",
        "sunSketch secret link"
      ],
      [
        "Rozkaz straży",
        "Badanie zaklęć i Oś czasu",
        "Zbadaj zaklęcie na obelisku. Potem otwórz Oś czasu i ułóż wydarzenia od najwcześniejszego.",
        "tie clock recipe"
      ],
      [
        "Receptura aptekarki",
        "Rozpoznanie",
        "Odszukaj na rynku trzy składniki i pryzmat. Zbierz je Rozpoznaniem w dowolnej kolejności.",
        "empty crystal water herbs"
      ],
      [
        "Głos w szkle",
        "Magiczna analiza i Pracownia",
        "Użyj Magicznej analizy na odprysku pod dzwonnicą. Potem zbadaj w Pracowni każdą próbkę osobno.",
        "glass essence pureWater herbTest potion rescue"
      ],
      [
        "Ostatnie echo",
        "Księga run",
        "Zabezpiecz bramę, zanim rozkaz zabrzmi ponownie. Zacznij od mniejszego kamienia po jej prawej stronie.",
        "runes sealSketch learned sealed"
      ]
    ]
  },
  "02": {
    "title": "Utonięcie na suchym lądzie",
    "desc": "Miejski mierniczy utonął we własnym pokoju. Drzwi były zaryglowane od środka, a na podłodze nie znaleziono ani kropli wody. Na placu przed Domem Miar wciąż widać Iwa z wagą w dłoni. To ostatni obraz, jaki zachowała po nim magia.",
    "questions": [
      "Kto zginął w Domu Miar?",
      "Gdzie zabójca zanurzył lustro?",
      "Kto zabił mierniczego?",
      "Który dokument ujawnił motyw zbrodni?"
    ],
    "answers": [
      "98",
      "147",
      "102",
      "115"
    ],
    "ending": "Iwo zostawił w protokole wolne miejsce na nazwisko winnego. Księgowa wpisuje tam imię Bora i składa podpis. Potem prosi, żeby do rozprawy wynieść z jej domu wszystkie lustra.",
    "steps": [
      {
        "a": "eye",
        "t": "97",
        "id": "room",
        "need": [],
        "group": "Zamknięty pokój",
        "q": "Czy ktoś mógł wejść do pokoju Iwa?",
        "text": "Drzwi są zaryglowane, okna zamknięte od środka. Na ścianie widać prostokąt jaśniejszego tynku, pod nim okruchy lustra. Na placu przed domem, obok wielkiej wagi, wciąż stoi odbicie mierniczego."
      },
      {
        "a": "eye",
        "t": "98",
        "id": "victim",
        "need": [],
        "group": "Zamknięty pokój",
        "q": "Co zachowało się w ostatnim odbiciu Iwa?",
        "text": "Do wargi Iwa przylgnął płatek lilii obsypany srebrnym pyłkiem. W zaciśniętej dłoni tkwi kwit za przewóz zboża. Widnieje na nim imię Lei, wdowy po przewoźniku."
      },
      {
        "a": "past",
        "t": "98",
        "id": "last",
        "need": [
          "victim"
        ],
        "group": "Zamknięty pokój",
        "q": "Co wydarzyło się tuż przed śmiercią mierniczego?",
        "text": "21:06 · Iwo próbuje zaczerpnąć powietrza. W lustrze woda sięga mu już ponad głowę. Po tej stronie tafli nawet kołnierz koszuli jest suchy. Szkło pęka."
      },
      {
        "a": "spirit",
        "t": "111",
        "id": "widow",
        "need": [
          "victim"
        ],
        "group": "Zamknięty pokój",
        "q": "Skąd u Iwa kwit Lei?",
        "text": "„Sama dałam mu ten kwit. Chciał sprawdzić, ile pobierają za przewóz worka zboża. Kiedy odbijaliśmy od brzegu, w jego oknie coś błysnęło”. Lea pamięta też skrzypienie wioseł przy zachodnim pomoście."
      },
      {
        "a": "past",
        "t": "106",
        "id": "alibi",
        "need": [
          "widow"
        ],
        "group": "Zamknięty pokój",
        "q": "Gdzie była Lea w chwili śmierci Iwa?",
        "text": "Od 21:00 do 21:10 łódź ani razu nie przybija do brzegu. Przez cały rejs Lea siedzi naprzeciw przewoźnika. Gdy Iwo umierał, była na rzece."
      },
      {
        "a": "eye",
        "t": "115",
        "id": "book1",
        "need": [],
        "group": "Fałszywa miara",
        "q": "Co próbowano zetrzeć z rejestru celnego?",
        "text": "Pod rachunkiem za składowanie zboża ktoś wyskrobał podpis. Ocalała tylko pieczęć z kotwicą. W Archiwum na Starym Rynku znajdziesz przepis na atrament, który przywraca usunięte pismo."
      },
      {
        "a": "matter",
        "t": "99",
        "id": "scale",
        "need": [
          "room"
        ],
        "group": "Fałszywa miara",
        "q": "Co wykrył Iwo podczas kontroli wagi?",
        "text": "20:30 · W odważniku z kotwicą tkwi ołowiany wkład. Jest cięższy, niż wskazuje wybita na nim liczba. Iwo zapisał wynik próby na spodzie szalki. Na każde dziesięć worków waga wykazuje dziewięć."
      },
      {
        "a": "eye",
        "t": "17",
        "id": "bonusRecipe",
        "need": [
          "book1"
        ],
        "group": "Fałszywa miara",
        "q": "Jak odzyskać zatarty podpis?",
        "text": "Archiwiści nazywają tę miksturę Atramentem prawdy. Odkryj kartę A02. W dzielnicy Kolegium poszukaj studni przy grządkach i pryzmatu pod laboratorium."
      },
      {
        "a": "eye",
        "t": "95",
        "id": "water",
        "need": [
          "bonusRecipe"
        ],
        "group": "Fałszywa miara",
        "q": "Gdzie w ogrodzie Kolegium zebrać rosę?",
        "text": "Między kamieniami studziennej cembrowiny zebrało się dość rosy na jedną porcję atramentu. Weź żeton rosy."
      },
      {
        "a": "eye",
        "t": "76",
        "id": "crystal",
        "need": [
          "bonusRecipe"
        ],
        "group": "Fałszywa miara",
        "q": "Czym obudzić dawne pismo?",
        "text": "Na podstawce pod laboratorium leży pryzmat. W jego świetle na pustej kartce przebijają ślady dawnych liter. Weź żeton pryzmatu."
      },
      {
        "a": "brew",
        "t": "elixir",
        "id": "ink",
        "need": [
          "water",
          "crystal"
        ],
        "group": "Fałszywa miara",
        "q": "Jak przygotować Atrament prawdy?",
        "text": "Atrament jest niemal przezroczysty. Dopiero na papierze nabierze barwy. Weź jego żeton i użyj go na rejestrze pod Komorą Celną."
      },
      {
        "a": "use",
        "t": "115",
        "id": "signature",
        "need": [
          "ink"
        ],
        "group": "Fałszywa miara",
        "q": "Czyj podpis widnieje pod rachunkiem?",
        "text": "Spod zadrapań wyłania się podpis Bora, nadzorcy magazynu. Pobierał opłaty za składowanie zboża nawet po opróżnieniu spichlerza. Przy każdym takim wpisie widnieje kotwica."
      },
      {
        "a": "connect",
        "t": "99+115",
        "id": "motive",
        "need": [
          "signature",
          "scale"
        ],
        "group": "Fałszywa miara",
        "q": "Co łączy portową wagę z rachunkami Bora?",
        "text": "Na plombie i w rejestrze widnieje ten sam numer. Bor sprzedawał pominięte w rozliczeniu worki, a za ich składowanie nadal pobierał opłaty. Jutro Iwo miał zeznawać przed Radą."
      },
      {
        "a": "eye",
        "t": "148",
        "id": "diary",
        "need": [],
        "group": "Po drugiej stronie lustra",
        "q": "Jakie lustra zamówił kupiec spod znaku kotwicy?",
        "text": "Na rachunku zamiast nazwiska kupca widnieje kotwica. Zamówił dwa lustra, w których miała się odbijać ta sama osoba. Na odwrocie lustrzarka naszkicowała runę Odwróconego Słońca."
      },
      {
        "a": "draw",
        "t": "sun",
        "id": "sunSketch",
        "need": [
          "diary"
        ],
        "group": "Po drugiej stronie lustra",
        "q": "Jak odczytać ślady pozostawione na szkle?",
        "text": "Przez nakreślony znak widać odciski palców na szkle. Użyj Wyczuwania magii przy lustrze z kotwicą nad sadzawką."
      },
      {
        "a": "spark",
        "t": "149",
        "id": "secret",
        "need": [
          "sunSketch"
        ],
        "group": "Po drugiej stronie lustra",
        "q": "Co odbijało się w lustrze nad sadzawką?",
        "text": "20:54 · Ktoś w rękawicach stawia lustro na brzegu sadzawki. W tafli widać wnętrze pokoju. Przy biurku siedzi Iwo, odwrócony plecami do szkła."
      },
      {
        "a": "matter",
        "t": "147",
        "id": "pond",
        "need": [
          "victim"
        ],
        "group": "Po drugiej stronie lustra",
        "q": "Skąd pochodzi płatek na ustach Iwa?",
        "text": "Tylko lilie z tej sadzawki mają srebrny pyłek. Osiadł również w rowkach drewnianej ramy lustra, tuż przy znaku kotwicy."
      },
      {
        "a": "past",
        "t": "147",
        "id": "dip",
        "need": [
          "pond",
          "secret"
        ],
        "group": "Po drugiej stronie lustra",
        "q": "Co stało się z lustrem nad sadzawką?",
        "text": "21:05 · Dłoń w rękawicy wciska ramę pod wodę. Na palcu błyska sygnet z kotwicą. Iwo w odbiciu chwyta się za gardło. Kiedy ręka puszcza ramę, sygnet zsuwa się za listwę."
      },
      {
        "a": "thread",
        "t": "149",
        "id": "twins",
        "need": [
          "secret",
          "room"
        ],
        "group": "Po drugiej stronie lustra",
        "q": "Dokąd prowadzi zaklęcie na ramie?",
        "text": "Dotykasz szkła. Z pokoju w Domu Miar dobiega stuknięcie, jakby ktoś zapukał w szybę. Sprawdź związek między lustrem a budynkiem."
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
        "group": "Po drugiej stronie lustra",
        "q": "Jak woda dostała się do zamkniętego pokoju?",
        "text": "Wystarczyło zanurzyć odbicie. Przez minutę Iwo tonął przy własnym biurku, chociaż woda nigdy nie przekroczyła progu. W lustrze nad sadzawką pojawia się teraz twarz księgowej."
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
        "group": "Ostatni świadek",
        "q": "Co Bor pamięta z tamtego wieczoru?",
        "text": "„Iwo miał zeznawać rano. Wystarczyło przytrzymać ramę. Tylko ten sygnet… Gdzie ja go zgubiłem?” Bor wie, że księgowa ma drugi egzemplarz rachunków. Jej odbicie jest już w lustrze."
      },
      {
        "a": "timeline",
        "t": "99,149,147,98",
        "id": "clock",
        "need": [
          "guilt"
        ],
        "group": "Ostatni świadek",
        "q": "Jak przebiegał wieczór od kontroli wagi do śmierci Iwa?",
        "text": "Od zanurzenia lustra do śmierci Iwa minęła minuta. Tyle wystarczy, żeby zginęła też księgowa. Na kamieniu run w porcie odszukaj znak zamknięcia."
      },
      {
        "a": "eye",
        "t": "135",
        "id": "runes",
        "need": [
          "clock"
        ],
        "group": "Ostatni świadek",
        "q": "Jak ochronić księgową?",
        "text": "Na kamieniu portowi magowie zostawili wzór pieczęci, która rozdziela związane ze sobą przedmioty. Odkryj kartę R01 i odtwórz znak zamknięcia."
      },
      {
        "a": "draw",
        "t": "seal",
        "id": "sealSketch",
        "need": [
          "runes"
        ],
        "group": "Ostatni świadek",
        "q": "Jak połączyć kreski znaku zamknięcia?",
        "text": "Kontur jest gotowy. Otwórz Księgę run i wpisz kolejno trzy runy z karty R01."
      },
      {
        "a": "learnRune",
        "t": "R01",
        "id": "learned",
        "need": [
          "sealSketch"
        ],
        "group": "Ostatni świadek",
        "q": "Które runy przerwą więź między lustrami?",
        "text": "Pieczęć zmierzchu jest gotowa. Wybierz Badanie zaklęć i wskaż lustro przy sadzawce."
      },
      {
        "a": "thread",
        "t": "149",
        "id": "sealed",
        "need": [
          "learned"
        ],
        "group": "Ostatni świadek",
        "q": "Jak uwolnić odbicie księgowej?",
        "text": "Twarz księgowej znika. W tafli widać już tylko lilie. Spod obluzowanej listwy wypada sygnet Bora. Zachowaj go dla Rady i złóż raport."
      }
    ],
    "order": [
      "99",
      "149",
      "147",
      "98"
    ]
  },
  "03": {
    "title": "Kradzież mocy maga",
    "desc": "Erazm uniósł ręce, by dokończyć zaklęcie. Zanim wymówił ostatnie słowo, stracił całą moc. Chwilę później jego głos rozległ się w porcie, pół miasta od gabinetu.",
    "questions": [
      "Komu odebrano moc?",
      "Kto dokonał kradzieży?",
      "W czym zamknięto moc tuż po kradzieży?",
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
        "group": "Gabinet",
        "q": "Dlaczego mag przed gabinetem zamilkł?",
        "text": "Erazm wciąż trzyma dłonie nad głową. W powietrzu nad jego dłońmi wisi maleńkie nasionko róży. Ktoś wyciągnął z zaklęcia całą moc. Na progu gabinetu widać odcisk okucia laski mistrza Neriego."
      },
      {
        "a": "past",
        "t": "51",
        "id": "scene",
        "need": [],
        "group": "Gabinet",
        "q": "Jak intruz dostał się do gabinetu?",
        "text": "04:10 · Ktoś w płaszczu mistrza przykłada laskę do zamka. Rękaw opada aż po końce palców. Drzwi ustępują. Pod oknem rozbłyska kryształ."
      },
      {
        "a": "spirit",
        "t": "59",
        "id": "master",
        "need": [
          "mage"
        ],
        "group": "Gabinet",
        "q": "Gdzie Neri spędził noc?",
        "text": "„Jeszcze jeden rozdział i pozwolę skrybie odpocząć. Oby do rana zdążyli mi też skrócić płaszcz i poprawić okucie laski”. W myślach mistrza rozpoznajesz czytelnię biblioteki."
      },
      {
        "a": "eye",
        "t": "55",
        "id": "proof",
        "need": [
          "master"
        ],
        "group": "Gabinet",
        "q": "Kto odebrał rzeczy mistrza z naprawy?",
        "text": "Zaczarowane pióro zanotowało każde słowo Neriego od północy do szóstej. O czwartej wciąż dyktował rozdział o snach. Między kartkami tkwi kwit z warsztatu. Płaszcz i laskę odebrała w imieniu mistrza adeptka Ina."
      },
      {
        "a": "matter",
        "t": "60",
        "id": "storage",
        "need": [
          "scene",
          "mage"
        ],
        "group": "Gabinet",
        "q": "Co skrywa kryształ na podstawce z uskrzydlonym rombem?",
        "text": "04:12 · We wnętrzu kryształu rozpoznajesz głos i moc Erazma. Na jednej z krawędzi wyczuwasz drganie tak niskie, że dzwonią ci zęby. To ton wielkiego dzwonu."
      },
      {
        "a": "eye",
        "t": "64",
        "id": "diary",
        "need": [],
        "group": "Śladem głosu",
        "q": "Co oznacza uskrzydlony romb w księdze pod biblioteką?",
        "text": "„Tak znaczymy przedmioty, które przenoszą głos na odległość”. Pod wpisem ktoś dorysował runę Odwróconego Słońca. Dzięki niej można podążyć za dźwiękiem, nawet gdy ten dawno już umilkł."
      },
      {
        "a": "draw",
        "t": "sun",
        "id": "sunSketch",
        "need": [
          "diary"
        ],
        "group": "Śladem głosu",
        "q": "Jak odnaleźć drugi koniec zaklęcia?",
        "text": "Gdy domykasz runę, słyszysz wodę bijącą o pale pomostu. Znajdź w porcie wieżę z uskrzydlonym rombem. Użyj Wyczuwania magii przy dzwonie."
      },
      {
        "a": "spark",
        "t": "142",
        "id": "secret",
        "need": [
          "sunSketch"
        ],
        "group": "Śladem głosu",
        "q": "Czyim głosem przemówił Dzwon Mgły?",
        "text": "04:15 · Z wnętrza dzwonu dobiega głos Erazma. Ostatnia sylaba niesie się nad rzeką w stronę Ogrodów Popiołu."
      },
      {
        "a": "thread",
        "t": "142",
        "id": "route",
        "need": [
          "secret",
          "storage"
        ],
        "group": "Śladem głosu",
        "q": "Skąd dzwon zaczerpnął moc?",
        "text": "W każdym uderzeniu słychać tę samą chropawą nutę co w krysztale pod gabinetem. Połącz oba tropy, żeby ustalić kierunek przepływu."
      },
      {
        "a": "connect",
        "t": "60+142",
        "id": "relay",
        "need": [
          "route"
        ],
        "group": "Śladem głosu",
        "q": "Jaką drogę przebyło zaklęcie?",
        "text": "Dzwon jednym uderzeniem wyciągnął z kryształu całą moc. W ogrodach odpowiedział mu kolejny uskrzydlony romb. Poszukaj go nad Bramą Snów."
      },
      {
        "a": "past",
        "t": "188",
        "id": "gate",
        "need": [
          "relay"
        ],
        "group": "Śladem głosu",
        "q": "Co zmieniło się przy Bramie Snów?",
        "text": "04:16 · Nad przejściem rozbłyska znak posłańców. Ze szczeliny po lewej stronie bramy dobiega nierówne bicie serca. Gdy dociera tu moc Erazma, uderzenia stają się miarowe."
      },
      {
        "a": "eye",
        "t": "174",
        "id": "clinic",
        "need": [],
        "group": "Pacjent",
        "q": "Co leży przy stołku pacjenta przed lecznicą?",
        "text": "Przy stopach chłopca leży amulet z uskrzydlonym rombem. Pod opuszkami palców wyczuwasz słaby puls. Na odwrocie wyryto imiona Iny i Teo."
      },
      {
        "a": "spirit",
        "t": "175",
        "id": "boy",
        "need": [
          "clinic"
        ],
        "group": "Pacjent",
        "q": "O kim śni Teo?",
        "text": "„Policz do dziesięciu, a ja wrócę”. Teo słyszy głos starszej siostry, Iny. We śnie ciągle zaczyna liczyć od nowa. Za każdym razem przy siódemce jego serce gubi uderzenie."
      },
      {
        "a": "thread",
        "t": "192",
        "id": "crack",
        "need": [
          "boy",
          "gate"
        ],
        "group": "Pacjent",
        "q": "Co łączy serce chłopca ze szczeliną przy bramie?",
        "text": "Szczelina kradnie chłopcu siły przy każdym uderzeniu serca. Czar Erazma podtrzymuje go przy życiu. Zanim zwrócisz moc magowi, musisz przywrócić sercu Teo dawny rytm."
      },
      {
        "a": "spirit",
        "t": "57",
        "id": "confession",
        "need": [
          "proof",
          "crack"
        ],
        "group": "Pacjent",
        "q": "Po co Inie były płaszcz i laska mistrza?",
        "text": "„Wiedziałam, że z laską Neriego wejdę do środka. Chciałam pożyczyć odrobinę mocy, tylko do rana. Skąd miałam wiedzieć, że dzwon zabierze wszystko?” W jej wspomnieniu aptekarka ze Starego Rynku odmierza krople lekarstwa."
      },
      {
        "a": "timeline",
        "t": "51,60,142,188",
        "id": "clock",
        "need": [
          "confession"
        ],
        "group": "Pacjent",
        "q": "Którędy popłynęła moc Erazma?",
        "text": "Od gabinetu przez kryształ i dzwon aż do bramy. Gdy serce Teo odzyska własny rytm, wystarczy zamknąć szczelinę. Moc wróci tą samą drogą."
      },
      {
        "a": "eye",
        "t": "09",
        "id": "recipe",
        "need": [
          "confession"
        ],
        "group": "Rytm serca",
        "q": "Co zaleciła aptekarka?",
        "text": "„Szkło pamięta dźwięki. Znajdźcie kawałek, który słyszał zdrowe serce chłopca”. Odkryj kartę A01. W ogrodach poszukaj odłamka, pryzmatu, ziela i rosy."
      },
      {
        "a": "eye",
        "t": "183",
        "id": "empty",
        "need": [
          "recipe"
        ],
        "group": "Rytm serca",
        "q": "Który odłamek mógł zapamiętać bicie serca Teo?",
        "text": "Na szkle w ogrodach widnieje fragment imienia chłopca. To odprysk jego amuletu. W szkle słychać równy, mocny puls. Weź żeton odłamka."
      },
      {
        "a": "eye",
        "t": "156",
        "id": "crystal",
        "need": [
          "recipe"
        ],
        "group": "Rytm serca",
        "q": "Czym wydobyć dźwięk z amuletu?",
        "text": "Na podstawce w ogrodach spoczywa pryzmat. W jego świetle nawet najdrobniejsze rysy stają się wyraźne. Weź żeton pryzmatu."
      },
      {
        "a": "eye",
        "t": "154",
        "id": "herbs",
        "need": [
          "recipe"
        ],
        "group": "Rytm serca",
        "q": "Co utrwali echo w nalewce?",
        "text": "Pod liśćmi księżycowego ziela słychać cichy szmer. Roślina powtarza każdy dźwięk, który do niej dotrze. Weź żeton ziela."
      },
      {
        "a": "eye",
        "t": "191",
        "id": "water",
        "need": [
          "recipe"
        ],
        "group": "Rytm serca",
        "q": "Gdzie w ogrodach zebrać czystą rosę?",
        "text": "Na kamieniach wokół źródła, tuż nad Bramą Snów, perli się rosa. Weź żeton rosy."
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
        "q": "Czy szkło pamięta zdrowy rytm serca?",
        "text": "Pryzmat oddziela od głosu Iny cichy, równy puls. To bicie serca Teo sprzed choroby. Esencja echa trafia do Torby. Przy warzeniu zaznacz ją w aplikacji."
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
        "q": "Czy ziele utrzyma dźwięk?",
        "text": "Jeszcze długo po odsunięciu pryzmatu liście powtarzają jego brzęk. Jedna garść wystarczy na całą butlę."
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
        "q": "Czy magia bramy dosięgła źródła?",
        "text": "W kropli nie ma śladu obcej magii. Możesz użyć rosy jako bazy nalewki."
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
        "q": "Jak odtworzyć rytm serca Teo?",
        "text": "W butli miarowo rozchodzą się kręgi. Serce Teo biło kiedyś właśnie w takim rytmie. Weź żeton Nalewki świtu i podaj ją chłopcu przed lecznicą."
      },
      {
        "a": "use",
        "t": "175",
        "id": "saved",
        "need": [
          "potion"
        ],
        "group": "Rytm serca",
        "q": "Czy serce Teo podejmie pracę bez pomocy czaru?",
        "text": "„Osiem. Dziewięć. Dziesięć”. Po raz pierwszy Teo doliczył do końca. Jego serce bije równo. Zapis o zwracaniu cudzej mocy znajdziesz w księdze pod klasztorem."
      },
      {
        "a": "eye",
        "t": "167",
        "id": "runes",
        "need": [
          "saved",
          "clock"
        ],
        "group": "Zwrot",
        "q": "Jak bezpiecznie zwrócić skradzioną moc?",
        "text": "„Zamknij ostatnie przejście, a czar odnajdzie drogę do swego pana”. Pod tekstem widnieje Pieczęć zmierzchu. Odkryj kartę R01 i odtwórz znak zamknięcia."
      },
      {
        "a": "draw",
        "t": "seal",
        "id": "sealSketch",
        "need": [
          "runes"
        ],
        "group": "Zwrot",
        "q": "Jak domknąć znak z księgi?",
        "text": "Dwie przekątne przecinają się pośrodku znaku. Otwórz Księgę run i wpisz formułę z karty R01."
      },
      {
        "a": "learnRune",
        "t": "R01",
        "id": "learned",
        "need": [
          "sealSketch"
        ],
        "group": "Zwrot",
        "q": "Która formuła odwróci bieg zaklęcia?",
        "text": "Pieczęć zmierzchu jest gotowa. Wybierz Badanie zaklęć i wskaż szczelinę na lewo od Bramy Snów."
      },
      {
        "a": "thread",
        "t": "192",
        "id": "sealed",
        "need": [
          "learned"
        ],
        "group": "Zwrot",
        "q": "Jak oddać moc Erazmowi?",
        "text": "Brzegi szczeliny zrastają się. W porcie dzwon wydaje krótki ton. Pod oknem gabinetu gaśnie kryształ, a między dłońmi Erazma pojawia się iskra. Złóż raport Radzie."
      }
    ],
    "order": [
      "51",
      "60",
      "142",
      "188"
    ]
  }
}
globalThis.Dialogues={
 "01": [
  {
   "id": "hilary",
   "name": "Kupiec Hilary",
   "meet": "merchant",
   "greeting": "Na kwicie jest moje nazwisko i numer mojej przesyłki. Tylko ten podpis… Nigdy w życiu tak się nie podpisałem.",
   "questions": [
    {
     "id": "witness",
     "q": "Kto był z panem o 11.47?",
     "a": "Mój przeciwnik. Siedzi po drugiej stronie szachownicy, twarzą do drogi od bramy. Kuriera zobaczyłby pierwszy.",
     "opens": [
      "rook"
     ]
    },
    {
     "id": "school",
     "q": "Komu pan obiecał złotolist?",
     "a": "Dzieciom ze szkoły. Na ich podwórzu w południe nie ma skrawka cienia. Obiecałem, że jutro zjedzą śniadanie pod drzewem."
    },
    {
     "id": "growth",
     "q": "Jak drzewo zdąży wyrosnąć do rana?",
     "a": "Wystarczy posadzić nasiono przed zmierzchem. Resztę zrobi ciepło ziemi. Ogrodnik kazał mi trzymać szkatułkę w chłodzie, żeby po drodze nie wyrósł mi w niej las.",
     "after": [
      "school"
     ]
    },
    {
     "id": "dust",
     "q": "Na aksamicie znaleźliśmy złoty pył. Po co go tam nasypano?",
     "a": "Ogrodnik napisał, że pył pamięta pierwsze zetknięcie z wodą. Tam, gdzie spadną krople, ciemnieje. Miejsca osłonięte w tej pierwszej chwili zostają jasne, choćby potem wrzucić szkatułkę do rzeki.",
     "need": [
      "box"
     ],
     "opens": [
      "empty"
     ]
    },
    {
     "id": "quantity",
     "q": "Ile nasion ogrodnik włożył do szkatułki?",
     "a": "Jedno. Pytałem o drugie dla Lecznicy. Ogrodnik odpisał, że na następne muszę czekać do przyszłej wiosny.",
     "need": [
      "seed"
     ]
    }
   ]
  },
  {
   "id": "chess",
   "name": "Szachista",
   "meet": "rook",
   "greeting": "Dobrze pamiętam tę chwilę. Gołąb wylądował mi na szachownicy.",
   "questions": [
    {
     "id": "arrival",
     "q": "Czy gołąb mógł przynieść cudzy kwit?",
     "a": "Sam rozwinąłem papier. Przeczytałem Hilaremu na głos jego nazwisko i godzinę odbioru. Wtedy wyrwał mi kwit z ręki, bo myślał, że sobie z niego żartuję."
    },
    {
     "id": "seal",
     "q": "Poznaje pan pieczęć w rogu?",
     "a": "Ten liść z wyszczerbionym brzegiem? Taki sam jest na skrzynce między Pocztą a wieżą. Codziennie wrzucam tam list do córki."
    },
    {
     "id": "strokes",
     "q": "A podpis? Był już na kwicie?",
     "a": "Tak, od razu mnie zdziwił. Trzy kreski, najkrótsza po lewej. Hilary podpisuje się z takim rozmachem, że zwykle brakuje mu miejsca.",
     "after": [
      "arrival"
     ]
    }
   ]
  },
  {
   "id": "scribe",
   "name": "Pisarz pocztowy",
   "meet": "dispatch",
   "greeting": "Kwit Hilarego? Pamiętam. Trzy kreski zamiast podpisu. Sam bym go nie przyjął, ale księga ma w tej sprawie własne zdanie.",
   "questions": [
    {
     "id": "rules",
     "q": "Gdzie możemy przeczytać, jak działa zaklęcie?",
     "a": "Na odwrocie tej dużej koperty na ladzie, na lewo od dzwonka. Przepisałem tam cały przepis z regulaminu. Łatwiej odwrócić kopertę, niż zdejmować z półki trzy tomy."
    },
    {
     "id": "register",
     "q": "Jak ustalić, komu powierzono szkatułkę?",
     "a": "Na dole, przy otwartym worku, stoi wózek z paczkami. Rano kurierzy kwitowali przy nim odbiór przesyłek przed bramą. Wózek pamięta każdy podpis."
    },
    {
     "id": "two",
     "q": "Dlaczego podpis Leona wygląda inaczej niż ten na kwicie?",
     "a": "Przy wózku kurier kwituje odbiór własną ręką. Przy doręczeniu wszystko załatwia czar. Żeby wziąć od kogoś podpis, wystarczy mu, że ten ktoś dotyka brzegu szkatułki.",
     "need": [
      "post",
      "sack"
     ]
    },
    {
     "id": "complaint",
     "q": "Czy Poczta uzna odcisk łapy za podpis?",
     "a": "Do dziś powiedziałbym, że takie pytanie nie ma sensu. Proszę mi zostawić kopię tego śladu. Dołączę ją do wniosku o zmianę regulaminu.",
     "need": [
      "footprint"
     ],
     "after": [
      "two"
     ]
    }
   ]
  },
  {
   "id": "leon",
   "name": "Kurier Leon",
   "meet": "late",
   "greeting": "Od bramy do szachownicy znam każdy kamień. Tylko przy tej całej muzyce na chwilę się zagapiłem.",
   "questions": [
    {
     "id": "noise",
     "q": "Co odwróciło pana uwagę?",
     "a": "Ktoś mi trąbnął prosto w ucho. Obróciłem się sprawdzić, co się dzieje, i poczułem uderzenie w plecy. Zapamiętałem chorągiewkę na trąbce."
    },
    {
     "id": "string",
     "q": "Dlaczego związał pan torbę sznurkiem?",
     "a": "Klamra pękła mi jeszcze przed bramą. Zawiązałem sznurek na kokardkę, żeby się potem łatwo rozwiązał. Pod tym względem nie mam mu nic do zarzucenia."
    },
    {
     "id": "check",
     "q": "Po zderzeniu zajrzał pan do torby?",
     "a": "Podniosłem pakunek spod nóg chłopca. Drugiej przesyłki na bruku nie widziałem. Byłem pewien, że została w torbie. Nie sprawdziłem.",
     "need": [
      "collision"
     ]
    },
    {
     "id": "route",
     "q": "Dlaczego po wypadku pobiegł pan do krawca?",
     "a": "Papier był rozdarty. Bałem się, że zanim dojdę do szachownicy, wysypię po drodze całą kredę. A do warsztatu przy Drukarni miałem parę kroków.",
     "need": [
      "choice"
     ],
     "after": [
      "check"
     ]
    }
   ]
  },
  {
   "id": "juggler",
   "name": "Kuglarz",
   "meet": "collision",
   "greeting": "Na próbie było tu o jednego kuriera mniej.",
   "questions": [
    {
     "id": "chalk",
     "q": "Skąd białe ślady na plecach Leona?",
     "a": "Od moich dłoni. Nacieram je kredą, żeby mi się piłki nie ślizgały. Próbowałem go złapać. Jak widać, z kurierami kreda radzi sobie gorzej."
    },
    {
     "id": "view",
     "q": "Kto miał najlepszy widok na to, co wypadło z torby?",
     "a": "Widziałem chłopaka, który toczył obręcz koło lalkarza. Nagle podskoczył, jakby go coś ugryzło w kostkę. Zaraz potem kurier rzucił mu się do nóg."
    },
    {
     "id": "powder",
     "q": "Czy kreda na bruku też była pańska?",
     "a": "Swoją trzymam w woreczku przy pasie. Kiedy zobaczyłem biały pył na ziemi, od razu pomacałem woreczek. Cały, zawiązany na supeł.",
     "need": [
      "hoop"
     ],
     "after": [
      "chalk"
     ]
    }
   ]
  },
  {
   "id": "boy",
   "name": "Chłopiec z obręczą",
   "meet": "hoop",
   "greeting": "Ja tylko chciałem zatrzymać obręcz. Pan z poczty chyba myślał, że chcę mu pomóc.",
   "questions": [
    {
     "id": "beat",
     "q": "Co tak huknęło za twoimi plecami?",
     "a": "Bęben! Ten przy lutni i nutach. Myślałem, że już grają. Odwracam się, a tam nikogo. Obie pałeczki leżą na bębnie.",
     "opens": [
      "drum"
     ]
    },
    {
     "id": "paper",
     "q": "Co się stało z rozdartym papierem?",
     "a": "Kurier zawinął kredę, ale kawałek papieru utknął pod obręczą. Ledwie ją podniosłem, wiatr porwał go w stronę studni."
    },
    {
     "id": "sweep",
     "q": "Widziałeś, gdzie ten skrawek wylądował?",
     "a": "Przy studni ktoś zamiatał. Widziałem, jak zgarnął papier razem ze śmieciami. Chyba nawet nie zauważył.",
     "after": [
      "paper"
     ]
    },
    {
     "id": "call",
     "q": "Słyszałeś, kto wołał kuriera?",
     "a": "Słyszałem, jak jakiś pan krzyknął „Hej, poczta!”. Wyjrzałem zza ludzi, ale widziałem tylko plecy skrzypka.",
     "need": [
      "pair"
     ]
    }
   ]
  },
  {
   "id": "jan",
   "name": "Jan z koszem pieczywa",
   "meet": "walk",
   "greeting": "Usłyszałem, jak coś wpadło mi do kosza. Przejrzałem już prawie wszystkie bułki i nic.",
   "questions": [
    {
     "id": "water",
     "q": "Po co zatrzymał się pan przy fontannie?",
     "a": "Chciałem zmyć z palców wosk, zanim wrócę ze zgubą na Pocztę. Postawiłem szkatułkę na brzegu dolnej misy tuż przy koszu."
    },
    {
     "id": "bread",
     "q": "Czego szuka pan w koszu?",
     "a": "Sam chciałbym wiedzieć. Coś stuknęło o wiklinę, a na bułkach został złoty pył. Rano, kiedy wyjmowałem je z pieca, na pewno go tam nie było."
    },
    {
     "id": "lid",
     "q": "Kiedy zauważył pan, że zamek jest uszkodzony?",
     "a": "Już przy skrzypku. Wieczko latało luźno, więc przytrzymywałem je kciukiem. Puściłem dopiero przy fontannie, gdy postawiłem szkatułkę na kamieniu.",
     "need": [
      "box"
     ],
     "after": [
      "water"
     ]
    },
    {
     "id": "bird",
     "q": "Widział pan, czy sroka zajrzała do kosza?",
     "a": "Schyliłem się po szkatułkę, bo już nabierała wody. Gdy się wyprostowałem, sroka siedziała na latarni nad rzeką. Widziałem tylko, że coś trzyma w dziobie.",
     "need": [
      "thought"
     ]
    }
   ]
  },
  {
   "id": "herbalist",
   "name": "Aptekarka",
   "meet": "herbalist",
   "greeting": "Trzy jajka? To dobrze, że nikt nie próbował ciągnąć za łodygę.",
   "questions": [
    {
     "id": "formula",
     "q": "Gdzie znajdziemy przepis na Nalewkę świtu?",
     "a": "Zapisałam go na odwrocie rachunku za szkło. Widzicie tę kartkę na przednim brzegu stołu, na prawo od rozsypanego ziela? W rogu dopisałam A01.",
     "opens": [
      "recipe"
     ]
    },
    {
     "id": "eggs",
     "q": "Jak wtedy uratowała pani jajka spod bluszczu?",
     "a": "Znalazłam miejsce, w którym schodzą się korzenie, i tam spuściłam jedną kroplę. Korzenie same zeszły ze skorupek. Nie musiałam ruszać ani jednego jajka."
    },
    {
     "id": "glass",
     "q": "Mamy tylko odprysk łuski. Czy wystarczy?",
     "a": "Mnie wystarczyłby okruszek. W każdym kawałku szkła zachował się obraz całego nasiona. Kładę taki odłamek nad pryzmatem i pozwalam, żeby światło wydobyło z niego wspomnienie.",
     "need": [
      "recipe"
     ]
    },
    {
     "id": "fresh",
     "q": "Jak pani sprawdza, czy liść jest świeży?",
     "a": "Oglądam sok w świetle pryzmatu. Jeśli błyszczy jak srebro, biorę liść do warzenia. Pilnuję tylko, żeby go nie przegrzać.",
     "need": [
      "herbs",
      "crystal"
     ]
    },
    {
     "id": "dose",
     "q": "Czy przy trzech jajkach dalej wystarczy jedna kropla?",
     "a": "Tak. Jedna kropla na jedną roślinę. Jajek w ogóle nie biorę do rachunku.",
     "after": [
      "eggs"
     ],
     "need": [
      "potion"
     ]
    }
   ]
  }
 ],
 "02": [
  {
   "id": "marta",
   "name": "Marta, siostra Iwa",
   "meet": "accounts",
   "greeting": "Odkąd się tu zbiegli ludzie, wszyscy pytają mnie o tego starca. Mój brat miał na imię Iwo.",
   "questions": [
    {
     "id": "mice",
     "q": "Skąd pewność, że to wasze myszy?",
     "a": "Bo każdej brakuje lewego ucha. Ojciec kazał mi je dorysować, a Iwo powiedział, że taką mysz widać z boku. Do końca dnia oboje rysowaliśmy myszy z boku."
    },
    {
     "id": "count",
     "q": "Co się nie zgadzało w rachunkach?",
     "a": "Z liczbami wszystko było w porządku. Co roku skreślałam cztery stare skrzynie i dopisywałam cztery nowe. Dopiero wczoraj zobaczyłam z bliska ich plomby."
    },
    {
     "id": "seal",
     "q": "Czy można było wyjąć stare śledzie i włożyć nowe?",
     "after": [
      "mice"
     ],
     "a": "Ojciec przewlekał drut przez wieko i skrzynię. Oba końce wciskał w miękką glinę. Żeby otworzyć wieko, trzeba rozkruszyć plombę. A ja widziałam nawet ślad paznokcia Iwa w ogonku."
    },
    {
     "id": "book",
     "q": "Gdzie zapisano, kto miał przejąć czas z pękniętych plomb?",
     "need": [
      "scale"
     ],
     "opens": [
      "debt"
     ],
     "a": "W księdze zapasów. Leży otwarta na biurku za wagą w Domu Miar, między piórem a drugim, zamkniętym tomem. Sama znalazłam Iwowi stronę z warunkami umowy."
    },
    {
     "id": "ink",
     "q": "Co w podpisie pod plamą zwróciło twoją uwagę?",
     "need": [
      "stand"
     ],
     "a": "Pod palcem wyczułam długą kreskę. Ktoś tak mocno przycisnął stalówkę, że omal nie przebił papieru. Olej zakrył litery, ale ślad po piórze został."
    }
   ]
  },
  {
   "id": "mirror",
   "name": "Lustrzarka",
   "meet": "diary",
   "greeting": "Śmiało, podejdźcie bliżej. Tylko niczego nie przestawiajcie.",
   "questions": [
    {
     "id": "thread",
     "q": "Co łączy wagę w porcie z lustrem w Ogrodach?",
     "a": "Srebrne nici. Każda biegnie od jednej plomby przez oprawę zwierciadła do jednej lilii. Dlatego stroję lustro tak, żeby widzieć wszystkie cztery kwiaty naraz."
    },
    {
     "id": "pledge",
     "q": "Po co w ogóle ktoś miałby brać na siebie wiek ryby?",
     "a": "Kupiec przysięga, że pstrąg jest z porannego połowu. Proszę bardzo, może zaręczyć własną skórą. Za świeżego pstrąga zapłaci parę godzin. Nad niektórymi rybami kupcy długo się zastanawiają."
    },
    {
     "id": "memory",
     "q": "Co zostaje w szkle, kiedy odejdzie człowiek z kluczem?",
     "after": [
      "thread"
     ],
     "a": "Ostatnie ustawienie. Możecie wyjąć klucz, wrócić do domu, ożenić się i odchować dzieci. Strzałka ani drgnie, choćby plomby pękły dopiero za dwadzieścia lat."
    },
    {
     "id": "absent",
     "q": "Widzieliśmy w tafli Iwa. Dlaczego nie widać osoby, która ruszyła strzałkę?",
     "need": [
      "secret"
     ],
     "a": "Przywołaliście ostatnie odbicie. W chwili pęknięcia plomb lustro patrzyło na wagę. Człowieka z kluczem mogło widzieć dużo wcześniej."
    },
    {
     "id": "warning",
     "q": "Czy człowiek z kluczem wiedział, ile lat dostanie Iwo?",
     "need": [
      "alibi"
     ],
     "opens": [
      "runes"
     ],
     "a": "Klucz trzeba obrócić dwa razy. Co widać po pierwszym obrocie, kazałam wykuć w kamieniu. Na wypadek gdyby ktoś kiedyś tłumaczył się pomyłką. Głaz z runami stoi na prawo od wielkiej wagi przed Domem Miar. Poznacie go po bluszczu."
    }
   ]
  },
  {
   "id": "cashier",
   "name": "Kasjer Komory celnej",
   "meet": "cash",
   "greeting": "Za śledzie? Tak, kwota się zgadza. Liczyłem dwa razy.",
   "questions": [
    {
     "id": "copy",
     "q": "Dlaczego na waszym rachunku nie ma nazwiska odbiorcy?",
     "a": "U mnie zostaje kopia z kwotą i stemplem. Człowiek, który bierze pieniądze, podpisuje się w rejestrze na placu. Kasa jest w środku, rejestr na zewnątrz. Tak tu usprawniono obsługę."
    },
    {
     "id": "tags",
     "q": "Do czego tragarzom tabliczki?",
     "a": "Jak przyjmą towar, przybijają po jednej do każdej skrzyni. Inaczej już po godzinie nikt by nie wiedział, które śledzie są miejskie."
    },
    {
     "id": "wire",
     "q": "Czy tragarze dostają tabliczki luzem?",
     "after": [
      "tags"
     ],
     "a": "Nawlekam cały komplet na drut. Łatwiej wydać cztery naraz. Potem już muszą drut rozciąć, żeby rozdzielić tabliczki między skrzynie."
    },
    {
     "id": "manifest",
     "q": "Na tabliczkach jest numer 19. Gdzie sprawdzimy, co zgłoszono do przewozu?",
     "need": [
      "cord"
     ],
     "opens": [
      "ledger"
     ],
     "a": "W otwartej księdze na biurku po lewej stronie sali, trochę bliżej wejścia niż mój stół. Są tam dwie zakładki. Przy pierwszej jest spis szyprów, przy drugiej ładunki."
    }
   ]
  },
  {
   "id": "bor",
   "name": "Bor, przewoźnik",
   "meet": "pilot",
   "greeting": "Od razu mówię, że łódź była wynajęta. Za to koszula moja.",
   "questions": [
    {
     "id": "receipt",
     "q": "Po co ci kwit na worek prania?",
     "a": "Przy śluzie spisują wszystko, co płynie do portu. Choćbym wiózł jedną skarpetę, muszę mieć kwit. Drugą pewnie musiałbym zgłosić osobno."
    },
    {
     "id": "boat",
     "q": "Jak poznamy twoją łódź?",
     "a": "To ta z jednym wiosłem, zaraz za śluzą, na lewo od pomostu. Wynająłem ją tylko na wczoraj. Dziś miała iść pod młotek."
    },
    {
     "id": "pocket",
     "q": "Jak kwit trafił do Róży razem z praniem?",
     "after": [
      "receipt"
     ],
     "a": "Wsunąłem go do kieszeni. Przy pralni zdjąłem koszulę i dorzuciłem do worka. Róża zawołała za mną, że jeszcze kiedyś wypierze mi całą wypłatę."
    },
    {
     "id": "second",
     "q": "Śledzie i pranie mają ten sam numer. Można taki numer dostać dwa razy?",
     "need": [
      "wash"
     ],
     "a": "Nigdy mi się nie zdarzyło. Nawet jak wracam tego samego dnia, przy śluzie wystawiają nowy kwit. Marynarz o kuli miał wczoraj wachtę. On pamięta każdą łódź."
    }
   ]
  },
  {
   "id": "roza",
   "name": "Róża, praczka",
   "meet": "wash",
   "greeting": "Kwit już suchy. Bor mógłby się wreszcie po niego pofatygować.",
   "questions": [
    {
     "id": "shirt",
     "q": "Jesteś pewna, że kwit był w koszuli Bora?",
     "a": "Zdjął ją przy mnie i wrzucił na sam wierzch. Właśnie miałam ją zanurzyć, kiedy pod palcami coś zachrzęściło. Znam ten dźwięk. Na ogół jest już wtedy za późno."
    },
    {
     "id": "wax",
     "q": "Kiedy zauważyłaś ubytek na pieczęci?",
     "a": "Jak tylko wyjęłam papier z kieszeni. Obejrzałam go pod światło, bo myślałam, że ukruszyłam wosk. Ale ta lewa szalka wagi już się taka odcisnęła."
    },
    {
     "id": "quay",
     "q": "Wiesz, gdzie znajdziemy celnika z takim stemplem?",
     "after": [
      "wax"
     ],
     "a": "Tego z małą wagą? Widziałam go przed Komorą. Garncarz usiłował mu wytłumaczyć, jak się waży dzban, który jest większy od obu szalek."
    }
   ]
  },
  {
   "id": "sailor",
   "name": "Marynarz o kuli",
   "meet": "mooring",
   "greeting": "O śluzę pytacie? Stańcie z tej strony, bo przy wrotach własnych myśli nie słyszę.",
   "questions": [
    {
     "id": "return",
     "q": "Co takiego pamiętasz z przejścia Bora przez śluzę?",
     "a": "Że jeszcze dobrze nie minął wrót, a cieśle już mi zabrali korbę. Przez resztę dnia stałem tutaj i tłumaczyłem ludziom, co znaczy „zamknięte”."
    },
    {
     "id": "canvas",
     "q": "Widziałeś, co było pod płótnem na dziobie?",
     "a": "Z góry widziałem samo płótno. Mogę wam przysiąc, że było szare. Co do śledzi, wolałbym się z przysięgą wstrzymać. Ale da się sprawdzić, jak ciężki był ładunek."
    },
    {
     "id": "draft",
     "q": "Jak ustalić ciężar ładunku, skoro łódź jest już pusta?",
     "after": [
      "canvas"
     ],
     "opens": [
      "draught"
     ],
     "a": "Na burcie jest kreska. Gdy wioślarz wiezie dwieście funtów, woda dochodzi do kreski. Wczoraj w śluzie było pełno mułu. Powinien zostać ślad. Łódź z jednym wiosłem cumuje zaraz za śluzą, na lewo od pomostu."
    },
    {
     "id": "limit",
     "q": "Ślad jest poniżej kreski. Czy przy wyższym stanie rzeki wynik byłby inny?",
     "need": [
      "draught"
     ],
     "a": "Jak rzeka przybiera, łódź podnosi się razem z nią. Jeśli chcecie ją głębiej zanurzyć, musicie coś dołożyć na pokład. Sam tak sprawdzam, czy szyper uczciwie podał wagę towaru."
    }
   ]
  },
  {
   "id": "anna",
   "name": "Anna, archiwistka",
   "meet": "archive",
   "greeting": "Olej na papierze? Po wielkiej powodzi miałam w piwnicy trzy stopy wody i pół miejskiego archiwum. Z olejem też sobie poradzimy.",
   "questions": [
    {
     "id": "trace",
     "q": "Czy po rozlaniu oleju da się jeszcze odczytać podpis?",
     "a": "Skoro pod palcem czuć rowki, stalówka zostawiła w nich cały podpis. Mój atrament wypełni każde zagłębienie, nawet tam, gdzie po literach nie widać już śladu."
    },
    {
     "id": "map",
     "q": "Dlaczego przepis jest u kartografa?",
     "a": "Po powodzi ratowaliśmy plany miasta. Kartograf odnalazł dzięki mnie trzy ulice i własny dom. Od tamtej pory trzyma przepis pod mapą rzeki na stole przy klepsydrze. Prawy brzeg mapy ciągle mu się zwija."
    },
    {
     "id": "limits",
     "q": "Czy atrament rozpozna, kto trzymał pióro?",
     "after": [
      "trace"
     ],
     "a": "Odczyta tylko to, co ktoś napisał. Kiedyś wydobyłam nim z zalanego listu całkiem wyraźny podpis „Twój na zawsze”. Do dziś nie wiem, czyj."
    }
   ]
  },
  {
   "id": "lea",
   "name": "Lea, nabywczyni łodzi",
   "meet": "widow",
   "greeting": "Tak, kupiłam tę łódź dziś rano. Pamiętam każdą ofertę, zwłaszcza te, które podbijały cenę.",
   "questions": [
    {
     "id": "face",
     "q": "Jak dobrze widziałaś Wiktora podczas licytacji?",
     "a": "Stałam naprzeciwko niego, przy fontannie. Musiałam pilnować jego ręki. Gdyby młotek opadł po raz trzeci, zanim zdążyłabym podnieść swoją, łódź miałby dziś kto inny."
    },
    {
     "id": "time",
     "q": "Pamiętasz, o której padła pierwsza oferta?",
     "a": "Nie spojrzałam na zegar. Gdy się targuję, liczę pieniądze. Wiktor dał mi kwit i kazał przeczytać pouczenie na odwrocie, gdybym chciała podważyć wynik."
    },
    {
     "id": "arrival",
     "q": "Czy widziałaś, jak Iwo wychodził z Domu Miar?",
     "after": [
      "face"
     ],
     "a": "Przybiegłam dopiero po licytacji. Marta klęczała na bruku, trzymała go na kolanach i wołała o lekarza. Gdyby nie ona, przeszłabym obok własnego znajomego."
    }
   ]
  },
  {
   "id": "wiktor",
   "name": "Wiktor, starszy celnik",
   "meet": "stamp",
   "greeting": "Mam nadzieję, że wiecie, o który dokument wam chodzi. Przez moje ręce przechodzi ich kilkadziesiąt dziennie.",
   "questions": [
    {
     "id": "damage",
     "q": "Od kiedy na twoim stemplu brakuje kawałka szalki?",
     "a": "Jeszcze przed wczorajszą odprawą prosiłem o nowy. Do podania kazali mi dołączyć czytelny odcisk starego. Podanie wróciło."
    },
    {
     "id": "twice",
     "q": "Dlaczego przybiłeś stempel na dwóch kwitach z tym samym numerem?",
     "a": "Jeden kwit dotyczy prania, drugi ryb. Oba dostałem do podpisu. Cały dzień spędziłem w Komorze. Z mojego biurka nie widać, co przewożą łodzie."
    },
    {
     "id": "pay",
     "q": "Poświadczyłeś dostawę i sam odebrałeś pieniądze. W czyim imieniu?",
     "need": [
      "signature"
     ],
     "a": "Pełnomocnik podpisuje się własnym nazwiskiem. Tak właśnie zrobiłem. Jeżeli zamierzacie pytać, kto dał mi pełnomocnictwo, życzę sobie obecności pisarza sądowego."
    },
    {
     "id": "earlier",
     "q": "Licytacja zaczęła się o 08:14. Gdzie byłeś z kluczem przed ósmą?",
     "need": [
      "fountain",
      "key"
     ],
     "a": "Klucz oddałem o siódmej pięćdziesiąt pięć. Proszę zapisać dokładną godzinę zwrotu. I to, że w chwili śmierci inspektora widziało mnie pół rynku."
    }
   ]
  }
 ],
 "03": [
  {
   "id": "erazm",
   "name": "Mistrz Erazm",
   "meet": "master",
   "greeting": "Dobrze, że jesteście. W południe mam pogrzeb. Wolałbym wyjaśnić sprawę, zanim zejdą się goście.",
   "questions": [
    {
     "id": "silver",
     "q": "Kiedy na palcach pojawiło się srebro?",
     "a": "Przy trzecim uderzeniu dzwonu poczułem ukłucie. Strzepnąłem okruszki wprost pod miotłę dziewczyny obok. Jeszcze błyszczą między witkami. Może uda wam się poznać, od czego odpadły?",
     "opens": [
      "dust"
     ]
    },
    {
     "id": "chimes",
     "q": "Jesteście pewni, że to był Dzwon Mgły?",
     "a": "Ten niski ton rozpoznałbym wszędzie. Aż mi szyby zadrżały. Przy pierwszym uderzeniu trzymałem w dłoni płomień. Po trzecim została mi garść srebra."
    },
    {
     "id": "sound",
     "q": "Widzieliście z okna portową dzwonnicę?",
     "a": "Widzę dachy, kawałek rzeki i komin sąsiada. Samej wieży stąd nie widać. Jeśli pytacie, czy widziałem dzwonnika, to nie.",
     "after": [
      "chimes"
     ]
    },
    {
     "id": "gift",
     "q": "Dlaczego zapisaliście ogień właśnie Lecznicy?",
     "a": "Kiedyś w środku zimy zabrakło im drewna. Przez trzy noce grzałem piec zaklęciem. Pomyślałem, że dobrze by było, gdyby grzał i po mojej śmierci. Zakładałem tylko, że najpierw umrę.",
     "need": [
      "reader"
     ]
    },
    {
     "id": "revoke",
     "q": "Teo jest bezpieczny. Jak możecie cofnąć dar?",
     "a": "Udało się? Dzięki wam. Pamiętam, że zanim podpisałem testament, musiałem przeczytać ustęp o cofnięciu daru. W Księdze darowizn. Leży otwarta przy świecy, obok Krypty w Ogrodach. Tam znajdziecie formułę.",
     "need": [
      "saved"
     ],
     "opens": [
      "runes"
     ]
    }
   ]
  },
  {
   "id": "ina",
   "name": "Ina, uczennica Erazma",
   "meet": "staff",
   "greeting": "Mistrz prosił, żebym sprawdziła pieczęć. Kiedy zadzwoniło po raz trzeci, zobaczyłam błysk srebra i pobiegłam do kryształu.",
   "questions": [
    {
     "id": "staff",
     "q": "Czy dotykałaś pieczęci laską?",
     "a": "Tak. Podważyłam kawałek, żeby zajrzeć pod spód. Nie musicie wierzyć mi na słowo. W klepsydrze z gwiazdą odbijało się wszystko, aż po moje palce na lasce."
    },
    {
     "id": "watch",
     "q": "Czego obawiał się mistrz?",
     "a": "Wczoraj poprosił mnie, żebym co rano sprawdzała, czy pieczęć jest cała. Gdyby pękła za jego życia, straciłby moc."
    },
    {
     "id": "underside",
     "q": "Czego szukałaś pod pieczęcią?",
     "a": "Znaku urzędu, który przyjął zgłoszenie o śmierci. Chciałam tam pójść z mistrzem. Trudno się upierać, że człowiek nie żyje, kiedy stoi przed wami i ma sporo do powiedzenia.",
     "after": [
      "staff"
     ]
    },
    {
     "id": "request",
     "q": "Dlaczego nie mogłaś sama zmienić testamentu?",
     "a": "Tylko mistrz ma do tego prawo. Zaniosłam prawniczce odpis i list z propozycją zmiany. Liczyłam, że Erazm podpisze poprawkę jeszcze w tym tygodniu.",
     "need": [
      "reader"
     ]
    }
   ]
  },
  {
   "id": "neri",
   "name": "Profesor Neri",
   "meet": "scholar",
   "greeting": "To ja prowadziłem wczoraj rejestr odpisów. Oba nazwiska pamiętam doskonale.",
   "questions": [
    {
     "id": "face",
     "q": "Widział pan twarz osoby, która przyniosła nekrolog?",
     "a": "Tylko rękę w skórzanej rękawicy. Akurat na wysokości moich oczu. Pamiętam trzy mosiężne nity przy kciuku. Zanim obszedłem stojak, człowiek zniknął."
    },
    {
     "id": "register",
     "q": "Co Ina wpisała do rejestru?",
     "a": "Widziałem, że w rubryce na cel wydania odpisu napisała, do kogo się wybiera. Mój pomocnik zabrał księgę i poszedł w stronę fontanny tu na Wzgórzu."
    },
    {
     "id": "access",
     "q": "Ile można się dowiedzieć z wyciągu dla wykonawcy?",
     "a": "Zależy od zlecenia. Jeśli ktoś ma dbać o przedmiot wskazany w testamencie, dostaje cały ustęp o tym przedmiocie. Czasem wystarczy jedno zdanie, by poznać warunki daru.",
     "after": [
      "register"
     ],
     "need": [
      "volumes"
     ]
    }
   ]
  },
  {
   "id": "prawniczka",
   "name": "Prawniczka w Bibliotece",
   "meet": "reader",
   "greeting": "Ina poprosiła mnie, żebym sprawdziła, co właściwie chroni ogień jej mistrza. Słusznie się niepokoiła.",
   "questions": [
    {
     "id": "amendment",
     "q": "Czy poprawka Iny już obowiązuje?",
     "a": "Wciąż czekam na podpis Erazma. Na pulpicie pod wysokim oknem zostawiłam otwartą księgę. Znajdziecie tam przepis, który obowiązywał dziś rano."
    },
    {
     "id": "signature",
     "q": "Co zmieniłaby poprawka Iny?",
     "a": "Dziś podpis lekarza sprawdza dzwonnik. Ina chciała, żeby sprawdzała go również sama pieczęć. Wtedy nawet przez pomyłkę nikt nie zdołałby pożegnać żywego człowieka trzema uderzeniami dzwonu i pozbawić go mocy."
    },
    {
     "id": "notice",
     "q": "Co w takim razie daje sam nekrolog?",
     "a": "Budzi pieczęć na właściwym testamencie. Dopiero wtedy zaczyna ona nasłuchiwać dzwonu. Gdyby sam nekrolog wystarczał do przejęcia spadku, drukarze byliby najbogatszym cechem w mieście.",
     "need": [
      "rules"
     ],
     "after": [
      "signature"
     ]
    },
    {
     "id": "lyre",
     "q": "Czy można usłyszeć dokładne słowa testamentu Erazma?",
     "a": "Tak. Pamiętacie wielką tubę w Domu Echa? Wysoko za nią wisi lira w wieńcu z liści. Byłam przy tym, jak Erazm powierzył swoją wolę najniższej strunie. Powtórzy ją słowo w słowo. Posłuchajcie zwłaszcza, gdzie ma trafić dar.",
     "need": [
      "voice"
     ],
     "opens": [
      "diary"
     ]
    }
   ]
  },
  {
   "id": "dyzurna",
   "name": "Dyżurna w Lecznicy",
   "meet": "nurse",
   "greeting": "Od rana krążyłam po sali z miską wody. Najpierw musiałam omijać drabinę, a potem nagle wszyscy rzucili się do drzwi.",
   "questions": [
    {
     "id": "glove",
     "q": "Kiedy ten człowiek zdjął rękawicę?",
     "a": "Zaraz przed wymianą knota nad łóżkiem. Gołymi palcami łatwiej mu było przewlec sznurek. Rękawica zsunęła się za poduszkę, tuż przy wazonie."
    },
    {
     "id": "door",
     "q": "Kogo zobaczyłaś po otwarciu drzwi?",
     "a": "Teo i kobietę z kwiatami. Pochylała się nad nim. Kto przedtem stał przy lampionie, z głębi sali nie widziałam."
    },
    {
     "id": "view",
     "q": "Kto z sali mógł zobaczyć, co się stało?",
     "a": "Siostra Teo, ta przy środkowym łóżku. Ma okno wprost na stołek brata. Całe dnie rysuje, co się dzieje na ulicy.",
     "after": [
      "door"
     ]
    },
    {
     "id": "screen",
     "q": "Skąd tyle jasnego pyłu na mankiecie rękawicy?",
     "a": "To kreda! Rano posypałam nią haft na parawanie, żeby wywabić tłustą plamę. Ten człowiek otarł się o płótno rękawem, a potem oparł o nie drabinę. Parawan stoi na prawo od wózka z lekami.",
     "need": [
      "bed"
     ],
     "opens": [
      "candle"
     ]
    }
   ]
  },
  {
   "id": "siostra",
   "name": "Siostra Teo",
   "meet": "sister",
   "greeting": "Mogę wam pokazać rysunek. Tylko trzymajcie za ten róg, drugi mi się naderwał.",
   "questions": [
    {
     "id": "mask",
     "q": "Po czym poznałaś doktora Kosa?",
     "a": "Po dziobie. Jak się nade mną pochyla, zawsze stuka nim w ramę łóżka. Dziś też stuknął, kiedy zerwał się na krzyk Teo."
    },
    {
     "id": "time",
     "q": "Kiedy zaczęłaś rysować?",
     "a": "Kiedy doktor trzymał Teo za rękę. Wcześniej próbowałam otworzyć okno. Chciałam zawołać brata, ale chyba mnie nie słyszał."
    },
    {
     "id": "hand",
     "q": "Dlaczego na rysunku doktor trzyma palce na nadgarstku Teo?",
     "a": "Bo liczył. Przyłożył dwa palce, poruszał ustami, a potem zaczął liczyć od początku. Też tak robię, jak mi się pomylą rachunki.",
     "after": [
      "time"
     ]
    }
   ]
  },
  {
   "id": "pomocnik",
   "name": "Pomocnik z pralni",
   "meet": "linen",
   "greeting": "Jak mi jeszcze kto powie, że ten len się do niczego nie nadaje, to go odeślę do latarnika.",
   "questions": [
    {
     "id": "tie",
     "q": "Którą nogę drabiny owinąłeś?",
     "a": "Tę bez okucia. Podłożyłem pod nią len złożony na czworo. Resztą obwiązałem drewno. Dopiero wtedy drabina stanęła równo."
    },
    {
     "id": "who",
     "q": "Skąd pewność, że to była drabina Klemensa?",
     "a": "Bo mi ją trzymał, kiedy wiązałem węzeł. Przez cały czas tłumaczył mi, że sam zawiązałby lepszy węzeł. Mógłbym go poznać po samym zrzędzeniu."
    },
    {
     "id": "glove",
     "q": "Którą częścią rękawicy zaczepił o len?",
     "a": "Nitem przy kciuku. Wyciągałem mu spod niego nitkę. Pamiętam, że nitów było kilka, wszystkie z mosiądzu.",
     "after": [
      "who"
     ]
    }
   ]
  },
  {
   "id": "bukiet",
   "name": "Kobieta z bukietem",
   "meet": "witness",
   "greeting": "Przyniosłam kwiaty siostrze Teo. Gdybym szła drugą stroną ulicy, w ogóle bym go nie zauważyła.",
   "questions": [
    {
     "id": "jar",
     "q": "Gdzie upadła lampka?",
     "a": "Na bruk koło stołka. Ze szkła wyskoczył płomyk, taki mały, że wzięłam go za świetlika. Teo też chyba tak pomyślał. Wyciągnął rączkę, zanim zdążyłam go ostrzec."
    },
    {
     "id": "ladder",
     "q": "Czy lekarz i człowiek z drabiną mogli być tą samą osobą?",
     "a": "Widziałam ich obu naraz. Lekarz biegł od drzwi w naszą stronę, a tamten brał właśnie zakręt. Musiał unieść drabinę, żeby nie wybić nią szyby."
    },
    {
     "id": "pieces",
     "q": "Czy ktoś pozbierał szkło?",
     "a": "Odgarnęłam drobne kawałki czubkiem buta. Podstawa lampki wciąż leży na bruku, na prawo od słupa z lampionem. Boję się jej dotknąć. Coś się w tym szkle świeci.",
     "after": [
      "jar"
     ],
     "need": [
      "recipe"
     ]
    }
   ]
  },
  {
   "id": "klemens",
   "name": "Latarnik Klemens",
   "meet": "ladder",
   "greeting": "Owszem, moje zlecenie. Pieczęć Kolegium na dole. Lampy miałem sprawdzić, to je sprawdziłem.",
   "questions": [
    {
     "id": "first",
     "q": "Po co wieszaliście drugą lampkę nad grubym knotem?",
     "a": "Przeczytałem, że ogień ma trafić na pierwszy knot od góry. Pomyślałem sobie, że jeśli ten pierwszy będzie mój, to i ogień będzie mój. Głupio to brzmi, kiedy się mówi na głos."
    },
    {
     "id": "buyer",
     "q": "Co obiecaliście kupcowi z huty?",
     "a": "Że o dwunastej dostanie płomień, który utrzyma żar w piecach bez jednej szczapy drewna. Miał zapłacić przy odbiorze. A ja tu stoję z pustą lampą i poparzonymi palcami."
    },
    {
     "id": "clockwork",
     "q": "Jak zdążyliście z Domu Echa pod Lecznicę?",
     "a": "Nastawiłem zegar na siódmą. Po pierwszym odtworzeniu igła miała jeszcze dwa razy wrócić na początek płyty. Zdążyłem dojść do Lecznicy, wymienić knot na sali i zawiesić moją lampkę na zewnątrz. Potem już tylko czekałem.",
     "after": [
      "first"
     ]
    },
    {
     "id": "burn",
     "q": "Dlaczego sięgnęliście po szkło gołą ręką?",
     "a": "Zostawiłem rękawicę przy łóżku. Mogłem po nią wrócić, ale z dołu już ktoś patrzył. Bałem się, że stracę te tysiąc koron. Chwyciłem lampkę i zaraz ją puściłem.",
     "after": [
      "buyer"
     ]
    }
   ]
  },
  {
   "id": "kos",
   "name": "Doktor Kos",
   "meet": "doctor",
   "greeting": "Badałem puls Teo trzy razy. Trzy razy słyszałem, jak jedno serce próbuje dogonić drugie.",
   "questions": [
    {
     "id": "pulse",
     "q": "Które tętno należy do Teo?",
     "a": "To szybsze, dziewięćdziesiąt uderzeń na minutę. Badałem go już wcześniej. Wolniejszy rytm pojawił się dopiero po wypadku. Udało mi się zabrać próbkę."
    },
    {
     "id": "vial",
     "q": "Jak rozpoznać ten drugi rytm?",
     "a": "Kropla potu Teo w fiolce nadal pulsuje. W tym samym tempie co to drugie serce. Żeby je rozpoznać, trzeba porównać próbkę z zapisem Kolegium. Na zleceniu naprawy lampionu powinna być pieczęć miejsca, w którym przechowują zapis."
    },
    {
     "id": "heat",
     "q": "Czy szron na palcach Teo pojawił się od razu?",
     "a": "Nie. Najpierw skarżył się, że piecze. Potem na chwilę zamilkł ten drugi puls. Wtedy pobielały mu opuszki. Gdy rytm wrócił, szron przestał narastać.",
     "after": [
      "pulse"
     ],
     "need": [
      "gate"
     ]
    },
    {
     "id": "dose",
     "q": "Dlaczego zapisaliście tylko jedną kroplę nalewki?",
     "a": "Jedna kropla wystarczy, żeby iskra odnalazła szkło, z którego wypadła. Bez wcierania, prosto na otwartą dłoń. Pamiętajcie tylko, żeby odłamek był blisko.",
     "need": [
      "recipe"
     ]
    },
    {
     "id": "memory",
     "q": "W odłamku odbija się twarz Teo. Czy to przeszkadza?",
     "a": "Wspomnienie chłopca nic nam tu nie pomoże. Potrzebny jest czysty obraz ognia. Dopóki widać w szkle twarz, odłożyłbym butlę i obejrzał odłamek przez pryzmat na stole badawczym.",
     "need": [
      "empty"
     ],
     "after": [
      "dose"
     ]
    }
   ]
  }
 ]
};

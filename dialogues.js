globalThis.Dialogues={
 "01": [
  {
   "id": "hilary",
   "name": "Kupiec Hilary",
   "meet": "merchant",
   "greeting": "Spójrzcie na ten kwit. O 11.47 podobno odebrałem przesyłkę. Chętnie bym się dowiedział, gdzie ją potem podziałem.",
   "questions": [
    {
     "id": "witness",
     "q": "Kto był z panem o 11.47?",
     "a": "Mój przeciwnik. Siedzi naprzeciwko mnie, twarzą do drogi od bramy. Ja musiałbym się obejrzeć, żeby zobaczyć kuriera. On miałby go przed nosem.",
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
     "a": "O tym też mam w liście. Ogrodnik tak sprawdza, czy do środka nie dostała się woda. Gdzie spadnie choćby kropla, pył ciemnieje. Pod nasionem powinien zostać jasny ślad.",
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
     "a": "Ten liść z wyszczerbionym brzegiem? To godło Poczty. Codziennie mijam tam skrzynkę na listy, tuż przy wieży. Za każdym razem mam ochotę sprawdzić, czy na liściu nie siedzi gąsienica."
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
     "a": "Widzicie ten wózek z paczkami przy otwartym worku? Każdy, kto bierze z niego przesyłkę, podpisuje się w rejestrze. Wózek pamięta wszystkie wpisy z dzisiejszego poranka."
    },
    {
     "id": "two",
     "q": "Dlaczego podpis Leona wygląda inaczej niż ten na kwicie?",
     "a": "W rejestrze wymagam podpisu własną ręką. W księdze doręczeń czar odbija to, co dotknęło brzegu szkatułki. Widzę różnicę. Regulamin najwyraźniej jej nie widzi.",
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
     "a": "Papier był rozdarty. Bałem się, że zanim dojdę do szachownicy, wysypię po drodze całą kredę. A do warsztatu za Drukarnią miałem parę kroków.",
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
     "q": "Skąd te białe kręgi na plecach Leona?",
     "a": "Ode mnie. Nacieram dłonie kredą, żeby mi się piłki nie ślizgały. Kiedy na siebie wpadliśmy, próbowałem go złapać. Jak widać, z kurierami kreda radzi sobie gorzej."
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
     "a": "Bęben! Ten obok lutni i nut. Obejrzałem się, bo myślałem, że już grają. A tam nikogo. Obie pałeczki leżały obok.",
     "opens": [
      "drum"
     ]
    },
    {
     "id": "paper",
     "q": "Co się stało z rozdartym papierem?",
     "a": "Kurier zawinął w niego kredę, ale kawałek został pod obręczą. Chciałem mu go oddać, tylko że wiatr pognał go w stronę studni."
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
   "greeting": "Chciałem oddać zgubę, a teraz sam jej szukam. I to między bułkami.",
   "questions": [
    {
     "id": "water",
     "q": "Po co zatrzymał się pan przy fontannie?",
     "a": "Wosk z pieczęci oblepił mi palce. Chciałem je umyć, zanim zaniosę szkatułkę do strażnicy. Postawiłem ją na brzegu dolnej misy, tuż przy koszu."
    },
    {
     "id": "bread",
     "q": "Czego szuka pan w koszu?",
     "a": "Coś mi stuknęło o wiklinę. Kiedy się obejrzałem, na bułkach błyszczał złoty pył. Przekładam je po jednej i wciąż nie wiem, co tak stuknęło."
    },
    {
     "id": "lid",
     "q": "Kiedy zauważył pan, że zamek jest uszkodzony?",
     "a": "Już za skrzypkiem, gdy podnosiłem szkatułkę. Wieczko latało luźno. Aż do fontanny trzymałem je kciukiem. Puściłem dopiero na kamieniu.",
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
     "a": "Schyliłem się po szkatułkę, bo już nabierała wody. Gdy się wyprostowałem, ptak siedział na latarni nad rzeką. Z tej odległości widziałem tylko, że coś trzyma w dziobie.",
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
     "a": "Zapisałam go na odwrocie rachunku za szkło. Leży na brzegu stołu, po prawej stronie rozsypanego ziela. W rogu dopisałam A01.",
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
     "a": "Właśnie że wszystko się zgadzało. Cztery skrzynie wywieziono, cztery przyjęto. Dopiero gdy zobaczyłam te ogonki, dotarło do mnie, że liczę wciąż te same skrzynie."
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
     "q": "Plomby pękły na wadze. Gdzie zapisano, kto miał przejąć ich czas?",
     "need": [
      "scale"
     ],
     "opens": [
      "debt"
     ],
     "a": "W księdze zapasów. Leży na biurku za wagą w Domu Miar. Ta większa, z zakładką. Sama zaznaczyłam Iwowi stronę. Miał tam sprawdzić, co zatwierdza swoją pieczęcią."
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
     "q": "Czy przy zmianie ustawienia można było nie wiedzieć, ile lat dostanie Iwo?",
     "need": [
      "alibi"
     ],
     "opens": [
      "runes"
     ],
     "a": "Dwa razy trzeba obrócić klucz. Co widać między jednym obrotem a drugim, kazałam wykuć w kamieniu dla każdego, kto zechce się tłumaczyć pomyłką. Głaz stoi na prawo od wielkiej wagi przed Domem Miar. Odsuńcie bluszcz, napis wciąż tam jest."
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
     "a": "W otwartej księdze naprzeciwko mnie, po lewej stronie sali. Są tam dwie zakładki. Przy pierwszej macie spis szyprów, przy drugiej ładunki. Szukajcie dziewiętnastki przy drugiej."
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
     "a": "Ta z jednym wiosłem, między pomostami na zachód od szerokiego mostu. Wynająłem ją tylko na wczoraj. Dziś miała iść pod młotek."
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
     "a": "Z góry widziałem tyle co wy. Płótno. Mogę wam przysiąc, że było szare. Co do śledzi, wolałbym się z przysięgą wstrzymać."
    },
    {
     "id": "draft",
     "q": "Da się ustalić, ile ważył ładunek, choć łódź jest już pusta?",
     "after": [
      "canvas"
     ],
     "opens": [
      "draught"
     ],
     "a": "Pewnie. Na burcie jest kreska. Kiedy w łodzi siedzi wioślarz i wiezie dwieście funtów, woda dochodzi do kreski. Wczoraj w śluzie było pełno mułu. Poszukajcie na burcie śladu po wodzie."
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
     "q": "Dlaczego twój przepis jest u kartografa?",
     "a": "Po powodzi ratowaliśmy plany miasta. Kartograf odnalazł dzięki mnie trzy ulice i własny dom. Od tamtej pory trzyma receptę pod mapą rzeki, na stole przy klepsydrze."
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
     "a": "Jeden kwit dotyczy prania, drugi ryb. Widzę, że potraficie czytać. Jeśli chcecie ustalić, co naprawdę było w łodzi, pytajcie przy śluzie. Ja siedziałem w Komorze."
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
     "q": "Licytacja zaczęła się o 8.14. A gdzie byłeś z kluczem przed ósmą?",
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
   "greeting": "Dobrze, że jesteście. W południe mam pogrzeb. Wolałbym do tego czasu wyjaśnić sprawę.",
   "questions": [
    {
     "id": "silver",
     "q": "Skąd na dłoniach to srebro?",
     "a": "Sam chciałbym wiedzieć. Kiedy umilkł dzwon, coś mnie ukłuło w palce. Strzepnąłem te okruszki wprost pod miotłę tej dziewczyny. Jeszcze błyszczą między witkami. Da się chyba ustalić, od czego odpadły?",
     "opens": [
      "dust"
     ]
    },
    {
     "id": "chimes",
     "q": "Co dokładnie usłyszeliście o siódmej?",
     "a": "Trzy uderzenia Dzwonu Mgły. Głęboki, niski ton, aż mi w szybach zadudniło. Przy pierwszym płomień w mojej dłoni jeszcze się palił. Przy trzecim zgasł."
    },
    {
     "id": "sound",
     "q": "Z Gabinetu widać portową dzwonnicę?",
     "a": "Z mojego okna? Widzę dachy, kawałek rzeki i komin, o który od lat procesuję się z sąsiadem. Dzwon poznałem po głosie.",
     "after": [
      "chimes"
     ]
    },
    {
     "id": "gift",
     "q": "Dlaczego zapisaliście ogień właśnie Lecznicy?",
     "a": "Raz zimą zabrakło im drewna. Przez trzy noce siedziałem na sali i grzałem piec zaklęciem. Pomyślałem wtedy, że dobrze by było, gdyby piec grzał i po mojej śmierci. Zastrzegłem sobie tylko, że najpierw umrę.",
     "need": [
      "reader"
     ]
    },
    {
     "id": "revoke",
     "q": "Teo jest bezpieczny. Jak cofnąć dar?",
     "a": "Chłopiec już bezpieczny? Dzięki wam. Kiedy spisywałem testament, kazano mi przeczytać ustęp o cofnięciu daru. W Księdze darowizn, przy Krypcie. Leży obok świecy. Tam będzie dokładna formuła.",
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
   "greeting": "Mistrz kazał mi pilnować kryształu. Kiedy usłyszałam dzwon, pobiegłam tam, ile sił w nogach.",
   "questions": [
    {
     "id": "staff",
     "q": "Czy dotykałaś pieczęci laską?",
     "a": "Tak. Chciałam zajrzeć pod spód. Możecie sprawdzić, kiedy to było. W szkle tej klepsydry z gwiazdą widziałam nawet własne palce na rękojeści."
    },
    {
     "id": "watch",
     "q": "Co miało się stać z kryształem?",
     "a": "Miałam sprawdzić, czy srebrna pieczęć jest cała. Tego ranka ledwo zdążyłam usłyszeć trzecie uderzenie, a już zobaczyłam srebrny błysk."
    },
    {
     "id": "underside",
     "q": "Czego szukałaś pod pieczęcią?",
     "a": "Znaku urzędu, który przyjął wiadomość o zgonie. Tam go wybijają. Gdybym wiedziała, kto przyjął zgłoszenie, mogłabym sprowadzić mistrza i pokazać im go żywego.",
     "after": [
      "staff"
     ]
    },
    {
     "id": "request",
     "q": "Dlaczego nie dopisałaś poprawki sama?",
     "a": "Nie mam takiego prawa. Poprosiłam o odpis, przepisałam podejrzany ustęp i zaniosłam go prawniczce. Liczyłam, że uda się zebrać podpisy jeszcze w tym tygodniu.",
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
   "greeting": "Mam dobrą pamięć do nazwisk. A zwłaszcza do nazwisk ludzi, z którymi rozmawiałem w przeddzień ich rzekomej śmierci.",
   "questions": [
    {
     "id": "face",
     "q": "Widział pan, kto przyniósł nekrolog?",
     "a": "Zobaczyłem rękę, gdy kartka wsunęła się pod dzwonek. Zanim obszedłem stojak, człowiek zniknął. Miał na rękawicy trzy nity. Proszę mnie nie pytać, jaki miał nos."
    },
    {
     "id": "register",
     "q": "Co wolno wpisać do rejestru odpisów?",
     "a": "Nazwisko, datę, cel wydania odpisu. Ina poprosiła o więcej miejsca przy tej ostatniej rubryce. Widziałem, że zapisała nazwisko osoby, do której się wybierała."
    },
    {
     "id": "access",
     "q": "Czy tylko osoby z rejestru mogły poznać treść testamentu?",
     "a": "Zaświadczę, komu wydałem pełny odpis. Tylko tyle. Kolegium rozsyła też wyciągi do ludzi, którzy mają wykonać poszczególne zlecenia. Tych ja nie wpisuję.",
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
   "greeting": "Pytacie o list Iny? Zaznaczyłam w nim jedno słowo. „Dopiero”. Od tego słowa bardzo wiele zależy.",
   "questions": [
    {
     "id": "amendment",
     "q": "Czy poprawka Iny już obowiązuje?",
     "a": "Nie. Dopóki Erazm jej nie podpisze, to tylko propozycja. W mojej księdze na pulpicie znajdziecie przepis, który obowiązywał dziś rano."
    },
    {
     "id": "signature",
     "q": "Kto miałby potwierdzić śmierć mistrza?",
     "a": "Lekarz. Ina chciała, żeby pieczęć czekała na jego podpis. Właśnie o to „dopiero” jej chodziło. Pokazała mi nawet, gdzie wstawiłaby to słowo."
    },
    {
     "id": "notice",
     "q": "Co w takim razie daje sam nekrolog?",
     "a": "Wskazuje, czyj testament ma czekać na sygnał z portu. Gdyby nekrolog wystarczał do przejęcia spadku, drukarze byliby najbogatszym cechem w mieście.",
     "need": [
      "rules"
     ],
     "after": [
      "signature"
     ]
    },
    {
     "id": "lyre",
     "q": "Dzwon odtworzono z płyty. Gdzie usłyszymy dokładne słowa Erazma?",
     "a": "W Domu Echa, na lirze nad stołem. Byłam przy tym, kiedy Erazm powierzył swoją ostatnią wolę najniższej strunie. Gdy pieczęć pęka, struna powtarza słowa darczyńcy. Zanotujcie je co do słowa, zwłaszcza te o miejscu przekazania daru.",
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
   "greeting": "Właśnie niosłam wodę do zmiany opatrunków. Przez całą salę musiałam omijać człowieka z drabiną.",
   "questions": [
    {
     "id": "glove",
     "q": "W jakiej chwili zdjął rękawicę?",
     "a": "Kiedy zabrał się do wymiany knota nad łóżkiem. Gołymi palcami łatwiej mu było przewlec sznurek. Rękawica zsunęła się za poduszkę, tuż przy wazonie."
    },
    {
     "id": "door",
     "q": "Co było widać od drzwi?",
     "a": "Kobietę z bukietem i Teo. Ona już przy nim klęczała, gdy otworzyłam drzwi. Kto przedtem stał przy lampionie, tego z sali nie widziałam."
    },
    {
     "id": "view",
     "q": "Czy ktoś z sali mógł zobaczyć, kto pomógł Teo?",
     "a": "Jego siostra. Z łóżka widzi stołek pod lampionem. Całe dnie rysuje, co się dzieje za oknem. Proszę jej tylko nie zmęczyć.",
     "after": [
      "door"
     ]
    },
    {
     "id": "screen",
     "q": "Na mankiecie rękawicy jest jasny pył. Skąd mógł się wziąć?",
     "a": "Z parawanu, założyłabym się o tygodniowy dyżur. Rano posypałam haft kredą, żeby wywabić tłustą plamę. Ten człowiek przesunął po nim rękawem, a potem oparł tam drabinę. Spójrzcie na płótno po prawej stronie wózka.",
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
     "a": "Po dziobie. Jak się nade mną pochyla, to zawsze stuka nim w ramę łóżka. Dziś też stuknął, jak się zerwał na krzyk Teo."
    },
    {
     "id": "time",
     "q": "Kiedy zaczęłaś rysować?",
     "a": "Dopiero jak doktor trzymał Teo za rękę. Wcześniej próbowałam otworzyć okno. Chciałam zawołać brata, ale chyba mnie nie słyszał."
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
     "q": "Zauważyłeś wtedy coś szczególnego na jego rękawicach?",
     "a": "Na jednej miał mosiężne nity. Zahaczył nimi o len, musiałem mu wyciągać nitkę spod kciuka. Nie liczyłem, ile ich było.",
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
     "q": "Jak daleko od chłopca upadła lampka?",
     "a": "Tuż przy stołku. Ze szkła wyskoczył płomyk, taki mały, że wzięłam go za świetlika. Teo też chyba tak pomyślał. Wyciągnął rączkę, zanim zdążyłam go ostrzec."
    },
    {
     "id": "ladder",
     "q": "Czy lekarz i człowiek z drabiną mogli być tą samą osobą?",
     "a": "Widziałam ich obu naraz. Lekarz biegł od drzwi w naszą stronę, a tamten brał właśnie zakręt. Musiał unieść drabinę, żeby nie wybić nią szyby."
    },
    {
     "id": "pieces",
     "q": "Czy ktoś pozbierał szkło?",
     "a": "Odgarnęłam drobne kawałki czubkiem buta. Większy kawałek ze spodu lampki leży jeszcze między stołkiem a lampionem. Boję się go ruszyć, tak dziwnie się w nim świeci.",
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
     "a": "Nastawiłem zegar, żeby o siódmej igła trzy razy wróciła na początek płyty. Zostało mi dość czasu, by dojść do Lecznicy i wymienić knot na sali. A potem już tylko czekałem na drabinie.",
     "after": [
      "first"
     ]
    },
    {
     "id": "burn",
     "q": "Dlaczego sięgnęliście po szkło gołą ręką?",
     "a": "Zostawiłem rękawicę przy łóżku. Mogłem po nią wrócić. Tyle że z dołu już ktoś patrzył, a ja myślałem już tylko o obiecanej zapłacie. Chwyciłem lampkę i zaraz ją puściłem.",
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
     "q": "Po co zabraliście kroplę potu?",
     "a": "Bo pulsowała nawet wtedy, gdy już spłynęła z palca. Brama Snów w Ogrodach rozpoznaje rytm serca każdego maga, który spisał testament. Tam można tę kroplę z czymś porównać."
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
     "a": "Wystarczy, żeby iskra odnalazła szkło, z którego wypadła. Nie trzeba wcierać. Wystarczy upuścić kroplę na otwartą dłoń.",
     "need": [
      "recipe"
     ]
    },
    {
     "id": "memory",
     "q": "W odłamku odbija się twarz Teo. Czy to przeszkadza?",
     "a": "Owszem. Chcemy, żeby szkło przywołało sam płomień. Póki widać w nim chłopca, odłożyłbym butlę i obejrzał odłamek przez pryzmat na stole badawczym.",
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

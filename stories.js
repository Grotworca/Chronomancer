globalThis.Stories={
  "01": {
    "title": "Głos nad rynkiem",
    "desc": "Pierwsza sprawa Gildii. O czwartej po południu miejska brama zaczęła się otwierać. Nikt nie dotknął zasuwy. Wartownicy zgodnie twierdzą, że padł rozkaz. Każdy słyszał go z innej strony.",
    "questions": [
      "Kto przyniósł na rynek przesyłkę Gildii?",
      "Czyj głos rozpoznała warta?",
      "Skąd dobiegł zmieniony rozkaz?",
      "Co wprawiło zasuwę w ruch?"
    ],
    "answers": [
      "06",
      "02",
      "04",
      "47"
    ],
    "ending": "W księdze warty zostają dwa zeznania. Odo twierdzi, że zabronił otwierać bramę. Wartownicy słyszeli, jak kazał ją otworzyć. Pod każdym zeznaniem kapitan pisze to samo słowo. „Prawda”.",
    "steps": [
      {
        "a": "eye",
        "t": "02",
        "id": "body",
        "need": [],
        "group": "Meldunek z rynku",
        "q": "Co się przydarzyło Odowi?",
        "text": "Odo zaciska palce na drzewcu halabardy. Przy jego bucie leży pół szklanego słońca. Kiedy się nad nim pochylasz, w gardle czujesz ostre ukłucie. Ktoś po lewej stronie placu chyba też zauważył szkło.",
        "chapter": 0,
        "note": "Kapitan pamięta, że z miejsca, w którym stał Odo, wystarczyło zadrzeć głowę, żeby odczytać godzinę."
      },
      {
        "id": "witness",
        "a": "eye",
        "t": "03",
        "q": "Kto jeszcze zauważył, co spadło na bruk?",
        "text": "Jan wyciągnął rękę. Gdy podążasz wzrokiem za jego palcem, wśród nóg przechodniów dostrzegasz znajomy połysk. Tuż nad nim kołysze się torba na szerokim pasku.",
        "group": "Meldunek z rynku",
        "chapter": 0,
        "need": [
          "body"
        ],
        "note": "W tłumie łatwo przeoczyć człowieka, który zamiast patrzeć na Oda, pokazuje coś innym."
      },
      {
        "id": "wax",
        "a": "eye",
        "t": "06",
        "q": "Czy oba kawałki były kiedyś całością?",
        "text": "Przy bucie kuriera leży druga połowa słońca. Każdy ząbek pasuje do wyszczerbienia w szkle przy Odzie. Na paczce, którą Lew przyciska do piersi, widnieje pieczęć Gildii.",
        "group": "Meldunek z rynku",
        "chapter": 0,
        "need": [
          "witness"
        ],
        "note": "Jan nie wskazuje na wóz. Tuż przed nim ktoś przyciska do piersi paczkę."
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
        "group": "Zeznanie bez słów",
        "q": "Czego tak się przestraszył Lew?",
        "text": "15:57 · „Miałem ją tylko zanieść do naprawy. Otworzyłem pudełko i trach! Odo schylił się po kawałek. A potem wysoko za mną coś zadzwoniło. Raz, bardzo cicho”.",
        "chapter": 1,
        "note": "Kurczowo trzyma paczkę. Wciąż chyba przeżywa chwilę, w której ją otworzył."
      },
      {
        "id": "metal",
        "a": "eye",
        "t": "04",
        "q": "Co odpowiedziało na brzęk szkła?",
        "text": "Pod dzwonem na prawo od ratusza widnieje całe słońce. Sznur zwisa luźno, a w spiżu wciąż drga ostatnia sylaba rozkazu. Dzwonnik upiera się, że o tej porze miał jeszcze chwilę wolnego.",
        "group": "Zeznanie bez słów",
        "chapter": 1,
        "need": [
          "parcel"
        ],
        "note": "Na rynku jest więcej niż jedna wieża. Lew zapamiętał na murze taki sam znak jak na przesyłce."
      },
      {
        "id": "dial",
        "a": "eye",
        "t": "01",
        "q": "Czy nadeszła już pora bicia w dzwony?",
        "text": "Obie wskazówki znieruchomiały dokładnie o czwartej. Na tę godzinę przypadają cztery uderzenia. Lew słyszał jedno i to jeszcze przed czasem.",
        "group": "Zeznanie bez słów",
        "chapter": 1,
        "need": [
          "metal"
        ],
        "note": "Dzwonnik zawsze czekał na znak z drugiej strony ratusza."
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
        "q": "Jak zabrzmiało pierwsze uderzenie?",
        "text": "15:58 · Nad rynkiem unosi się wysoki, cienki ton. W dzwonnicy nie ma żywej duszy. Sznur nawet nie drgnął, a spiż odpowiada tak głośno, że Odo odwraca się ku bramie.",
        "chapter": 2,
        "note": "Dziś sznur jest nieruchomy. Czy wisiał tak również chwilę wcześniej?"
      },
      {
        "a": "past",
        "t": "02",
        "id": "stop",
        "need": [
          "sound"
        ],
        "group": "Trzy minuty",
        "q": "Co usłyszałby ktoś stojący tuż obok Oda?",
        "text": "15:59 · „Nie otwierać!” Z ust Oda padają dwa słowa. Pierwsze urywa się z cichym trzaskiem. Nad dachami niesie się już tylko „Otwierać!”. Na rękawie strażnika widać godło dawnej straży miejskiej.",
        "chapter": 2,
        "note": "Z daleka słowa strażnika zlewały się z echem. Tylko przy nim można było odróżnić jedno od drugiego."
      },
      {
        "a": "eye",
        "t": "17",
        "id": "diary",
        "need": [
          "stop"
        ],
        "group": "Trzy minuty",
        "q": "Po co dawnej straży były szklane słońca?",
        "text": "Między stronicami starego regulaminu tkwi kartka. „Mów do szkła. Dzwon usłyszy nawet szept”. Niżej ktoś skreślił romb z jednym promieniem. Rozpoznajesz Odwrócone Słońce.",
        "chapter": 2,
        "note": "Ratusz zmieniał regulamin warty kilkanaście razy. Wszystkie wydania trafiły pod opiekę miejskich archiwistów."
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
        "group": "Na marginesie",
        "q": "Dlaczego jedyny promień biegnie w dół?",
        "text": "Gdy domykasz znak, palce zaczynają ci mrowić. Od bramy napływa nikłe drżenie. Gdzieś w tamtej stronie głos Oda musiał dotknąć ziemi.",
        "chapter": 3,
        "note": "Stare runy nabierają mocy dopiero pod ręką tego, kto odtworzy ich kształt."
      },
      {
        "a": "spark",
        "t": "47",
        "id": "secret",
        "need": [
          "sunSketch"
        ],
        "group": "Na marginesie",
        "q": "Gdzie urywa się ślad głosu?",
        "text": "16:00 · Słońce na wysokim obelisku rozbłyska. Z wnętrza kamienia pada rozkaz i zasuwa zaczyna się cofać. W tej chwili cały Wroni Bród nieruchomieje.",
        "chapter": 3,
        "note": "Podobno słońce wschodzi nad rynkiem dwa razy. Raz wysoko nad dachami, drugi raz tuż przy bramie. Wokół niego powietrze drży jak nad rozgrzanym brukiem."
      },
      {
        "a": "connect",
        "t": "04+47",
        "id": "link",
        "need": [
          "secret"
        ],
        "group": "Na marginesie",
        "q": "Dlaczego ten sam rozkaz słychać w dwóch końcach rynku?",
        "text": "Spiż odzywa się pierwszy. Kamień powtarza słowo, po czym odsyła je na wieżę. Przy każdym obiegu rozkaz brzmi odrobinę głośniej.",
        "chapter": 3,
        "note": "Jeden głos dobiegał znad dachów, drugi spod samej bramy. Oba miejsca noszą to samo godło."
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
        "group": "Rozkaz warty",
        "q": "Dlaczego głos nie cichnie?",
        "text": "W obelisk wpleciono przysięgę posłuszeństwa. Dopóki strażnik nie odwoła rozkazu własnym głosem, kamień będzie go powtarzał. Tylko w którym momencie rozkaz zmienił znaczenie?",
        "chapter": 4,
        "note": "Kamień przy bramie powinien tylko słuchać. Coś jednak zmusza go do powtarzania rozkazów."
      },
      {
        "a": "timeline",
        "t": "06,04,02,47",
        "id": "clock",
        "need": [
          "tie"
        ],
        "group": "Rozkaz warty",
        "q": "W którym momencie zniknęło pierwsze słowo?",
        "text": "Szkło pękło, zanim Odo zdążył się odezwać. Dzwon poniósł dalej wszystko, co do niego dotarło. Brakujące „nie” musiało zostać w którymś z odprysków.",
        "chapter": 4,
        "note": "Lew zapamiętał trzask. Potem na rynku rozległy się trzy różne dźwięki. W Kronice zachowały się dokładne godziny."
      },
      {
        "a": "eye",
        "t": "09",
        "id": "recipe",
        "need": [
          "clock"
        ],
        "group": "Rozkaz warty",
        "q": "Kto we Wronim Brodzie potrafi leczyć tak osobliwą przypadłość?",
        "text": "W księdze aptekarki znajdujesz recepturę A01, Nalewkę świtu. „Rosa i księżycowe ziele przywrócą głos, o ile ocalała choć odrobina echa”. Obok naszkicowano szklany pryzmat.",
        "chapter": 4,
        "note": "Na Starym Rynku jest miejsce, w którym nawet na utratę głosu znajdzie się flakonik z odręczną etykietą."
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
        "group": "Recepta na chrypkę",
        "q": "Gdzie mogło utknąć zgubione słowo?",
        "text": "Na bruku pod dzwonnicą leży ostry odprysk. Przykładasz go do ucha. Słychać krótki wdech, jak tuż przed krzykiem.",
        "chapter": 5,
        "note": "Dwie duże części pieczęci nie wypełniają całego pudełka. Drobina mogła odskoczyć aż pod wieżę, która odpowiedziała na trzask."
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
        "group": "Recepta na chrypkę",
        "q": "Czym aptekarka oddziela echo od szkła?",
        "text": "Pryzmat ma na spodzie inicjały aptekarki. Obracasz go w palcach. Każda ścianka oddaje inny dźwięk rynku.",
        "chapter": 5,
        "note": "Szkic na recepcie przypomina przedmiot wystawiony na światło między dwiema kamienicami. W jednej leczą ludzi, w drugiej przechowują stare księgi."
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
        "group": "Recepta na chrypkę",
        "q": "Gdzie na rozgrzanym rynku zachowała się poranna wilgoć?",
        "text": "Spod daszku studni zwisa kropla rosy. Wystarcza akurat na dno fiolki.",
        "chapter": 5,
        "note": "Kupcy przy kramie chłodzą dzbany na kamiennym brzegu, tuż nad wodą."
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
        "group": "Recepta na chrypkę",
        "q": "Co aptekarka hoduje pod szkłem?",
        "text": "Pod najniższym liściem widać drobne włoski w kształcie półksiężyca. Zapach księżycowego ziela długo zostaje na palcach.",
        "chapter": 5,
        "note": "Niektóre sadzonki trafiły już na zewnątrz. Jedną z donic zostawiono tuż przy wejściu."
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
        "group": "Głos w butelce",
        "q": "Czy w odprysku rzeczywiście zachował się głos?",
        "text": "W miejscu, gdzie szkło pękło, tkwi maleńki pęcherzyk powietrza. Z jego wnętrza dobiega wyraźne „nie”. Głos należy do Oda.",
        "chapter": 6,
        "note": "Sam słuch na niewiele się tu zda. Warto zajrzeć głębiej, w strukturę szkła, zanim trafi na stół."
      },
      {
        "a": "workshop",
        "t": "empty,crystal",
        "id": "essence",
        "need": [
          "glass"
        ],
        "group": "Głos w butelce",
        "q": "Jak uwolnić słowo, żeby nie uleciało?",
        "text": "Pęcherzyk pęka w świetle pryzmatu. Z fiolki dobiega oburzone „nie!”. Udało się zachować esencję echa.",
        "chapter": 6,
        "note": "Na stole aptekarki widać dwa ślady. Wąską rysę po ostrym szkle i trójkątny odcisk po narzędziu."
      },
      {
        "a": "workshop",
        "t": "water,crystal",
        "id": "pureWater",
        "need": [
          "glass"
        ],
        "group": "Głos w butelce",
        "q": "Czy w rosie nie zostało nic z gwaru targowiska?",
        "text": "W kropli załamuje się światło. Cisza. Rosa jest czysta.",
        "chapter": 6,
        "note": "Nawet w przejrzystej kropli mogło uwięznąć obce słowo. Aptekarka sprawdza każdą próbkę w rozszczepionym świetle."
      },
      {
        "a": "workshop",
        "t": "herbs,crystal",
        "id": "herbTest",
        "need": [
          "glass"
        ],
        "group": "Głos w butelce",
        "q": "Czy ziele zebrano w porę?",
        "text": "Na spodzie liści pojawia się srebrna siateczka. Jeszcze wczoraj ziele byłoby za młode. Dziś nadaje się do nalewki.",
        "chapter": 6,
        "note": "W notatkach aptekarki jest wzmianka o żyłkach widocznych tylko w świetle przepuszczonym przez szlifowane szkło."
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
        "group": "Głos w butelce",
        "q": "Jak sprawić, żeby głos znów zabrzmiał w ludzkim gardle?",
        "text": "Znad butli unosi się znajomy szept. Nalewka świtu jest gotowa. Wystarczy jedna kropla, pod warunkiem że trafi na właściwe usta.",
        "chapter": 6,
        "note": "Na marginesie przepisu A01 aptekarka podkreśliła dwa razy słowo „powoli”. Zbyt gorący wywar wygotuje echo."
      },
      {
        "a": "use",
        "t": "02",
        "id": "rescue",
        "need": [
          "potion"
        ],
        "group": "Głos w butelce",
        "q": "Czy brama pozna jeszcze głos swojego strażnika?",
        "text": "Nalewka dotyka warg Oda. „Nie otwierać!” Tym razem słychać każde słowo. Zasuwa wraca na miejsce. Z wieży, bardzo cicho, odpowiada jej zgrzyt.",
        "chapter": 6,
        "note": "Kamień przysiągł posłuszeństwo człowiekowi. Ani spiż, ani szkło nie mają prawa odwołać rozkazu."
      },
      {
        "id": "runes",
        "a": "eye",
        "t": "20",
        "q": "Jak kończyła służbę dawna warta?",
        "text": "Na niskim kamieniu zachował się znak z dwóch pionowych kresek połączonych na krzyż. Pod nim numer wpisu w Księdze run. R01, Pieczęć zmierzchu.",
        "group": "Zmiana warty",
        "chapter": 7,
        "need": [
          "glass",
          "essence",
          "pureWater",
          "herbTest",
          "potion",
          "rescue"
        ],
        "note": "Przy bramie zawsze stoją dwaj kamienni wartownicy. Większy przyjmuje rozkazy. Po co postawiono mniejszego?"
      },
      {
        "id": "sealSketch",
        "a": "draw",
        "t": "seal",
        "q": "Co pozostało z ryciny na kamieniu?",
        "text": "Pod palcem domyka się znak zamknięcia. W Księdze run, na karcie R01, atrament odzyskuje barwę. Na pergaminie widać trzy runy.",
        "group": "Zmiana warty",
        "chapter": 7,
        "need": [
          "runes"
        ],
        "note": "Wytarte linie są najlepiej widoczne na krawędziach. W środku przecinają się tylko raz."
      },
      {
        "id": "learned",
        "a": "learnRune",
        "t": "R01",
        "q": "Jak brzmiała ostatnia formuła warty?",
        "text": "Trzy runy stapiają się w Pieczęć zmierzchu. Przez chwilę słychać dwa głosy Oda. Jeden już umilkł. Drugi wciąż rozbrzmiewa w kamieniu.",
        "group": "Zmiana warty",
        "chapter": 7,
        "need": [
          "sealSketch"
        ],
        "note": "Dawni strażnicy czytali od lewej do prawej. Na końcu zostawiali runę, która przypomina sam znak zamknięcia."
      },
      {
        "id": "sealed",
        "a": "thread",
        "t": "47",
        "q": "Co wciąż trzyma wartę, choć Odo odwołał rozkaz?",
        "text": "Przysięga wygasa. Dzwon próbuje powtórzyć ostatnie słowo, ale z wieży dobiega tylko krótki metaliczny stuk. Zasuwa pozostaje na miejscu.",
        "group": "Zmiana warty",
        "chapter": 7,
        "need": [
          "learned"
        ],
        "note": "Źródłem powracającego echa jest zaklęcie posłuszeństwa. Tam właśnie powinna zakończyć się służba."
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
        "Meldunek z rynku",
        "Rozpoznanie",
        "Udaj się pod ratusz. Pełni tam wartę strażnik imieniem Odo. Tuż przed czwartą stało się z nim coś dziwnego. Ludzie widzieli, jak porusza ustami, ale głos dobiegał z dachów. Kapitan podejrzewa czary. Aptekarka pyta, co Odo dziś pił.",
        "body witness wax"
      ],
      [
        "Zeznanie bez słów",
        "Czytanie myśli",
        "„Ludziom zdarza się kłamać nawet w myślach” - ostrzega mistrzyni Gildii. „Ale w chwili strachu każdy pamięta, czego się zląkł”.",
        "parcel metal dial"
      ],
      [
        "Trzy minuty",
        "Wizja przeszłości",
        "Od trzasku szkła do poruszenia zasuwy minęły ledwie trzy minuty. Połowa rynku słyszała wtedy Oda. Nikt nie pamięta, czy najpierw odezwał się człowiek, czy dzwon.",
        "sound stop diary"
      ],
      [
        "Na marginesie",
        "Rysowanie run i Wyczuwanie magii",
        "Dawni strażnicy przekazywali sobie rozkazy ponad dachami miasta. W regulaminie warty nie poświęcono temu ani słowa. Ktoś uznał jednak, że warto zostawić następcom mały rysunek.",
        "sunSketch secret link"
      ],
      [
        "Rozkaz warty",
        "Badanie zaklęć i Oś czasu",
        "„Każdy rozkaz obowiązuje aż do odwołania”. Dla ludzi to zwykły przepis. Z kamieniem bywa trudniej.",
        "tie clock recipe"
      ],
      [
        "Recepta na chrypkę",
        "Rozpoznanie",
        "W księdze aptekarki przy nazwisku Oda pełno jest recept na chrypkę. Ostatni dopisek jest świeży. „Na wypadek, gdyby znów połknął słowo”.",
        "empty crystal water herbs"
      ],
      [
        "Głos w butelce",
        "Magiczna analiza i Pracownia",
        "Na stole w Pracowni stoi pusta fiolka. Na szyjce ktoś wydrapał przestrogę. „Po otwarciu nie odpowiadać, nawet jeżeli zawartość przemówi znajomym głosem”.",
        "glass essence pureWater herbTest potion rescue"
      ],
      [
        "Zmiana warty",
        "Księga run",
        "Strażnik odwołał rozkaz. Mimo to spod bramy wciąż dobiega zgrzyt zasuwy. Jeśli echo wróci po zmianie warty, kto zdoła je uciszyć?",
        "runes sealSketch learned sealed"
      ]
    ],
    "events": {
      "06": "W paczce pęka szklana pieczęć.",
      "04": "Dzwon odzywa się, choć sznur pozostaje nieruchomy.",
      "02": "Odo próbuje powstrzymać wartę.",
      "47": "Kamień przy bramie powtarza rozkaz."
    }
  },
  "02": {
    "title": "Suchy pokój",
    "desc": "„Utonął” - tyle medyk napisał w protokole śmierci miejskiego mierniczego. Na żądanie Rady dopisał jeszcze, że oględzin dokonał na piętrze Domu Miar, a podeszwy miał przez cały czas suche.",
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
        "t": "97",
        "id": "room",
        "need": [],
        "group": "Pokój na piętrze",
        "q": "Dlaczego straż musiała wyważyć drzwi?",
        "text": "Rygiel tkwi w skoblach. Okna zamknięto od środka. Na ścianie widać prostokąt jaśniejszego tynku, pod nim okruchy lustra. Przez okno widzisz Iwa. Stoi na placu, jakby nigdy nic.",
        "note": "Mierniczy mieszkał nad swoim miejscem pracy. Z okna widział, jak ważą towary przywiezione do portu."
      },
      {
        "a": "eye",
        "t": "98",
        "id": "victim",
        "need": [],
        "group": "Pokój na piętrze",
        "q": "Kogo widziano na placu już po śmierci mierniczego?",
        "text": "Widzisz ostatnie odbicie Iwa. Do jego ust przylgnął płatek lilii obsypany srebrnym pyłkiem. W dłoni ściska kwit za przewóz zboża. Podpisała go Lea, wdowa po przewoźniku.",
        "note": "Nawet w drodze na obiad miejski mierniczy nosił ze sobą małą wersję tego, co stoi przed jego domem."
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
        "text": "Od 21:00 do 21:10 łódź ani razu nie przybija do brzegu. Przez cały rejs Lea siedzi naprzeciw przewoźnika. Z wody rzeczywiście widać okno Iwa.",
        "note": "Przy zachodnim pomoście została łódź. W drewnie dobrze zachowują się wspomnienia przeprawy."
      },
      {
        "a": "eye",
        "t": "115",
        "id": "book1",
        "need": [],
        "group": "Portowe rachunki",
        "q": "Co tak pilnie poprawiano w papierach celnych po zamknięciu portu?",
        "text": "Pod rachunkiem za składowanie zboża ktoś wyskrobał podpis. Ocalała pieczęć. Na wewnętrznej stronie okładki widnieje stary stempel archiwistów ze Starego Rynku.",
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
        "id": "bonusRecipe",
        "need": [
          "book1"
        ],
        "group": "Portowe rachunki",
        "q": "Czy da się przeczytać słowa, po których został tylko ślad noża?",
        "text": "W Archiwum zachowała się receptura A02. Atrament prawdy wnika w ślady po stalówce. Najlepszy powstaje z rosy ogrodowej Kolegium i światła rozszczepionego przez kryształ.",
        "note": "W mieście jest całe bractwo urzędników, którzy od pokoleń ratują stare dokumenty przed wilgocią, ogniem i ludzką pamięcią."
      },
      {
        "a": "eye",
        "t": "95",
        "id": "water",
        "need": [
          "bonusRecipe"
        ],
        "group": "Portowe rachunki",
        "q": "Czym zwilżali pióra dawni archiwiści?",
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
        "q": "Skąd archiwiści brali rosę do atramentu?",
        "text": "Przez pryzmat nawet czysty papier wygląda jak gęsto zapisana strona. Na podstawce wyryto godło archiwistów.",
        "note": "W dzielnicy Kolegium są dwie studnie. W zapiskach mowa o tej, z której podlewano grządki."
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
        "q": "Co sprawia, że papier przypomina sobie dawne pismo?",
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
        "q": "Czyje nazwisko miało zniknąć na zawsze?",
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
        "q": "Ktoś bardzo starannie wytarł jedną z tafli. Co po nim zostało?",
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
        "text": "„Iwo miał zeznawać rano. Wystarczyło przytrzymać ramę. Tylko ten sygnet…”. W myślach Bora widzisz jeszcze kopię rachunków, którą księgowa ukryła pod podszewką płaszcza.",
        "note": "Do rachunków i odważników miał dostęp ten sam człowiek. Może wciąż pamięta, gdzie zgubił sygnet."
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
    "desc": "Erazm zdołał wypowiedzieć ledwie pół zaklęcia. Potem stracił głos i całą moc. Kilka minut później rybacy w porcie usłyszeli, jak tuż nad ich głowami ktoś kończy czar głosem mistrza.",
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
        "q": "Jak otwarły się drzwi gabinetu o tak wczesnej porze?",
        "text": "04:10 · Ktoś w płaszczu mistrza przykłada laskę do zamka. Za długi rękaw zsuwa się aż po końce palców. Drzwi ustępują. Pod oknem rozbłyska kryształ.",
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
        "q": "Czy Neri rozstałby się ze swoją laską choćby na jedną noc?",
        "text": "„Jeszcze jeden rozdział i pozwolę skrybie odpocząć. Oby do rana zdążyli mi też podszyć płaszcz i poprawić okucie laski”. Za zamkniętymi powiekami Neriego widać rzędy bibliotecznych półek.",
        "note": "Mistrz w gwiaździstej szacie lubi w myślach powtarzać każde zdanie, które podyktował skrybie."
      },
      {
        "a": "eye",
        "t": "55",
        "id": "proof",
        "need": [
          "master"
        ],
        "group": "Przed świtem",
        "q": "Kto może poświadczyć, gdzie Neri spędził noc?",
        "text": "Zaczarowane pióro zanotowało każde słowo Neriego od północy do szóstej. O czwartej wciąż dyktował rozdział o snach. Między stronicami tkwi kwit z warsztatu. Płaszcz i laskę odebrała w imieniu mistrza adeptka Ina.",
        "note": "W czytelni pracuje wyjątkowo skrupulatny skryba. Nigdy nie opuszcza swojego pulpitu i nie trzeba mu płacić."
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
        "q": "Jak usłyszeć coś, co przebrzmiało przed godzinami?",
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
        "q": "Dlaczego w głosie dzwonu słychać brzęk szkła?",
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
        "text": "04:16 · Znak nad Bramą Snów rozbłyska. Ze szczeliny po lewej stronie dobiega nierówne bicie serca. Gdy dociera tu moc Erazma, uderzenia stają się miarowe.",
        "note": "W Ogrodach Popiołu jest przejście, przez które podobno wędrują sny. Ciekawe, co przedostało się tamtędy o świcie."
      },
      {
        "a": "eye",
        "t": "174",
        "id": "clinic",
        "need": [],
        "group": "Obietnica",
        "q": "Dlaczego o świcie z lecznicy wysłano posłańca do Kolegium?",
        "text": "W księdze przyjęć przy imieniu Teo widnieje dopisek „Powiadomić siostrę”. Przy stopach chłopca na stołku leży amulet z uskrzydlonym rombem. Pod palcami wyczuwasz słaby puls.",
        "note": "W ogrodach ktoś czekał na pomoc przez całą noc. Przy wejściu do budynku wystawiono dla niego stołek."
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
        "q": "O czym siostra Teo nie powiedziała bratu?",
        "text": "„Z laską Neriego mogłam wejść do środka. Chciałam pożyczyć odrobinę mocy, tylko do rana. Skąd miałam wiedzieć, że dzwon zabierze wszystko?” W pamięci Iny aptekarka ze Starego Rynku składa na pół zapisaną kartkę.",
        "note": "Na kwicie z warsztatu i w ostatnim śnie Teo pojawia się to samo imię. Wspomnienia tej osoby mogą wyjaśnić resztę."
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
        "note": "W pamięci adeptki została woń suszonych ziół i szelest papieru. Tylko jedna osoba na rynku sporządza takie recepty."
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
        "q": "Co zdoła utrzymać ulotny dźwięk w lekarstwie?",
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
        "q": "Gdzie zebrać rosę z dala od chorych i ich snów?",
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
        "q": "Jak oddać coś, czego nie można wziąć do ręki?",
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
        "q": "Gdzie kończy się podróż skradzionego czaru?",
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
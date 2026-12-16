globalThis.Stories={
 "01": {
  "title": "Trzynaste uderzenie",
  "desc": "Samouczek. W strumieniu zatrzymanego czasu wszyscy na rynku stoją bez ruchu. Tylko jeden strażnik nie rzuca cienia. Co zabrało mu trzynaste uderzenie dzwonu?",
  "questions": [
   "Kto stracił cień?",
   "Kto otworzył paczkę?",
   "Co zabrzmiało trzynasty raz?",
   "Gdzie utknęła sekunda?"
  ],
  "answers": [
   "02",
   "06",
   "04",
   "47"
  ],
  "ending": "Piłki błazna wciąż wiszą nad rynkiem. U stóp Oda widać już jego własny cień. W aktach kuriera zostaje szkic odłamka, który ukradł strażnikowi sekundę.",
  "steps": [
   {
    "a": "eye",
    "t": "02",
    "id": "body",
    "need": [],
    "group": "Strażnik",
    "q": "Co stało się na warcie?",
    "text": "Pod butami Oda został tylko zarys cienia. Na jego krawędzi widać odcisk pieczęci kuriera."
   },
   {
    "a": "spirit",
    "t": "06",
    "id": "parcel",
    "need": [
     "body"
    ],
    "group": "Strażnik",
    "q": "Kto niósł szkło?",
    "text": "11.58. Dotykasz myśli Lwa. Pod dzwonem zerwał pieczęć. Z paczki wypadł odłamek i uderzył w metal."
   },
   {
    "a": "past",
    "t": "04",
    "id": "sound",
    "need": [
     "parcel"
    ],
    "group": "Strażnik",
    "q": "Skąd dodatkowy ton?",
    "text": "12.00. Cofasz czas tylko wewnątrz dzwonu. Po dwunastym uderzeniu szkło oddaje zapamiętany dźwięk. Tylko Odo stoi w zasięgu echa."
   },
   {
    "a": "past",
    "t": "02",
    "id": "stop",
    "need": [
     "sound"
    ],
    "group": "Strażnik",
    "q": "Kiedy Odo stracił cień?",
    "text": "12.01. Na tle nieruchomego rynku Odo robi krok wstecz. Z jego piersi wystrzela smuga w kształcie słońca. Archiwum przechowuje takie znaki."
   },
   {
    "a": "eye",
    "t": "17",
    "id": "diary",
    "need": [
     "stop"
    ],
    "group": "Sekunda",
    "q": "Gdzie szukać wzoru?",
    "text": "W archiwum leży szkic słońca. W Magii wybierz Rysuj znak i odtwórz linie wzoru."
   },
   {
    "a": "draw",
    "t": "sun",
    "id": "sunSketch",
    "need": [
     "diary"
    ],
    "group": "Sekunda",
    "q": "Jak uwidocznić smugę?",
    "text": "Znak rozbłysnął. Użyj Wyczuwania magii przy obelisku na rynku."
   },
   {
    "a": "spark",
    "t": "47",
    "id": "secret",
    "need": [
     "sunSketch"
    ],
    "group": "Sekunda",
    "q": "Dokąd pobiegła smuga?",
    "text": "12.02. Obelisk wchłonął sekundę Oda. Na kamieniu drga trzynasty ton."
   },
   {
    "a": "thread",
    "t": "47",
    "id": "tie",
    "need": [
     "secret"
    ],
    "group": "Sekunda",
    "q": "Co więzi sekundę?",
    "text": "Dzwon i obelisk łączy pętla. Wybierz Połącz tropy i wskaż oba obiekty."
   },
   {
    "a": "connect",
    "t": "04+47",
    "id": "link",
    "need": [
     "tie"
    ],
    "group": "Sekunda",
    "q": "Jak zamknąć obwód?",
    "text": "Echo wraca do wieży. Ustal kolejność zdarzeń według godzin."
   },
   {
    "a": "timeline",
    "t": "06,04,02,47",
    "id": "clock",
    "need": [
     "link"
    ],
    "group": "Sekunda",
    "q": "Co wydarzyło się po kolei?",
    "text": "Sekunda wróciła, lecz cień Oda nadal tkwi w szkle. W aptece znajdziesz recepturę."
   },
   {
    "a": "eye",
    "t": "09",
    "id": "recipe",
    "need": [
     "clock"
    ],
    "group": "Pracownia",
    "q": "Co przywróci oddech?",
    "text": "Weź kartę A01. Zbierz odłamek, pryzmat, rosę ze studni i ziele. Każde zbadaj Rozpoznaniem."
   },
   {
    "a": "eye",
    "t": "16",
    "id": "empty",
    "need": [
     "recipe"
    ],
    "group": "Pracownia",
    "q": "Gdzie leży odłamek?",
    "text": "Weź żeton odłamka. Zbadaj jego skład."
   },
   {
    "a": "matter",
    "t": "16",
    "id": "glass",
    "need": [
     "empty"
    ],
    "group": "Pracownia",
    "q": "Co zawiera odłamek?",
    "text": "W szkle tkwi cień Oda. Połóż odłamek na polu BADANY, a pryzmat na polu NARZĘDZIE."
   },
   {
    "a": "eye",
    "t": "11",
    "id": "crystal",
    "need": [
     "recipe"
    ],
    "group": "Pracownia",
    "q": "Czym rozszczepić światło?",
    "text": "Weź pryzmat. Służy do wszystkich trzech badań."
   },
   {
    "a": "eye",
    "t": "08",
    "id": "water",
    "need": [
     "recipe"
    ],
    "group": "Pracownia",
    "q": "Skąd wziąć rosę?",
    "text": "Weź rosę. Sprawdź ją pryzmatem."
   },
   {
    "a": "eye",
    "t": "10",
    "id": "herbs",
    "need": [
     "recipe"
    ],
    "group": "Pracownia",
    "q": "Jakie ziele zebrać?",
    "text": "Weź księżycowe ziele i sprawdź je pryzmatem."
   },
   {
    "a": "workshop",
    "t": "empty,crystal",
    "id": "essence",
    "need": [
     "glass",
     "crystal"
    ],
    "group": "Pracownia",
    "q": "Jak odzyskać cień?",
    "text": "Esencja cienia trafia do Torby. Przy warzeniu zaznacz ją w aplikacji."
   },
   {
    "a": "workshop",
    "t": "water,crystal",
    "id": "pureWater",
    "need": [
     "water",
     "crystal"
    ],
    "group": "Pracownia",
    "q": "Czy rosa jest czysta?",
    "text": "Rosa jest czysta. Zachowaj ją do nalewki."
   },
   {
    "a": "workshop",
    "t": "herbs,crystal",
    "id": "herbTest",
    "need": [
     "herbs",
     "crystal"
    ],
    "group": "Pracownia",
    "q": "Czy ziele jest dojrzałe?",
    "text": "Liście świecą srebrzyście. Możesz ich użyć."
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
    "group": "Pracownia",
    "q": "Jak uwarzyć A01?",
    "text": "Weź żeton Nalewki świtu. W Magii wybierz Użyj mikstury i wskaż strażnika."
   },
   {
    "a": "use",
    "t": "02",
    "id": "rescue",
    "need": [
     "potion"
    ],
    "group": "Pracownia",
    "q": "Komu podać nalewkę?",
    "text": "Kropla nalewki znika między wargami Oda. Jego cień znów przylega do stóp. Złóż Radzie raport z odkryć."
   }
  ],
  "order": [
   "06",
   "04",
   "02",
   "47"
  ]
 },
 "02": {
  "title": "Utonięcie na suchym lądzie",
  "desc": "W zamkniętym Domu Miar znaleziono martwego mierniczego. Jego płuca są pełne wody. Nad ustami wisi ostatnia kropla. W jej wnętrzu ktoś jeszcze się porusza.",
  "questions": [
   "Kto zginął?",
   "Gdzie zanurzono odbicie?",
   "Kto zabił?",
   "Który dokument ujawnia motyw?"
  ],
  "answers": [
   "98",
   "147",
   "102",
   "115"
  ],
  "ending": "W ostatniej kropli nad ustami Iwa odbija się teraz tylko pusty pokój. Bor utopił jego odbicie, żeby zatuszować kradzież zboża. Odzyskany sygnet trafia do akt jako dowód.",
  "steps": [
   {
    "a": "eye",
    "t": "97",
    "id": "room",
    "need": [],
    "group": "Zamknięty pokój",
    "q": "Jak zamknięto Dom Miar?",
    "text": "Rygiel od środka, kurz na parapecie. Waga stoi na stole. Na ścianie pusty hak po lustrze."
   },
   {
    "a": "eye",
    "t": "98",
    "id": "victim",
    "need": [],
    "group": "Zamknięty pokój",
    "q": "Co zostało na ciele?",
    "text": "Wyjmujesz z powietrza ostatnią kroplę. Wewnątrz pływa srebrny pyłek. Na języku Iwa leży płatek lilii, a w dłoni bilet Lei na przeprawę."
   },
   {
    "a": "past",
    "t": "98",
    "id": "last",
    "need": [
     "victim"
    ],
    "group": "Zamknięty pokój",
    "q": "Co widział Iwo na końcu?",
    "text": "21.06. Cofasz ostatni oddech Iwa. Woda wypływa z ust i znika w odbiciu jego źrenic. Krzesło i podłoga pozostają suche."
   },
   {
    "a": "spirit",
    "t": "111",
    "id": "widow",
    "need": [
     "victim"
    ],
    "group": "Zamknięty pokój",
    "q": "Dlaczego Lea kupiła bilet?",
    "text": "Lea wracała z przeprawy. Pamięta błysk w oknie i przewoźnika podającego jej rękę."
   },
   {
    "a": "past",
    "t": "106",
    "id": "alibi",
    "need": [
     "widow"
    ],
    "group": "Zamknięty pokój",
    "q": "Czy łódź potwierdza jej słowa?",
    "text": "Od 21.00 do 21.10. Przesuwasz łódź po jej własnym śladzie. Lea cały czas siedzi naprzeciw przewoźnika. Nie mogła wtedy zejść na brzeg."
   },
   {
    "a": "eye",
    "t": "115",
    "id": "book1",
    "need": [],
    "group": "Fałszywa miara",
    "q": "Co ukrywa rejestr portu?",
    "text": "Ktoś zmył nazwisko pod rozliczeniem zboża. W Archiwum rynku przechowują sposób odzyskiwania pisma."
   },
   {
    "a": "matter",
    "t": "99",
    "id": "scale",
    "need": [
     "room"
    ],
    "group": "Fałszywa miara",
    "q": "Dlaczego waga zaniża masę?",
    "text": "20.30. Iwo zapisał na spodzie odważnika wynik próby. Co dziesiąty worek znikał z rachunków. Na ołowiu jest znak nadzorcy."
   },
   {
    "a": "eye",
    "t": "17",
    "id": "bonusRecipe",
    "need": [
     "book1"
    ],
    "group": "Fałszywa miara",
    "q": "Jak odczytać zmyty podpis?",
    "text": "Karta A02. Do Atramentu cieni potrzeba rosy ze studni Kolegium i tamtejszego pryzmatu."
   },
   {
    "a": "eye",
    "t": "95",
    "id": "water",
    "need": [
     "bonusRecipe"
    ],
    "group": "Fałszywa miara",
    "q": "Gdzie zebrać rosę?",
    "text": "Weź żeton rosy z kamiennej cembrowiny."
   },
   {
    "a": "eye",
    "t": "76",
    "id": "crystal",
    "need": [
     "bonusRecipe"
    ],
    "group": "Fałszywa miara",
    "q": "Gdzie znaleźć pryzmat?",
    "text": "Weź pryzmat z pracowni optyków na wzgórzu."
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
    "q": "Jak przygotować A02?",
    "text": "Atrament gotowy. Nałóż go na zmyty wpis."
   },
   {
    "a": "use",
    "t": "115",
    "id": "signature",
    "need": [
     "ink"
    ],
    "group": "Fałszywa miara",
    "q": "Kto zatwierdzał fałszywe wagi?",
    "text": "Bor pobierał opłatę za przechowywanie brakujących worków. Jutro Iwo miał zeznawać."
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
    "q": "Co łączy pomiar z rozliczeniem?",
    "text": "Numer plomby na wadze odpowiada wpisowi Bora. Miał motyw, lecz do pokoju nikt nie wszedł."
   },
   {
    "a": "eye",
    "t": "148",
    "id": "diary",
    "need": [],
    "group": "Woda bez śladów",
    "q": "Co wie lustrzarka?",
    "text": "Sprzedała parę luster odbijających jedno życie. Na odwrocie rachunku jest wzór słońca. Ujawnia ślady na szkle w ogrodach."
   },
   {
    "a": "draw",
    "t": "sun",
    "id": "sunSketch",
    "need": [
     "diary"
    ],
    "group": "Woda bez śladów",
    "q": "Jak dostrzec ślady na szkle?",
    "text": "Sprawdź aurę lustra obok lustrzarki."
   },
   {
    "a": "spark",
    "t": "149",
    "id": "secret",
    "need": [
     "sunSketch"
    ],
    "group": "Woda bez śladów",
    "q": "Kto poruszył zwierciadło?",
    "text": "20.54. Ktoś w rękawicach zawiesza lustro nad sadzawką. W tafli odbija się pokój Iwa."
   },
   {
    "a": "matter",
    "t": "147",
    "id": "pond",
    "need": [
     "victim"
    ],
    "group": "Woda bez śladów",
    "q": "Skąd pochodzi płatek?",
    "text": "To jedyna w mieście odmiana lilii o srebrnym pyłku. Pyłek jest też na ramie lustra."
   },
   {
    "a": "past",
    "t": "147",
    "id": "dip",
    "need": [
     "pond",
     "secret"
    ],
    "group": "Woda bez śladów",
    "q": "Co zanurzono w sadzawce?",
    "text": "21.05. Wznawiasz jedną sekundę w sadzawce. Ręka z sygnetem w kształcie kotwicy wciska lustro pod wodę. W odbiciu Iwo łapie oddech."
   },
   {
    "a": "thread",
    "t": "149",
    "id": "twins",
    "need": [
     "secret",
     "room"
    ],
    "group": "Woda bez śladów",
    "q": "Jak woda przekroczyła próg?",
    "text": "Odbicie nadal przenosi dotyk do Domu Miar. Połącz lustro z budynkiem."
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
    "group": "Woda bez śladów",
    "q": "Które miejsca połączył czar?",
    "text": "Przez minutę woda zalewała tylko płuca Iwa. Drugie lustro rozpadło się, gdy ofiara zmarła."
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
    "group": "Zeznanie i pieczęć",
    "q": "Kto nosi sygnet z kotwicą?",
    "text": "Bor wspomina opór ramy i lilię pod paznokciem. W zawieszonej kropli widzisz kolejną twarz. Zaklęcie sięga już po księgową. Szukaj kamienia run w porcie."
   },
   {
    "a": "timeline",
    "t": "99,149,147,98",
    "id": "clock",
    "need": [
     "guilt"
    ],
    "group": "Zeznanie i pieczęć",
    "q": "Jak przebiegało zabójstwo?",
    "text": "Między zanurzeniem a zgonem minęła minuta. Trzeba odciąć odbicie, zanim Bor dosięgnie kolejnego świadka."
   },
   {
    "a": "eye",
    "t": "135",
    "id": "runes",
    "need": [
     "clock"
    ],
    "group": "Zeznanie i pieczęć",
    "q": "Gdzie zapisano przeciwzaklęcie?",
    "text": "Na kamieniu w porcie widnieje wzór pieczęci i formuła R01. Odtwórz znak, potem trzy runy."
   },
   {
    "a": "draw",
    "t": "seal",
    "id": "sealSketch",
    "need": [
     "runes"
    ],
    "group": "Zeznanie i pieczęć",
    "q": "Jak związać ramę?",
    "text": "Kontur zamknięty. Odtwórz formułę z karty R01."
   },
   {
    "a": "learnRune",
    "t": "R01",
    "id": "learned",
    "need": [
     "sealSketch"
    ],
    "group": "Zeznanie i pieczęć",
    "q": "Które runy zatrzymają odbicie?",
    "text": "Przyłóż Pieczęć zmierzchu do lustra w ogrodach przez Badanie zaklęć."
   },
   {
    "a": "thread",
    "t": "149",
    "id": "sealed",
    "need": [
     "learned"
    ],
    "group": "Zeznanie i pieczęć",
    "q": "Jak ocalić następnego świadka?",
    "text": "Powierzchnia matowieje. Z ramy wypada sygnet Bora. Rada czeka na raport."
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
  "desc": "Erazm stracił moc. Nad rzeką widać błękitną nić, cienką jak włos. Na jej drugim końcu ktoś śni cudzy sen.",
  "questions": [
   "Kto utracił moc?",
   "Kto ją zabrał?",
   "Co przechowało moc tuż po kradzieży?",
   "Kogo ratowano?"
  ],
  "answers": [
   "50",
   "57",
   "60",
   "175"
  ],
  "ending": "Smok nadal wisi nad rzeką, ale błękitna nić zniknęła. Moc wróciła do Erazma. W raporcie dla Rady zapisujesz, że Ina ukradła ją, by ocalić brata.",
  "steps": [
   {
    "a": "eye",
    "t": "50",
    "id": "mage",
    "need": [],
    "group": "Gabinet",
    "q": "Czego brakuje Erazmowi?",
    "text": "Mag nie potrafi wypowiedzieć własnego imienia. Ma pod paznokciem błękitne szkło. Ostatni gość zostawił laskę Neriego."
   },
   {
    "a": "past",
    "t": "51",
    "id": "scene",
    "need": [],
    "group": "Gabinet",
    "q": "Kto wszedł do gabinetu?",
    "text": "04.10. W gabinecie poruszają się tylko cienie z przeszłości. Postać w płaszczu mistrza przykłada laskę do zamka. Rękaw jest za długi. Kryształ rozświetla pokój."
   },
   {
    "a": "spirit",
    "t": "59",
    "id": "master",
    "need": [
     "mage"
    ],
    "group": "Gabinet",
    "q": "Czy Neri zabrał laskę?",
    "text": "Neri oddał płaszcz i laskę do naprawy. Całą noc dyktował księgę w bibliotece."
   },
   {
    "a": "eye",
    "t": "55",
    "id": "proof",
    "need": [
     "master"
    ],
    "group": "Gabinet",
    "q": "Co potwierdza alibi?",
    "text": "Samopis notował głos Neriego bez przerwy od północy do szóstej. Pokwitowanie odbioru laski podpisała Ina."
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
    "q": "Gdzie trafiła moc?",
    "text": "04.12. Błękitny kryształ przyjął głos i moc Erazma. Wewnątrz wibruje dźwięk portowego dzwonu."
   },
   {
    "a": "eye",
    "t": "64",
    "id": "diary",
    "need": [],
    "group": "Przekaźnik",
    "q": "Jak czytać drogę dźwięku?",
    "text": "Z księgi wypada wzór słońca. Narysowany palcem pozwala wykryć przekaźnik we mgle."
   },
   {
    "a": "draw",
    "t": "sun",
    "id": "sunSketch",
    "need": [
     "diary"
    ],
    "group": "Przekaźnik",
    "q": "Jak zobaczyć przekaźnik?",
    "text": "Poszukaj magii w dzwonie na nabrzeżu."
   },
   {
    "a": "spark",
    "t": "142",
    "id": "secret",
    "need": [
     "sunSketch"
    ],
    "group": "Przekaźnik",
    "q": "Co zabrzmiało we mgle?",
    "text": "04.15. Dzwon wypowiada imię Erazma. Jego echo biegnie ku ogrodom."
   },
   {
    "a": "thread",
    "t": "142",
    "id": "route",
    "need": [
     "secret",
     "storage"
    ],
    "group": "Przekaźnik",
    "q": "Co zasila dzwon?",
    "text": "W drganiach dzwonu jest ta sama skaza co w krysztale. Połącz dzwon z kryształem."
   },
   {
    "a": "connect",
    "t": "60+142",
    "id": "relay",
    "need": [
     "route"
    ],
    "group": "Przekaźnik",
    "q": "Jak przeniesiono moc?",
    "text": "Dzwon opróżnił kryształ jednym uderzeniem. Kierunek wskazuje Bramę snów."
   },
   {
    "a": "past",
    "t": "188",
    "id": "gate",
    "need": [
     "relay"
    ],
    "group": "Przekaźnik",
    "q": "Gdzie zatrzymało się echo?",
    "text": "04.16. Przywracasz ruch bramie na jedno uderzenie serca. Cień pacjenta przestaje znikać. Potem brama zaczyna się kruszyć."
   },
   {
    "a": "eye",
    "t": "174",
    "id": "clinic",
    "need": [],
    "group": "Pacjent",
    "q": "Dlaczego lecznica jest pusta?",
    "text": "Wszyscy czuwają przy ostatnim pacjencie. Na łóżku jest rysunek bramy, a pod nim inicjały I. i T."
   },
   {
    "a": "spirit",
    "t": "175",
    "id": "boy",
    "need": [
     "clinic"
    ],
    "group": "Pacjent",
    "q": "Kogo widzi pacjent we śnie?",
    "text": "Teo śni o siostrze Inie. Obiecała, że zamknie pęknięcie, przez które ucieka jego cień."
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
    "q": "Co wiąże pacjenta ze szczeliną?",
    "text": "Szczelina pożera nawet zatrzymany czas. Magia Erazma trzyma cień przy ciele. Jeśli ją odbierzesz teraz, Teo umrze."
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
    "q": "Kto pożyczył szatę mistrza?",
    "text": "Ina wspomina kradzież i brata. Aptekarka z rynku potrafi ustabilizować cień bez cudzej magii."
   },
   {
    "a": "timeline",
    "t": "51,60,142,188",
    "id": "clock",
    "need": [
     "confession"
    ],
    "group": "Pacjent",
    "q": "W jakiej kolejności płynęła moc?",
    "text": "Zamek, kryształ, dzwon, brama. Odwrócenie przepływu będzie bezpieczne po zabezpieczeniu Teo."
   },
   {
    "a": "eye",
    "t": "09",
    "id": "recipe",
    "need": [
     "confession"
    ],
    "group": "Zastępcza kotwica",
    "q": "Jak oddzielić cień od bramy?",
    "text": "Karta A01. W ogrodach zbierz odłamek, pryzmat, ziele i rosę ze źródła. Zbadaj każdy składnik pryzmatem."
   },
   {
    "a": "eye",
    "t": "183",
    "id": "empty",
    "need": [
     "recipe"
    ],
    "group": "Zastępcza kotwica",
    "q": "Gdzie osiadł cień?",
    "text": "Weź odłamek z ogrodów. W środku drży nitka cienia."
   },
   {
    "a": "eye",
    "t": "156",
    "id": "crystal",
    "need": [
     "recipe"
    ],
    "group": "Zastępcza kotwica",
    "q": "Co posłuży do badań?",
    "text": "Weź pryzmat z ogrodów."
   },
   {
    "a": "eye",
    "t": "154",
    "id": "herbs",
    "need": [
     "recipe"
    ],
    "group": "Zastępcza kotwica",
    "q": "Co zakotwiczy cień?",
    "text": "Weź księżycowe ziele."
   },
   {
    "a": "eye",
    "t": "191",
    "id": "water",
    "need": [
     "recipe"
    ],
    "group": "Zastępcza kotwica",
    "q": "Gdzie zebrać świeżą rosę?",
    "text": "Weź rosę u źródła."
   },
   {
    "a": "workshop",
    "t": "empty,crystal",
    "id": "essence",
    "need": [
     "empty",
     "crystal"
    ],
    "group": "Zastępcza kotwica",
    "q": "Jak wydobyć esencję?",
    "text": "Cień Teo trafia do Torby jako esencja. Dodaj ją do nalewki."
   },
   {
    "a": "workshop",
    "t": "herbs,crystal",
    "id": "herbTest",
    "need": [
     "herbs",
     "crystal"
    ],
    "group": "Zastępcza kotwica",
    "q": "Czy ziele ma dość mocy?",
    "text": "Liście są srebrne. Odmierzą dokładnie jedną dawkę."
   },
   {
    "a": "workshop",
    "t": "water,crystal",
    "id": "pureWater",
    "need": [
     "water",
     "crystal"
    ],
    "group": "Zastępcza kotwica",
    "q": "Czy rosa jest bezpieczna?",
    "text": "W próbce nie ma śladu magii Erazma."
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
    "group": "Zastępcza kotwica",
    "q": "Co zastąpi czar maga?",
    "text": "Nalewka wiąże cień z właścicielem. Podaj ją Teo."
   },
   {
    "a": "use",
    "t": "175",
    "id": "saved",
    "need": [
     "potion"
    ],
    "group": "Zastępcza kotwica",
    "q": "Jak uwolnić Teo od zaklęcia?",
    "text": "Pozwalasz sercu Teo uderzyć raz. Chłopiec otwiera oczy, a jego cień zostaje z nim. Klasztorna księga zawiera formułę zwrotu."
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
    "q": "Gdzie jest formuła zwrotu?",
    "text": "Księga ogrodów pokazuje Pieczęć zmierzchu. Odtwórz wzór i runy R01."
   },
   {
    "a": "draw",
    "t": "seal",
    "id": "sealSketch",
    "need": [
     "runes"
    ],
    "group": "Zwrot",
    "q": "Jak zabezpieczyć krawędzie?",
    "text": "Linie pieczęci zbiegają się w jednym punkcie. Wprowadź runy R01."
   },
   {
    "a": "learnRune",
    "t": "R01",
    "id": "learned",
    "need": [
     "sealSketch"
    ],
    "group": "Zwrot",
    "q": "Jak odwrócić przepływ?",
    "text": "Zamknij szczelinę Badaniem zaklęć. Moc wróci do właściciela."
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
    "text": "Szczelina zamyka się. W nieruchomym powietrzu rozbrzmiewa echo głosu Erazma. Czas na raport dla Rady."
   }
  ],
  "order": [
   "51",
   "60",
   "142",
   "188"
  ]
 }
};
# Chrono Detective 0.13.2 | Trzynaste uderzenie

Wersja do testów dla 1-4 osób. Zawiera też osobne, liniowe szkolenie solo z wersji 0.12.6. Scenariusz 02 pozostaje zapowiedzią.

## Publikacja i przygotowanie

1. Rozpakuj archiwum. Umieść zawartość w katalogu publikowanym przez GitHub Pages. Plik index.html i katalog assets muszą być na tym samym poziomie. Nie ma procesu budowania ani konfiguracji serwera gry.
2. Otwórz adres HTTPS strony. Na każdym urządzeniu sprawdź wersję 0.13.2. Jeśli wyświetli się poprzednia, zamknij stare karty i odśwież stronę.
3. Z menu gry pobierz mapę, pracownię oraz żetony z kartami. Drukuj w formacie A4 w skali 100%. Użyj jednej pracowni i jednego kompletu przedmiotów. Mapa może mieć kilka kopii. Wytnij sześć żetonów. Karty A01, A02 i R01 odłóż zakryte.
4. Najpierw ustalcie role. Osoba tworząca grę ma pierwszą rolę na liście. Na pozostałych urządzeniach role zależą od zeskanowanego zaproszenia.

## Wybór trybu

- Graj → 1 os. daje pełny dostęp do wszystkich dziedzin od początku. Warunki fabularne nadal obowiązują.
- Graj → 2, 3 lub 4 os. → Graj na jednym urządzeniu. W Aktach wybierz „Przekaż telefon” przy następnej roli. Każda ma osobną manę. Można zmieniać role bez limitu.
- Na osobnych telefonach wybierz „Graj”, liczbę osób i „Pokaż kod QR”. Druga osoba skanuje kod zwykłym aparatem telefonu i otwiera link. Można też użyć „Dołącz do drużyny” w grze. Każdy kod jest przeznaczony dla jednej roli. Po połączeniu aplikacja pokaże kolejny kod lub automatycznie rozpocznie grę, gdy drużyna będzie kompletna. Nie zamykajcie strony gospodarza.
- Szybkie parowanie wymaga internetu. Biblioteka PeerJS 1.5.5 jest dołączona lokalnie. PeerJS Cloud pośredniczy w wymianie danych potrzebnych do połączenia, Google STUN pomaga ustalić adres publiczny. Usługi te widzą adresy IP. Rozgrywka odbywa się przez bezpośredni kanał WebRTC. Najlepiej korzystać z jednej sieci Wi-Fi. Nie udostępniaj kodu poza drużyną. Zaproszenie wygasa po 3 minutach.
- Jeśli połączenie się nie uda, wybierz „Inne sposoby połączenia”. W opcji „Lokalnie · dwa skany” używajcie wyłącznie czytnika w grze. Gość wybiera „Dołącz do drużyny” i skanuje kod gospodarza, a gospodarz skanuje odpowiedź w aplikacji. Po sparowaniu wszystkich ról gospodarz rozpoczyna grę.
- Szkolenie solo ma oddzielny zapis i dawne 12 lekcji. Nie obejmuje nowego finału.

## Podział obowiązków

| Osoby | Rola | Wyłączne działania |
|---|---|---|
| 2 | Strażnik czasu | Cofnięcie czasu, chronologia, Wizja, Więź, szukanie ech, odczyt, znaki i runy |
| 2 | Medyk polowy | Prawda, Echo głosu, identyfikacja, stół, butla, używanie przedmiotów |
| 3 | Kronikarz | Cofnięcie czasu, chronologia, Echo głosu, szukanie ech |
| 3 | Alchemik | Identyfikacja, stół, butla, używanie przedmiotów, Prawda |
| 3 | Runista | Wizja, Więź, odczyt, znaki i runy |
| 4 | Chronomanta | Cofnięcie czasu, chronologia, szukanie ech |
| 4 | Alchemik | Identyfikacja, stół, butla |
| 4 | Medium | Prawda, Echo głosu, Wizja, używanie przedmiotów |
| 4 | Runista | Więź, odczyt, znaki i runy |

Wspólne są oględziny, zbieranie przedmiotów, połączenia, Kronika i Torba. Każdy odnawia własną manę i składa własny raport. Każda rola zaczyna z 8 punktami, rytuał przywraca do 5. Powtarzanie identycznego wyniku zaklęcia nie kosztuje many. Po zmianie świata ten sam cel może dać nowy wynik.

## Prowadzenie sprawy

Przejrzyjcie Akta. Rozwinięcie konkretnego pytania pokazuje rozwiązanie danego kroku. Pierwsze cztery wątki badajcie równolegle. Przekazujcie sobie odkrycia i fizyczne żetony. Kiedy jedna osoba wykonuje eksperyment, inne mogą odtwarzać drogę przesyłki, prowadzić oględziny i szukać znaków.

W Magii wybierz czynność i skieruj aparat na biały numer w czarnym kole. Dotknij obrazu po pojawieniu się złotego kręgu. Przedmioty kładź obok numeru. W pracowni pokaż jednocześnie znacznik KAMERA i oba żetony. Esencję zaznacz w aplikacji. Gotowe odkrycia pojawiają się w Kronice. W trakcie rysowania lub warzenia można dokończyć własną czynność. Jeśli otwarty formularz nie pokazuje nowej informacji, otwórz zakładkę ponownie.

Na zakończenie każda rola oddaje głos. Rozbieżne odpowiedzi można zmienić. Zgodny raport jest automatycznie sprawdzany przez Radę. Po odrzuceniu wszyscy głosują od nowa.

## Łączność i zapis

Gospodarz zatwierdza akcje kolejno. Każdy telefon zachowuje ostatni odebrany stan w pamięci przeglądarki. Aplikacja używa oddzielnych zapisów gospodarza, gościa i szkolenia. Po utracie łączności wejdź w Akta i ponów parowanie z tą samą rolą. Po utracie gospodarza wybierzcie jeden telefon z najnowszym zapisem, wybierzcie „Wznów” lub „Wznów kopię gościa” i ponownie zaproście pozostałe osoby. Wznawiający przejmuje pierwszą rolę. Można też kontynuować na jednym urządzeniu.

Parowanie jest eksperymentalne. GitHub Pages udostępnia pliki, a WebRTC wymienia stan bez serwera gry. Opcjonalna próba lokalna działa bez STUN i TURN. Sieć gościnna, izolacja klientów, brak uprawnień, usypianie karty lub ograniczenia przeglądarki mogą przerwać połączenie. Użyj aktualnej przeglądarki z obsługą WebRTC, CompressionStream i aparatu. Gdy nie udaje się zestawić połączenia, wybierz tryb na jednym urządzeniu. Nie ma automatycznej migracji gospodarza ani trybu zdalnego z gwarancją połączenia.

## Tryb awaryjny dla parowania lokalnego

Jeżeli po zeskanowaniu odpowiedzi przez gospodarza w ciągu 10 sekund nie otworzy się kanał danych, gospodarz może wybrać „Ponów lokalnie” lub „Tryb awaryjny · internet”. Jeżeli brakuje lokalnego adresu, opcje pojawią się od razu. W razie trudności po stronie gościa gospodarz może nacisnąć „Problem z połączeniem?” pod swoim kodem.

1. Gospodarz wybiera tryb awaryjny dla jednej roli. Pozostałe telefony zachowują swoje połączenia.
2. Gość wybiera „Skanuj nowe zaproszenie” lub „Dołącz do drużyny”, skanuje nowy kod i akceptuje próbę z STUN.
3. Gospodarz skanuje nową odpowiedź. Stare kody przestają działać.
4. Jeśli się nie uda, użyjcie hotspotu i ponówcie lokalnie lub grajcie na jednym telefonie.

Serwery Google stun.l.google.com i stun1.l.google.com (port 19302) pomagają ustalić adres publiczny. Widzą adres IP. Gra nie wysyła do nich treści sprawy. Bez serwera przekaźnikowego TURN połączenie z różnych sieci nie zawsze się uda.

## Testy

Uruchom node test-case.js dla wszystkich składów, node test-engine.js dla szkolenia. Plik PRZEJSCIE.md zawiera rozwiązanie nowej wersji. SZKOLENIE-0126.md opisuje tylko dawny wariant. Biblioteki jsQR 1.4.0 i qrcode-generator 1.4.4 są dołączone lokalnie z licencjami.

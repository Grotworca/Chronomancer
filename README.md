# Chronomancer 0.12.5 - Trzynaste uderzenie

Statyczna aplikacja PWA na GitHub Pages. Wgraj zawartość ZIP do katalogu głównego repozytorium i nadpisz pliki. Kamera wymaga HTTPS. Zapis wersji 0.12.3 jest kompatybilny. Nie trzeba resetować śledztwa.

## Wydruki
Druk A4 poziomo, 100%. Mapa Wroniego Brodu z białymi numerami na czarnych kołach (`assets/mapa-a4.pdf`), nowa pracownia (`assets/pracownia-a4.pdf`), nowe żetony i trzy karty wiedzy (`assets/zetony-przedmioty-a4.pdf`). Użyj dotychczasowej mapy 0.12.3; nie drukuj jej ponownie. Pracownia i żetony z 0.12 pozostają kompatybilne. Wytnij sześć przedmiotów i trzy karty. Karty trzymaj zakryte do odkrycia. Znaczniki i ich białe marginesy muszą pozostać widoczne. Żetony w puli nie są własnością gracza, dopóki aplikacja nie potwierdzi zdobycia. Zdobyte kładź na półce; zużyte wracają do puli. Nie trzeba skanować karty wiedzy.

## Dlaczego fizyczne elementy
Pracownia nie jest tylko graficzną reprezentacją torby. Kamera odczytuje układ BADANY / NARZĘDZIE oraz BAZA / DODATEK; kolejność ma znaczenie. Nie ma interfejsu do zastępowania fizycznych żetonów w tych akcjach. Pryzmat jest narzędziem i katalizatorem, nie zużywa się. Esencja cienia istnieje wirtualnie. Karty przechowują parametry procesu i formułę runiczną, które nie są automatycznie podane w grymuarze. Podpowiedź w treści rozdziału jest awaryjną pomocą. Półka jest fizycznym organizatorem (nie skanowana automatycznie).

## Playtest (spoilery)
1. Oględziny 02; Wizja 01.
2. Prawda 02: animacja utraty cienia.
3. Identyfikacja 04 i 16.
4. Weź 16 i 11. Pracownia: odłamek na górnym polu BADANY, pryzmat na dolnym NARZĘDZIE; znacznik 4 widoczny. Zbadaj układ. Otrzymasz wirtualną esencję, oba przedmioty pozostają.
5. Cofnięcie czasu 06, 21, 15.
6. Chronologia 06,21,15,02.
7. Echo głosu 07. Wizja 09 lub 17. Odkryj A01. Wizja 17 odblokowuje również A02.
8. Weź 08 (lub 12) oraz 10. Użyj butli: rosa w BAZIE (góra), ziele w DODATKU (dół). Zaznacz esencję cienia; niska temperatura, w prawo, moc 2. Pokaż znacznik 5 i oba żetony. Weź żeton nalewki z puli. Opcjonalnie badaj rosę, ziele, nalewkę lub atrament za pomocą pryzmatu na stole.
9. Nalewka świtu obok 02 (nie zasłaniaj numeru): animacja przywrócenia cienia.
10. Szukaj ech na lewo od szczeliny 13 (współrzędne 1180,883). Więź 13.
11. Odczyt 20, weź R01, w Księgach ułóż ᚾ ᛟ ᛞ, zapamiętaj. Pieczęć zmierzchu na 13: animacja zamknięcia szczeliny.
12. Raport: 02,04,15,24.

Opcjonalna A02: z drugiego źródła rosy i pryzmatu przygotuj Atrament cieni: wysoka temperatura, lewo, moc 1. Pryzmat pozostaje, rosa zostaje zużyta. Użyj atramentu na 24 przed raportem, aby uzyskać dodatkowy dowód. Możesz powrócić do księgi lub pracowni pomiędzy etapami. Nieudana próba nie zużywa składników.

## Architektura scenariuszy
Mapa i współrzędne są wspólne, odpowiedzi zaklęć zależą od `state.mission` i `scenarioEvents` (engine.js). Misja 01 jest kompletna. Misja 02 ma trzy demonstracyjne odpowiedzi dla tych samych celów, ale nie jest grywalna ani odblokowana. Pełny drugi scenariusz wymaga nowych etapów, reguł i dowodów. Oględziny obiektów opisują stałe elementy mapy. Stan misji zapisuje się lokalnie. Menu misji pojawia się przy uruchomieniu, postęp można wznowić. Tekst rozdziału pod ikoną dokumentu; ustawienia pod kołem zębatym. Zaklęcia otwierają kamerę bez pośredniego menu. Zachowano kręgi runiczne Match-3 i manę testową (od rozdziału 3).

## Testy i ograniczenia
`node test-engine.js`, `node test-mana.js`, `node test-workshop.js`, `node test-ui.js`.
Dwa pełne przejścia silnika (normalna i testowa mana), opcjonalny atrament, błędna kolejność, zły parametr, różne odpowiedzi scenariuszowe. 1000 układów rytuału. Rozpoznawanie sześciu cyfrowych wycinków nowej mapy oraz pięciu cyfrowych kompozycji rzeczywistych wydruków pracowni i żetonów. Test UI przez symulację DOM, nie na telefonie. Chromium zablokował lokalny adres; nie potwierdzono animacji, FPS ani wykrywania wydruku na fizycznym urządzeniu. Animacje są programowe na Canvas, z pozycjonowaniem względem obrazu, nie plikami GIF. Nie ma pełnej animacji 3D ani fizycznego silnika. Mapa ma nową, uproszczoną wektorową grafikę prototypową.


## Aktualizacja 0.12.3 - rozpoznawanie liczb
Z mapy usunięto wszystkie techniczne znaczniki. Numery 01–24 mają białe cyfry na czarnym kole z jasnym konturem; średnica nominalna wzrosła o 20% względem pierwotnego pola. Czytnik cyfr w Web Workerze analizuje lokalny obszar kręgu, wykrywa ciemne pola, kompensuje ich zniekształcenie eliptyczne i dopasowuje rzeczywiste kształty cyfr, ograniczając wynik do 24 znanych numerów. Nie wymaga połączenia z internetowym OCR. Zwykłe zaklęcia i Weź wyzwalają się na pierwszym zaakceptowanym odczycie. Dla przedmiotów połóż żeton obok numeru (nie na nim), utrzymując oba elementy w kadrze. Pracownia zachowuje dotychczasowe znaczniki i reguły. Dla ukrytych ech pozostaje alternatywne rozpoznawanie ilustracji. Zapis 0.12 jest kompatybilny.

Testy cyfrowe: 144/144 i 192/192 prawidłowych rozpoznań (różne skale, obroty, perspektywa, jasność, szum, rozmycie). Testy fizycznych żetonów były symulacjami obrazu; nie wykonano testu na rzeczywistym telefonie. Nie jest to gwarancja odczytu ani latencji poniżej 1 s w rzeczywistych warunkach.

## Aktualizacja 0.12.4 - świadome rzucanie czarów
- Dwa segmentowane, powoli obracające się w przeciwnych kierunkach okręgi; środek pozostaje pusty. Pierwsze rozpoznanie liczby rozświetla krąg na złoto. Dotknięcie obrazu kamery wykonuje wybraną akcję. Nie ma automatycznego rzucania zaklęć. Krótki margines utraty odczytu: 650 ms dla numerów; dotychczasowy margines dla przedmiotów i pracowni.
- Duże nieruchome okno wyniku w widoku kamery. Treść przewijana wewnątrz, przycisk DALEJ zawsze widoczny. Rozpoznawanie innych celów, utrata obrazu i przycisk powrotu nie zamykają wyniku. DALEJ kontynuuje skanowanie albo wraca do grymuaru po odblokowaniu następnego rozdziału.
- Pamięć odpowiedzi zaklęć według misji, akcji, celu i rzeczywistego efektu. Powtórzenie identycznej odpowiedzi (także braku echa) jest darmowe, również przy zerowej manie. Nowa odpowiedź fabularna zużywa standardowy koszt raz; np. Prawda po odzyskaniu cienia, Więź po zamknięciu szczeliny. Historyczne echa pozostają niezmienione. Ponowna Pieczęć nie zużywa many.
- Nie zmieniono mapy, czytnika liczb ani znaczników przedmiotów.

Testy 0.12.4: `node test-camera-action.js`, `node test-repeat-mana.js`, `node test-engine.js`, `node test-ui.js`, `node test-mana.js`, `node test-workshop.js`. Dodatkowo Chromium z symulowanym obrazem kamery i odpowiedziami workera: widok 390×844 oraz 844×390, dotknięcie, utrzymanie wyniku po utracie celu i przycisk DALEJ w obrębie ekranu. Nie testowano na fizycznym telefonie.

## Aktualizacja 0.12.5 - nauka w terenie
Nowa fabuła: sfałszowane polecenie Rady, kurier wykonujący nieświadomie część planu, skradziony cień jako źródło energii przejścia pod murami. Mentorka Irena prowadzi adepta przez zapieczętowane formuły polowego grymuaru. Każdy z 12 rozdziałów uzasadnia odblokowanie funkcji zdobytymi dowodami. Komunikat o odblokowaniu zawiera uzasadnienie, treść rozdziału jest dostępna pod ikoną dokumentu. Nowe rozdziały po akcji w kamerze pokazują instrukcję po DALEJ. Zmiany tekstu nie powodują ponownego kosztu many dla znanych, niezmienionych efektów; rzeczywiście zmienione wyniki fabularne nadal kosztują manę.

Pracownia ma dwie lekcje z diagramem zgodnym z wydrukiem (góra/dół), przy rozdziale 4 i 8. W rozdziale 4 zabierz 16 i 11, umieść odłamek na górnym polu BADANY, pryzmat na dolnym NARZĘDZIE, pokaż znacznik KAMERA i oba żetony. Kliknij Zbadaj na obrazie. Wirtualna esencja jest w torbie, fizyczne elementy wracają na półkę. W rozdziale 8 weź kartę A01, rosę z 08 lub 12 i ziele 10; ułóż rosę u góry butli, ziele u dołu, zaznacz wirtualną esencję i nastaw parametry z karty. Pokaż znacznik butli i oba żetony, kliknij Uwarz. Zużyte składniki wracają do puli; pobierz żeton nalewki. W kolejnych rozdziałach instrukcja jest zwijana. Nie zmieniono wydruków ani algorytmu rozpoznawania cyfr.

Krąg fioletowy i złoty nadal mają dwa obracające się pierścienie z pustym środkiem. Przy rozpoznaniu złote segmenty zmieniają grubość, podział, promienie i kierunek obrotu oraz emitują 18 animowanych iskier na zewnątrz. Aktywacja pozostaje ręczna, wynik do DALEJ. Nie zmieniono częstotliwości skanowania.

Testy 0.12.5: `node test-story-update.js`, `node test-ui.js`, `node test-engine.js`, `node test-repeat-mana.js`, `node test-camera-action.js`, `node test-mana.js`, `node test-workshop.js`. Testy silnika, symulowanego interfejsu i wywołań Canvas, bez pomiarów FPS i bez fizycznego telefonu. Zapis 0.12 jest kompatybilny; dla nowej historii od początku wybierz reset w ustawieniach.

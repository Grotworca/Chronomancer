# Chronomancer 0.12.1 - Trzynaste uderzenie

Statyczna aplikacja PWA na GitHub Pages. Wgraj zawartość ZIP do katalogu głównego repozytorium i nadpisz pliki. Kamera wymaga HTTPS. Nowy zapis ma osobny klucz, poprzedni zapis nie jest kasowany.

## Wydruki
Druk A4 poziomo, 100%. Nowa mapa Wroniego Brodu (`assets/mapa-a4.pdf`), nowa pracownia (`assets/pracownia-a4.pdf`), nowe żetony i trzy karty wiedzy (`assets/zetony-przedmioty-a4.pdf`). Nie używaj starych map ani pracowni. Wytnij sześć przedmiotów i trzy karty. Karty trzymaj zakryte do odkrycia. Znaczniki i ich białe marginesy muszą pozostać widoczne. Żetony w puli nie są własnością gracza, dopóki aplikacja nie potwierdzi zdobycia. Zdobyte kładź na półce; zużyte wracają do puli. Nie trzeba skanować karty wiedzy.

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
9. Nalewka świtu na 02: animacja przywrócenia cienia.
10. Szukaj ech na lewo od szczeliny 13 (współrzędne 1180,883). Więź 13.
11. Odczyt 20, weź R01, w Księgach ułóż ᚾ ᛟ ᛞ, zapamiętaj. Pieczęć zmierzchu na 13: animacja zamknięcia szczeliny.
12. Raport: 02,04,15,24.

Opcjonalna A02: z drugiego źródła rosy i pryzmatu przygotuj Atrament cieni: wysoka temperatura, lewo, moc 1. Pryzmat pozostaje, rosa zostaje zużyta. Użyj atramentu na 24 przed raportem, aby uzyskać dodatkowy dowód. Możesz powrócić do księgi lub pracowni pomiędzy etapami. Nieudana próba nie zużywa składników.

## Architektura scenariuszy
Mapa i współrzędne są wspólne, odpowiedzi zaklęć zależą od `state.mission` i `scenarioEvents` (engine.js). Misja 01 jest kompletna. Misja 02 ma trzy demonstracyjne odpowiedzi dla tych samych celów, ale nie jest grywalna ani odblokowana. Pełny drugi scenariusz wymaga nowych etapów, reguł i dowodów. Oględziny obiektów opisują stałe elementy mapy. Stan misji zapisuje się lokalnie. Menu misji pojawia się przy uruchomieniu, postęp można wznowić. Tekst rozdziału pod ikoną dokumentu; ustawienia pod kołem zębatym. Zaklęcia otwierają kamerę bez pośredniego menu. Zachowano kręgi runiczne Match-3 i manę testową (od rozdziału 3).

## Testy i ograniczenia
`node test-engine.js`, `node test-mana.js`, `node test-workshop.js`, `node test-ui.js`.
Dwa pełne przejścia silnika (normalna i testowa mana), opcjonalny atrament, błędna kolejność, zły parametr, różne odpowiedzi scenariuszowe. 1000 układów rytuału. Rozpoznawanie sześciu cyfrowych wycinków nowej mapy oraz pięciu cyfrowych kompozycji rzeczywistych wydruków pracowni i żetonów. Test UI przez symulację DOM, nie na telefonie. Chromium zablokował lokalny adres; nie potwierdzono animacji, FPS ani wykrywania wydruku na fizycznym urządzeniu. Animacje są programowe na Canvas, z pozycjonowaniem względem obrazu, nie plikami GIF. Nie ma pełnej animacji 3D ani fizycznego silnika. Mapa ma nową, uproszczoną wektorową grafikę prototypową.

## Poprawka 0.12.1
Usunięto przeliczenie współrzędnych ze starej mapy. Dodatkowa skala wyszukiwania w razie utraty rejestracji, natychmiastowy wybór po dotknięciu przy świeżej pozycji, diagnostyka rozpoznania mapy/celu. Zapis wersji 0.12 i wydruki bez zmian.

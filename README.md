# Chronomancer 0.6 – przepinanie sznurków

Aktualizacja 0.6: wszystkie mapy i żetony z 0.3/0.4 są zgodne. Rozpakuj ZIP do katalogu głównego repozytorium i nadpisz pliki.

- Domyślnie nieskończona mana w nowych i przeniesionych zapisach. Przełącznik pod licznikiem many włącza lub wyłącza tryb testowy. Tryb nie zużywa rzeczywistej many.
- Rytuał „Splątane nici”: 9 nieruchomych kółek z trzema rodzajami symboli, 3 rozgałęzione sznurki po 3 końce. Przeciągnij koniec do innego kółka: sznurek ciągnie się za palcem, a zajęte końce zamieniają się miejscami. Każde kółko ma dokładnie jeden koniec. Połącz wszystkie trójki identycznych symboli ze sznurkiem o tym samym kolorze. Układy wymagają dokładnie 2–3 przepięć w rozwiązaniu optymalnym. Bez limitu czasu, +5 many (maks. 8).
- Strzałka wewnątrz aplikacji i zdarzenie cofania historii zamykają rytuał/AR/wynik lub wracają do poprzedniej zakładki. Zachowanie sprzętowego przycisku w przeglądarce zależy również od systemu.
- Testy: `node test-engine.js`, `node test-ar.js`, `node test-mana.js`. 100 losowych układów, koszty many, nagroda i limit. Interfejs dotykowy sprawdzony w Chromium z wstrzykniętym HTML (bez rzeczywistego telefonu).

## Dokumentacja wersji 0.4 (AR)


Aktualizacja wydajności AR wersji 0.3. Zachowuje zapis gry, mapę, znaczniki 21 przedmiotów i reguły. Nie trzeba drukować nowych komponentów ani resetować kampanii.

## Instalacja na GitHub Pages
Rozpakuj ZIP, w repozytorium Grotworca/Chronomancer wgraj całą zawartość katalogu (włącznie z assets, index.html bezpośrednio w głównym katalogu), zatwierdź Commit changes. Nie zmieniaj ustawień Pages. Otwórz https://grotworca.github.io/Chronomancer/ i odśwież po wdrożeniu. Jeśli widzisz starszą wersję, zamknij wszystkie karty aplikacji i ponownie otwórz stronę. Nie usuwaj danych przeglądarki, jeśli chcesz zachować zapis. Kamera wymaga HTTPS.

## Wydruki
- assets/mapa-a4.pdf — zwykła mapa 01 z wersji 0.1, A4 poziomo. Bez narożnych kodów.
- assets/zetony-przedmioty-a4.pdf — nowy arkusz 21 przedmiotów, A4 pionowo, 100%. Wytnij po przerywanej linii, zachowaj białą obwódkę.
- assets/mapa-ar-a4.pdf — stara mapa z 4 narożnikami jako opcjonalna metoda awaryjna.

## AR
Grymuar > Uruchom AR > Włącz kamerę. Wybierz Szukaj, Zaklęcie lub Przedmioty. Zbliż telefon do charakterystycznego fragmentu mapy, poczekaj na komunikat „Mapa rozpoznana · fragment ilustracji”. Jeśli obraz ma za mało szczegółów, odsuń nieco kamerę. Czary wybierasz wyłącznie w aplikacji; nie używaj starych żetonów akcji. Przedmiot musi być zdobyty w cyfrowej torbie przed użyciem fizycznego żetonu. Kliknij przycisk pojawiający się bezpośrednio nad celem na obrazie kamery. Wynik również pojawia się na obrazie; po nim wybierz Kontynuuj poszukiwania. Cel utrzymuje się do 2,8 s po utracie wykrycia. Dotknięcie innego miejsca albo zmiana trybu lub zaklęcia celowo zwalnia blokadę. Po utracie pozycji grafika pozostaje w ostatnim znanym miejscu, nie jest to śledzenie rzeczywistego ruchu telefonu. Przerywana ramka oznacza zapamiętany cel. Połóż pojedynczy przedmiot środkiem na numerze, lub dwa obok siebie po przeciwnych stronach numeru. Nie zasłaniaj całej ilustracji. Podczas skanowania usuń inne żetony z kadru.

## Przykładowe testy (spoiler)
- Wizja na 17 (zaklęcie cyfrowe): poznaj recepturę.
- Weź 08 i 10, następnie umieść wodę i zioła obok numeru 09: wytworzenie antidotum. Umieść antidotum na 02: odwrócenie przemiany.
- Weź 14 i 19, umieść tarczę i miecz obok 19: uzbrojenie wojownika.
- Weź 17 i 11, umieść księgę i kryształ obok 13: ustabilizowanie portalu.
- Weź 22 (złoto), użyj na 07 (kupiec), użyj uzyskanego klucza na 18: otwarcie skrzyni.
- Oryginalne ścieżki rozwiązania sprawy, cyfrowe runy, kronika, mana, raport i trzy anomalie pozostają dostępne.

## Co zmieniono w 0.4
- Natywny element video wyświetla kamerę niezależnie od analizy. Przezroczysta warstwa canvas zawiera wyłącznie grafikę AR. Żądana częstotliwość kamery: 30 FPS (sprzęt i przeglądarka decydują o wyniku).
- Analiza obrazu w osobnym Web Workerze; maksymalnie jedna klatka w analizie, bez kolejki starych klatek. Rozdzielczość analizy do 768 px na dłuższym boku. Indeks binarnych deskryptorów z wieloma tablicami skrótów, pełne dopasowanie tylko awaryjnie. Pomiędzy rozpoznaniami śledzenie małych fragmentów obrazu, okresowa rekalibracja. Wyszukiwanie znaczników przede wszystkim w trybie przedmiotów.
- Przyciski i wyniki bezpośrednio na obrazie kamery. Stabilizacja pozycji, histereza, blokada celu przez 2,8 s po utracie wykrycia i zamrożenie przycisku na czas dotyku. Zmiana celu wymaga kilku potwierdzeń; chwilowa utrata jednego z dwóch żetonów nie od razu zmienia kombinację.
- W stopce wyświetlany jest czas analizy ostatniej klatki w ms, a nie liczba FPS kamery.
- Zmieniony klucz cache PWA. Jeśli widzisz starą wersję, zamknij wszystkie karty gry, ponownie otwórz i odśwież. Nie usuwaj danych witryny, jeśli chcesz zachować stan.

## Testy i ograniczenia
Testy Node: wszystkie cztery ścieżki silnika, 21 markerów z obrotem, pięć wycinków oryginalnej mapy, trzy przesunięcia kamery i utrata obrazu. W osobnym wątku na komputerze: ponowne rozpoznanie cyfrowych wycinków 167-301 ms, lokalne śledzenie 3-10 ms. Test Chromium (390 × 844, wirtualny obraz z mapy, wątek worker z danymi osadzonymi na potrzeby testu): pojawienie się przycisku Wizja 17 na obrazie, jego utrzymanie po 800 ms zasłonięcia oraz prawidłowe wykonanie akcji i zamknięcie kamery. Brak błędów JS w tym teście. Środowisko blokowało nawigację HTTP, dlatego nie testowano rzeczywistego wdrożenia przez HTTPS i service workera na GitHub Pages. Nie wykonano testu na fizycznym telefonie i nie gwarantujemy konkretnej liczby FPS. Białe i powtarzalne fragmenty, rozmycie, zasłonięcie rysunku i zbyt duże zbliżenie mogą utrudniać rozpoznawanie. Dwie kombinacje wymagają widoczności znaczników i ilustracji. W razie problemów sprawdź wersję na ekranie, model telefonu, przeglądarkę oraz czas analizy w ms. Kamera i dane rozpoznawania pozostają lokalne. Część dodatkowych przedmiotów pozostaje rezerwą na przyszłe scenariusze.

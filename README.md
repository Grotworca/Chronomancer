# Magowie Śledczy – Chronomancer (prototyp 0.1)

Polska mobilna aplikacja towarzysząca grze Print & Play. Jedno kompletne śledztwo: Klątwa nad rzeką. Wydrukuj `assets/mapa-a4.pdf` na A4 w poziomie. Numery na mapie są celami akcji. Bez skanowania, konta ani serwera.

## Uruchomienie na GitHub Pages

1. Utwórz nowe publiczne repozytorium na github.com/new, np. `chronomancer`.
2. Rozpakuj ZIP. W repozytorium wybierz Add file > Upload files i przenieś **zawartość** rozpakowanego folderu, łącznie z folderem `assets` (nie sam ZIP ani folder nadrzędny). Zatwierdź przez Commit changes.
3. W Settings > Pages, Build and deployment ustaw Source: Deploy from a branch, Branch: main, Folder: /(root), Save.
4. Gdy GitHub opublikuje stronę, w Settings > Pages pojawi się jej rzeczywisty adres. Typowy adres: https://NAZWA-UZYTKOWNIKA.github.io/chronomancer/.
5. Otwórz adres na telefonie. Możesz dodać stronę do ekranu początkowego. PWA zawiera service worker, który po udanej pierwszej instalacji buforuje pliki do pracy offline.

## Testowanie na komputerze

Otwórz index.html w przeglądarce z rozpakowanego folderu. Dla pełnego testu PWA uruchom lokalny serwer: `python -m http.server 8000` i otwórz http://localhost:8000. Alternatywnie użyj osobnego samodzielnego pliku HTML dołączonego do odpowiedzi.

## Mechaniki

- 24 cele, oględziny, sześć zaklęć podstawowych, trzy formuły runiczne.
- Ekwipunek, wytwarzanie antidotum, kryształ, mana i medytacja.
- Odkrywanie dowodów, zapisywanie historii działań, porządkowanie czterech ech, raport końcowy.
- Trzy różne metody ratowania owiec i alternatywne pozyskiwanie antidotum. Ingerencja zmienia opis aktualnej historii; wydruk pozostaje zapisem pierwotnej linii czasu.
- Lokalny zapis (localStorage); bez synchronizacji pomiędzy urządzeniami. Reset w zakładce Raport.

## Struktura

`engine.js` – dane obiektów, teksty, zaklęcia, warunki i stan świata. `app.js` – interfejs. `style.css` – wygląd. `assets/` – mapa A4, SVG, PNG, ilustracje i ikony. `manifest.webmanifest`, `sw.js` – PWA. `test-engine.js` – testy Node.js (`node test-engine.js`, zawiera rozwiązania). Nie trzeba instalować zależności.

Mapa to nowa kompozycja wykorzystująca fragmenty dostarczonych rysunków oraz dodatkowe elementy wektorowe; nie jest finalną ilustracją produkcyjną. Aplikacja zawiera tekstowe i statyczne ilustracje wyników, nie pełne animacje ani edytor scenariuszy. Kolejne scenariusze wymagają rozszerzenia danych silnika. Testy automatyczne obejmują cztery ścieżki przejścia. Pełny test wdrożenia HTTPS oraz PWA offline trzeba wykonać na rzeczywistym GitHub Pages.

## Aktualizacja 0.2 — rozszerzona rzeczywistość

Wersja 0.2 zachowuje wszystkie akcje, scenariusz, zapis `chronomancer-pl-v1`, mapę i interfejs z wersji 0.1. Dodatkowo zawiera ekran **Magiczna soczewka**. Na GitHub Pages wgraj zawartość ZIP bez dodatkowego folderu, nadpisując istniejące pliki. Jeżeli po publikacji widzisz 0.1, odśwież stronę ponownie po aktualizacji service workera lub zamknij wszystkie karty aplikacji i otwórz ją jeszcze raz. Nie kasuj danych witryny, jeśli chcesz zachować zapis. W przypadku zakończonego śledztwa rozpocznij nowe.

### Wydruki
- `assets/mapa-ar-a4.pdf`: nowy wydruk tej samej mapy, A4 poziomo, 100% albo dopasuj do strony, jeśli drukarka ucina brzegi. Wszystkie cztery czarne znaczniki muszą być pełne i widoczne. Numeracja i scenariusz bez zmian.
- `assets/zetony-ar-a4.pdf`: A4 pionowo, 100%. Wytnij 11 żetonów po przerywanej linii. Nie przycinaj białego marginesu wokół wzoru. Opcjonalnie podklej kartonem.
- SVG obu materiałów są w `assets/`.

### Kamera
1. Otwórz aplikację na HTTPS (GitHub Pages), przejdź do Grymuaru → Uruchom AR → Włącz kamerę. Zaakceptuj uprawnienie do kamery. Zamknij AR krzyżykiem, aby zwolnić kamerę.
2. Połóż mapę na płaskiej powierzchni. Ustaw telefon nad nią tak, by widzieć wszystkie cztery czarne kwadraty. Wskaźnik ma pokazać „Mapa rozpoznana · 4/4”. Dobre, rozproszone światło i brak refleksów ułatwiają śledzenie. Obrót telefonu poziomo zwiększa pole widzenia.
3. Tryb **Szukaj**: celownik przesuwasz dotknięciem obrazu lub ruchem telefonu. Kiedy natrafisz na ukrytą anomalię i pojawi się pulsujący znacznik, naciśnij Odkryj ukryte echo. Są trzy dodatkowe echa; każde można odebrać tylko raz. Nie są wymagane do ukończenia sprawy.
4. Tryb **Zaklęcie**: wybierz akcję, dotknij numeru na obrazie lub wyceluj w niego, poczekaj na stabilne wykrycie, naciśnij Użyj akcji.
5. Tryb **Żeton**: połóż jeden żeton centralnie na numerze. Kamera rozpoznaje wzór żetonu oraz jego położenie względem mapy. Potwierdź Aktywuj żeton. Przykład bez dużego spoilera: żeton Wizji na 17. Koszty many, wymóg poznania run i posiadania przedmiotów są identyczne jak w dotychczasowym silniku. Sam nadruk przedmiotu nie dodaje go do ekwipunku. Nie kładź kilku żetonów równocześnie.
6. Wynik jest widoczny jako zakotwiczona animacja/ilustracja na obrazie i w karcie rezultatu. Po naciśnięciu Kontynuuj poszukiwania możesz wykonać kolejną akcję. Nie ma samoczynnego zużywania many w trakcie skanowania.

### Technika i testy
AR 2D oparte na czterech znacznikach fiducjalnych (wzory zgodne z 4x4 ArUco) oraz lokalnym trackerze płaszczyzny (`ar-tracker.js`, `ar-data.js`, `ar.js`). Brak zależności CDN, przesyłania obrazu, konta czy backendu. Nie jest to MindAR rozpoznający same ilustracje. W prototypie wszystkie cztery narożniki muszą być widoczne; nie obsługuje dowolnego zbliżenia na pojedynczy obiekt. Rozpoznanie jednego żetonu i jego środka następuje w układzie współrzędnych mapy. Potwierdzenie wymaga dwóch kolejnych rozpoznań. Stabilność zależy od kamery, oświetlenia i jakości wydruku.

`node test-engine.js` — cztery oryginalne ścieżki rozwiązania sprawy. `node test-ar.js` — pozycje i obroty wszystkich 11 żetonów na syntetycznej perspektywie, ograniczenia ekwipunku i jednorazowe echa. Dodatkowo przetestowano interfejs w Chromium z syntetycznym strumieniem wideo, bez rzeczywistej kamery. Nie wykonano testu na fizycznym telefonie ani na opublikowanym repozytorium. 

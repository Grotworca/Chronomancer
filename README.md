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

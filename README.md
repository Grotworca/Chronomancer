# Chronomancer 0.3 — Magowie Śledczy

Aktualizacja istniejącej gry. Zapis wersji 0.2 pozostaje zgodny. Dla pełnego testu rozpocznij nowe śledztwo w Raporcie.

## Instalacja na GitHub Pages
Rozpakuj ZIP, w repozytorium Grotworca/Chronomancer wgraj całą zawartość katalogu (włącznie z assets, index.html bezpośrednio w głównym katalogu), zatwierdź Commit changes. Nie zmieniaj ustawień Pages. Otwórz https://grotworca.github.io/Chronomancer/ i odśwież po wdrożeniu. Jeśli widzisz starszą wersję, zamknij wszystkie karty aplikacji i ponownie otwórz stronę. Nie usuwaj danych przeglądarki, jeśli chcesz zachować zapis. Kamera wymaga HTTPS.

## Wydruki
- assets/mapa-a4.pdf — zwykła mapa 01 z wersji 0.1, A4 poziomo. Bez narożnych kodów.
- assets/zetony-przedmioty-a4.pdf — nowy arkusz 21 przedmiotów, A4 pionowo, 100%. Wytnij po przerywanej linii, zachowaj białą obwódkę.
- assets/mapa-ar-a4.pdf — stara mapa z 4 narożnikami jako opcjonalna metoda awaryjna.

## AR
Grymuar > Uruchom AR > Włącz kamerę. Wybierz Szukaj, Zaklęcie lub Przedmioty. Zbliż telefon do charakterystycznego fragmentu mapy, poczekaj na komunikat „Mapa rozpoznana · fragment ilustracji”. Jeśli obraz ma za mało szczegółów, odsuń nieco kamerę. Czary wybierasz wyłącznie w aplikacji; nie używaj starych żetonów akcji. Przedmiot musi być zdobyty w cyfrowej torbie przed użyciem fizycznego żetonu. Potwierdź akcję na ekranie. Połóż pojedynczy przedmiot środkiem na numerze, lub dwa obok siebie po przeciwnych stronach numeru. Nie zasłaniaj całej ilustracji. Podczas skanowania usuń inne żetony z kadru.

## Przykładowe testy (spoiler)
- Wizja na 17 (zaklęcie cyfrowe): poznaj recepturę.
- Weź 08 i 10, następnie umieść wodę i zioła obok numeru 09: wytworzenie antidotum. Umieść antidotum na 02: odwrócenie przemiany.
- Weź 14 i 19, umieść tarczę i miecz obok 19: uzbrojenie wojownika.
- Weź 17 i 11, umieść księgę i kryształ obok 13: ustabilizowanie portalu.
- Weź 22 (złoto), użyj na 07 (kupiec), użyj uzyskanego klucza na 18: otwarcie skrzyni.
- Oryginalne ścieżki rozwiązania sprawy, cyfrowe runy, kronika, mana, raport i trzy anomalie pozostają dostępne.

## Ograniczenia
Lokalne rozpoznawanie to własny tracker cech obrazu, nie MindAR. Dane są przygotowane dla tej jednej mapy. Białe i powtarzalne fragmenty, rozmycie, zasłonięcie rysunku i zbyt duże zbliżenie mogą utrudnić rozpoznawanie. Dwie kombinacje przedmiotów wymagają widoczności obu znaczników i ilustracji. Część dodatkowych przedmiotów to zasób pod przyszłe sprawy — nie ma jeszcze osobnych efektów każdego z 21 przedmiotów. Efekty AR to istniejące animacje 2D i karty wyniku, nie pełne animacje postaci. Testy: cztery pierwotne ścieżki silnika, syntetyczne znaczniki 21 przedmiotów i obroty, cyfrowy wycinek mapy oraz alchemia. Nie wykonano testu na fizycznym telefonie ani rzeczywistego wdrożenia na GitHubie.

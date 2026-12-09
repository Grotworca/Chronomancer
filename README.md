# Chronomancer 0.10 - Pracownia Maga

## Aktualizacja
Rozpakuj ZIP do głównego katalogu repozytorium GitHub Pages, nadpisując poprzednie pliki. Otwórz stronę na telefonie przez HTTPS. Wersja 0.10 ma nowy klucz zapisu (poprzedni zapis zostaje zachowany lokalnie, ale gra 0.10 zaczyna nowe śledztwo). Wydruk mapy z 0.1/0.3 pozostaje kompatybilny; dodaj planszę pracowni. Wcześniejsze żetony z 0.3 mają te same znaczniki. Nowy arkusz zawiera tylko 8 używanych przedmiotów. Druk 100%.

## Rozgrywka
Misja otwiera się po dotknięciu jej tytułu. Grymuar: wybierz zaklęcie lub Weź, a kamera otworzy się automatycznie. Szukaj ech oraz Użyj żetonu to pozostałe działania na mapie. Wszystkie akcje na obiektach, w tym poznane czary runiczne i używanie wirtualnej mikstury, korzystają z kamery. W trybie fizycznych przedmiotów umieść jeden zdobyty żeton na celu. Potwierdź przycisk nad obrazem.

### Pracownia
Stół: połóż jeden zdobyty żeton w polu PRZEDMIOT, pokaż kamerze znacznik stołu oraz żeton i potwierdź badanie. Księga odkrywa drugą recepturę i Pieczęć portalu; fiolka jest zużywana i daje wirtualną Esencję osadu; kryształ daje do 4 many (jeśli mana nie jest pełna). Półka jest miejscem fizycznego przechowywania; nie trzeba jej skanować. Butla: wybierz odkrytą recepturę, ustaw parametry, opcjonalnie wybierz wirtualny składnik z Torby. Połóż fizyczne składniki w polach butli. Kamera musi widzieć znacznik butli i potrzebne żetony, nie całą kartkę. Potwierdź warzenie. Nieudana próba nie zużywa składników.

### Przykłady testowe (spoilery)
- Prawda 02, Identyfikacja 04, Cofnięcie czasu 15, Myśli 09, Oględziny 06 i 21. Chronologia 06,21,15,02.
- Wizja 17 (przepis), Weź 08 (woda), Weź 10 (srebrnik). W pracowni wybierz Antidotum, średnia temperatura, mieszanie w lewo, moc 1. Dwa żetony w butli. Użyj zdobytego antidotum na 02.
- Weź 17 (księga), zbadaj na stole. Weź 16 (fiolka), zbadaj na stole. Weź 08 lub 12 (woda). Wybierz Eliksir oczyszczenia, niską temperaturę, mieszanie w prawo, moc 2, wirtualną Esencję osadu i fizyczną wodę w butli. Użyj wirtualnego eliksiru z Torby na 04; usuwa osad, nie odczarowuje owiec.
- Odczyt lub Identyfikacja 20: odkrywa Odczarowanie i Uwięzienie. Odczarowanie 18 otwiera skrzynię; Odczarowanie 02 wymaga Prawdy 02. Uwięzienie 15 wymaga dowodu winy. Pieczęć portalu (z księgi) 13 wymaga dowodu więzi, np. Więź 13.
- Weź 22 (złoto), złoto na 07 (klucz), klucz na 18, Weź 18 (antidotum), antidotum na 02. Alternatywa: woda na 21 po dowodach skażenia i winy.
- Raport: 02,04,15,09. Musi być poprawna chronologia i uratowane ofiary.
- Rytuał odnowy z 0.9 bez zmian, tryb testowy domyślnie włączony.

## Testy
`node test-engine.js`, `node test-mana.js`, `node test-ar.js` zakończyły się poprawnie. Dodatkowo rozpoznanie lokalnych obszarów pracowni sprawdzono na 12 syntetycznych obrazach ze znacznikami w czterech orientacjach (stół, butla z jednym lub dwoma żetonami). Fizyczne urządzenie, rzeczywisty wydruk i płynność kamery nadal wymagają testu. Lokalna nawigacja Chromium w środowisku testowym jest zablokowana (ERR_BLOCKED_BY_ADMINISTRATOR), dlatego nie deklarujemy pełnego testu przeglądarkowego. Pakiet nie został opublikowany na GitHubie.

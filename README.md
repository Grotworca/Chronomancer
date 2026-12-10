# Chronomancer 0.11 - Akademia Magów Śledczych

Pełna pierwsza misja szkoleniowa na dotychczasowej mapie 01: Klątwa nad rzeką. 13 rozdziałów z fabułą, zadaniami, opcjonalnymi wskazówkami i odblokowywaniem mechanik. Samouczek jest domyślną kampanią; poprzednia swobodna misja pozostaje w kodzie regresji, nie jest dostępna z menu tej wersji.

## Instalacja
Rozpakuj ZIP do katalogu głównego repozytorium GitHub Pages i nadpisz wszystkie pliki. Nowy klucz lokalnego zapisu (chronomancer-pl-v11) rozpoczyna naukę od zera; poprzedni zapis zostaje zachowany. Wersję 0.11 rozpoznasz po nagłówku. Nadal używaj mapy i żetonów/pracowni z 0.10. Nie trzeba drukować nowych komponentów. W razie starej wersji odśwież stronę po zakończeniu wdrożenia.

## Samouczek bez spoilerów
Zacznij od Oględzin i Wizji, czytaj aktualny list od Rady, szukaj rozwiązania na mapie. Wskazówki z konkretnymi numerami są dostępne po kliknięciu. Po spełnieniu celu rozdziału kamera lub wynik akcji wyświetla informację o nowym rozdziale. Kolejne narzędzia pojawiają się w grymuarze i menu dopiero, gdy są potrzebne. Pierwsze dwa rozdziały nie zużywają many. Od trzeciego działa zwykły limit 8, rytuał +5 i opcjonalny test nieskończonej many. Przez cały samouczek używaj kamery do działań na mapie i pracowni. Kronika zapisuje dowody. Samouczek celowo wymaga alchemicznej ścieżki ratowania owiec, aby nauczyć wszystkich kluczowych mechanik.

## Przejście testowe (spoilery)
1. Wizja 01 + Oględziny 02.
2. Prawda 02.
3. Identyfikacja 04 + Oględziny 16.
4. Weź 16; Pracownia, żeton fiolki na polu stołu; zbadaj, uzyskasz wirtualną esencję.
5. Cofnięcie czasu 06, 21, 15 (kolejność odkryć dowolna).
6. Czas: 06,21,15,02; zatwierdź.
7. Echo głosu 07 + Myśli 09 lub Wizja 17.
8. Weź 10 i 08 (lub 12); w pracowni wybierz Antidotum, fizyczne żetony ziół i wody w butli, temperatura średnia, mieszanie w lewo, moc 1.
9. Użyj fizycznego żetonu antidotum na 02.
10. Odczyt 20, Uwięzienie 15.
11. Szukaj ech: powyżej i na prawo od 06; Więź 13; Weź 17, zbadaj księgę na stole; Pieczęć portalu 13.
12. Weź wodę z drugiego źródła (08 lub 12); w pracowni Eliksir oczyszczenia, fizyczna woda + wirtualna esencja osadu, temperatura niska, mieszanie w prawo, moc 2. Torba: użyj eliksiru na 04.
13. Raport: 02,04,15,09. Rada przyznaje tytuł Maga Śledczego.

## Testy
`node test-tutorial.js` (trzy kompletne przejścia, obydwa źródła wody, obydwa sposoby poznania receptury, normalna i nieskończona mana, blokady, błędna chronologia i parametry alchemii); `node test-ui.js` (renderowanie wszystkich rozdziałów w symulowanym DOM, ukrycie niedostępnych funkcji); `node test-engine.js`, `node test-ar.js`, `node test-mana.js` (regresja silnika, syntetyczne znaczniki, 1000 kręgów runicznych). Wszystkie zaliczone. Nie przeprowadzono w tym wydaniu pełnego testu rzeczywistej kamery, fizycznych żetonów ani telefonu; czas i poziom trudności wymagają playtestu. Nie zmieniano technologii rozpoznawania obrazu. Pakiet nie został opublikowany na GitHubie.

# Chronomancer 0.12.6 - Węzły dowodów

Kompletna statyczna aplikacja na GitHub Pages. Rozpakuj ZIP do katalogu głównego repozytorium i nadpisz wszystkie pliki. Kamera wymaga HTTPS. Wersja 0.12.6 ma osobny zapis (`chronomancer-pl-v126`), ponieważ stare stany rozdziałów nie zawierają nowych obowiązkowych dowodów. Dawny zapis nie jest usuwany, lecz nowe śledztwo rozpoczyna się od początku.

## Wydruki
Dotychczasowe wydruki pozostają bez zmian: mapa z białymi numerami na czarnych kołach (0.12.3), pracownia i żetony/karty (0.12). Pliki znajdują się także w `assets/`. Odczyt numerów oraz znaczniki pracowni i przedmiotów nie zostały zmienione. Na stole i w butli górne i dolne pole mają osobne role. Pryzmat jest narzędziem i katalizatorem, esencja jest wirtualna. Karty wiedzy pozostają zakryte do odkrycia.

## Zmiany
- 12 rozdziałów z dodatkowymi poszlakami, próbami kontrolnymi, połączeniami i zadaniami. Nie wystarczy pojedynczy czar, by przejść do następnego rozdziału.
- Rysuj znak: odtwórz wzorzec palcem na planszy punktów. Możesz wykonać kilka ruchów, w obu kierunkach. Nie ma limitu czasu. Pierwszy znak to odwrócone słońce (romb z dolnym promieniem); drugi to znak zamknięcia (dwa pionowe boki i przekątne). Wzorce są widoczne po odkryciu ich w fabule.
- Połączenia: wpisz dwa numery, np. 14+18. Kolejność dowolna. Połączenie musi być zgodne z poszlakami i aktualnym etapem. Błędne próby nic nie kosztują. Zatwierdzone związki są w Kronice i w zakładce Połączenia.
- Żadna akcja nie jest domyślnie aktywna. Wybierz kafelek, kamera rozpoznaje numer i czeka na dotknięcie obrazu. Złoty krąg pozostaje bez zmian. Fizyczne przedmioty wymagają potwierdzenia. Identyczne powtórzenie czaru jest darmowe.
- Wyniki mają większe fragmenty aktualnej mapy (260 × 220 px źródłowo, do 340 px szerokości w oknie; wcześniej nakładka miała limit 150 px). Wynik jest stały aż do DALEJ. Nakładki są animowane na obrazie kamery i w samym oknie wyniku (SVG/CSS): cień, pieczęć, echo czasu, przepływ energii, skan magiczny. Nie są to filmy ani pełne animacje 3D. Animacja w oknie nie zależy od dalszego śledzenia mapy. Przy systemowym ograniczeniu ruchu część animacji zostaje wyłączona.
- Przed warzeniem A01 wykonaj osobno dwie próby jakości (rosa + pryzmat oraz ziele + pryzmat na stole). Parametry według karty. Nieudana próba nie zużywa składników.

## Ścieżka testowa (spoilery)
1. Oględziny 02 i 03; Wizja 01.
2. Prawda 02 i 19; Rysuj znak: odwrócone słońce, odtwórz wzorzec i zapisz.
3. Identyfikacja 04, 16, 11. Od tego rozdziału dostępny rytuał +5 many.
4. Weź 16 i 11; na stole BADANY: odłamek, NARZĘDZIE: pryzmat; Zbadaj układ. Połączenia 04+16.
5. Cofnięcie czasu 06, 21, 15, 14 i 18.
6. Chronologia 06 → 21 → 15 → 02. Połączenia 14+18 i 06+21.
7. Echo głosu 07, Oględziny 24, Połączenia 07+24, Wizja 17 (A01 i A02; alternatywnie Wizja 09 tylko A01).
8. Weź 08 (lub 12), 10. Stół: rosa + pryzmat, osobno ziele + pryzmat. Butla: BAZA rosa, DODATEK ziele, wirtualna esencja, niska temperatura, prawo, moc 2. Uwarz i pobierz fizyczny żeton nalewki.
9. Nalewka obok 02; po użyciu Oględziny 02 i Prawda 02.
10. Szukaj ech na lewo od szczeliny 13 (1180,883). Więź 13 i 04; Połączenia 04+13.
11. Odczyt 20; Rysuj znak: znak zamknięcia. Księgi R01: ᚾ ᛟ ᛞ. Pieczęć zmierzchu 13; Więź 13 po zamknięciu.
12. Połączenia 01+15 i 02+13. Raport 02,04,15,24.

Opcjonalnie A02: z drugiego źródła rosy i pryzmatu, wysoka temperatura, lewo, moc 1, bez esencji. Użyj atramentu na 24 przed raportem.

## Testy
`node test-engine.js`, `node test-story-update.js`, `node test-ui.js`, `node test-camera-action.js`, `node test-repeat-mana.js`, `node test-mana.js`, `node test-workshop.js`.
Dwa pełne przejścia: 45 udanych działań z maną testową, 49 z normalną maną i czterema rytuałami. Testy blokad rozdziałów, błędnych połączeń, błędnego rysunku, kolejności składników, nieodkrytych run, powtórzeń czarów oraz 1000 układów rytuału. Testy Chromium z osadzonym interfejsem: rysowanie ruchem wskaźnika, połączenie 16+4, jawny wybór akcji, animowane okno wyniku. Nie przeprowadzono ponownego testu fizycznej kamery ani telefonu. Animacje i płynność rzeczywistej kamery należy zweryfikować podczas playtestu.

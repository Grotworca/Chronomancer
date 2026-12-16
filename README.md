# Chrono Detective 0.16.0 | Wroni Bród

## Pierwszy test

1. Rozpakuj ZIP. Umieść zawartość w osobnym katalogu GitHub Pages, np. hybrid/, z index.html bezpośrednio w tym katalogu. Otwórz adres HTTPS na telefonie. Wersja 0.16.0 ma osobny zapis gry.
2. Wydrukuj stronę A z assets/mapa-a4.pdf w poziomie na A4, w skali 100%. Do testu aparatu wystarczy ta strona.
3. Uruchom „Trzynaste uderzenie”, wybierz 1 gracza i grę na jednym urządzeniu. Wybierz Rozpoznanie i zezwól na dostęp do aparatu.
4. Skieruj środek kręgu na strażnika pod wieżą zegarową. Zacznij tak, by było widać też wieżę i studnię. Gdy pojawi się „Strażnik Odo”, dotknij złotego kręgu. Pierwszy trop dotyczy cienia strażnika.
5. Dotknij DALEJ. Przesuń telefon nad studnię i z powrotem. Sprawdź zmianę nazwy. Samo celowanie nie wywołuje akcji.
6. Jeśli aparat gubi cel, pokaż więcej otoczenia, unikaj odblasków i trzymaj telefon równolegle do kartki. Przycisk Mapa w aparacie pozwala wskazać ten sam cel dotykiem. Zatwierdź przyciskiem Wybierz.

## Pełna gra

Wydrukuj cztery arkusze z assets/mapa-a4.pdf. Przytnij według znaczników (6 mm z każdej strony). Na górze połóż A i B, pod nimi C i D. Sklej z tyłu. Gotowy wymiar 570 × 396 mm. Samouczek potrzebuje tylko A. Użyj nowej mapy, bez numerów.

Pracownia i żetony z wersji 0.15.2 pozostają zgodne. Ich osobne znaczniki służą do wykrywania składników. Do pełnej rozgrywki z fizycznymi elementami wydrukuj też assets/pracownia-a4.pdf oraz assets/zetony-przedmioty-a4.pdf. Wytnij 6 żetonów i 3 karty. Karty zakryj.

- W Aktach rozwiń pytanie, aby poznać nazwę celu i dzielnicę. Mapa w nagłówku służy do przeglądania i wyszukiwania. Przy powtarzających się nazwach użyj ponownie przycisku Szukaj.
- W Magii możesz przełączyć aparat na mapę. Przy łączeniu tropów i w raporcie wybieraj po kolei pola odpowiedzi, wskazując cel aparatem albo na ekranie. Potem zatwierdź całość.
- W pracowni pokaż oba żetony i znacznik stanowiska. W trybie ręcznym wpisz pozycje z wyświetlonej listy z plusem, najpierw górne pole. Przy użyciu gotowej mikstury ułóż żeton obok celu i skieruj krąg na cel.
- Kronika i Torba są wspólne. Rozpoznanie zbiera przedmioty automatycznie. Przy rozgrywce na jednym urządzeniu zmień rolę w Aktach w sekcji Drużyna. Każdy składa własny raport.

## Osobne urządzenia


## Jak działa skaner

Przeglądarka porównuje detale widoczne w kadrze z wzorcem całej ilustracji. Podczas ruchu śledzi detale, dając pierwszeństwo okolicom 24 charakterystycznych elementów miasta. Wybór celu wymaga zgodności dwóch kolejnych klatek. Obraz aparatu jest przetwarzany lokalnie. Zakrycie rysunku, zbyt duże zbliżenie i silne pochylenie telefonu mogą uniemożliwić dopasowanie.

Test logiki gry uruchom poleceniem node test-city.cjs. Obejmuje 24 przejścia, po dwie kolejności dla każdej kombinacji scenariusza i liczby graczy. Skanowanie wydruku wymaga osobnego sprawdzenia na telefonie.

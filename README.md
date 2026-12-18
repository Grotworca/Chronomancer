# Chrono Detective 0.19.1 | Wroni Bród

## Uruchomienie

Rozpakuj ZIP do katalogu publikowanego przez GitHub Pages. Plik index.html powinien leżeć bezpośrednio w tym katalogu. Otwórz adres HTTPS w przeglądarce. Na ekranie wyboru sprawy sprawdź numer 0.19.1. Na wszystkich urządzeniach użyj tej samej wersji.

Wersja 0.19.1 ma osobny zapis gry, żeby do nowej Kroniki nie trafiły wpisy z wcześniejszego wydania. Aby dokończyć rozpoczętą sprawę, zachowaj poprzednią wersję pod jej dotychczasowym adresem.

## Przygotowanie stołu

Mapa z wydania 0.19.0 pozostaje aktualna. Jeśli masz już cały zestaw 0.19.0, możesz go używać. Na dawnym arkuszu Pracowni pole BADANY odpowiada polu PRÓBKA.

1. Wydrukuj assets/0191/mapa-a4.pdf na czterech arkuszach A4 w poziomie, w skali 100%. Do samouczka wystarczy arkusz A.
2. Przytnij arkusze wzdłuż znaczników. U góry ułóż A i B, pod nimi C i D. Sklej arkusze od spodu. Cała mapa ma 570 × 396 mm.
3. Wydrukuj assets/pracownia-a4.pdf i assets/0191/zetony-przedmioty-a4.pdf. Wytnij sześć żetonów i trzy karty. Karty połóż zakryte. Odkrywaj je zgodnie z poleceniami w grze.

## Pierwsze śledztwo

Wybierz „Rozbita pieczęć”, liczbę graczy i sposób gry. W Magii wybierz Rozpoznanie. Odszukaj strażnika z halabardą pod zegarem. Skieruj na niego środek kręgu. Gdy pojawi się imię Oda, dotknij złotego kręgu. Przeczytaj wynik i wybierz „DALEJ”.

- W Aktach dotknij pytania, gdy potrzebujesz podpowiedzi. Przy zadaniu znajdziesz potrzebne zaklęcie i rolę osoby, która może go użyć.
- W Kronice możesz wrócić do wcześniejszych odkryć. Godziny zapisane przy tropach pomogą ci ułożyć wydarzenia na Osi czasu.
- Gdy zabraknie many, dotknij „+5” i ułóż osiem trójek run. Mag może mieć najwyżej 8 punktów many.
- W Pracowni pokaż w kadrze oba żetony i znacznik stanowiska. W trybie ręcznym wpisz numery z listy, najpierw górne pole, potem dolne, np. 1+2. Esencję echa dodajesz w aplikacji.
- Kiedy mikstura będzie gotowa, połóż jej żeton obok celu. Wybierz „Użyj mikstury” i skieruj krąg na cel.
- Po zakończeniu śledztwa każdy mag składa własny raport. Rada przyjmie tylko zgodne i poprawne odpowiedzi.

## Gra w drużynie

Kronika i Torba są wspólne. Jeśli korzystacie z jednego telefonu, zmieniajcie role w sekcji Drużyna w Aktach.

Na osobnych telefonach gospodarz zaprasza każdą osobę oddzielnie. Wariant z jednym skanem wymaga internetu do zestawienia połączenia przez PeerJS Cloud i Google STUN. W trybie lokalnym połączcie telefony z tą samą siecią Wi-Fi. Gość wybiera „Dołącz do drużyny” i skanuje kod gospodarza. Następnie gospodarz skanuje kod z telefonu gościa.

## Aparat i mapa ekranowa

Aparat rozpoznaje szczegóły ilustracji na urządzeniu. Pokaż również otoczenie celu, trzymaj telefon równolegle do kartki i nie zasłaniaj rysunku. Jeśli aparat gubi cel, odsuń telefon lub wybierz „Wskaż na mapie”. Przy łączeniu tropów i składaniu raportu wskaż każde pole osobno.

## Testy

Polecenie node test-city.cjs sprawdza każdą sprawę dla 1-4 graczy w dwóch kolejnościach badania tropów, nazwy żetonów, obszary wyboru na mapie oraz godziny na Osi czasu. Test aparatu na wydruku wykonaj osobno.

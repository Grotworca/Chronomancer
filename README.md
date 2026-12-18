# Chrono Detective 0.20.0 | Wroni Bród

## Uruchomienie

Rozpakuj ZIP do katalogu publikowanego przez GitHub Pages. Plik index.html powinien leżeć bezpośrednio w tym katalogu. Otwórz adres HTTPS w przeglądarce. Na ekranie wyboru sprawy sprawdź numer 0.20.0. Na wszystkich urządzeniach użyj tej samej wersji.

Wersja 0.20.0 ma osobny zapis gry, żeby do nowej Kroniki nie trafiły wpisy z wcześniejszego wydania. Aby dokończyć rozpoczętą sprawę, zachowaj poprzednią wersję pod jej dotychczasowym adresem.

## Przygotowanie stołu

Jeśli masz komplet z 0.19.1 lub 0.19.2, wymień tylko arkusz A (Stary Rynek). Na dawnym arkuszu Pracowni pole BADANY odpowiada polu PRÓBKA.

1. Wydrukuj assets/0200/mapa-a4.pdf na czterech arkuszach A4 w poziomie, w skali 100%. Do samouczka wystarczy arkusz A.
2. Przytnij arkusze wzdłuż znaczników. U góry ułóż A i B, pod nimi C i D. Sklej arkusze od spodu. Cała mapa ma 570 × 396 mm.
3. Wydrukuj assets/pracownia-a4.pdf i assets/0200/zetony-przedmioty-a4.pdf. Wytnij sześć żetonów i trzy karty. Karty połóż zakryte. Odkrywaj je zgodnie z poleceniami w grze.

## Pierwsze śledztwo

„Zaginiona przesyłka” to sprawa dla uczniów Gildii. W krótkim meldunku znajdziesz punkt wyjścia. To, co wydarzyło się później, trzeba wywnioskować z rysunku, zeznań świadków i śladów magii.

- Rozpoznanie pozwala zajrzeć do budynków. W aparacie przycisk „Pokaż na żywo w AR” odsłania widok wnętrza na tle planszy. W trybie ręcznym ilustracja pojawia się w wyniku.
- W Aktach znajdziesz pytania bez odpowiedzi. Każde można rozwinąć, żeby przeczytać dodatkową poszlakę. Samodzielnie wybierasz cel i sposób badania.
- W Kronice zostają odkryte dowody. Przy porządkowaniu zdarzeń na Osi czasu warto porównać je z wpisami w Kronice.
- Karty A01, A02 i R01 pozostają zakryte do chwili, gdy ich symbole pojawią się w Torbie. Odkrycie kart nie wymaga osobnej akcji.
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

Polecenie node test-city.cjs sprawdza każdą sprawę dla 1-4 graczy w dwóch kolejnościach badania tropów, nazwy żetonów, obszary wyboru na mapie oraz ilustracje wyników, wnętrza i godziny na Osi czasu. Test aparatu na wydruku wykonaj osobno.

# Chrono Detective 0.35.0 | Wroni Bród

## Uruchomienie

Rozpakuj ZIP do katalogu publikowanego przez GitHub Pages. Plik index.html powinien leżeć bezpośrednio w tym katalogu. Otwórz adres HTTPS w przeglądarce. Na ekranie tytułowym sprawdź numer 0.35.0. Na wszystkich urządzeniach użyj tej samej wersji.

Kontynuuj wznawia zapis w tej samej przeglądarce pod tym samym adresem. Nowa gra otwiera wybór spraw. Ukończenie „Zaginionej przesyłki” odblokowuje obie dalsze sprawy. Odblokowanie jest przechowywane oddzielnie od bieżącego zapisu. Wyczyszczenie danych strony usuwa oba zapisy.

## Przygotowanie stołu

Do wersji 0.35.0 wymień aplikację i cztery arkusze mapy. Karty wnętrz, żetony i pracownia z 0.34.0 pozostają aktualne. Nowe tropy dotyczą spotkań mieszkańców. W starszym zapisie mogą pojawić się dodatkowe pytania.

1. Wydrukuj assets/0200/mapa-a4.pdf na czterech arkuszach A4 w poziomie, w skali 100%. Do samouczka wystarczy arkusz A.
2. Przytnij arkusze wzdłuż znaczników. U góry ułóż A i B, pod nimi C i D. Sklej arkusze od spodu. Cała mapa ma 570 × 396 mm.
3. Wydrukuj assets/pracownia-a4.pdf i assets/0200/zetony-przedmioty-a4.pdf. Wytnij sześć żetonów i trzy karty. Karty połóż zakryte. Odkrywaj je zgodnie z poleceniami w grze.

## Karty wnętrz

Wydrukuj assets/wnetrza.pdf w skali 100% na A4 w poziomie. Na każdej stronie są cztery karty pionowe i dwie obrócone. Tnij według znaczników umieszczonych poza ilustracją. Najpierw oddziel oba rzędy. Pomiędzy rzędami pozostają 2 mm odpadu. Gotowa karta ma 70 × 120 mm. Do samouczka wystarczy pierwszy arkusz kart. Do pełnej rozgrywki przygotuj wszystkie arkusze. Druga sprawa wymaga kart Dom Miar, Komora celna i Archiwum. Trzecia wykorzystuje Bibliotekę, Dom Echa, Dzwon Mgły, Lecznicę i Aptekę. W każdym wnętrzu są cztery przedmioty lub elementy wystroju oraz od zera do sześciu osób. W pustym pomieszczeniu przyjrzyj się śladom, które ktoś zostawił. W tłumie zwróć uwagę na gesty i przedmioty w dłoniach. Rozpoznanie odczytuje także czynności postaci. Na ulicy Wizja przeszłości i Czytanie myśli mogą ujawnić tożsamość. Każda z 36 kart ma własną ilustrację. Nazwę znajdziesz u góry w czarnej ramce.

- Kiedy w wyniku odkrycia pojawi się nazwa karty, odłóż tę kartę obok mapy. Dostęp jest wspólny dla całej drużyny. Kronika zachowuje nazwę karty.
- Rozpoznanie na mapie bada tylko to, co widać z ulicy. We wnętrzu skieruj aparat na wyciętą kartę. Trzymaj telefon równolegle do karty. W kadrze powinien być widoczny rysunek wokół celu. Nazwa może pozostać poza kadrem. Naprowadź krąg na interesujący Cię szczegół. Kiedy pojawi się jego nazwa, dotknij ekranu.
- Cele na mapie i kartach, składniki na stole oraz odpowiedzi w raporcie rozpoznaje aparat. Na ekranie pod Księgą czarów znajdziesz Notatnik. Dotknięcie pytania rozwija zapisaną poszlakę.
- Na wszystkich urządzeniach muszą być pliki cards.js, card-features.js i pictures.js z tej wersji. Wgraj całą zawartość ZIP, zachowując katalog assets. Najłatwiej sprawdzić wydanie w nowym katalogu na GitHub Pages.

## Pierwsze śledztwo

„Zaginiona przesyłka” to sprawa dla uczniów Gildii. W krótkim meldunku znajdziesz punkt wyjścia. To, co wydarzyło się później, trzeba wywnioskować z rysunku, zeznań świadków i śladów magii.

- W Aktach znajdziesz pytania bez odpowiedzi. Każde można rozwinąć, żeby przeczytać dodatkową poszlakę. Samodzielnie wybierasz cel i sposób badania.
- Gdy zbierzesz wystarczająco dużo dowodów, w Notatniku pojawią się trzy możliwe wnioski. Błędna odpowiedź nie kosztuje many.
- W Kronice zostają odkryte dowody. Przy porządkowaniu zdarzeń na Osi czasu warto porównać je z wpisami w Kronice.
- Karty A01, A02 i R01 pozostają zakryte do chwili, gdy ich symbole pojawią się w Torbie. Odkrycie kart nie wymaga osobnej akcji.
- Gdy zabraknie many, dotknij „+5” i ułóż osiem trójek run. Mag może mieć najwyżej 8 punktów many.
- W Pracowni pokaż oba żetony i znacznik stanowiska. Esencję echa dodajesz w aplikacji.
- Kiedy mikstura będzie gotowa, połóż jej żeton obok celu. Wybierz „Użyj mikstury” i skieruj krąg na cel.
- Po zakończeniu śledztwa każdy mag składa własny raport. Rada przyjmie tylko zgodne i poprawne odpowiedzi.

## Gra w drużynie

Gospodarz wybiera sprawę i liczbę graczy. Każdy gracz ma swój telefon i kod zaproszenia. Kronika i Torba są wspólne.

Gość wybiera „Dołącz do drużyny” i skanuje kod QR gospodarza. Do zestawienia połączenia potrzebny jest internet (PeerJS Cloud i Google STUN). Przy wznowieniu gry gospodarz otwiera zapis, a goście skanują nowe zaproszenia swoich ról.

## Aparat

Pozwól przeglądarce korzystać z aparatu. Trzymaj telefon równolegle do kartki. Pokaż cel wraz z otoczeniem i dotknij ekranu, gdy krąg zmieni kolor na złoty. W razie problemów sprawdź oświetlenie i odległość.

## Testy

Polecenie node test-city.cjs sprawdza każdą sprawę dla 1-4 graczy w dwóch kolejnościach badania tropów, nazwy żetonów, obszary wyboru na mapie oraz ilustracje wyników, wnętrza i godziny na Osi czasu. Test aparatu na wydruku wykonaj osobno.
# Test rozpoznawania numerów 0.12.3

Dwa zestawy cyfrowych kadrów aktualnej mapy. Rzeczywisty kod workera uruchomiony w Node VM.

| Zestaw | Poprawne | Błędne | Brak odczytu | Mediana analizy | p95 | Maksimum |
|---|---:|---:|---:|---:|---:|---:|
| 24 cele × 6 wariantów, 768×576 | 144/144 | 0 | 0 | 5,7 ms | 23,6 ms | 113,1 ms |
| 24 cele × 8 losowych wariantów, 1024×576 | 192/192 | 0 | 0 | 5,3 ms | 10,8 ms | 87,5 ms |

Warunki: zbliżenie, obrót, perspektywa, jasność, szum i rozmycie. Środkowa część obrazu zawiera cel. Przedmioty obok 02 i 24 w czterech orientacjach (8 prób cyfrowych). Testy silnika, pracowni, many, symulacji interfejsu oraz automatycznego wyzwolenia akcji zaliczone. Wyniki są komputerowe, nie obejmują opóźnień kamery, autofokusu ani wydajności fizycznego telefonu.

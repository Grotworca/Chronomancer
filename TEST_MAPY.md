# Test rozpoznawania 0.12.1

72 cyfrowe kadry z oryginalnego PNG mapy, po trzy dla każdego celu. Rozmiar obrazu wejściowego 640×480. Szerokość kadru mapy 520 px (bez obrotu), 340 px (obrót 12°), 760 px (obrót -8°). Środek każdego kadru pokrywa się z numerem celu.

Dla wersji 0.12 wynik liczony z faktycznego przeliczenia współrzędnych na wyjściu algorytmu rozpoznawania. Dla 0.12.1 uruchomiono aktualny moduł workera w VM, maksymalnie trzy kolejne próby na kadr.

| Cel | Standardowy kadr | Duże zbliżenie | Szerszy kadr |
|---|---|---|---|
| 01 | OK | OK | OK |
| 02 | OK | Brak rozpoznania | OK |
| 03 | OK | OK | OK |
| 04 | OK | Brak rozpoznania | OK |
| 05 | OK | OK | OK |
| 06 | OK | OK | OK |
| 07 | OK | OK | OK |
| 08 | OK | OK | OK |
| 09 | OK | OK | OK |
| 10 | OK | OK | OK |
| 11 | OK | Brak rozpoznania | OK |
| 12 | OK | OK | OK |
| 13 | OK | Brak rozpoznania | OK |
| 14 | OK | OK | OK |
| 15 | OK | OK | OK |
| 16 | OK | OK | OK |
| 17 | OK | Brak rozpoznania | OK |
| 18 | OK | OK | OK |
| 19 | OK | OK | OK |
| 20 | OK | Brak rozpoznania | OK |
| 21 | OK | OK | OK |
| 22 | OK | Brak rozpoznania | OK |
| 23 | OK | Brak rozpoznania | OK |
| 24 | OK | Brak rozpoznania | OK |

Wynik: 63/72 poprawnych, 9 nierozpoznanych, 0 błędnie przypisanych celów. Na wydruku i rzeczywistym telefonie wymaga osobnego testu. Nie jest to pomiar FPS.

# Zdjęcia – lista plików

Firma nie ma strony, więc zdjęć nie dało się pobrać. Sekcje ze zdjęciami są na razie
wyłączone (flagi w `src/data/site.ts`), a w Realizacjach jest tymczasowa plansza.
Wystarczy wgrać pliki do `public/zdjecia/` pod nazwami poniżej i włączyć flagę
(`pokazGalerie`, `pokazPrzedPo`, `pokazSprzet`) – zdjęcia pojawią się bez innych zmian w kodzie (działa `.webp`, `.jpg`, `.jpeg`, `.png`;
najlepiej WebP ok. 1600 px szerokości).

| Plik | Gdzie na stronie | Co na zdjęciu |
|---|---|---|
| `hero.jpg` | Pierwszy ekran | Maszyna przy pracy, najlepiej poziome, z widocznym terenem |
| `praca-1.jpg` … `praca-6.jpg` | Realizacje – galeria | Wykopy, niwelacja, korytowanie itp. (poziome, 4:3) |
| `przed.jpg` | Suwak przed/po | Teren przed pracą |
| `po.jpg` | Suwak przed/po | **Ten sam kadr** po pracy (to samo miejsce i ujęcie) |
| `sprzet-1.jpg`, `sprzet-2.jpg` | Sprzęt – karty maszyn | Maszyny z boku, na czystym tle; numer = kolejność w `site.sprzet` |

Zdjęcia sprzętu pojawiają się, gdy w `src/data/site.ts` jest uzupełniona lista `sprzet`
i włączona flaga `pokazSprzet` (bez zdjęcia karta pokazuje sylwetkę maszyny).

Podpisy realizacji (co i gdzie) – w `src/data/realizacje.ts`, tylko prawdziwe informacje.

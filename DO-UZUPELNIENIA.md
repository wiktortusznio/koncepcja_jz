# Do uzupełnienia – pytania do klienta

Na stronie nie widać żadnych luk: pola bez danych po prostu się nie wyświetlają,
a sekcje bez treści są wyłączone flagami. Wszystko poniżej uzupełnia się w
`src/data/site.ts` (realizacje w `src/data/realizacje.ts`, zdjęcia w `public/zdjecia/`).

**Znane fakty:** nazwa firmy, telefon 737 166 677, obszar „Kraków i okolice”.

| Pole w `site.ts` | Gdzie pojawi się na stronie | Pytanie do klienta |
|---|---|---|
| `uslugi` (lista) | Sekcja „Usługi”, kreator zlecenia | Które z tych prac Pan wykonuje? Czegoś brakuje albo coś usunąć? (teraz: typowy zakres prac koparką, bez dopisku na stronie) |
| `baza` | Kontakt, obszar pracy, stopka, dane dla Google | Z jakiej miejscowości / dzielnicy Pan wyjeżdża? |
| `promienKm` | Obszar pracy (opis i grafika zasięgu), FAQ | Jak daleko od Krakowa Pan dojeżdża (ok. ile km)? |
| `miejscowosci` + flaga `pokazObszarSprawdzarka` | Tagi miejscowości i wyszukiwarka „Czy dojadę do Ciebie?”, FAQ | Do jakich miejscowości najczęściej Pan jeździ? |
| `sprzet` + flaga `pokazSprzet` | Sekcja „Sprzęt” (karty maszyn), FAQ, link w stopce | Jakie ma Pan maszyny (minikoparka, koparko-ładowarka, wywrotka…)? Ile ton? |
| `odRoku` | (gotowe do użycia w atutach) | Od którego roku działa firma? |
| `email` | Kontakt, dane dla Google | Czy używa Pan e-maila do zleceń? Jeśli nie – zostaje pusty. |
| `facebook` | Kontakt, dane dla Google | Czy firma ma profil na Facebooku? Adres? |
| `google` | Kontakt („Zobacz opinie w Google”) | Czy firma ma wizytówkę Google? Link? |
| `klienci` | FAQ („Dla kogo pracujesz?”) | Dla kogo Pan głównie pracuje (osoby prywatne, firmy budowlane, gminy)? |
| `realizacje.ts` + flaga `pokazGalerie` | Galeria realizacji (zamiast tymczasowej planszy) | Czy ma Pan zdjęcia z prac? Co i gdzie na nich jest? |
| `przedPo` + flaga `pokazPrzedPo` | Suwak przed/po | Czy ma Pan zdjęcia tego samego miejsca przed i po pracy? |
| zdjęcie `hero` | Pierwszy ekran (obok ilustracji, opcjonalnie) | Czy jest dobre zdjęcie maszyny przy pracy? |

## Jak włączyć sekcję
1. Uzupełnij dane (np. listę `sprzet`).
2. Ustaw flagę na `true` (np. `pokazSprzet: true`).
3. Zdjęcia wgraj pod nazwami z `ZDJECIA.md` – pojawią się bez zmian w kodzie.

## Tymczasowe elementy
- Plansza „Zdjęcia realizacji pojawią się tutaj wkrótce” w sekcji Realizacje
  (`src/components/Realizacje.astro`) – znika sama po włączeniu `pokazGalerie` lub `pokazPrzedPo`.
- Podstrony lokalne (`src/pages/uslugi/`) – tylko opis struktury; powstaną po potwierdzeniu
  usług i obszaru dojazdu.

# Zmiany

## Wersja dla klienta (gałąź `poprawki-dla-klienta`)
- Usunięte z widoku wszystkie oznaczenia brudnopisu (`[DO UZUPEŁNIENIA]`, „do potwierdzenia”,
  nazwy plików, puste ramki). Luki opisane w `DO-UZUPELNIENIA.md` i w komentarzach w `site.ts`.
- Prawdziwe dane: telefon 737 166 677 (zadzwoń / SMS / WhatsApp), obszar „Kraków i okolice”.
- Nowa kolorystyka: grafit + bursztynowy akcent, jasne sekcje treści.
- Hero bez zdjęcia: duży nagłówek „Usługi koparką – Kraków i okolice” i liniowa ilustracja koparki.
- Flagi sekcji: `pokazPrzedPo`, `pokazGalerie`, `pokazSprzet`, `pokazObszarSprawdzarka` (domyślnie wyłączone).
- Realizacje: tymczasowa plansza zamiast pustej galerii.
- Kontakt: tylko telefon, SMS, WhatsApp; e-mail / Facebook / Google / baza pojawią się po uzupełnieniu.
- Kreator zlecenia: SMS na 737 166 677 z separatorem `&body=` na iPhonie i `?body=` na Androidzie.
- FAQ: jak zamówić, zdjęcie działki, od czego zależy cena.
- SEO: nowy title i description, nagłówki z frazami lokalnymi, JSON-LD z telefonem
  i `areaServed: Kraków` (bez adresu). Strona dalej `noindex` (koncepcja).
- Struktura pod przyszłe podstrony lokalne: `src/pages/uslugi/_README.md`.

## Wersja 1 (tag `wersja-1`)
- Pierwsza koncepcja z zaślepkami `[DO UZUPEŁNIENIA]`.

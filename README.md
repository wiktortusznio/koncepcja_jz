# koncepcja-rj

Wstępna koncepcja strony (landing) dla firmy **Usługi Koparką Robert Jaglarz** –
przygotowana przez [Witrynownię](https://witrynownia.com). To nie jest oficjalna strona firmy
(`noindex, nofollow`).

- Astro 5, czysty CSS, lekki własny JS, czcionki Archivo + Public Sans z `@fontsource`.
- **Wszystkie dane firmy:** `src/data/site.ts` (telefon, baza, miejscowości, sprzęt, rok…).
  Puste pole = na stronie wyróżnione `[DO UZUPEŁNIENIA]`.
- Realizacje: `src/data/realizacje.ts`, zdjęcia: `public/zdjecia/` (lista w `ZDJECIA.md`).
- Pusty `telefon` = przyciski „Zadzwoń / SMS / WhatsApp” w trybie demo (pokazują komunikat
  i treść wiadomości). Po wpisaniu numeru działają od razu (`tel:`, `sms:`, `wa.me`).

## Uruchomienie

```bash
npm install
npm run dev
```

## Publikacja

`.github/workflows/deploy.yml` buduje stronę po każdym pushu do `main` i publikuje na
GitHub Pages (Settings → Pages → Source: **GitHub Actions**). Ścieżka bazowa = nazwa repozytorium.

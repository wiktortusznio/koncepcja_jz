# koncepcja-rj

Wstępna koncepcja strony (landing) dla firmy **Usługi Koparką Robert Jaglarz** –
przygotowana przez [Witrynownię](https://witrynownia.com). To nie jest oficjalna strona firmy
(`noindex, nofollow`).

- Astro 5, czysty CSS, lekki własny JS, czcionki Archivo + Public Sans z `@fontsource`.
- **Wszystkie dane firmy:** `src/data/site.ts` (telefon, obszar, flagi sekcji…).
  Puste pole = element się nie wyświetla. Czego brakuje: `DO-UZUPELNIENIA.md`.
- Realizacje: `src/data/realizacje.ts`, zdjęcia: `public/zdjecia/` (lista w `ZDJECIA.md`).
- Przyciski „Zadzwoń / SMS / WhatsApp” działają z numerem z `site.ts` (`tel:`, `sms:`, `wa.me`).

## Uruchomienie

```bash
npm install
npm run dev
```

## Publikacja

`.github/workflows/deploy.yml` buduje stronę po każdym pushu do `main` i publikuje na
GitHub Pages (Settings → Pages → Source: **GitHub Actions**). Ścieżka bazowa = nazwa repozytorium.

## Jak cofnąć

Punkt powrotu przed poprawkami dla klienta: tag `wersja-1` (commit `49c33e7` na `main`).

```bash
git checkout main
```

```bash
git revert -m 1 <commit scalenia PR „Wersja dla klienta”>
```

```bash
git push origin main
```

Po pushu strona zbuduje się ponownie w poprzedniej wersji.

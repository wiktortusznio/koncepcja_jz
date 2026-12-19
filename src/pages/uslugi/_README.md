<!--
  Struktura pod przyszłe podstrony lokalne (SEO). Pliki z podkreślnikiem Astro pomija,
  więc ten opis NIE tworzy żadnej strony.

  Podstrony powstaną dopiero po potwierdzeniu z klientem:
  - listy usług (site.uslugi),
  - obszaru dojazdu (site.miejscowosci / site.promienKm).

  Planowany układ (przykładowe adresy, bez treści):
    src/pages/uslugi/[usluga].astro            → /uslugi/wykopy-pod-fundamenty/ itd.
    src/pages/uslugi/[usluga]/[miejscowosc].astro → tylko dla potwierdzonych miejscowości
  Każda podstrona: własny <title>, meta description, H1, Breadcrumbs w JSON-LD.
  Treści pisać z klientem – bez kopiowania tego samego tekstu z podmienioną nazwą miasta.
-->

// Realizacje – zdjęcia wgraj do public/zdjecia/ pod nazwami z ZDJECIA.md.
// Brak pliku = elegancka zaślepka. Podpisy uzupełnij tylko prawdziwymi informacjami.

export interface Realizacja {
  plik: string; // nazwa bez rozszerzenia (działa .webp, .jpg, .jpeg, .png)
  alt: string;
  podpis: string; // pusty = [DO UZUPEŁNIENIA]
}

export const realizacje: Realizacja[] = [
  { plik: 'praca-1', alt: 'Zdjęcie z realizacji 1', podpis: '' },
  { plik: 'praca-2', alt: 'Zdjęcie z realizacji 2', podpis: '' },
  { plik: 'praca-3', alt: 'Zdjęcie z realizacji 3', podpis: '' },
  { plik: 'praca-4', alt: 'Zdjęcie z realizacji 4', podpis: '' },
  { plik: 'praca-5', alt: 'Zdjęcie z realizacji 5', podpis: '' },
  { plik: 'praca-6', alt: 'Zdjęcie z realizacji 6', podpis: '' },
];

export const przedPo = {
  przed: { plik: 'przed', alt: 'Działka przed rozpoczęciem prac' },
  po: { plik: 'po', alt: 'Ta sama działka po zakończeniu prac' },
  podpis: '', // np. „Niwelacja działki pod trawnik, Nowa Wieś” – tylko prawdziwe dane
};

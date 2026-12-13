// Ścieżki zawsze przez ten helper – strona działa i pod podkatalogiem GitHub Pages, i pod własną domeną.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function url(sciezka = '/'): string {
  if (/^(https?:|mailto:|tel:|sms:|#)/.test(sciezka)) return sciezka;
  return `${base}/${sciezka.replace(/^\//, '')}`;
}

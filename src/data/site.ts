// =====================================================================
//  WSZYSTKIE DANE FIRMY – tylko tutaj. Komponenty niczego nie wpisują na sztywno.
//  Puste pole ('' albo []) = na stronie pojawia się wyróżnione [DO UZUPEŁNIENIA]
//  albo element znika (np. pytanie w FAQ, które nie ma oparcia w danych).
// =====================================================================

export type TypMaszyny = 'minikoparka' | 'koparka' | 'koparko-ladowarka' | 'wywrotka';

export interface Usluga {
  id: string;
  nazwa: string;
  opis: string;
  ikona: string; // nazwa ikony z src/components/Ikona.astro
  wSms: string; // jak ta praca brzmi w gotowej wiadomości: „potrzebuję: …”
}

export interface Maszyna {
  typ: TypMaszyny;
  nazwa: string; // np. „Minikoparka 2,5 t” – tylko potwierdzone dane
  opis: string;
}

export const site = {
  // --- Koncepcja (typ 2) ---------------------------------------------
  koncepcja: true,
  witrynownia: 'https://witrynownia.com',

  // --- Firma -----------------------------------------------------------
  nazwa: 'Usługi Koparką Robert Jaglarz',
  nazwaKrotka: 'Robert Jaglarz',
  dopisekLogo: 'Usługi Koparką',

  /** Miejscowość bazy, np. 'Nowy Targ'. */
  baza: '',
  /** Miejscowość w odmianie do nagłówka „… i okolice” (zwykle taka sama jak baza). */
  bazaNaglowek: '',
  /** Promień dojazdu w km, np. 30. 0 = nieznany. */
  promienKm: 0,
  /** Miejscowości, do których firma dojeżdża (lista do wyszukiwarki i tagów). */
  miejscowosci: [] as string[],

  /** Telefon w formacie do wyświetlenia, np. '600 123 456'. Pusty = przyciski w trybie demo. */
  telefon: '',
  email: '',
  facebook: '', // pełny adres profilu
  google: '', // link do wizytówki Google (opinie)
  /** Rok rozpoczęcia działalności, np. 2008. 0 = nieznany. */
  odRoku: 0,
  /** Potwierdzony sprzęt. Pusta lista = pokazujemy przykładowe typy z dopiskiem „do potwierdzenia”. */
  sprzet: [] as Maszyna[],
  /** Dla kogo pracuje firma, np. ['osoby prywatne', 'firmy budowlane']. */
  klienci: [] as string[],
  /** true, gdy lista usług poniżej jest potwierdzona przez firmę. */
  uslugiPotwierdzone: false,

  // --- Usługi (przykładowy zakres z briefu – do potwierdzenia) ---------
  uslugi: [
    { id: 'fundamenty', nazwa: 'Wykopy pod fundamenty i piwnice', opis: 'Pod dom, garaż albo budynek gospodarczy – według projektu i wytyczenia.', ikona: 'fundament', wSms: 'wykop pod fundamenty' },
    { id: 'przylacza', nazwa: 'Wykopy pod przyłącza', opis: 'Woda, kanalizacja, gaz i prąd – rowy pod rury i kable do budynku.', ikona: 'przylacze', wSms: 'wykop pod przyłącza' },
    { id: 'szambo', nazwa: 'Szamba i oczyszczalnie', opis: 'Wykop pod zbiornik szamba albo przydomową oczyszczalnię ścieków.', ikona: 'szambo', wSms: 'wykop pod szambo / oczyszczalnię' },
    { id: 'niwelacja', nazwa: 'Niwelacja terenu', opis: 'Wyrównanie działki i przygotowanie terenu pod ogród lub trawnik.', ikona: 'niwelacja', wSms: 'niwelację terenu' },
    { id: 'korytowanie', nazwa: 'Korytowanie', opis: 'Pod kostkę brukową, podjazdy, place i drogi dojazdowe.', ikona: 'korytowanie', wSms: 'korytowanie' },
    { id: 'drenaz', nazwa: 'Drenaże i odwodnienia', opis: 'Odprowadzenie wody spod budynku i z działki, rowy i melioracja.', ikona: 'drenaz', wSms: 'drenaż / odwodnienie' },
    { id: 'karpy', nazwa: 'Porządkowanie działki', opis: 'Usuwanie karp po drzewach, krzaków i resztek po budowie.', ikona: 'karpa', wSms: 'uporządkowanie działki' },
    { id: 'rozbiorki', nazwa: 'Rozbiórki małych obiektów', opis: 'Szopy, stare budynki gospodarcze, ogrodzenia, fundamenty.', ikona: 'rozbiorka', wSms: 'rozbiórkę małego obiektu' },
    { id: 'wywoz', nazwa: 'Załadunek i wywóz', opis: 'Załadunek i wywóz ziemi z wykopu oraz gruzu z rozbiórki.', ikona: 'wywoz', wSms: 'załadunek i wywóz ziemi / gruzu' },
  ] as Usluga[],

  // --- Hero ------------------------------------------------------------
  hero: {
    naglowekLinia1: 'Wykopy i prace ziemne',
    zdanie: 'Zadzwoń albo wyślij SMS ze zdjęciem działki – ustalimy, co trzeba zrobić i kiedy.',
  },

  // --- Formularz (koncepcja: kontakt przez telefon / SMS / WhatsApp) ---
  web3formsKey: '',
};

// ---------------------------------------------------------------------
//  Pochodne – liczone z danych powyżej, nie edytuj.
// ---------------------------------------------------------------------

/** Numer w formacie międzynarodowym bez plusa, np. 48600123456. Pusty = tryb demo. */
export const numerMiedzynarodowy = (() => {
  const cyfry = site.telefon.replace(/\D/g, '');
  if (!cyfry) return '';
  return cyfry.length === 9 ? `48${cyfry}` : cyfry;
})();

export const trybDemo = numerMiedzynarodowy === '';

export const linkTel = trybDemo ? '#kontakt' : `tel:+${numerMiedzynarodowy}`;
export const linkSms = (tekst = '') =>
  trybDemo ? '#zlecenie' : `sms:+${numerMiedzynarodowy}${tekst ? `?body=${encodeURIComponent(tekst)}` : ''}`;
export const linkWhatsApp = (tekst = '') =>
  trybDemo ? '#zlecenie' : `https://wa.me/${numerMiedzynarodowy}${tekst ? `?text=${encodeURIComponent(tekst)}` : ''}`;

/** FAQ – pokazujemy tylko pytania, na które odpowiedź wynika z danych powyżej. */
export function faq(): { pytanie: string; odpowiedz: string }[] {
  const lista: { pytanie: string; odpowiedz: string }[] = [
    {
      pytanie: 'Jak zamówić usługę koparką?',
      odpowiedz:
        'Zadzwoń albo wyślij SMS / wiadomość na WhatsApp z opisem prac i miejscowością. Ustalimy zakres i termin, a potem przyjadę z koparką.',
    },
    {
      pytanie: 'Czy mogę wysłać zdjęcie działki?',
      odpowiedz:
        'Tak – najprościej SMS-em albo na WhatsApp. Zdjęcie miejsca pracy pomaga od razu ocenić zakres i dojazd. Gotowy tekst wiadomości przygotujesz w sekcji „Opisz zlecenie”.',
    },
  ];
  if (site.miejscowosci.length || site.promienKm) {
    const promien = site.promienKm ? ` w promieniu ok. ${site.promienKm} km od miejscowości ${site.baza}` : '';
    const lista_ = site.miejscowosci.length ? ` Dojeżdżam m.in. do: ${site.miejscowosci.join(', ')}.` : '';
    lista.push({ pytanie: 'Gdzie dojeżdżasz?', odpowiedz: `Pracuję${promien}.${lista_} Jeśli Twojej miejscowości nie ma na liście – zadzwoń i zapytaj.`.replace('Pracuję.', 'Pracuję lokalnie.') });
  }
  if (site.sprzet.length) {
    lista.push({ pytanie: 'Jakim sprzętem pracujesz?', odpowiedz: `${site.sprzet.map((m) => m.nazwa).join(', ')}.` });
  }
  if (site.klienci.length) {
    lista.push({ pytanie: 'Dla kogo pracujesz?', odpowiedz: `Dla takich klientów jak: ${site.klienci.join(', ')}.` });
  }
  return lista.slice(0, 4);
}

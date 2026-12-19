// =====================================================================
//  WSZYSTKIE DANE FIRMY – tylko tutaj. Komponenty niczego nie wpisują na sztywno.
//  Puste pole ('' albo [] albo 0) = element NIE renderuje się na stronie.
//  Lista brakujących informacji i pytań do klienta: DO-UZUPELNIENIA.md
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

  // --- Firma (fakty potwierdzone) ------------------------------------
  nazwa: 'Usługi Koparką Robert Jaglarz',
  nazwaKrotka: 'Robert Jaglarz',
  dopisekLogo: 'Usługi Koparką',
  telefon: '737 166 677',
  /** Obszar pracy – podany przez klienta. */
  obszar: 'Kraków i okolice',
  /** Miasto do danych strukturalnych (areaServed) i fraz SEO. */
  miasto: 'Kraków',
  miastoMiejscownik: 'Krakowie',

  // --- DO UZUPEŁNIENIA (puste = niewidoczne; patrz DO-UZUPELNIENIA.md) ---
  /** DO UZUPEŁNIENIA: miejscowość bazy (np. dzielnica / wieś pod Krakowem). */
  baza: '',
  /** DO UZUPEŁNIENIA: promień dojazdu w km. */
  promienKm: 0,
  /** DO UZUPEŁNIENIA: miejscowości, do których firma dojeżdża (tagi + wyszukiwarka). */
  miejscowosci: [] as string[],
  /** DO UZUPEŁNIENIA: e-mail (albo zostaw pusty, jeśli firma go nie używa). */
  email: '',
  /** DO UZUPEŁNIENIA: pełny adres profilu na Facebooku. */
  facebook: '',
  /** DO UZUPEŁNIENIA: link do wizytówki Google (opinie). */
  google: '',
  /** DO UZUPEŁNIENIA: rok rozpoczęcia działalności. */
  odRoku: 0,
  /** DO UZUPEŁNIENIA: sprzęt (typ, nazwa, opis). */
  sprzet: [] as Maszyna[],
  /** DO UZUPEŁNIENIA: dla kogo pracuje firma. */
  klienci: [] as string[],

  // --- Flagi sekcji (włącz, gdy będą prawdziwe dane) ------------------
  /** Suwak przed/po – wymaga zdjęć przed.jpg i po.jpg (ZDJECIA.md). */
  pokazPrzedPo: false,
  /** Galeria realizacji – wymaga zdjęć praca-1…6.jpg. */
  pokazGalerie: false,
  /** Karty sprzętu – wymaga uzupełnionej listy `sprzet`. */
  pokazSprzet: false,
  /** Wyszukiwarka „Czy dojadę do Ciebie?” – wymaga listy `miejscowosci`. */
  pokazObszarSprawdzarka: false,

  // --- Usługi ------------------------------------------------------------
  // DO UZUPEŁNIENIA: zakres usług nie jest jeszcze potwierdzony przez klienta
  // (typowy zakres prac koparką). Na stronie bez dopisku – zdanie nad listą mówi,
  // że zakres ustalamy przez telefon. Przed publikacją: potwierdzić z klientem.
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
    h1: 'Usługi koparką – Kraków i okolice',
    zdanie: 'Wykopy, szamba, przyłącza, niwelacja terenu. Zadzwoń albo wyślij SMS ze zdjęciem działki.',
    atuty: ['Jeden telefon – bez pośredników', 'Kraków i okolice', 'Wycena po zdjęciu działki'],
  },

  /** Gotowy początek SMS-a z przycisku „Wyślij SMS ze zdjęciem”. */
  smsStart: 'Dzień dobry, przesyłam zdjęcie działki. Potrzebuję: ',

  // --- SEO ---------------------------------------------------------------
  seo: {
    title: 'Usługi koparką Kraków i okolice – wykopy, szamba, przyłącza | Robert Jaglarz',
    description:
      'Usługi koparką Kraków i okolice: wykopy pod fundamenty, szamba, przyłącza, niwelacja terenu. Zadzwoń 737 166 677 lub wyślij SMS ze zdjęciem działki.',
  },

  // --- Formularz (koncepcja: kontakt przez telefon / SMS / WhatsApp) ---
  web3formsKey: '',
};

// ---------------------------------------------------------------------
//  Pochodne – liczone z danych powyżej, nie edytuj.
// ---------------------------------------------------------------------

/** Numer w formacie międzynarodowym bez plusa, np. 48737166677. Pusty = tryb demo. */
export const numerMiedzynarodowy = (() => {
  const cyfry = site.telefon.replace(/\D/g, '');
  if (!cyfry) return '';
  return cyfry.length === 9 ? `48${cyfry}` : cyfry;
})();

export const trybDemo = numerMiedzynarodowy === '';

export const linkTel = trybDemo ? '#kontakt' : `tel:+${numerMiedzynarodowy}`;
/**
 * Link SMS. Android czyta `?body=`, starsze iPhone'y `&body=` – na stronie skrypt
 * (Base.astro) podmienia separator na iPhone/iPadzie. Domyślnie `?body=`.
 */
export const linkSms = (tekst = '') =>
  trybDemo ? '#zlecenie' : `sms:+${numerMiedzynarodowy}${tekst ? `?body=${encodeURIComponent(tekst)}` : ''}`;
export const linkWhatsApp = (tekst = '') =>
  trybDemo ? '#zlecenie' : `https://wa.me/${numerMiedzynarodowy}${tekst ? `?text=${encodeURIComponent(tekst)}` : ''}`;

/** FAQ – tylko pytania, na które odpowiedź nie wymaga nieznanych danych. Bez cen i terminów. */
export function faq(): { pytanie: string; odpowiedz: string }[] {
  const lista: { pytanie: string; odpowiedz: string }[] = [
    {
      pytanie: 'Jak zamówić usługę koparką?',
      odpowiedz: `Zadzwoń pod numer ${site.telefon} albo wyślij SMS z opisem prac i miejscowością. Ustalimy zakres i termin, a potem przyjadę z koparką.`,
    },
    {
      pytanie: 'Czy mogę wysłać zdjęcie działki?',
      odpowiedz:
        'Tak – najprościej SMS-em albo na WhatsApp. Zdjęcie miejsca pracy pomaga od razu ocenić zakres i dojazd. Gotowy tekst wiadomości przygotujesz w sekcji „Opisz zlecenie”.',
    },
    {
      pytanie: 'Od czego zależy cena?',
      odpowiedz: 'Od rodzaju prac, gruntu i dojazdu. Wycenę podam po rozmowie – najlepiej po zobaczeniu zdjęcia działki.',
    },
  ];
  // Pytania poniżej pojawią się same po uzupełnieniu danych w `site`.
  if (site.miejscowosci.length || site.promienKm) {
    const promien = site.promienKm ? ` w promieniu ok. ${site.promienKm} km od miejscowości ${site.baza}` : ' lokalnie';
    const lista_ = site.miejscowosci.length ? ` Dojeżdżam m.in. do: ${site.miejscowosci.join(', ')}.` : '';
    lista.push({ pytanie: 'Gdzie dojeżdżasz?', odpowiedz: `Pracuję${promien}.${lista_} Jeśli Twojej miejscowości nie ma na liście – zadzwoń i zapytaj.` });
  }
  if (site.sprzet.length) {
    lista.push({ pytanie: 'Jakim sprzętem pracujesz?', odpowiedz: `${site.sprzet.map((m) => m.nazwa).join(', ')}.` });
  }
  if (site.klienci.length) {
    lista.push({ pytanie: 'Dla kogo pracujesz?', odpowiedz: `Dla takich klientów jak: ${site.klienci.join(', ')}.` });
  }
  return lista.slice(0, 4);
}

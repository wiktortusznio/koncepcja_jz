import fs from 'node:fs';
import path from 'node:path';
import { url } from './url';

const katalog = path.join(process.cwd(), 'public', 'zdjecia');
const rozszerzenia = ['webp', 'jpg', 'jpeg', 'png'];

/** Zwraca adres zdjęcia, jeśli plik istnieje w public/zdjecia/, inaczej null (pokaż zaślepkę). */
export function zdjecie(nazwa: string): string | null {
  for (const r of rozszerzenia) {
    if (fs.existsSync(path.join(katalog, `${nazwa}.${r}`))) return url(`zdjecia/${nazwa}.${r}`);
  }
  return null;
}

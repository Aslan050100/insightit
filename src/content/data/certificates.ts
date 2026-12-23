import type { Localized } from "@/lib/i18n";

export interface Certificate {
  id: string;
  /** Скан в public/brand/certificates/. Любая ориентация: карусель его не обрезает. */
  image: string;
  title: Localized;
  note: Localized;
}

/** Порядок здесь = порядок в карусели на «О нас» и на главной. */
export const certificates: Certificate[] = [
  {
    id: "bitrix24",
    image: "/brand/certificates/bitrix24.webp",
    title: { ru: "Битрикс24", kz: "Битрикс24" },
    note: { ru: "Бизнес-партнёр · сертификат от 13.11.2023", kz: "Бизнес-серіктес · сертификат 13.11.2023" },
  },
  {
    id: "amocrm",
    image: "/brand/certificates/amocrm.webp",
    title: { ru: "amoCRM", kz: "amoCRM" },
    note: { ru: "Официальный партнёр amoSTART · ID 28582966", kz: "amoSTART ресми серіктесі · ID 28582966" },
  },
  {
    id: "1c-bitrix",
    image: "/brand/certificates/1c-bitrix.webp",
    title: { ru: "1С-Битрикс", kz: "1С-Битрикс" },
    note: { ru: "Бизнес-партнёр · сертификат от 14.05.2026", kz: "Бизнес-серіктес · сертификат 14.05.2026" },
  },
  {
    id: "moysklad",
    image: "/brand/certificates/moysklad.webp",
    title: { ru: "МойСклад", kz: "МойСклад" },
    note: { ru: "Официальный партнёр с 29.07.2026", kz: "29.07.2026 бастап ресми серіктес" },
  },
  {
    id: "wazzup",
    image: "/brand/certificates/wazzup.webp",
    title: { ru: "Wazzup", kz: "Wazzup" },
    note: { ru: "Сертифицированный партнёр", kz: "Сертификатталған серіктес" },
  },
  {
    id: "sipuni",
    image: "/brand/certificates/sipuni.webp",
    title: { ru: "Сипуни", kz: "Сипуни" },
    note: { ru: "Сертифицированный партнёр", kz: "Сертификатталған серіктес" },
  },
];

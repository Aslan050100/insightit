import type { Locale } from "./i18n";

const MONTHS: Record<Locale, string[]> = {
  ru: ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"],
  kz: ["қаңтарға", "ақпанға", "наурызға", "сәуірге", "мамырға", "маусымға", "шілдеге", "тамызға", "қыркүйекке", "қазанға", "қарашаға", "желтоқсанға"],
};

/** First millisecond after the promo: midnight in Kazakhstan (UTC+5) after `endsAt`. */
export function promoEnd(endsAt: string): number {
  const end = Date.parse(`${endsAt}T00:00:00+05:00`) + 24 * 60 * 60 * 1000;
  if (Number.isNaN(end)) {
    throw new Error(`pricing.json: дата "${endsAt}" должна быть в виде ГГГГ-ММ-ДД`);
  }
  return end;
}

export function isPromoActive(endsAt: string): boolean {
  return Date.now() < promoEnd(endsAt);
}

/** "до 31 декабря" / "31 желтоқсанға дейін" */
export function untilLabel(endsAt: string, locale: Locale, withYear = false): string {
  const [year, month, day] = endsAt.split("-").map(Number);
  const name = MONTHS[locale][month - 1];
  if (locale === "kz") return `${withYear ? `${year} жылғы ` : ""}${day} ${name} дейін`;
  return `до ${day} ${name}${withYear ? ` ${year}` : ""}`;
}

/** 126672 → "126 672 ₸" (own formatter: same output in Node and every browser). */
export function tenge(value: number): string {
  return `${String(Math.round(value)).replace(/\B(?=(\d{3})+$)/g, "\u00a0")}\u00a0₸`;
}

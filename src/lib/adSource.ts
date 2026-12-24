/** Which ad brought the visitor in: shown to the manager at the end of WhatsApp messages. */

type AdSource = "google" | "yandex";

const STORAGE_KEY = "insightit_ad_source";
const SITE_MARK = " (с сайта)";
const AD_MARKS: Record<AdSource, string> = {
  google: " (реклама Google)",
  yandex: " (реклама Яндекс)",
};

/** gbraid / wbraid replace gclid for part of the Google Ads clicks from iPhones. */
function detect(search: string): AdSource | null {
  const params = new URLSearchParams(search);
  const utm = params.get("utm_source")?.toLowerCase();
  if (params.get("gclid") || params.get("gbraid") || params.get("wbraid") || utm === "google") return "google";
  if (params.get("yclid") || utm === "yandex") return "yandex";
  return null;
}

/** The mark stays for the whole visit; only a click on another ad replaces it. */
export function captureAdSource(): void {
  try {
    const source = detect(window.location.search);
    if (source) sessionStorage.setItem(STORAGE_KEY, source);
  } catch {
    // sessionStorage unavailable — the message keeps the plain site mark.
  }
}

function readAdSource(): AdSource | null {
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (saved === "google" || saved === "yandex") return saved;
  } catch {
    // Fall through to the address of the current page.
  }
  return detect(window.location.search);
}

/** Every site link carries this mark in the HTML; the browser swaps it for the ad one. */
export function withSiteMark(text: string): string {
  return text + SITE_MARK;
}

/** Replaces the site mark in a wa.me link with the ad mark. Other links stay as they are. */
export function applyAdMark(href: string): string {
  const source = readAdSource();
  const mark = encodeURIComponent(SITE_MARK);
  if (!source || !href.endsWith(mark)) return href;
  return href.slice(0, -mark.length) + encodeURIComponent(AD_MARKS[source]);
}

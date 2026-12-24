/** Analytics goal tracking — Yandex.Metrika + GA4 (CODEX_TASKS P0-2). */

type TrackParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    ym?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/** Meta Pixel "Lead" — call only once the server has confirmed the lead. */
export function trackMetaLead(): void {
  try {
    window.fbq?.("track", "Lead");
  } catch {
    // Pixel blocked or not loaded — never break the form for this.
  }
}

/** Yandex.Metrika counter id — see the ym(...) init call in [locale]/layout.tsx. */
const YM_COUNTER_ID = 112712468;

export function track(goal: string, params?: TrackParams): void {
  if (typeof window === "undefined") return;
  try {
    window.ym?.(YM_COUNTER_ID, "reachGoal", goal, params);
  } catch {
    // Metrika not loaded (blocked, slow network) — never break the caller for this.
  }
  try {
    window.gtag?.("event", goal, params);
  } catch {
    // Same for GA4.
  }
}

/**
 * Conversion for the ad accounts: GTM data layer + Metrika goal + GA4 event.
 * `gaName` — when GA4 has its own standard name for the event.
 */
export function trackConversion(name: string, params: TrackParams = {}, gaName = name): void {
  if (typeof window === "undefined") return;
  const data = { ...params, page: window.location.pathname };
  (window.dataLayer ??= []).push({ event: name, ...data });
  try {
    window.ym?.(YM_COUNTER_ID, "reachGoal", name, data);
  } catch {
    // Metrika blocked — the other two still get the event.
  }
  try {
    window.gtag?.("event", gaName, data);
  } catch {
    // Same for GA4.
  }
}

/** Call only once the server has confirmed the lead. */
export function trackLeadForm(formName: string): void {
  trackConversion("lead_form", { form_name: formName }, "generate_lead");
}

/** What the visitor chose in a price calculator: becomes the title of the deal from a form. */

const STORAGE_KEY = "insightit_calc";

export function saveCalcChoice(title: string): void {
  try {
    sessionStorage.setItem(STORAGE_KEY, title);
  } catch {
    // sessionStorage unavailable — the deal is titled with the visitor's name.
  }
}

export function readCalcChoice(): string | undefined {
  try {
    return sessionStorage.getItem(STORAGE_KEY) ?? undefined;
  } catch {
    return undefined;
  }
}

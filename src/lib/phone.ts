/** KZ/RU phone mask "+7 (___) ___-__-__" (CODEX_TASKS P1-2). */

/**
 * Digits after the country code. The field shows "+7 (", so on every key press
 * the raw value already contains that 7: it is always dropped first. Then goes
 * the code typed or pasted by the visitor (87051234567, 77051234567), which is
 * seen only by the 11th digit: a bare number (7051234567) also starts with 7.
 */
function localDigits(raw: string): string {
  let digits = raw.trim().replace(/^\+7/, "").replace(/\D/g, "");
  if (digits.length >= 11 && /^(8|77)/.test(digits)) digits = digits.slice(1);
  return digits.slice(0, 10);
}

export function formatPhoneMask(raw: string): string {
  const digits = localDigits(raw);
  if (digits.length === 0) return "";

  let out = `+7 (${digits.slice(0, 3)}`;
  // ")" appears with the 4th digit: right after the 3rd one Backspace could not remove it.
  if (digits.length > 3) out += `) ${digits.slice(3, 6)}`;
  if (digits.length > 6) out += `-${digits.slice(6, 8)}`;
  if (digits.length > 8) out += `-${digits.slice(8, 10)}`;
  return out;
}

/** True once exactly 10 digits (the number after +7) have been entered. */
export function isPhoneComplete(raw: string): boolean {
  return localDigits(raw).length === 10;
}

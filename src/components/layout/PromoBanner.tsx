"use client";

import Link from "next/link";
import { licensePricing } from "@/content/data/licenses";
import type { Dictionary } from "@/content/dictionaries";
import { usePromoActive } from "@/hooks/usePromoActive";
import { localizedHref, type Locale } from "@/lib/i18n";
import { untilLabel } from "@/lib/promo";
import { fill } from "@/lib/utils";

const bitrix = licensePricing.bitrix24.promo;
const amo = licensePricing.amocrm.promo;

const linkClass = "underline underline-offset-4 transition-opacity hover:opacity-75";

/** Site-wide promo strip. Each half disappears on its own end date. */
export function PromoBanner({
  locale,
  t,
  activeAtBuild,
}: {
  locale: Locale;
  t: Dictionary["promoBanner"];
  activeAtBuild: { bitrix24: boolean; amocrm: boolean };
}) {
  const showBitrix = usePromoActive(bitrix.endsAt, activeAtBuild.bitrix24);
  const showAmo = usePromoActive(amo.endsAt, activeAtBuild.amocrm);
  if (!showBitrix && !showAmo) return null;

  const sameDate = bitrix.endsAt === amo.endsAt;

  return (
    <aside
      aria-label={t.label}
      className="gradient-accent relative z-10 px-4 py-2.5 text-center text-xs font-semibold leading-relaxed sm:text-sm text-accent-fg"
    >
      {showBitrix && (
        <>
          <Link href={localizedHref(locale, "/crm#crm-pricing")} className={linkClass}>
            {fill(t.bitrix24, { percent: bitrix.discountPercent })}
          </Link>
          {showAmo && !sameDate && ` — ${untilLabel(bitrix.endsAt, locale)}`}
        </>
      )}
      {showBitrix && showAmo && (sameDate ? ` ${t.and} ` : " · ")}
      {showAmo && (
        <Link href={localizedHref(locale, "/amocrm#service-pricing")} className={linkClass}>
          {t.amocrm}
        </Link>
      )}
      {` — ${untilLabel(showAmo ? amo.endsAt : bitrix.endsAt, locale)}`}
    </aside>
  );
}

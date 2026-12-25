"use client";

import { useState } from "react";
import { RefreshCw, Users } from "lucide-react";
import { licensePricing } from "@/content/data/licenses";
import type { Dictionary } from "@/content/dictionaries";
import { usePromoActive } from "@/hooks/usePromoActive";
import { pick, type Locale } from "@/lib/i18n";
import { tenge, untilLabel } from "@/lib/promo";
import { cn, fill } from "@/lib/utils";
import { InvoiceButton } from "./InvoiceButton";

const { promo, tiers, defaultTier, renewalPercent } = licensePricing.bitrix24box;

/** Self-hosted editions: a yearly licence, then renewal at a share of its full price. */
export function Bitrix24BoxCalculator({
  locale,
  t,
  promoAtBuild,
}: {
  locale: Locale;
  t: Dictionary["licensePricing"];
  promoAtBuild: boolean;
}) {
  const promoActive = usePromoActive(promo.endsAt, promoAtBuild);
  const [tierId, setTierId] = useState(defaultTier);

  const priceOf = (item: (typeof tiers)[number]) =>
    promoActive && item.promoPrice !== null ? item.promoPrice : item.price;
  const renewalOf = (price: number) => Math.round((price * renewalPercent) / 100);
  const usersOf = (item: (typeof tiers)[number]) =>
    item.price === null
      ? t.boxUsersFrom
      : fill(t.usersCount, { n: item.users });

  const tier = tiers.find((item) => item.id === tierId) ?? tiers[0];
  const price = priceOf(tier);
  const discounted = price !== null && tier.price !== null && price < tier.price;
  const message = fill(discounted ? t.waBoxPromo : t.waBox, { tier: pick(tier.name, locale) });

  return (
    <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
      <div role="group" aria-label={t.boxEdition} className="grid gap-3">
        {tiers.map((item) => {
          const active = item.id === tier.id;
          const itemPrice = priceOf(item);
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              onClick={() => setTierId(item.id)}
              className={cn(
                "card-surface flex w-full flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-2xl p-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-accent/60",
                active && "card-accent ring-1 ring-accent/60",
              )}
            >
              <span>
                <span className="block font-heading text-lg font-semibold text-text">
                  {pick(item.name, locale)}
                </span>
                <span className="mt-1.5 flex items-center gap-1.5 text-sm text-text-muted">
                  <Users size={14} className="text-accent" />
                  {usersOf(item)}
                </span>
              </span>
              <span className="sm:text-right">
                {itemPrice !== null && item.price !== null && itemPrice < item.price && (
                  <s className="block text-sm text-text-muted">{tenge(item.price)}</s>
                )}
                <span className="font-heading text-xl font-bold text-text">
                  {itemPrice === null ? t.onRequest : tenge(itemPrice)}
                  {itemPrice !== null && (
                    <span className="text-sm font-medium text-text-muted">{t.perYear}</span>
                  )}
                </span>
              </span>
              {item.price !== null && (
                <span className="flex w-full items-start gap-1.5 border-t border-line pt-3 text-sm text-text-muted">
                  <RefreshCw size={14} className="mt-0.5 shrink-0 text-accent" />
                  <span>
                    {fill(t.boxRenewal, { percent: renewalPercent })}:{" "}
                    <strong className="whitespace-nowrap font-semibold text-text">
                      {tenge(renewalOf(item.price))}
                    </strong>
                  </span>
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div
        className="card-surface card-accent flex flex-col self-start rounded-3xl p-6 sm:p-8 lg:sticky lg:top-24"
        aria-live="polite"
      >
        <p className="text-sm text-text-muted">
          {t.boxName} · {pick(tier.name, locale)}
        </p>
        {price === null || tier.price === null ? (
          <>
            <p className="mt-4 font-heading text-3xl font-bold text-text">{t.onRequest}</p>
            <p className="mt-2 text-sm text-text-muted">{t.onRequestHint}</p>
          </>
        ) : (
          <>
            {discounted && <s className="mt-4 text-lg text-text-muted">{tenge(tier.price)}</s>}
            <p className="font-heading text-4xl font-bold text-text">
              {tenge(price)}
              <span className="text-base font-medium text-text-muted">{t.perYear}</span>
            </p>
            {discounted && (
              <p className="mt-2 text-base font-semibold text-accent">
                {t.saving}: {tenge(tier.price - price)}
              </p>
            )}
            <p className="mt-4 text-base text-text">
              {t.boxFromSecondYear}: <strong>{tenge(renewalOf(tier.price))}</strong>
              {t.perYear}
            </p>
            {discounted && (
              <p className="mt-4 text-sm leading-relaxed text-text-muted">
                {fill(t.boxTerms, {
                  percent: `−${promo.discountPercent}%`,
                  until: untilLabel(promo.endsAt, locale, true),
                })}
              </p>
            )}
          </>
        )}
        <div className="pt-6">
          <InvoiceButton
            label={t.invoice}
            message={message}
            calc={{ product: "bitrix24_box", tariff: tier.id, period: "year" }}
            calcTitle={`Битрикс24 коробка ${tier.name.ru}`}
          />
        </div>
      </div>
    </div>
  );
}

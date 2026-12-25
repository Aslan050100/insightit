"use client";

import { useState } from "react";
import { HardDrive, Users } from "lucide-react";
import { licensePricing } from "@/content/data/licenses";
import type { Dictionary } from "@/content/dictionaries";
import { Segmented } from "@/components/shared/Segmented";
import { usePromoActive } from "@/hooks/usePromoActive";
import { pick, type Locale } from "@/lib/i18n";
import { tenge, untilLabel } from "@/lib/promo";
import { cn, fill } from "@/lib/utils";
import { InvoiceButton } from "./InvoiceButton";

const { promo, tiers, defaultTier } = licensePricing.bitrix24;

export function Bitrix24Calculator({
  locale,
  t,
  promoAtBuild,
}: {
  locale: Locale;
  t: Dictionary["licensePricing"];
  promoAtBuild: boolean;
}) {
  const promoActive = usePromoActive(promo.endsAt, promoAtBuild);
  const [period, setPeriod] = useState<"month" | "year">("year");
  const [tierId, setTierId] = useState(defaultTier);

  const yearly = period === "year";
  const discounted = yearly && promoActive;
  const priceOf = (item: (typeof tiers)[number]) =>
    discounted ? item.yearlyPromoPerMonth : yearly ? item.yearlyPerMonth : item.monthly;

  const tier = tiers.find((item) => item.id === tierId) ?? tiers[0];
  const price = priceOf(tier);
  // What the same year costs without the promo.
  const oldPrice = yearly ? Math.max(tier.monthly, tier.yearlyPerMonth) : tier.monthly;
  const saving = (oldPrice - price) * 12;
  const badge = `−${promo.discountPercent}%`;
  const message = fill(
    discounted ? t.waBitrixPromo : yearly ? t.waBitrixYear : t.waBitrixMonth,
    { tier: pick(tier.name, locale) },
  );

  return (
    <div>
      <Segmented
        label={t.period}
        value={period}
        onChange={setPeriod}
        options={[
          { value: "month", label: t.monthly },
          { value: "year", label: promoActive ? `${t.yearly} ${badge}` : t.yearly },
        ]}
      />

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <div role="group" aria-label={t.tier} className="grid gap-3">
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
                  <span className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-sm text-text-muted">
                    <span className="flex items-center gap-1.5">
                      <Users size={14} className="text-accent" />
                      {fill(t.usersCount, { n: item.users })}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <HardDrive size={14} className="text-accent" />
                      {fill(t.storage, { n: item.storageTb })}
                    </span>
                  </span>
                </span>
                <span className="sm:text-right">
                  {itemPrice < item.monthly && (
                    <s className="block text-sm text-text-muted">{tenge(item.monthly)}</s>
                  )}
                  <span className="font-heading text-xl font-bold text-text">
                    {tenge(itemPrice)}
                    <span className="text-sm font-medium text-text-muted">{t.perMonth}</span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="card-surface card-accent flex flex-col rounded-3xl p-6 sm:p-8" aria-live="polite">
          <p className="text-sm text-text-muted">
            Битрикс24 · {pick(tier.name, locale)} · {yearly ? t.yearly : t.monthly}
          </p>
          {price < oldPrice && (
            <s className="mt-4 text-lg text-text-muted">
              {tenge(oldPrice)}
              {t.perMonth}
            </s>
          )}
          <p className="font-heading text-4xl font-bold text-text">
            {tenge(price)}
            <span className="text-base font-medium text-text-muted">{t.perMonth}</span>
          </p>
          {yearly && (
            <p className="mt-4 text-base text-text">
              {t.totalYear}: <strong>{tenge(price * 12)}</strong>
            </p>
          )}
          {saving > 0 && (
            <p className="mt-1 text-base font-semibold text-accent">
              {t.saving}: {tenge(saving)}
            </p>
          )}
          {discounted && (
            <p className="mt-4 text-sm leading-relaxed text-text-muted">
              {fill(t.bitrixTerms, {
                percent: badge,
                until: untilLabel(promo.endsAt, locale, true),
              })}
            </p>
          )}
          <div className="mt-auto pt-6">
            <InvoiceButton
              label={t.invoice}
              message={message}
              calc={{ product: "bitrix24", tariff: tier.id, period: period }}
              calcTitle={`Битрикс24 ${tier.name.ru} ${yearly ? "на год" : "помесячно"}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

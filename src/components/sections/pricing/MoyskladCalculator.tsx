"use client";

import { useState } from "react";
import { MonitorSmartphone, Store, Users } from "lucide-react";
import { licensePricing } from "@/content/data/licenses";
import type { Dictionary } from "@/content/dictionaries";
import { Segmented } from "@/components/shared/Segmented";
import { Stepper } from "@/components/shared/Stepper";
import { usePromoActive } from "@/hooks/usePromoActive";
import { pick, type Locale } from "@/lib/i18n";
import { tenge, untilLabel } from "@/lib/promo";
import { cn, fill } from "@/lib/utils";
import { InvoiceButton } from "./InvoiceButton";

const { promo, tiers, option, defaultTier } = licensePricing.moysklad;
type Tier = (typeof tiers)[number];
const EXTRAS = ["employees", "points", "online"] as const;
const ICONS = { employees: Users, points: Store, online: MonitorSmartphone };
const NO_EXTRAS = { employees: 0, points: 0, online: 0 };

export function MoyskladCalculator({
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
  const [extras, setExtras] = useState(NO_EXTRAS);

  // The vendor publishes yearly prices only for the time of the promo.
  const hasYear = promoActive || tiers.every((item) => item.yearlyPerMonth !== null);
  const wantYear = hasYear && period === "year";
  const yearPrice = (item: Tier) => (promoActive ? item.yearlyPromoPerMonth : item.yearlyPerMonth);
  const isYear = (item: Tier) => item.monthly === null || (wantYear && item.monthly > 0);
  const priceOf = (item: Tier) => (isYear(item) ? yearPrice(item) : item.monthly) ?? 0;

  const tier = tiers.find((item) => item.id === tierId) ?? tiers[0];
  const yearly = isYear(tier);
  const discounted = yearly && promoActive && tier.monthly !== null;
  const added = tier.extendable ? extras : NO_EXTRAS;
  const addedCount = EXTRAS.reduce((sum, key) => sum + added[key], 0);
  const optionPrice = discounted ? option * (1 - promo.discountPercent / 100) : option;
  const price = priceOf(tier) + addedCount * optionPrice;
  const oldPrice = discounted && tier.monthly !== null ? tier.monthly + addedCount * option : price;
  const saving = (oldPrice - price) * 12;
  const badge = `−${promo.discountPercent}%`;

  const labels = { employees: t.msEmployees, points: t.msPoints, online: t.msOnline };
  const message = fill(t.waMoysklad, {
    tier: pick(tier.name, locale),
    period: (yearly ? t.yearly : t.monthly).toLowerCase(),
    employees: tier.employees + added.employees,
    points: tier.points + added.points,
    online: tier.online + added.online,
  });

  return (
    <div>
      {hasYear && (
        <Segmented
          label={t.period}
          value={period}
          onChange={setPeriod}
          options={[
            { value: "month", label: t.monthly },
            { value: "year", label: promoActive ? `${t.yearly} ${badge}` : t.yearly },
          ]}
        />
      )}

      <div className={cn("grid gap-5 lg:grid-cols-[1.5fr_1fr]", hasYear && "mt-6")}>
        <div className="grid content-start gap-3">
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
                      {EXTRAS.filter((key) => item[key] > 0).map((key) => {
                        const Icon = ICONS[key];
                        return (
                          <span key={key} className="flex items-center gap-1.5">
                            <Icon size={14} className="text-accent" />
                            {labels[key]}: {item[key]}
                          </span>
                        );
                      })}
                    </span>
                  </span>
                  <span className="sm:text-right">
                    {item.monthly !== null && itemPrice < item.monthly && (
                      <s className="block text-sm text-text-muted">{tenge(item.monthly)}</s>
                    )}
                    <span className="font-heading text-xl font-bold text-text">
                      {tenge(itemPrice)}
                      <span className="text-sm font-medium text-text-muted">{t.perMonth}</span>
                    </span>
                    {item.monthly === null && (
                      <span className="block text-xs text-text-muted">{t.yearOnly}</span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {tier.extendable && (
            <div className="card-surface space-y-4 rounded-2xl p-5">
              {EXTRAS.map((key) => (
                <Stepper
                  key={key}
                  label={labels[key]}
                  value={tier[key] + extras[key]}
                  min={tier[key]}
                  onChange={(value) => setExtras({ ...extras, [key]: value - tier[key] })}
                  lessLabel={t.less}
                  moreLabel={t.more}
                />
              ))}
              <p className="border-t border-line pt-4 text-sm text-text-muted">
                {fill(t.msOptionNote, { price: tenge(option) })}
              </p>
            </div>
          )}
        </div>

        <div
          className="card-surface card-accent flex flex-col self-start rounded-3xl p-6 sm:p-8 lg:sticky lg:top-24"
          aria-live="polite"
        >
          <p className="text-sm text-text-muted">
            МойСклад · {pick(tier.name, locale)}
            {tier.monthly !== 0 && ` · ${yearly ? t.yearly : t.monthly}`}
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
          <p className="mt-4 text-sm leading-relaxed text-text-muted">
            {discounted
              ? fill(t.msTerms, { percent: `${promo.discountPercent}%`, until: untilLabel(promo.endsAt, locale, true) })
              : tier.monthly === 0
                ? t.msFree
                : t.msTrial}
          </p>
          <div className="pt-6">
            <InvoiceButton
              label={t.invoice}
              message={message}
              calc={{ product: "moysklad", tariff: tier.id, period: yearly ? "year" : "month" }}
              calcTitle={`МойСклад ${tier.name.ru} ${yearly ? "на год" : "помесячно"}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

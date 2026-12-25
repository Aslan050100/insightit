"use client";

import { useState } from "react";
import { Gift, Minus, Plus, Sparkles } from "lucide-react";
import { licensePricing } from "@/content/data/licenses";
import type { Dictionary } from "@/content/dictionaries";
import { Segmented } from "@/components/shared/Segmented";
import { usePromoActive } from "@/hooks/usePromoActive";
import { pick, type Locale } from "@/lib/i18n";
import { tenge, untilLabel } from "@/lib/promo";
import { fill } from "@/lib/utils";
import { InvoiceButton } from "./InvoiceButton";

const { promo, tiers, terms, defaultTier, defaultUsers, defaultMonths } = licensePricing.amocrm;
const MAX_USERS = 1000;

const stepClass =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line-strong text-text-muted outline-none transition-colors hover:border-accent/40 hover:text-text focus-visible:ring-2 focus-visible:ring-accent/60";

export function AmoCalculator({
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
  const [months, setMonths] = useState(defaultMonths);
  // Kept as text so the field can be empty while the visitor is typing.
  const [usersText, setUsersText] = useState(String(defaultUsers));

  const users = Math.min(MAX_USERS, Math.max(1, parseInt(usersText, 10) || 1));
  const chosen = tiers.find((tier) => tier.id === tierId) ?? tiers[0];
  const from = tiers.find((tier) => tier.id === promo.upgradeFrom);
  const to = tiers.find((tier) => tier.id === promo.upgradeTo);

  // The promo sells `to` at the price of `from`, whichever of the two is picked.
  const upgraded =
    promoActive &&
    months >= promo.upgradeMinMonths &&
    from !== undefined &&
    to !== undefined &&
    (chosen === from || chosen === to);
  const paidTier = upgraded ? from : chosen;
  const receivedTier = upgraded ? to : chosen;

  const rate = paidTier.pricePerUserMonth;
  const oldRate = receivedTier.pricePerUserMonth;
  const term = terms.find((item) => item.months === months) ?? terms[0];
  const total = rate === null ? null : rate * users * term.payMonths;
  const oldTotal = oldRate === null ? null : oldRate * users * term.payMonths;
  const saving = total !== null && oldTotal !== null ? oldTotal - total : 0;

  // Gift months are a standing offer, only the tier upgrade ends with the promo.
  const giftOf = (item: (typeof terms)[number]) => item.totalMonths - item.payMonths;
  const gift = giftOf(term);
  const termLabel = (value: number) =>
    ({ 6: t.term6, 9: t.term9, 12: t.term12, 24: t.term24 })[value] ?? fill(t.termN, { n: value });

  const message = fill(upgraded ? t.waAmoPromo : t.waAmo, {
    tier: pick(chosen.name, locale),
    users,
    term: termLabel(months),
  });

  return (
    <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
      <div className="card-surface space-y-7 rounded-3xl p-6 sm:p-8">
        <div>
          <p className="mb-3 text-sm font-semibold text-text">{t.tier}</p>
          <Segmented
            label={t.tier}
            value={chosen.id}
            onChange={setTierId}
            options={tiers.map((tier) => ({ value: tier.id, label: pick(tier.name, locale) }))}
          />
        </div>

        <div>
          <label htmlFor="amo-users" className="mb-3 block text-sm font-semibold text-text">
            {t.usersLabel}
          </label>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={t.usersLess}
              onClick={() => setUsersText(String(Math.max(1, users - 1)))}
              className={stepClass}
            >
              <Minus size={18} />
            </button>
            <input
              id="amo-users"
              type="text"
              inputMode="numeric"
              value={usersText}
              onChange={(e) => setUsersText(e.target.value.replace(/\D/g, "").slice(0, 4))}
              onBlur={() => setUsersText(String(users))}
              className="h-11 w-20 rounded-xl border border-line-strong bg-surface-1 text-center text-base font-semibold text-text outline-none transition focus:border-accent/50 focus:ring-2 focus:ring-accent/20"
            />
            <button
              type="button"
              aria-label={t.usersMore}
              onClick={() => setUsersText(String(Math.min(MAX_USERS, users + 1)))}
              className={stepClass}
            >
              <Plus size={18} />
            </button>
          </div>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold text-text">{t.term}</p>
          <Segmented
            label={t.term}
            value={months}
            onChange={setMonths}
            options={terms.map((item) => ({
              value: item.months,
              label:
                termLabel(item.months) +
                (giftOf(item) > 0 ? ` · ${fill(t.giftShort, { n: giftOf(item) })}` : ""),
            }))}
          />
        </div>
      </div>

      <div className="card-surface card-accent flex flex-col rounded-3xl p-6 sm:p-8" aria-live="polite">
        <p className="text-sm text-text-muted">
          amoCRM · {pick(receivedTier.name, locale)} · {fill(t.usersCount, { n: users })} ·{" "}
          {termLabel(months)}
        </p>

        {total === null || rate === null ? (
          <>
            <p className="mt-4 font-heading text-3xl font-bold text-text">{t.onRequest}</p>
            <p className="mt-2 text-sm text-text-muted">{t.onRequestHint}</p>
          </>
        ) : (
          <>
            {saving > 0 && oldTotal !== null && (
              <s className="mt-4 text-lg text-text-muted">{tenge(oldTotal)}</s>
            )}
            <p className="mt-1 font-heading text-4xl font-bold text-text">{tenge(total)}</p>
            <p className="mt-2 text-sm text-text-muted">
              {tenge(rate)} {t.perUserMonth} × {fill(t.usersCount, { n: users })} ×{" "}
              {fill(t.termN, { n: term.payMonths })}
            </p>
            {saving > 0 && (
              <p className="mt-2 text-base font-semibold text-accent">
                {t.saving}: {tenge(saving)}
              </p>
            )}
          </>
        )}

        {upgraded && (
          <p className="mt-5 flex items-start gap-2 text-sm leading-relaxed text-text">
            <Sparkles size={16} className="mt-0.5 shrink-0 text-accent" />
            {fill(t.amoUpgrade, { from: pick(from.name, locale), to: pick(to.name, locale) })}
          </p>
        )}
        {upgraded && (
          <p className="mt-1 pl-6 text-sm text-text-muted">
            {fill(t.promoUntil, { until: untilLabel(promo.endsAt, locale, true) })}
          </p>
        )}
        {gift > 0 && (
          <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-text">
            <Gift size={16} className="mt-0.5 shrink-0 text-accent" />
            {fill(t.amoGift, { n: gift, pay: term.payMonths, total: term.totalMonths })}
          </p>
        )}
        <div className="mt-auto pt-6">
          <InvoiceButton
            label={t.invoice}
            message={message}
            calc={{ product: "amocrm", tariff: chosen.id, period: `${months}_months` }}
            calcTitle={`amoCRM ${chosen.name.ru} на ${months} мес., пользователей: ${users}`}
          />
        </div>
      </div>
    </div>
  );
}

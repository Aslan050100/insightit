"use client";

import { useState } from "react";
import { licensePricing } from "@/content/data/licenses";
import type { Dictionary } from "@/content/dictionaries";
import { Segmented } from "@/components/shared/Segmented";
import { Stepper } from "@/components/shared/Stepper";
import { tenge } from "@/lib/promo";
import { cn, fill } from "@/lib/utils";
import { InvoiceButton } from "./InvoiceButton";

const { terms, channels } = licensePricing.wazzup;

export function WazzupCalculator({ t }: { t: Dictionary["licensePricing"] }) {
  const [channelId, setChannelId] = useState(channels[0].id);
  const [tierName, setTierName] = useState("Pro");
  const [months, setMonths] = useState(12);
  const [count, setCount] = useState(1);

  const channel = channels.find((item) => item.id === channelId) ?? channels[0];
  // Another channel may not have the chosen tier: fall back to its last one.
  const tier =
    channel.tiers.find((item) => item.name === tierName) ?? channel.tiers[channel.tiers.length - 1];
  const term = terms.find((item) => item.months === months) ?? terms[0];
  const withDiscount = (value: number) => value * (1 - term.discountPercent / 100);
  const termLabel = (value: number) =>
    ({ 1: t.monthly, 6: t.term6, 12: t.term12 })[value] ?? fill(t.termN, { n: value });

  const oldPrice = tier.monthly * count;
  const price = withDiscount(oldPrice);
  const message = fill(t.waWazzup, {
    channel: channel.name,
    tier: tier.name,
    count,
    term: termLabel(months).toLowerCase(),
  });

  return (
    <div>
      <div className="space-y-4">
        <Segmented
          label={t.wzChannel}
          value={channel.id}
          onChange={setChannelId}
          options={channels.map((item) => ({ value: item.id, label: item.name }))}
        />
        <Segmented
          label={t.period}
          value={months}
          onChange={setMonths}
          options={terms.map((item) => ({
            value: item.months,
            label:
              termLabel(item.months) +
              (item.discountPercent > 0 ? ` −${item.discountPercent}%` : ""),
          }))}
        />
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <div className="grid content-start gap-3">
          <div role="group" aria-label={t.tier} className="grid gap-3">
            {channel.tiers.map((item) => {
              const active = item === tier;
              return (
                <button
                  key={item.name}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setTierName(item.name)}
                  className={cn(
                    "card-surface flex w-full flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-2xl p-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-accent/60",
                    active && "card-accent ring-1 ring-accent/60",
                  )}
                >
                  <span>
                    <span className="block font-heading text-lg font-semibold text-text">
                      {item.name}
                    </span>
                    <span className="mt-1.5 block text-sm text-text-muted">
                      {item.dialogs === null ? t.wzUnlimited : fill(t.wzDialogs, { n: item.dialogs })}
                      {" · "}
                      {item.writeFirst ? t.wzWriteFirst : t.wzIncoming}
                    </span>
                  </span>
                  <span className="sm:text-right">
                    {withDiscount(item.monthly) < item.monthly && (
                      <s className="block text-sm text-text-muted">{tenge(item.monthly)}</s>
                    )}
                    <span className="font-heading text-xl font-bold text-text">
                      {tenge(withDiscount(item.monthly))}
                      <span className="text-sm font-medium text-text-muted">{t.perMonth}</span>
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
          <div className="card-surface rounded-2xl p-5">
            <Stepper
              label={t.wzCount}
              value={count}
              min={1}
              onChange={setCount}
              lessLabel={t.less}
              moreLabel={t.more}
            />
          </div>
        </div>

        <div
          className="card-surface card-accent flex flex-col self-start rounded-3xl p-6 sm:p-8"
          aria-live="polite"
        >
          <p className="text-sm text-text-muted">
            Wazzup · {channel.name}
            {channel.tiers.length > 1 && ` · ${tier.name}`} · {termLabel(months)}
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
          {months > 1 && price > 0 && (
            <p className="mt-4 text-base text-text">
              {fill(t.totalTerm, { term: termLabel(months) })}: <strong>{tenge(price * months)}</strong>
            </p>
          )}
          {price < oldPrice && (
            <p className="mt-1 text-base font-semibold text-accent">
              {t.saving}: {tenge((oldPrice - price) * months)}
            </p>
          )}
          <p className="mt-4 text-sm leading-relaxed text-text-muted">
            {channel.id === "waba" ? t.wzWaba : t.wzTrial}
          </p>
          <div className="pt-6">
            <InvoiceButton
              label={t.invoice}
              message={message}
              calc={{ product: "wazzup", tariff: `${channel.id}_${tier.name.toLowerCase()}`, period: `${months}_months` }}
              calcTitle={`Wazzup ${channel.name} ${tier.name} на ${months} мес.`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

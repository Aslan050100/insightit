import { Check } from "lucide-react";
import { licensePricing } from "@/content/data/licenses";
import type { Dictionary } from "@/content/dictionaries";
import { tenge } from "@/lib/promo";
import { fill } from "@/lib/utils";
import { InvoiceButton } from "./InvoiceButton";

/** Fixed vendor tariffs: nothing to calculate, so plain cards. */
export function BinotelTiers({ t }: { t: Dictionary["licensePricing"] }) {
  return (
    <div>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {licensePricing.binotel.tiers.map((tier) => (
          <div key={tier.name} className="card-surface flex flex-col rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-text">{tier.name}</h3>
            <p className="mt-3 font-heading text-2xl font-bold text-text">
              {tenge(tier.monthly)}
              <span className="text-sm font-medium text-text-muted">{t.perMonth}</span>
            </p>
            <ul className="mb-6 mt-5 flex-1 space-y-2.5">
              {[
                fill(t.bnLines, { n: tier.lines }),
                fill(t.bnNumbers, { n: tier.numbers }),
                fill(t.bnExtraLine, { price: tenge(tier.extraLine) }),
                fill(t.bnExtraNumber, { price: tenge(tier.extraNumber) }),
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-text-muted">
                  <Check size={15} className="mt-0.5 shrink-0 text-accent" />
                  {item}
                </li>
              ))}
            </ul>
            <InvoiceButton label={t.invoiceShort} message={fill(t.waBinotel, { tier: tier.name })} />
          </div>
        ))}
      </div>
      <p className="mt-5 text-sm text-text-muted">{t.bnNote}</p>
    </div>
  );
}

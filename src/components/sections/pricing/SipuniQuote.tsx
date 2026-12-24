import { Check } from "lucide-react";
import type { Dictionary } from "@/content/dictionaries";
import { InvoiceButton } from "./InvoiceButton";

/** Sipuni has no published prices in tenge, so the price is on request. */
export function SipuniQuote({ t }: { t: Dictionary["licensePricing"] }) {
  return (
    <div className="card-surface card-accent grid gap-8 rounded-3xl p-6 sm:p-8 md:grid-cols-2">
      <div>
        <p className="text-gradient font-heading text-3xl font-bold sm:text-4xl">{t.onRequest}</p>
        <p className="mt-3 max-w-md text-base leading-relaxed text-text-muted">{t.spText}</p>
        <div className="mt-6 sm:max-w-xs">
          <InvoiceButton label={t.invoiceShort} message={t.waSipuni} />
        </div>
      </div>
      <div>
        <p className="font-heading text-base font-semibold text-text">{t.spDependsTitle}</p>
        <ul className="mt-4 space-y-2.5">
          {t.spDepends.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-text-muted">
              <Check size={15} className="mt-0.5 shrink-0 text-accent" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

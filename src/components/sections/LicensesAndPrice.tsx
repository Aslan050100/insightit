import { ArrowUpRight, Check, Gift, ShieldCheck } from "lucide-react";
import { Section } from "@/components/shared/Section";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { AuditButton } from "@/components/shared/AuditButton";
import { textLinkClass } from "@/components/shared/Button";
import { type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/content/dictionaries";

const VENDOR_URLS = [
  "https://www.bitrix24.kz/prices/?p=18219024",
  "https://www.amocrm.ru/buy/",
  "https://www.moysklad.kz/subscription/",
];

/** One implementation price + vendor licences (Bitrix24, amoCRM, МойСклад). */
export function LicensesAndPrice({
  locale,
  dict,
  id = "licenses",
}: {
  locale: Locale;
  dict: Dictionary;
  id?: string;
}) {
  const l = dict.licenses;

  return (
    <Section id={id} className="scroll-mt-16">
      <Container>
        <SectionTitle eyebrow={l.eyebrow} title={l.title} subtitle={l.subtitle} />

        <MotionReveal className="mt-10 md:mt-12">
          <div className="card-surface card-accent grid gap-8 rounded-3xl p-6 sm:p-8 md:grid-cols-2">
            <div>
              <p className="text-sm text-text-muted">{l.priceLabel}</p>
              <p className="text-gradient mt-2 font-heading text-4xl font-bold sm:text-5xl">
                {l.price}
              </p>
              <AuditButton locale={locale} place="pricing" className="mt-6 w-full sm:w-auto" />
            </div>
            <div>
              <p className="font-heading text-base font-semibold text-text">{l.dependsTitle}</p>
              <ul className="mt-4 space-y-2.5">
                {l.depends.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-text-muted">
                    <Check size={15} className="mt-0.5 shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 flex items-start gap-2 border-t border-line pt-4 text-sm text-text-muted">
                <Gift size={16} className="mt-0.5 shrink-0 text-accent" />
                {dict.pricingSection.bonus}
              </p>
              <p className="mt-2 flex items-start gap-2 text-sm text-text-muted">
                <ShieldCheck size={16} className="mt-0.5 shrink-0 text-accent" />
                {dict.pricingSection.guarantee}
              </p>
            </div>
          </div>
        </MotionReveal>

        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {l.vendors.map((vendor, i) => (
            <div key={vendor.name} className="card-surface flex flex-col rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-text">{vendor.name}</h3>
              <p className="mt-2 flex-1 text-sm text-text-muted">{vendor.desc}</p>
              <p className="mt-4 text-sm font-medium text-text">{l.licenseNote}</p>
              <a
                href={VENDOR_URLS[i]}
                target="_blank"
                rel="noopener noreferrer"
                className={`${textLinkClass} mt-3 self-start`}
              >
                {l.vendorPrices}
                <ArrowUpRight size={15} />
              </a>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

import { Section } from "@/components/shared/Section";
import { Container } from "@/components/shared/Container";
import { MotionStagger, MotionStaggerItem } from "@/components/motion/MotionStagger";
import { LicensesAndPrice } from "@/components/sections/LicensesAndPrice";
import { licenseTiers } from "@/content/data/pricing";
import { pick, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/content/dictionaries";

export function CrmPricing({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <>
      <LicensesAndPrice locale={locale} dict={dict} id="crm-pricing" />

      <Section className="border-y border-line bg-surface-1/30">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-xl font-bold text-text">{dict.pricingSection.licenseTitle}</h3>
            <span className="rounded-full border border-accent/30 bg-surface-2/60 px-3.5 py-1.5 text-xs font-semibold text-accent">
              {dict.pricingSection.discountBadge}
            </span>
          </div>

          <MotionStagger className="mx-auto mt-6 grid max-w-sm grid-cols-1 gap-5 md:max-w-none md:grid-cols-3">
            {licenseTiers.map((l) => (
              <MotionStaggerItem key={l.id}>
                <div className="card-surface rounded-2xl p-6 text-center">
                  <h4 className="text-base font-semibold text-text">{pick(l.name, locale)}</h4>
                  <p className="mt-2 text-sm font-medium text-text-faint line-through">
                    {pick(l.priceOld, locale)}
                  </p>
                  <p className="text-gradient mt-1 font-heading text-2xl font-bold">
                    {pick(l.price, locale)}
                  </p>
                  <span className="mt-2 inline-block rounded-full border border-accent/30 bg-surface-2/60 px-2.5 py-0.5 text-xs font-semibold text-accent">
                    {dict.pricingSection.discountBadge}
                  </span>
                  <p className="mt-3 text-sm text-text-muted">{pick(l.users, locale)}</p>
                </div>
              </MotionStaggerItem>
            ))}
          </MotionStagger>

          <p className="mt-4 text-center text-xs text-text-faint">{dict.pricingSection.vatNote}</p>
        </Container>
      </Section>
    </>
  );
}

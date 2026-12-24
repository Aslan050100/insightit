import type { ReactNode } from "react";
import { Gift, ShieldCheck } from "lucide-react";
import { Section } from "@/components/shared/Section";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { buttonVariants } from "@/components/shared/Button";
import { cn } from "@/lib/utils";
import type { Dictionary } from "@/content/dictionaries";

/** Shared shell of the licence calculators: title, calculator, bonus, implementation CTA. */
export function PricingFrame({
  id,
  title,
  subtitle,
  dict,
  bonus = dict.licensePricing.bonus,
  children,
}: {
  id: string;
  title: string;
  subtitle: string;
  dict: Dictionary;
  bonus?: string;
  children: ReactNode;
}) {
  const t = dict.licensePricing;

  return (
    <Section id={id} className="scroll-mt-16">
      <Container>
        <SectionTitle eyebrow={t.eyebrow} title={title} subtitle={subtitle} />
        <div className="mt-10">{children}</div>

        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <p className="card-surface card-accent flex items-center gap-4 rounded-2xl p-6 text-base font-medium text-text">
            <Gift size={24} className="shrink-0 text-accent" />
            {bonus}
          </p>
          <div className="card-surface rounded-2xl p-6">
            <a
              href="#contacts"
              className={cn(
                buttonVariants({ variant: "secondary" }),
                "h-auto min-h-11 w-full whitespace-normal py-2.5 text-center",
              )}
            >
              {t.implementation}
            </a>
            <p className="mt-3 flex items-start gap-2 text-sm text-text-muted">
              <ShieldCheck size={16} className="mt-0.5 shrink-0 text-accent" />
              {dict.pricingSection.guarantee}
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}

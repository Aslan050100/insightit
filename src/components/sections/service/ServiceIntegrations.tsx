import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/shared/Section";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { MotionStagger, MotionStaggerItem } from "@/components/motion/MotionStagger";
import type { VendorContent } from "@/content/vendors/types";
import { localizedHref, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const cardClass = "card-surface block h-full rounded-2xl p-6";

/** Cards of systems we connect; those with their own page are links. */
export function ServiceIntegrations({ locale, content }: { locale: Locale; content: VendorContent }) {
  return (
    <Section className="border-y border-line bg-surface-1/30">
      <Container>
        <SectionTitle
          eyebrow={content.integrationsEyebrow}
          title={content.integrationsTitle}
          subtitle={content.integrationsSubtitle}
        />
        <MotionStagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {content.integrations.map((item) => {
            const body = (
              <>
                <h3 className="flex items-start justify-between gap-3 text-base font-semibold text-text">
                  {item.title}
                  {item.href && <ArrowUpRight size={18} className="shrink-0 text-accent" />}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{item.desc}</p>
              </>
            );
            return (
              <MotionStaggerItem key={item.title}>
                {item.href ? (
                  <Link
                    href={localizedHref(locale, item.href)}
                    className={cn(cardClass, "transition-colors hover:border-accent/40")}
                  >
                    {body}
                  </Link>
                ) : (
                  <div className={cardClass}>{body}</div>
                )}
              </MotionStaggerItem>
            );
          })}
        </MotionStagger>
      </Container>
    </Section>
  );
}

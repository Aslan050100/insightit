import { Boxes, ShoppingBag, MessageCircle } from "lucide-react";
import { Section } from "@/components/shared/Section";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { MotionStagger, MotionStaggerItem } from "@/components/motion/MotionStagger";
import { AuditButton } from "@/components/shared/AuditButton";
import { type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/content/dictionaries";

const ICONS = [Boxes, ShoppingBag, MessageCircle];

export function TradeBlock({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.trade;

  return (
    <Section id="trade" className="border-y border-line bg-surface-1/30">
      <Container>
        <SectionTitle eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />

        <MotionStagger className="mt-12 grid gap-5 md:grid-cols-3">
          {t.items.map((item, i) => {
            const Icon = ICONS[i];
            return (
              <MotionStaggerItem key={item.title} className="h-full">
                <div className="card-surface h-full rounded-2xl p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface-2 text-accent">
                    <Icon size={18} />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-text">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">{item.desc}</p>
                </div>
              </MotionStaggerItem>
            );
          })}
        </MotionStagger>

        <AuditButton locale={locale} place="trade" className="mt-8 w-full sm:w-auto" />
      </Container>
    </Section>
  );
}

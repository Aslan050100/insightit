import { BadgeCheck } from "lucide-react";
import { Section } from "@/components/shared/Section";
import { Container } from "@/components/shared/Container";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { slideInLeft, slideInRight } from "@/lib/animations";
import { type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/content/dictionaries";

export function AboutFounder({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const a = dict.aboutPage;

  return (
    <Section>
      <Container>
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
          <MotionReveal variants={slideInLeft}>
            <span className="eyebrow-line text-xs font-semibold uppercase tracking-[0.14em] text-accent">
              {a.founderEyebrow}
            </span>
            <h2 className="mt-4 text-2xl font-bold text-text sm:text-3xl">{a.founderName}</h2>
            <p className="mt-2 text-base font-medium text-accent">{a.founderRole}</p>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-text-muted">
              {a.founderBio}
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface-2/60 px-3.5 py-1.5 text-xs font-medium text-text-muted">
              <BadgeCheck size={15} className="text-accent" />
              {locale === "ru" ? "Сертифицированный партнёр Bitrix24" : "Bitrix24 сертификатталған серіктесі"}
            </div>
          </MotionReveal>

          <MotionReveal variants={slideInRight}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/team/aslan-wide.webp"
              alt={a.founderName}
              width={720}
              height={900}
              loading="lazy"
              className="mx-auto aspect-[4/5] h-auto w-full max-w-sm rounded-3xl border border-line object-cover"
            />
          </MotionReveal>
        </div>
      </Container>
    </Section>
  );
}

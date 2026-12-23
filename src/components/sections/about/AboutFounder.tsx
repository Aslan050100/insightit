import { BadgeCheck, MessageCircle } from "lucide-react";
import { Section } from "@/components/shared/Section";
import { Container } from "@/components/shared/Container";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { TrackedLink } from "@/components/shared/TrackedLink";
import { buttonVariants } from "@/components/shared/Button";
import { contacts, waMessages } from "@/content/data/contacts";
import { slideInLeft, slideInRight } from "@/lib/animations";
import { waLink } from "@/lib/links";
import { pick, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/content/dictionaries";

export function AboutFounder({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const d = dict.director;

  return (
    <Section>
      <Container>
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
          <MotionReveal variants={slideInLeft}>
            <span className="eyebrow-line text-xs font-semibold uppercase tracking-[0.14em] text-accent">
              {d.eyebrow}
            </span>
            <h2 className="mt-4 text-2xl font-bold text-text sm:text-3xl">{d.name}</h2>
            <p className="mt-2 text-base font-medium text-accent">{d.role}</p>
            <blockquote className="mt-5 max-w-lg text-base leading-relaxed text-text-muted">
              {d.message}
            </blockquote>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface-2/60 px-3.5 py-1.5 text-xs font-medium text-text-muted">
              <BadgeCheck size={15} className="shrink-0 text-accent" />
              {d.badge}
            </p>
            <div className="mt-7">
              <TrackedLink
                goal="wa_click"
                trackParams={{ place: "director" }}
                href={waLink(contacts.whatsapp, pick(waMessages.general, locale))}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ variant: "primary", size: "lg" })}
              >
                <MessageCircle size={18} />
                {dict.common.writeWhatsapp}
              </TrackedLink>
            </div>
          </MotionReveal>

          <MotionReveal variants={slideInRight}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/team/aslan.jpg"
              alt={`${d.name}, ${d.role}`}
              width={440}
              height={550}
              loading="lazy"
              className="mx-auto aspect-[4/5] h-auto w-full max-w-sm rounded-3xl border border-line object-cover"
            />
          </MotionReveal>
        </div>
      </Container>
    </Section>
  );
}
